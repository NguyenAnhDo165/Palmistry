import { PALM_LINE_GUIDES, pointOnGuide } from "./palm-lines.js";

const SAMPLE_COUNT = 96;

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function percentile(values, ratio) {
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.round((sorted.length - 1) * ratio)] ?? 0;
}

function luminanceAt(data, width, x, y) {
  const index = (y * width + x) * 4;
  return data[index] * 0.299 + data[index + 1] * 0.587 + data[index + 2] * 0.114;
}

function localRidgeSignal(imageData, xCenter, yCenter) {
  const { data, width, height } = imageData;
  const scale = Math.min(width, height);
  const innerRadius = Math.max(2, Math.round(scale * 0.009));
  const outerRadius = Math.max(innerRadius + 3, Math.round(scale * 0.026));
  const inner = [];
  const outer = [];
  const cx = Math.round(xCenter);
  const cy = Math.round(yCenter);

  for (let y = cy - outerRadius; y <= cy + outerRadius; y += 1) {
    if (y < 0 || y >= height) continue;
    for (let x = cx - outerRadius; x <= cx + outerRadius; x += 1) {
      if (x < 0 || x >= width) continue;
      const distance = Math.hypot(x - cx, y - cy);
      if (distance <= innerRadius) inner.push(luminanceAt(data, width, x, y));
      else if (distance <= outerRadius && distance >= innerRadius * 1.8) outer.push(luminanceAt(data, width, x, y));
    }
  }

  if (!inner.length || !outer.length) return 0;
  const darkRidge = percentile(inner, 0.18);
  const nearbySkin = percentile(outer, 0.55);
  return Math.max(0, nearbySkin - darkRidge);
}

function smooth(values, radius = 2) {
  return values.map((_, index) => {
    let sum = 0;
    let count = 0;
    for (let offset = -radius; offset <= radius; offset += 1) {
      const value = values[index + offset];
      if (value === undefined) continue;
      sum += value;
      count += 1;
    }
    return sum / count;
  });
}

function closeSmallGaps(active, maxGap = 7) {
  const output = [...active];
  let index = 0;
  while (index < output.length) {
    if (output[index]) { index += 1; continue; }
    const start = index;
    while (index < output.length && !output[index]) index += 1;
    const hasActiveBefore = start > 0 && output[start - 1];
    const hasActiveAfter = index < output.length && output[index];
    if (hasActiveBefore && hasActiveAfter && index - start <= maxGap) {
      for (let fill = start; fill < index; fill += 1) output[fill] = true;
    }
  }
  return output;
}

function longestRun(active) {
  let best = { start: 0, end: 0, length: 0 };
  let start = null;
  for (let index = 0; index <= active.length; index += 1) {
    if (active[index] && start === null) start = index;
    if ((!active[index] || index === active.length) && start !== null) {
      const length = index - start;
      if (length > best.length) best = { start, end: index - 1, length };
      start = null;
    }
  }
  return best;
}

export function classifyLineLength(ratio) {
  if (ratio < 0.43) return "short";
  if (ratio < 0.72) return "medium";
  return "long";
}

export function measureGuideOnImageData(imageData, guide) {
  const rawSignals = Array.from({ length: SAMPLE_COUNT }, (_, index) => {
    const point = pointOnGuide(guide, index / (SAMPLE_COUNT - 1), imageData.width, imageData.height);
    return localRidgeSignal(imageData, point.x, point.y);
  });
  const signals = smooth(rawSignals);
  const low = percentile(signals, 0.12);
  const high = percentile(signals, 0.88);
  const rawRange = high - low;
  const contrastRange = Math.max(rawRange, 1);
  const threshold = rawRange < 4
    ? Math.max(3.5, high * 0.55)
    : Math.max(3.5, low + rawRange * 0.24);
  const active = closeSmallGaps(signals.map((value) => value >= threshold));
  const run = longestRun(active);
  const lengthRatio = clamp(run.length / SAMPLE_COUNT, 0.08, 1);
  const runSignals = signals.slice(run.start, run.end + 1);
  const signalStrength = runSignals.length ? runSignals.reduce((sum, value) => sum + value, 0) / runSignals.length : 0;
  const confidence = clamp(0.28 + (signalStrength / 28) * 0.5 + (contrastRange / 35) * 0.22, 0.28, 0.96);

  return {
    line: guide.key,
    category: classifyLineLength(lengthRatio),
    lengthRatio,
    confidence,
    startT: run.length ? run.start / (SAMPLE_COUNT - 1) : 0.46,
    endT: run.length ? run.end / (SAMPLE_COUNT - 1) : 0.54,
    signalStrength,
  };
}

export function measurePalmLines(canvas) {
  const context = canvas.getContext("2d", { willReadFrequently: true });
  const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
  return PALM_LINE_GUIDES.map((guide) => measureGuideOnImageData(imageData, guide));
}

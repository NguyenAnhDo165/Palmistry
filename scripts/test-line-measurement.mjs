import assert from "node:assert/strict";
import { classifyLineLength, measureGuideOnImageData } from "../src/line-measurement.js";
import { PALM_LINE_GUIDES, pointOnGuide } from "../src/palm-lines.js";

const width = 240;
const height = 240;
const guide = PALM_LINE_GUIDES.find((item) => item.key === "tri_dao");

function syntheticPalm(startT, endT) {
  const data = new Uint8ClampedArray(width * height * 4);
  for (let index = 0; index < data.length; index += 4) {
    data[index] = 220; data[index + 1] = 205; data[index + 2] = 190; data[index + 3] = 255;
  }
  for (let step = 0; step <= 500; step += 1) {
    const t = startT + (endT - startT) * (step / 500);
    const point = pointOnGuide(guide, t, width, height);
    for (let dy = -2; dy <= 2; dy += 1) {
      for (let dx = -2; dx <= 2; dx += 1) {
        if (dx * dx + dy * dy > 4) continue;
        const x = Math.round(point.x + dx);
        const y = Math.round(point.y + dy);
        const index = (y * width + x) * 4;
        data[index] = 72; data[index + 1] = 62; data[index + 2] = 55;
      }
    }
  }
  return { data, width, height };
}

assert.equal(classifyLineLength(0.2), "short");
assert.equal(classifyLineLength(0.55), "medium");
assert.equal(classifyLineLength(0.82), "long");

const shortLine = measureGuideOnImageData(syntheticPalm(0.34, 0.56), guide);
const longLine = measureGuideOnImageData(syntheticPalm(0.06, 0.92), guide);
assert.equal(shortLine.category, "short", JSON.stringify(shortLine));
assert.equal(longLine.category, "long", JSON.stringify(longLine));
assert.ok(longLine.lengthRatio > shortLine.lengthRatio + 0.35);
console.log(`Line measurement valid: short ${Math.round(shortLine.lengthRatio * 100)}%, long ${Math.round(longLine.lengthRatio * 100)}%.`);

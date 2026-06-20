import * as tf from "@tensorflow/tfjs";
import "./styles.css";
import { LINE_META, getLengthReading } from "./readings.js";
import { loadPalmVision, preparePalmImage, renderPalmMap } from "./palm-vision.js";
import { measurePalmLines } from "./line-measurement.js";
import { LENGTH_META } from "./palm-lines.js";
import { buildNumerologyProfile, CORE_NUMBER_READINGS, METRIC_META, NUMBER_MEANINGS, synthesizeProfile } from "./numerology.js";

const $ = (id) => document.getElementById(id);
const BASE = import.meta.env.BASE_URL;
const MAX_FILE_SIZE = 12 * 1024 * 1024;

const state = {
  model: null,
  labels: null,
  vision: null,
  image: null,
  imageUrl: null,
  cameraStream: null,
  modelReady: false,
  visionReady: false,
};

function setStatus(message, kind = "loading") {
  const element = $("appStatus");
  element.className = `app-status ${kind === "loading" ? "" : kind}`;
  element.querySelector("span:last-child").textContent = message;
}

async function initialize() {
  const modelPromise = (async () => {
    await tf.ready();
    const [model, labels] = await Promise.all([
      tf.loadLayersModel(`${BASE}model/model.json`),
      fetch(`${BASE}model/labels.json`).then((response) => {
        if (!response.ok) throw new Error(`Không tải được labels.json (${response.status})`);
        return response.json();
      }),
    ]);
    state.model = model;
    state.labels = labels;
    state.modelReady = true;
  })();

  const visionPromise = loadPalmVision(BASE)
    .then((vision) => {
      state.vision = vision;
      state.visionReady = true;
    })
    .catch((error) => console.warn("MediaPipe is optional and could not be loaded.", error));

  try {
    await modelPromise;
    setStatus("Mô hình phân tích đã sẵn sàng", "ready");
  } catch (error) {
    console.error(error);
    setStatus("Không thể tải model. Hãy chạy ứng dụng qua npm run dev.", "error");
  }

  await visionPromise;
  if (state.modelReady && state.visionReady) {
    setStatus("Mô hình và bộ căn chỉnh bàn tay đã sẵn sàng", "ready");
  }
}

function revokeCurrentUrl() {
  if (state.imageUrl?.startsWith("blob:")) URL.revokeObjectURL(state.imageUrl);
  state.imageUrl = null;
}

async function imageFromBlob(blob) {
  revokeCurrentUrl();
  const url = URL.createObjectURL(blob);
  const image = new Image();
  image.src = url;
  await image.decode();
  state.imageUrl = url;
  return image;
}

async function selectBlob(blob, name = "Lòng bàn tay") {
  if (!blob.type.startsWith("image/")) throw new Error("Vui lòng chọn một tệp hình ảnh.");
  if (blob.size > MAX_FILE_SIZE) throw new Error("Ảnh lớn hơn giới hạn 12 MB.");
  state.image = await imageFromBlob(blob);
  $("previewImage").src = state.imageUrl;
  $("fileName").textContent = name.replace(/\.[^.]+$/, "") || "Lòng bàn tay";
  $("dropZone").classList.add("hidden");
  $("cameraPanel").classList.add("hidden");
  $("previewPanel").classList.remove("hidden");
  setStatus(state.modelReady ? "Ảnh đã sẵn sàng để phân tích" : "Đang chờ mô hình AI…", state.modelReady ? "ready" : "loading");
}

function reportError(error) {
  console.error(error);
  setStatus(error.message || "Đã có lỗi xảy ra. Vui lòng thử lại.", "error");
}

async function handleFile(file) {
  if (!file) return;
  try {
    await selectBlob(file, file.name);
  } catch (error) {
    reportError(error);
  }
}

function resetReading({ scroll = false } = {}) {
  stopCamera();
  revokeCurrentUrl();
  state.image = null;
  $("fileInput").value = "";
  $("previewPanel").classList.add("hidden");
  $("loadingPanel").classList.add("hidden");
  $("resultsSection").classList.add("hidden");
  $("dropZone").classList.remove("hidden");
  setStatus(state.modelReady ? "Mô hình phân tích đã sẵn sàng" : "Đang chuẩn bị mô hình AI…", state.modelReady ? "ready" : "loading");
  if (scroll) $("studio").scrollIntoView({ behavior: "smooth" });
}

async function openCamera() {
  if (!navigator.mediaDevices?.getUserMedia) {
    reportError(new Error("Trình duyệt này không hỗ trợ camera."));
    return;
  }
  try {
    state.cameraStream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: { ideal: "environment" }, width: { ideal: 1280 }, height: { ideal: 1280 } },
      audio: false,
    });
    $("cameraVideo").srcObject = state.cameraStream;
    $("dropZone").classList.add("hidden");
    $("cameraPanel").classList.remove("hidden");
  } catch (error) {
    reportError(new Error("Không thể mở camera. Hãy kiểm tra quyền truy cập của trình duyệt."));
  }
}

function stopCamera() {
  state.cameraStream?.getTracks().forEach((track) => track.stop());
  state.cameraStream = null;
  $("cameraVideo").srcObject = null;
  $("cameraPanel").classList.add("hidden");
}

async function capturePhoto() {
  const video = $("cameraVideo");
  if (!video.videoWidth) return;
  const canvas = document.createElement("canvas");
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  canvas.getContext("2d").drawImage(video, 0, 0);
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.92));
  stopCamera();
  await selectBlob(blob, "Ảnh chụp bàn tay");
}

async function useSample() {
  try {
    const response = await fetch(`${BASE}samples/hand1.jpg`);
    if (!response.ok) throw new Error("Không tải được ảnh mẫu.");
    await selectBlob(await response.blob(), "Ảnh mẫu từ nghiên cứu");
  } catch (error) {
    reportError(error);
  }
}

async function predict(canvas) {
  const tensors = tf.tidy(() => {
    const input = tf.browser.fromPixels(canvas)
      .resizeBilinear([224, 224])
      .toFloat()
      .div(127.5)
      .sub(1)
      .expandDims(0);
    const output = state.model.predict(input);
    return Array.isArray(output) ? output : [output];
  });

  try {
    const lines = state.labels.lines;
    return await Promise.all(lines.map(async (line, index) => {
      const values = Array.from(await tensors[index].data());
      const bestIndex = values.reduce((best, value, current) => value > values[best] ? current : best, 0);
      const cluster = state.labels.classes[line][bestIndex] ?? `cum_${bestIndex}`;
      return { line, cluster, modelConfidence: values[bestIndex] };
    }));
  } finally {
    tensors.forEach((tensor) => tensor.dispose());
  }
}

function showReadings(readings) {
  const list = $("readingList");
  list.replaceChildren();

  readings.forEach((result, index) => {
    const meta = LINE_META[result.line];
    const article = document.createElement("article");
    article.className = "reading-card";
    article.style.animationDelay = `${index * 90}ms`;

    const number = document.createElement("span");
    number.className = "reading-number";
    number.textContent = String(index + 1).padStart(2, "0");

    const content = document.createElement("div");
    const top = document.createElement("div");
    top.className = "reading-top";
    const title = document.createElement("h3");
    title.textContent = `${meta.name} — ${meta.subtitle}`;
    const lengthBadge = document.createElement("span");
    lengthBadge.className = "confidence";
    lengthBadge.textContent = `${LENGTH_META[result.category].label.toUpperCase()} · ${Math.round(result.lengthRatio * 100)}%`;
    top.append(title, lengthBadge);

    const paragraph = document.createElement("p");
    paragraph.textContent = result.reading;
    const measure = document.createElement("p");
    measure.className = "reading-measure";
    measure.textContent = `${LENGTH_META[result.category].description}. Độ rõ phép đo: ${Math.round(result.measurementConfidence * 100)}%.`;
    const bar = document.createElement("div");
    bar.className = "confidence-bar";
    const fill = document.createElement("span");
    bar.append(fill);
    content.append(top, paragraph, measure, bar);
    article.append(number, content);
    list.append(article);
    requestAnimationFrame(() => { fill.style.width = `${Math.round(result.lengthRatio * 100)}%`; });
  });
}

function renderNumerology(profile) {
  $("numerologyName").textContent = `${profile.fullName} · ${String(profile.birthDate.day).padStart(2, "0")}.${String(profile.birthDate.month).padStart(2, "0")}.${profile.birthDate.year}`;
  $("numerologySynthesis").textContent = synthesizeProfile(profile);
  const coreNumber = profile.metrics.lifePath;
  const coreMeaning = NUMBER_MEANINGS[coreNumber];
  const coreReading = CORE_NUMBER_READINGS[coreNumber];
  $("coreNumberValue").textContent = coreNumber;
  $("coreNumberTitle").textContent = coreMeaning.title;
  $("coreNumberOverview").textContent = coreReading.overview;
  $("coreNumberStrengths").textContent = coreReading.strengths;
  $("coreNumberBalance").textContent = coreReading.balance;
  $("coreNumberSuggestion").textContent = coreReading.suggestion;
  const cards = $("numerologyCards");
  cards.replaceChildren();

  Object.entries(profile.metrics).forEach(([key, value], index) => {
    const metric = METRIC_META[key];
    const meaning = NUMBER_MEANINGS[value];
    const article = document.createElement("article");
    article.className = "number-card";
    article.style.animationDelay = `${index * 60}ms`;

    const head = document.createElement("div");
    head.className = "number-card-head";
    const number = document.createElement("strong");
    number.textContent = value;
    const labels = document.createElement("div");
    const title = document.createElement("h4");
    title.textContent = metric.name;
    const archetype = document.createElement("span");
    archetype.textContent = meaning.title;
    labels.append(title, archetype);
    head.append(number, labels);

    const context = document.createElement("p");
    context.className = "metric-context";
    context.textContent = metric.context;
    const keywords = document.createElement("p");
    keywords.className = "number-keywords";
    keywords.textContent = meaning.keywords;
    const description = document.createElement("p");
    description.className = "number-description";
    description.textContent = meaning.text;
    article.append(head, context, keywords, description);
    cards.append(article);
  });

  $("numerologyEmpty").classList.add("hidden");
  $("numerologyResults").classList.remove("hidden");
}

function calculateNumerology(event) {
  event.preventDefault();
  $("numerologyError").textContent = "";
  try {
    const profile = buildNumerologyProfile(
      $("fullNameInput").value,
      $("birthDayInput").value,
      $("birthMonthInput").value,
      $("birthYearInput").value,
    );
    renderNumerology(profile);
    $("numerologyResults").scrollIntoView({ behavior: "smooth", block: "nearest" });
  } catch (error) {
    $("numerologyError").textContent = error.message;
  }
}

function resetNumerology() {
  requestAnimationFrame(() => {
    $("numerologyError").textContent = "";
    $("numerologyResults").classList.add("hidden");
    $("numerologyEmpty").classList.remove("hidden");
  });
}

async function analyze() {
  if (!state.image) return;
  if (!state.modelReady) {
    reportError(new Error("Mô hình AI chưa sẵn sàng. Vui lòng chờ thêm một chút."));
    return;
  }

  const button = $("analyzeButton");
  button.disabled = true;
  $("previewPanel").classList.add("hidden");
  $("loadingPanel").classList.remove("hidden");

  try {
    $("loadingMessage").textContent = state.visionReady ? "Đang căn chỉnh lòng bàn tay…" : "Đang chuẩn hóa hình ảnh…";
    await new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 120)));
    const prepared = preparePalmImage(state.image, state.vision);
    $("loadingMessage").textContent = "Đang dò nét và đo độ dài năm đường chính…";
    const [modelResults, measurements] = await Promise.all([
      predict(prepared.canvas),
      Promise.resolve(measurePalmLines(prepared.canvas)),
    ]);
    const readings = modelResults.map((modelResult) => {
      const measurement = measurements.find((item) => item.line === modelResult.line);
      const measurementConfidence = prepared.landmarksFound ? measurement.confidence : measurement.confidence * 0.65;
      return {
        ...modelResult,
        ...measurement,
        measurementConfidence,
        reading: getLengthReading(modelResult.line, measurement.category),
      };
    });

    renderPalmMap($("resultCanvas"), prepared);
    $("handStatus").textContent = prepared.landmarksFound
      ? `Đã căn chỉnh và đo nét · ${prepared.handedness === "Left" ? "tay trái" : prepared.handedness === "Right" ? "tay phải" : "một bàn tay"}`
      : "Không thấy đủ mốc tay · phép đo trên ảnh gốc có độ tin cậy thấp hơn";
    showReadings(readings);
    $("loadingPanel").classList.add("hidden");
    $("previewPanel").classList.remove("hidden");
    $("resultsSection").classList.remove("hidden");
    $("resultsSection").scrollIntoView({ behavior: "smooth", block: "start" });
    setStatus("Phân tích hoàn tất", "ready");
  } catch (error) {
    $("loadingPanel").classList.add("hidden");
    $("previewPanel").classList.remove("hidden");
    reportError(error);
  } finally {
    button.disabled = false;
  }
}

function bindEvents() {
  $("chooseButton").addEventListener("click", (event) => { event.stopPropagation(); $("fileInput").click(); });
  $("dropZone").addEventListener("click", () => $("fileInput").click());
  $("dropZone").addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") { event.preventDefault(); $("fileInput").click(); }
  });
  $("fileInput").addEventListener("change", (event) => handleFile(event.target.files[0]));
  ["dragenter", "dragover"].forEach((name) => $("dropZone").addEventListener(name, (event) => {
    event.preventDefault();
    $("dropZone").classList.add("dragging");
  }));
  ["dragleave", "drop"].forEach((name) => $("dropZone").addEventListener(name, (event) => {
    event.preventDefault();
    $("dropZone").classList.remove("dragging");
  }));
  $("dropZone").addEventListener("drop", (event) => handleFile(event.dataTransfer.files[0]));
  $("cameraButton").addEventListener("click", (event) => { event.stopPropagation(); openCamera(); });
  $("sampleButton").addEventListener("click", (event) => { event.stopPropagation(); useSample(); });
  $("captureButton").addEventListener("click", capturePhoto);
  $("closeCameraButton").addEventListener("click", () => { stopCamera(); $("dropZone").classList.remove("hidden"); });
  $("resetButton").addEventListener("click", () => resetReading());
  $("newReadingButton").addEventListener("click", () => resetReading({ scroll: true }));
  $("analyzeButton").addEventListener("click", analyze);
  $("numerologyForm").addEventListener("submit", calculateNumerology);
  $("numerologyForm").addEventListener("reset", resetNumerology);
  window.addEventListener("beforeunload", stopCamera);
}

function initializeMotion() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!("IntersectionObserver" in window)) return;
  document.documentElement.classList.add("motion-enabled");
  const elements = document.querySelectorAll([
    ".studio .section-heading",
    ".workspace-card",
    ".results .section-heading",
    ".result-layout",
    ".numerology .section-heading",
    ".numerology-layout",
    ".method > .step-index",
    ".method-grid > h2",
    ".method li",
    "footer > *",
  ].join(","));
  elements.forEach((element, index) => {
    element.classList.add("scroll-reveal");
    element.style.setProperty("--reveal-delay", `${(index % 4) * 70}ms`);
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -7%" });
  elements.forEach((element) => observer.observe(element));
}

function initializeHeroParallax() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!window.matchMedia("(pointer: fine)").matches) return;
  const hero = document.querySelector(".hero");
  const graphic = document.querySelector(".hero-orbit");
  if (!hero || !graphic) return;

  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let frame = null;

  const render = () => {
    currentX += (targetX - currentX) * 0.12;
    currentY += (targetY - currentY) * 0.12;
    graphic.style.setProperty("--pointer-x", `${currentX.toFixed(2)}px`);
    graphic.style.setProperty("--pointer-y", `${currentY.toFixed(2)}px`);
    graphic.style.setProperty("--pointer-rotate", `${(currentX * 0.12).toFixed(2)}deg`);
    if (Math.abs(targetX - currentX) > 0.05 || Math.abs(targetY - currentY) > 0.05) frame = requestAnimationFrame(render);
    else frame = null;
  };

  const requestRender = () => {
    if (frame === null) frame = requestAnimationFrame(render);
  };

  hero.addEventListener("pointermove", (event) => {
    const rect = hero.getBoundingClientRect();
    const normalizedX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const normalizedY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    targetX = Math.max(-1, Math.min(1, normalizedX)) * 24;
    targetY = Math.max(-1, Math.min(1, normalizedY)) * 17;
    requestRender();
  });

  hero.addEventListener("pointerleave", () => {
    targetX = 0;
    targetY = 0;
    requestRender();
  });
}

$("birthYearInput").max = String(new Date().getFullYear());
bindEvents();
initializeMotion();
initializeHeroParallax();
initialize();

import { FilesetResolver, HandLandmarker } from "@mediapipe/tasks-vision";

const SIZE = 640;

export async function loadPalmVision(baseUrl) {
  const wasmRoot = `${baseUrl}mediapipe/wasm`;
  const vision = await FilesetResolver.forVisionTasks(wasmRoot);
  const options = {
    baseOptions: {
      modelAssetPath: `${baseUrl}mediapipe/hand_landmarker.task`,
      delegate: "GPU",
    },
    runningMode: "IMAGE",
    numHands: 1,
    minHandDetectionConfidence: 0.5,
    minHandPresenceConfidence: 0.5,
    minTrackingConfidence: 0.5,
  };

  try {
    return await HandLandmarker.createFromOptions(vision, options);
  } catch (gpuError) {
    console.warn("MediaPipe GPU unavailable; falling back to CPU.", gpuError);
    options.baseOptions.delegate = "CPU";
    return HandLandmarker.createFromOptions(vision, options);
  }
}

function point(landmarks, index, image) {
  return {
    x: landmarks[index].x * image.naturalWidth,
    y: landmarks[index].y * image.naturalHeight,
  };
}

function distance(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function drawContained(ctx, image, size = SIZE) {
  const scale = Math.min(size / image.naturalWidth, size / image.naturalHeight);
  const width = image.naturalWidth * scale;
  const height = image.naturalHeight * scale;
  ctx.drawImage(image, (size - width) / 2, (size - height) / 2, width, height);
}

export function preparePalmImage(image, detector) {
  let result = null;
  try {
    result = detector?.detect(image) ?? null;
  } catch (error) {
    console.warn("Hand landmark detection failed; using the original framing.", error);
  }

  const landmarks = result?.landmarks?.[0];
  const handedness = result?.handednesses?.[0]?.[0]?.categoryName ?? null;
  const canvas = document.createElement("canvas");
  canvas.width = SIZE;
  canvas.height = SIZE;
  const ctx = canvas.getContext("2d", { alpha: false });
  ctx.fillStyle = "#eee6da";
  ctx.fillRect(0, 0, SIZE, SIZE);

  if (!landmarks) {
    drawContained(ctx, image);
    return { canvas, landmarksFound: false, handedness };
  }

  // A browser-friendly affine version of the MediaPipe rectification step used
  // by yeonsumia/palmistry: wrist + MCP landmarks define rotation and scale.
  const wrist = point(landmarks, 0, image);
  const middleMcp = point(landmarks, 9, image);
  const indexMcp = point(landmarks, 5, image);
  const pinkyMcp = point(landmarks, 17, image);
  const palmWidth = Math.max(distance(indexMcp, pinkyMcp), 1);
  const sourceAngle = Math.atan2(middleMcp.y - wrist.y, middleMcp.x - wrist.x);
  const rotation = -Math.PI / 2 - sourceAngle;
  const scale = (SIZE * 0.35) / palmWidth;

  ctx.save();
  ctx.translate(SIZE * 0.5, SIZE * 0.88);
  ctx.rotate(rotation);
  ctx.scale(scale, scale);
  ctx.translate(-wrist.x, -wrist.y);
  ctx.drawImage(image, 0, 0);
  ctx.restore();

  return { canvas, landmarksFound: true, handedness };
}

export function renderPalmMap(target, prepared) {
  const displaySize = 760;
  target.width = displaySize;
  target.height = displaySize;
  const ctx = target.getContext("2d");
  ctx.drawImage(prepared.canvas, 0, 0, displaySize, displaySize);
}

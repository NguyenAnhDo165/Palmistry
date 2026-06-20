export const PALM_LINE_GUIDES = [
  { key: "tam_dao", color: "#d77891", path: [0.28, 0.38, 0.45, 0.32, 0.69, 0.39] },
  { key: "tri_dao", color: "#e0bd69", path: [0.30, 0.46, 0.48, 0.43, 0.72, 0.53] },
  { key: "sinh_dao", color: "#e07960", path: [0.42, 0.39, 0.26, 0.56, 0.40, 0.78] },
  { key: "van_menh", color: "#88b3ac", path: [0.51, 0.78, 0.49, 0.59, 0.53, 0.42] },
  { key: "thai_duong", color: "#d2a94e", path: [0.63, 0.70, 0.63, 0.57, 0.61, 0.45] },
];

export const LENGTH_META = {
  short: { label: "Ngắn", description: "Nét hiện diện trên một phần ngắn của vùng tham chiếu" },
  medium: { label: "Vừa", description: "Nét trải qua phần lớn vùng trung tâm của lòng bàn tay" },
  long: { label: "Dài", description: "Nét kéo dài gần trọn vùng tham chiếu" },
};

export function pointOnGuide(guide, t, width, height) {
  const [x0, y0, cx, cy, x1, y1] = guide.path;
  const u = 1 - t;
  return {
    x: (u * u * x0 + 2 * u * t * cx + t * t * x1) * width,
    y: (u * u * y0 + 2 * u * t * cy + t * t * y1) * height,
  };
}

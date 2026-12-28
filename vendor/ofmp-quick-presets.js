// OFMP e9ff25a5 · MIT (licenses/ofmp.txt)
// engineering-tool.js and geometry/alignment/presets.js
const profiles = [
  ["ramp-tight", "紧凑匝道", 45, 25, 0],
  ["ramp-normal", "一般匝道", 90, 40, 0],
  ["ramp-direct", "直连匝道", 180, 55, 0],
  ["mainline", "普速干线", 1200, 140, 80, 50],
  ["fast-mainline", "快速干线", 2000, 160, 130, 50],
  ["regional", "区域铁路", 600, 60, 50, 50],
  ["local", "山区与地方支线", 180, 40, 20, 10],
  ["industrial", "工业与货场线路", 185, 20, 16, 5],
  ["shinkansen", "新干线式高速铁路", 4000, 250, 200, 100],
  ["highspeed-250", "高速铁路 · 250 km/h", 3500, 480, 200, 100],
  ["highspeed-300", "高速铁路 · 300 km/h", 5000, 540, 240, 100],
  ["highspeed-350", "高速铁路 · 350 km/h", 7000, 670, 280, 100],
  ["metro", "常规地铁", 350, 50, 30, 10],
  ["metro-compact", "紧凑地铁", 250, 45, 25, 10],
  ["metro-fast", "快速地铁", 800, 85, 50, 10],
  ["light-rail", "独立路权轻轨", 100, 25, 15, 5],
  ["street-tram", "街道轻轨", 35, 10, 6, 1],
];

export const defaultQuickPreset = "ramp-normal";
export const quickPresets = new Map(profiles.map(([id, label, radius, length, tangent, step]) =>
  [id, { label, radius, length, tangent, step }]));

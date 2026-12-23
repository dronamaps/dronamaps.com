// Art direction for the 3D world: one entry per landscape (light, palette, labels) and one per
// camera view. Pure data, shared by the renderer and the worker that generates the landscapes.

const dir = (azimuth, elevation) => {
  const a = azimuth * Math.PI / 180, e = elevation * Math.PI / 180;
  return [Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e)];
};

// Colours are linear-light RGB. `ramp` maps the analysis value (elevation, crop health, depth) to colour.
export const CHAPTERS = {
  corridor: {
    sun: dir(9, 4.2), sunCol: [1.0, 0.50, 0.19], zenith: [0.008, 0.028, 0.075], horizon: [0.052, 0.112, 0.205],
    ramp: [[0.02, 0.20, 0.62], [0.06, 0.62, 0.95], [0.80, 0.93, 1.0]],
    rock: [[0.030, 0.042, 0.058], [0.085, 0.088, 0.100]], water: [0.004, 0.018, 0.030],
    flow: [[1.0, 0.86, 0.62], [1.0, 0.13, 0.05]], fog: 0.0050, mist: 0.6, tint: 0.05, flowGain: 1, contour: 2.3, rain: 0, flood: 0, stars: 1, expo: 1.12,
    labels: [['Carriageway', -2, 40, 1], ['Viaduct', 0, 4, 1.5], ['Hill slope', 34, 14, 2], ['Embankment', 14, -24, 1]],
  },
  urban: {
    sun: dir(17, 3.0), sunCol: [1.0, 0.40, 0.24], zenith: [0.010, 0.018, 0.070], horizon: [0.050, 0.066, 0.180],
    ramp: [[0.10, 0.14, 0.70], [0.25, 0.50, 1.0], [1.0, 0.80, 0.62]],
    rock: [[0.026, 0.030, 0.048], [0.060, 0.062, 0.085]], water: [0.006, 0.012, 0.032],
    flow: [[1.0, 0.82, 0.52], [1.0, 0.16, 0.10]], fog: 0.0030, mist: 0.28, tint: 0.05, flowGain: 1.1, contour: 0, rain: 0, flood: 0, stars: 0.6, expo: 1.1,
    labels: [['Building footprint', -22, 14, 1], ['Rooftop', 4, -8, 1], ['Road network', 22, 6, 1], ['Bridge', 34, 62, 7]],
  },
  mining: {
    sun: dir(38, 7), sunCol: [1.0, 0.52, 0.22], zenith: [0.022, 0.028, 0.055], horizon: [0.200, 0.125, 0.100],
    ramp: [[0.05, 0.42, 0.62], [1.0, 0.42, 0.10], [1.0, 0.86, 0.56]],
    rock: [[0.070, 0.048, 0.036], [0.155, 0.098, 0.064]], water: [0.004, 0.050, 0.052],
    flow: [[1.0, 0.90, 0.66], [1.0, 0.34, 0.06]], fog: 0.0040, mist: 0.30, tint: 0.045, flowGain: 1, contour: 1.7, rain: 0, flood: 0, stars: 0.35, expo: 1.05,
    labels: [['Bench', 32, 12, 1], ['Haul road', -22, 18, 1], ['Pit floor', 8, -4, 1], ['Stockpile', -58, 28, 2]],
  },
  agriculture: {
    sun: dir(-30, 8), sunCol: [1.0, 0.66, 0.30], zenith: [0.016, 0.050, 0.085], horizon: [0.180, 0.185, 0.170],
    ramp: [[0.95, 0.13, 0.05], [0.95, 0.66, 0.10], [0.10, 0.85, 0.28]],
    rock: [[0.040, 0.048, 0.026], [0.080, 0.066, 0.038]], water: [0.008, 0.032, 0.036],
    flow: [[0.55, 0.90, 1.0], [0.55, 0.90, 1.0]], fog: 0.0046, mist: 0.6, tint: 0.28, flowGain: 0.12, contour: 0, rain: 0, flood: 0, stars: 0.15, expo: 1.05,
    labels: [['Plant count', -12, 30, 1], ['Crop stress', 26, 20, 1], ['Orchard', 34, -14, 2], ['Canal', 4, 2, 0.5]],
  },
  disaster: {
    sun: dir(16, 5), sunCol: [0.30, 0.38, 0.44], zenith: [0.012, 0.022, 0.036], horizon: [0.052, 0.080, 0.102],
    ramp: [[0.95, 0.16, 0.32], [0.98, 0.62, 0.16], [0.36, 0.78, 0.92]],
    rock: [[0.034, 0.042, 0.044], [0.072, 0.076, 0.080]], water: [0.010, 0.026, 0.034],
    flow: [[1.0, 0.62, 0.16], [1.0, 0.62, 0.16]], fog: 0.0062, mist: 0.6, tint: 0.05, flowGain: 1, contour: 1.8, rain: 1, flood: 1, stars: 0, expo: 1.2,
    labels: [['Inundation extent', 6, 26, 1], ['Evacuation route', 34, 22, 1], ['Affected structures', -20, 12, 2]],
  },
  pipeline: {
    sun: dir(28, 5), sunCol: [1.0, 0.44, 0.34], zenith: [0.016, 0.022, 0.066], horizon: [0.105, 0.088, 0.165],
    ramp: [[0.16, 0.12, 0.62], [0.16, 0.72, 0.86], [1.0, 0.80, 0.68]],
    rock: [[0.060, 0.048, 0.056], [0.125, 0.092, 0.084]], water: [0.005, 0.030, 0.042],
    flow: [[0.25, 0.86, 1.0], [0.25, 0.86, 1.0]], fog: 0.0046, mist: 0.5, tint: 0.05, flowGain: 0.42, contour: 2.4, rain: 0, flood: 0, stars: 0.6, expo: 1.08,
    labels: [['Pipeline alignment', 2, 24, 3.4], ['Utility pole', -14, 4, 8], ['Storage tank', 30, 8, 7]],
  },
};

// target [x, y, z], dist, yaw / pitch in radians, fov in degrees, shift moves the subject off-centre
// (NDC) to leave room for text. `m` overrides values on narrow screens.
const view = (chapter, target, dist, yaw, pitch, shift, extra = {}) => ({ chapter, target, dist, yaw, pitch, fov: 38, shift, ...extra });

export const VIEWS = {
  home: view('corridor', [4, 7, 14], 62, -0.16, 0.25, [0.30, -0.04], { route: [0.26, 0.42], m: { dist: 88, shift: [0, -0.36], fov: 46 } }),
  scale: view('corridor', [0, 2, 0], 134, 0.42, 0.70, [0.12, 0.14], { m: { dist: 170, shift: [0, 0.30] } }),
  highways: view('corridor', [1, 7, 8], 48, 0.62, 0.30, [0.20, 0], { m: { dist: 66, shift: [0, 0.34] } }),
  urban: view('urban', [4, 9, 8], 98, 0.13, 0.15, [0.16, -0.06], { m: { dist: 138, shift: [0, 0.30] } }),
  mining: view('mining', [8, 7, 0], 104, -0.42, 0.56, [0.18, 0.02], { m: { dist: 146, shift: [0, 0.34] } }),
  agriculture: view('agriculture', [10, 1, 8], 74, 0.40, 0.40, [0.18, 0.06], { m: { dist: 100, shift: [0, 0.36] } }),
  disaster: view('disaster', [16, 4, 8], 80, 0.10, 0.36, [0.16, 0.02], { m: { target: [27, 4, 6], dist: 112, shift: [0, 0.34] } }),
  pipeline: view('pipeline', [8, 4, 6], 60, -0.44, 0.215, [0.16, -0.04], { m: { dist: 84, shift: [0, 0.32] } }),
  // Page heroes
  dams: view('corridor', [2, 8, 22], 40, 0.36, 0.20, [0.36, -0.02], { m: { dist: 62, shift: [0, 0.30] } }),
  technology: view('corridor', [0, 0, 0], 15, 0.62, 0.15, [0.43, 0.02], { follow: 1, fov: 34, m: { dist: 19, shift: [0, 0.34] } }),
  'case-studies': view('urban', [4, 8, 0], 92, -0.62, 0.40, [0.26, 0.04], { m: { dist: 130, shift: [0, 0.34] } }),
  about: view('corridor', [0, 4, 0], 112, -0.50, 0.46, [0.26, 0.06], { m: { dist: 150, shift: [0, 0.32] } }),
  careers: view('pipeline', [0, 0, 0], 17, 0.75, 0.16, [0.40, -0.04], { follow: 1, m: { dist: 22, shift: [0, 0.34] } }),
  contact: view('urban', [16, 7, 26], 62, 0.48, 0.13, [0.28, -0.04], { m: { dist: 92, shift: [0, 0.32] } }),
};

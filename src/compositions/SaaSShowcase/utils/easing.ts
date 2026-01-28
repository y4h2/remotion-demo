// Custom easing functions for smooth animations

export const easeOutExpo = (t: number): number => {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
};

export const easeInOutCubic = (t: number): number => {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};

export const easeOutBack = (t: number): number => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

export const easeOutElastic = (t: number): number => {
  const c4 = (2 * Math.PI) / 3;
  return t === 0
    ? 0
    : t === 1
    ? 1
    : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * c4) + 1;
};

export const easeInOutQuart = (t: number): number => {
  return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
};

// Color scheme constants
export const COLORS = {
  primary: "#00D4FF", // Tech blue
  secondary: "#7C3AED", // Purple
  accent: "#10B981", // Green
  highlight: "#F59E0B", // Orange
  backgroundStart: "#0A0A0F",
  backgroundEnd: "#1A1A2E",
  white: "#FFFFFF",
  gray: "#A0AEC0",
} as const;

// Scene timings at 30fps
export const SCENE_CONFIG = {
  fps: 30,
  width: 1920,
  height: 1080,
  scenes: {
    explosion: { start: 0, duration: 90 }, // 3s
    painPoints: { start: 75, duration: 120 }, // 4s, overlaps
    productDemo: { start: 180, duration: 180 }, // 6s
    dataMagic: { start: 345, duration: 150 }, // 5s
    metrics: { start: 480, duration: 120 }, // 4s
    closing: { start: 585, duration: 120 }, // 4s
  },
  totalDuration: 690, // ~23s with overlaps
};

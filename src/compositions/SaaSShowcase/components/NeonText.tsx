import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "../utils/easing";

interface NeonTextProps {
  text: string;
  fontSize?: number;
  delay?: number;
  color?: string;
  glowColor?: string;
}

export const NeonText: React.FC<NeonTextProps> = ({
  text,
  fontSize = 72,
  delay = 0,
  color = COLORS.white,
  glowColor = COLORS.primary,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterProgress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 12, stiffness: 60, mass: 1 },
  });

  const scale = interpolate(enterProgress, [0, 1], [0.8, 1]);
  const opacity = interpolate(enterProgress, [0, 0.5], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Neon flicker effect
  const flickerPhase = (frame - delay) % 120;
  const flickerIntensity =
    flickerPhase < 5 || (flickerPhase > 60 && flickerPhase < 63)
      ? 0.7
      : flickerPhase > 100 && flickerPhase < 102
      ? 0.8
      : 1;

  // Breathing glow
  const glowPhase = ((frame - delay) % 60) / 60;
  const glowIntensity = interpolate(
    Math.sin(glowPhase * Math.PI * 2),
    [-1, 1],
    [0.8, 1.2]
  );

  return (
    <div
      style={{
        transform: `scale(${scale})`,
        opacity: opacity * flickerIntensity,
      }}
    >
      <h1
        style={{
          fontSize,
          fontWeight: 800,
          fontFamily: "system-ui, -apple-system, sans-serif",
          color,
          margin: 0,
          letterSpacing: -2,
          textShadow: `
            0 0 ${10 * glowIntensity}px ${glowColor},
            0 0 ${20 * glowIntensity}px ${glowColor},
            0 0 ${40 * glowIntensity}px ${glowColor},
            0 0 ${80 * glowIntensity}px ${glowColor}
          `,
          WebkitTextStroke: `1px ${glowColor}`,
        }}
      >
        {text}
      </h1>
    </div>
  );
};

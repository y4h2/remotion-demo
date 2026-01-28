import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { COLORS } from "../utils/easing";

interface GlitchTextProps {
  text: string;
  fontSize?: number;
  glitchIntensity?: number;
  color?: string;
  startFrame?: number;
  isActive?: boolean;
}

export const GlitchText: React.FC<GlitchTextProps> = ({
  text,
  fontSize = 48,
  glitchIntensity = 1,
  color = COLORS.white,
  startFrame = 0,
  isActive = true,
}) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;

  if (localFrame < 0) return null;

  // Glitch offset calculations
  const glitchCycle = (localFrame % 30) / 30;
  const isGlitching = isActive && (glitchCycle < 0.1 || (glitchCycle > 0.5 && glitchCycle < 0.55));

  const redOffset = isGlitching ? Math.sin(localFrame * 2) * 3 * glitchIntensity : 0;
  const blueOffset = isGlitching ? Math.cos(localFrame * 2) * 3 * glitchIntensity : 0;

  const opacity = interpolate(localFrame, [0, 10], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "relative",
        fontFamily: "system-ui, -apple-system, sans-serif",
        fontSize,
        fontWeight: 700,
        letterSpacing: 2,
        opacity,
      }}
    >
      {/* Red channel offset */}
      <span
        style={{
          position: "absolute",
          left: redOffset,
          top: 0,
          color: "#FF0040",
          mixBlendMode: "screen",
          opacity: isGlitching ? 0.8 : 0,
        }}
      >
        {text}
      </span>

      {/* Blue channel offset */}
      <span
        style={{
          position: "absolute",
          left: blueOffset,
          top: 0,
          color: "#00D4FF",
          mixBlendMode: "screen",
          opacity: isGlitching ? 0.8 : 0,
        }}
      >
        {text}
      </span>

      {/* Main text */}
      <span
        style={{
          position: "relative",
          color,
          textShadow: isGlitching
            ? `0 0 10px ${COLORS.primary}, 0 0 20px ${COLORS.secondary}`
            : "none",
        }}
      >
        {text}
      </span>

      {/* Scan line overlay */}
      {isActive && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: `repeating-linear-gradient(
              0deg,
              transparent,
              transparent 2px,
              rgba(0, 212, 255, 0.03) 2px,
              rgba(0, 212, 255, 0.03) 4px
            )`,
            pointerEvents: "none",
          }}
        />
      )}
    </div>
  );
};

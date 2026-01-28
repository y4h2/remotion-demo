import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "../utils/easing";

interface SlotNumberProps {
  value: number;
  prefix?: string;
  suffix?: string;
  delay?: number;
  duration?: number;
  fontSize?: number;
  color?: string;
}

export const SlotNumber: React.FC<SlotNumberProps> = ({
  value,
  prefix = "",
  suffix = "",
  delay = 0,
  duration = 60,
  fontSize = 64,
  color = COLORS.white,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterProgress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 15, stiffness: 80, mass: 1 },
  });

  const localFrame = Math.max(0, frame - delay);
  const animationProgress = Math.min(localFrame / duration, 1);

  // Easing for the number animation
  const easedProgress = 1 - Math.pow(1 - animationProgress, 3);

  // Current displayed number
  const displayValue = Math.floor(value * easedProgress);

  // Format number with commas
  const formattedNumber = displayValue.toLocaleString();

  // Slot machine effect - digits "spinning" faster at the end
  const spinIntensity = interpolate(
    animationProgress,
    [0, 0.7, 1],
    [5, 2, 0],
    { extrapolateRight: "clamp" }
  );

  const translateY = interpolate(enterProgress, [0, 1], [50, 0]);
  const opacity = interpolate(enterProgress, [0, 0.3], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Glow effect when reaching final value
  const glowIntensity = interpolate(animationProgress, [0.9, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        display: "flex",
        alignItems: "baseline",
        justifyContent: "center",
        transform: `translateY(${translateY}px)`,
        opacity,
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      {/* Prefix */}
      {prefix && (
        <span
          style={{
            fontSize: fontSize * 0.5,
            color: COLORS.gray,
            marginRight: 8,
          }}
        >
          {prefix}
        </span>
      )}

      {/* Main number */}
      <div
        style={{
          position: "relative",
          display: "flex",
        }}
      >
        {formattedNumber.split("").map((char, i) => {
          // Add random offset during animation for spinning effect
          const charOffset =
            animationProgress < 1
              ? Math.sin(localFrame * 0.5 + i * 2) * spinIntensity
              : 0;

          return (
            <span
              key={i}
              style={{
                fontSize,
                fontWeight: 700,
                color,
                display: "inline-block",
                transform: `translateY(${charOffset}px)`,
                textShadow:
                  glowIntensity > 0
                    ? `0 0 ${20 * glowIntensity}px ${COLORS.primary},
                       0 0 ${40 * glowIntensity}px ${COLORS.secondary}`
                    : "none",
                transition: "transform 0.05s ease",
              }}
            >
              {char}
            </span>
          );
        })}

        {/* Completion flash */}
        {glowIntensity > 0 && (
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              width: "120%",
              height: "120%",
              transform: "translate(-50%, -50%)",
              background: `radial-gradient(ellipse, rgba(0, 212, 255, ${0.3 * glowIntensity}), transparent 70%)`,
              pointerEvents: "none",
            }}
          />
        )}
      </div>

      {/* Suffix */}
      {suffix && (
        <span
          style={{
            fontSize: fontSize * 0.4,
            color: COLORS.accent,
            marginLeft: 8,
            fontWeight: 600,
          }}
        >
          {suffix}
        </span>
      )}
    </div>
  );
};

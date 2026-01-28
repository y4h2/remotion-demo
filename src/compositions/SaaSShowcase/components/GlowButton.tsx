import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "../utils/easing";

interface GlowButtonProps {
  text: string;
  delay?: number;
  width?: number;
  height?: number;
}

export const GlowButton: React.FC<GlowButtonProps> = ({
  text,
  delay = 0,
  width = 280,
  height = 64,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterProgress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 12, stiffness: 60, mass: 1 },
  });

  const scale = interpolate(enterProgress, [0, 1], [0.8, 1]);
  const opacity = interpolate(enterProgress, [0, 0.3], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Breathing glow effect
  const breathPhase = ((frame - delay) % 90) / 90;
  const breathIntensity = interpolate(
    Math.sin(breathPhase * Math.PI * 2),
    [-1, 1],
    [0.6, 1]
  );

  // Shimmer effect position
  const shimmerPosition = ((frame - delay) % 120) / 120;
  const shimmerX = interpolate(shimmerPosition, [0, 1], [-100, width + 100]);

  return (
    <div
      style={{
        position: "relative",
        transform: `scale(${scale})`,
        opacity,
      }}
    >
      {/* Outer glow */}
      <div
        style={{
          position: "absolute",
          top: -20,
          left: -20,
          right: -20,
          bottom: -20,
          borderRadius: height / 2 + 20,
          background: `radial-gradient(ellipse at center,
            rgba(0, 212, 255, ${0.4 * breathIntensity}) 0%,
            rgba(124, 58, 237, ${0.2 * breathIntensity}) 50%,
            transparent 70%)`,
          filter: "blur(20px)",
        }}
      />

      {/* Button container */}
      <div
        style={{
          width,
          height,
          borderRadius: height / 2,
          background: `linear-gradient(135deg,
            rgba(0, 212, 255, 0.9) 0%,
            rgba(124, 58, 237, 0.9) 100%)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
          boxShadow: `
            0 0 ${20 * breathIntensity}px rgba(0, 212, 255, ${0.5 * breathIntensity}),
            0 0 ${40 * breathIntensity}px rgba(124, 58, 237, ${0.3 * breathIntensity}),
            0 4px 15px rgba(0, 0, 0, 0.3)
          `,
          border: "1px solid rgba(255, 255, 255, 0.2)",
        }}
      >
        {/* Inner gradient overlay */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "50%",
            background:
              "linear-gradient(to bottom, rgba(255,255,255,0.2) 0%, transparent 100%)",
            borderRadius: `${height / 2}px ${height / 2}px 0 0`,
          }}
        />

        {/* Shimmer effect */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: shimmerX,
            width: 60,
            height: "100%",
            background:
              "linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)",
            transform: "skewX(-20deg)",
          }}
        />

        {/* Button text */}
        <span
          style={{
            color: COLORS.white,
            fontSize: 20,
            fontWeight: 700,
            fontFamily: "system-ui, -apple-system, sans-serif",
            letterSpacing: 1,
            textShadow: "0 2px 4px rgba(0,0,0,0.2)",
            position: "relative",
            zIndex: 1,
          }}
        >
          {text}
        </span>

        {/* Arrow icon */}
        <svg
          viewBox="0 0 24 24"
          style={{
            width: 20,
            height: 20,
            marginLeft: 12,
            fill: "white",
            position: "relative",
            zIndex: 1,
          }}
        >
          <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
        </svg>
      </div>
    </div>
  );
};

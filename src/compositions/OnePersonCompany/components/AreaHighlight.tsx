import React from "react";
import { interpolate } from "remotion";

interface AreaHighlightProps {
  icon: string;
  title: string;
  subtitle: string;
  color: string;
  progress: number; // 0 to 1 for animation
}

export const AreaHighlight: React.FC<AreaHighlightProps> = ({
  icon,
  title,
  subtitle,
  color,
  progress,
}) => {
  // Animate in and out
  const opacity = interpolate(progress, [0, 0.1, 0.85, 1], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const scale = interpolate(progress, [0, 0.1, 0.85, 1], [0.8, 1, 1, 0.9], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const translateY = interpolate(
    progress,
    [0, 0.1, 0.85, 1],
    [30, 0, 0, -20],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  return (
    <div
      style={{
        position: "absolute",
        bottom: 120,
        left: "50%",
        transform: `translateX(-50%) translateY(${translateY}px) scale(${scale})`,
        opacity,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 16,
        padding: "32px 48px",
        background: `linear-gradient(135deg, ${color}22 0%, ${color}11 100%)`,
        borderRadius: 24,
        border: `2px solid ${color}66`,
        boxShadow: `0 20px 60px rgba(0, 0, 0, 0.4), 0 0 40px ${color}33`,
        backdropFilter: "blur(10px)",
      }}
    >
      {/* Icon with glow */}
      <div
        style={{
          width: 80,
          height: 80,
          borderRadius: "50%",
          background: `linear-gradient(135deg, ${color} 0%, ${color}cc 100%)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: `0 0 40px ${color}66`,
        }}
      >
        <span
          style={{
            fontSize: 44,
            filter: "drop-shadow(0 0 10px rgba(255,255,255,0.5))",
          }}
        >
          {icon}
        </span>
      </div>

      {/* Title */}
      <div
        style={{
          fontSize: 32,
          fontWeight: 700,
          color: "#ffffff",
          textShadow: `0 0 20px ${color}`,
        }}
      >
        {title}
      </div>

      {/* Subtitle */}
      <div
        style={{
          fontSize: 20,
          color: "#a0aec0",
          textAlign: "center",
          maxWidth: 400,
        }}
      >
        {subtitle}
      </div>

      {/* Decorative line */}
      <div
        style={{
          width: interpolate(progress, [0, 0.2, 0.8, 1], [0, 200, 200, 0]),
          height: 3,
          background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
          borderRadius: 2,
        }}
      />
    </div>
  );
};

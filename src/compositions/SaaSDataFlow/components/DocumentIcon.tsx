import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

interface DocumentIconProps {
  type: "excel" | "pdf";
  x: number;
  y: number;
  delay?: number;
  scale?: number;
}

export const DocumentIcon: React.FC<DocumentIconProps> = ({
  type,
  x,
  y,
  delay = 0,
  scale = 1,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterProgress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 12, stiffness: 100, mass: 0.8 },
  });

  const scaleValue = interpolate(enterProgress, [0, 1], [0, scale]);
  const opacity = interpolate(enterProgress, [0, 0.5], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Floating animation
  const floatOffset = Math.sin((frame + delay) * 0.05) * 8;

  // Glow pulse
  const glowIntensity = interpolate(
    Math.sin((frame + delay) * 0.1),
    [-1, 1],
    [0.3, 0.8]
  );

  const colors = {
    excel: {
      primary: "#217346",
      secondary: "#33925D",
      glow: "rgba(33, 115, 70, 0.6)",
      letter: "X",
    },
    pdf: {
      primary: "#FF2116",
      secondary: "#FF5A52",
      glow: "rgba(255, 33, 22, 0.6)",
      letter: "PDF",
    },
  };

  const config = colors[type];

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y + floatOffset,
        transform: `scale(${scaleValue})`,
        opacity,
        transformOrigin: "center center",
      }}
    >
      {/* Glow effect */}
      <div
        style={{
          position: "absolute",
          width: 140,
          height: 180,
          borderRadius: 16,
          background: config.glow,
          filter: `blur(${30 * glowIntensity}px)`,
          transform: "translate(-50%, -50%)",
          left: "50%",
          top: "50%",
        }}
      />

      {/* Document body */}
      <div
        style={{
          width: 120,
          height: 160,
          background: `linear-gradient(135deg, ${config.primary} 0%, ${config.secondary} 100%)`,
          borderRadius: 12,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: `0 20px 40px rgba(0, 0, 0, 0.4), 0 0 ${20 * glowIntensity}px ${config.glow}`,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Folded corner */}
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            width: 30,
            height: 30,
            background: `linear-gradient(135deg, transparent 50%, rgba(255,255,255,0.2) 50%)`,
          }}
        />

        {/* Icon letter */}
        <span
          style={{
            color: "white",
            fontSize: type === "excel" ? 48 : 32,
            fontWeight: 700,
            fontFamily: "system-ui, sans-serif",
            textShadow: "0 2px 4px rgba(0, 0, 0, 0.3)",
          }}
        >
          {config.letter}
        </span>

        {/* Lines representing content */}
        <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 6 }}>
          {[0.8, 0.6, 0.7].map((width, i) => (
            <div
              key={i}
              style={{
                width: 60 * width,
                height: 4,
                background: "rgba(255, 255, 255, 0.4)",
                borderRadius: 2,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

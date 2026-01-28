import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

interface CenterNodeProps {
  scale?: number;
  glowIntensity?: number;
  showLabel?: boolean;
}

export const CenterNode: React.FC<CenterNodeProps> = ({
  scale = 1,
  glowIntensity = 1,
  showLabel = true,
}) => {
  const frame = useCurrentFrame();

  // Pulsing glow effect
  const pulseScale = interpolate(Math.sin(frame * 0.1), [-1, 1], [0.95, 1.05]);

  const glowSize = 20 + Math.sin(frame * 0.15) * 5;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 12,
        transform: `scale(${scale * pulseScale})`,
      }}
    >
      {/* Outer glow ring */}
      <div
        style={{
          position: "relative",
          width: 120,
          height: 120,
        }}
      >
        {/* Glow layers */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 120 + glowSize * 2,
            height: 120 + glowSize * 2,
            borderRadius: "50%",
            background: `radial-gradient(circle, rgba(0, 212, 255, ${0.4 * glowIntensity}) 0%, transparent 70%)`,
            filter: `blur(${10 * glowIntensity}px)`,
          }}
        />

        {/* Main circle */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 100,
            height: 100,
            borderRadius: "50%",
            background: "linear-gradient(135deg, #00d4ff 0%, #0099cc 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: `0 0 ${30 * glowIntensity}px rgba(0, 212, 255, ${0.6 * glowIntensity})`,
            border: "3px solid rgba(255, 255, 255, 0.3)",
          }}
        >
          <span style={{ fontSize: 48 }}>💻</span>
        </div>

        {/* Inner highlight */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 80,
            height: 80,
            borderRadius: "50%",
            background:
              "radial-gradient(ellipse at 30% 30%, rgba(255, 255, 255, 0.3) 0%, transparent 60%)",
            pointerEvents: "none",
          }}
        />
      </div>

      {/* Label */}
      {showLabel && (
        <div
          style={{
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontSize: 24,
              fontWeight: 700,
              color: "#00d4ff",
              textShadow: "0 0 20px rgba(0, 212, 255, 0.5)",
            }}
          >
            代码
          </div>
          <div
            style={{
              fontSize: 16,
              color: "#a0aec0",
              marginTop: 4,
            }}
          >
            只是工具
          </div>
        </div>
      )}
    </div>
  );
};

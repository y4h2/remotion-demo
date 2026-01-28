import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

interface DashboardCardProps {
  x?: number;
  y?: number;
  width: number;
  height: number;
  delay?: number;
  children?: React.ReactNode;
  title?: string;
  relative?: boolean;
}

export const DashboardCard: React.FC<DashboardCardProps> = ({
  x = 0,
  y = 0,
  width,
  height,
  delay = 0,
  children,
  title,
  relative = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterProgress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 12, stiffness: 100, mass: 0.8 },
  });

  const slideY = interpolate(enterProgress, [0, 1], [50, 0]);
  const opacity = interpolate(enterProgress, [0, 0.5], [0, 1], {
    extrapolateRight: "clamp",
  });
  const scale = interpolate(enterProgress, [0, 1], [0.9, 1]);

  return (
    <div
      style={{
        position: relative ? "relative" : "absolute",
        left: relative ? undefined : x,
        top: relative ? undefined : y + slideY,
        width,
        height,
        opacity,
        transform: `scale(${scale}) ${relative ? `translateY(${slideY}px)` : ""}`,
        transformOrigin: "center center",
      }}
    >
      {/* Glass-morphism card */}
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "rgba(255, 255, 255, 0.05)",
          backdropFilter: "blur(10px)",
          borderRadius: 16,
          border: "1px solid rgba(255, 255, 255, 0.1)",
          boxShadow: `
            0 8px 32px rgba(0, 0, 0, 0.3),
            inset 0 1px 0 rgba(255, 255, 255, 0.1)
          `,
          padding: 20,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {title && (
          <div
            style={{
              color: "#A0AEC0",
              fontSize: 14,
              fontWeight: 600,
              fontFamily: "system-ui, sans-serif",
              marginBottom: 16,
              textTransform: "uppercase",
              letterSpacing: 1,
            }}
          >
            {title}
          </div>
        )}
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
          {children}
        </div>
      </div>
    </div>
  );
};

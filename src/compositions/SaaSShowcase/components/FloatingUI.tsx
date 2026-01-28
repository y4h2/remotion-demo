import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "../utils/easing";

interface FloatingUIProps {
  delay?: number;
  scale?: number;
}

export const FloatingUI: React.FC<FloatingUIProps> = ({
  delay = 0,
  scale = 1,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterProgress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 15, stiffness: 60, mass: 1 },
  });

  const translateY = interpolate(enterProgress, [0, 1], [100, 0]);
  const rotateX = interpolate(enterProgress, [0, 1], [45, 15]);
  const opacity = interpolate(enterProgress, [0, 0.3], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Floating animation
  const floatY = Math.sin((frame - delay) * 0.05) * 8;
  const floatRotate = Math.sin((frame - delay) * 0.03) * 1;

  // Cursor position animation
  const cursorProgress = interpolate(
    (frame - delay - 30) % 90,
    [0, 30, 60, 90],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const cursorX = interpolate(cursorProgress, [0, 1], [200, 500]);
  const cursorY = interpolate(cursorProgress, [0, 1], [150, 250]);
  const showClick = cursorProgress > 0.4 && cursorProgress < 0.6;

  // Chart animation
  const chartHeight1 = interpolate(
    (frame - delay) % 60,
    [0, 30, 60],
    [40, 80, 40]
  );
  const chartHeight2 = interpolate(
    (frame - delay + 15) % 60,
    [0, 30, 60],
    [60, 100, 60]
  );
  const chartHeight3 = interpolate(
    (frame - delay + 30) % 60,
    [0, 30, 60],
    [30, 70, 30]
  );

  return (
    <div
      style={{
        width: 800 * scale,
        height: 500 * scale,
        transform: `
          translateY(${translateY + floatY}px)
          perspective(1200px)
          rotateX(${rotateX + floatRotate}deg)
          scale(${scale})
        `,
        opacity,
        transformStyle: "preserve-3d",
      }}
    >
      {/* Main dashboard panel */}
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "linear-gradient(145deg, #1A1F35 0%, #0D1117 100%)",
          borderRadius: 20,
          border: "1px solid rgba(0, 212, 255, 0.3)",
          boxShadow: `
            0 20px 60px rgba(0, 0, 0, 0.5),
            0 0 40px rgba(0, 212, 255, 0.15),
            inset 0 1px 0 rgba(255, 255, 255, 0.1)
          `,
          overflow: "hidden",
          position: "relative",
        }}
      >
        {/* Header */}
        <div
          style={{
            height: 50,
            background: "rgba(0, 212, 255, 0.05)",
            borderBottom: "1px solid rgba(0, 212, 255, 0.2)",
            display: "flex",
            alignItems: "center",
            padding: "0 20px",
            gap: 10,
          }}
        >
          {/* Window controls */}
          {["#FF5F57", "#FFBD2E", "#28CA41"].map((color, i) => (
            <div
              key={i}
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                background: color,
              }}
            />
          ))}
          <div
            style={{
              marginLeft: 20,
              color: COLORS.gray,
              fontSize: 14,
              fontFamily: "system-ui",
            }}
          >
            Dashboard - Analytics
          </div>
        </div>

        {/* Sidebar */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 50,
            width: 180,
            height: "calc(100% - 50px)",
            background: "rgba(0, 0, 0, 0.3)",
            borderRight: "1px solid rgba(0, 212, 255, 0.1)",
            padding: "20px 0",
          }}
        >
          {["Overview", "Analytics", "Reports", "Settings"].map((item, i) => (
            <div
              key={i}
              style={{
                padding: "12px 20px",
                color: i === 1 ? COLORS.primary : COLORS.gray,
                fontSize: 14,
                fontFamily: "system-ui",
                background:
                  i === 1 ? "rgba(0, 212, 255, 0.1)" : "transparent",
                borderLeft: i === 1 ? `3px solid ${COLORS.primary}` : "none",
              }}
            >
              {item}
            </div>
          ))}
        </div>

        {/* Main content area */}
        <div
          style={{
            position: "absolute",
            left: 180,
            top: 50,
            right: 0,
            bottom: 0,
            padding: 25,
          }}
        >
          {/* Stats row */}
          <div
            style={{
              display: "flex",
              gap: 20,
              marginBottom: 25,
            }}
          >
            {[
              { label: "Total Users", value: "24.5K", change: "+12%" },
              { label: "Revenue", value: "$128K", change: "+23%" },
              { label: "Conversion", value: "3.2%", change: "+0.8%" },
            ].map((stat, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  background: "rgba(0, 212, 255, 0.05)",
                  borderRadius: 12,
                  padding: 16,
                  border: "1px solid rgba(0, 212, 255, 0.15)",
                }}
              >
                <div
                  style={{
                    color: COLORS.gray,
                    fontSize: 12,
                    fontFamily: "system-ui",
                    marginBottom: 8,
                  }}
                >
                  {stat.label}
                </div>
                <div
                  style={{
                    color: COLORS.white,
                    fontSize: 24,
                    fontFamily: "system-ui",
                    fontWeight: 700,
                  }}
                >
                  {stat.value}
                </div>
                <div
                  style={{
                    color: COLORS.accent,
                    fontSize: 12,
                    fontFamily: "system-ui",
                    marginTop: 4,
                  }}
                >
                  {stat.change}
                </div>
              </div>
            ))}
          </div>

          {/* Chart area */}
          <div
            style={{
              background: "rgba(0, 0, 0, 0.3)",
              borderRadius: 12,
              padding: 20,
              height: 200,
              border: "1px solid rgba(0, 212, 255, 0.1)",
            }}
          >
            <div
              style={{
                color: COLORS.white,
                fontSize: 14,
                fontFamily: "system-ui",
                marginBottom: 20,
              }}
            >
              Performance Overview
            </div>
            {/* Animated bars */}
            <div
              style={{
                display: "flex",
                alignItems: "flex-end",
                height: 120,
                gap: 30,
                padding: "0 40px",
              }}
            >
              {[chartHeight1, chartHeight2, chartHeight3, 55, 75, 45].map(
                (height, i) => (
                  <div
                    key={i}
                    style={{
                      flex: 1,
                      height: `${height}%`,
                      background:
                        i < 3
                          ? `linear-gradient(180deg, ${COLORS.primary} 0%, ${COLORS.secondary} 100%)`
                          : `linear-gradient(180deg, rgba(0, 212, 255, 0.5) 0%, rgba(124, 58, 237, 0.5) 100%)`,
                      borderRadius: "4px 4px 0 0",
                      transition: "height 0.3s ease",
                    }}
                  />
                )
              )}
            </div>
          </div>
        </div>

        {/* Animated cursor */}
        {frame - delay > 30 && (
          <div
            style={{
              position: "absolute",
              left: cursorX,
              top: cursorY,
              width: 20,
              height: 20,
              zIndex: 100,
            }}
          >
            <svg
              viewBox="0 0 24 24"
              style={{
                width: 20,
                height: 20,
                filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.5))",
              }}
            >
              <path
                d="M5.5 3.21V20.8l6.15-6.15h6.85L5.5 3.21z"
                fill="white"
                stroke="black"
                strokeWidth="1"
              />
            </svg>
            {/* Click effect */}
            {showClick && (
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  width: 30,
                  height: 30,
                  borderRadius: "50%",
                  border: `2px solid ${COLORS.primary}`,
                  transform: "translate(-5px, -5px)",
                  animation: "pulse 0.3s ease-out",
                  opacity: 0.8,
                }}
              />
            )}
          </div>
        )}

        {/* Glow overlay */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: `radial-gradient(
              ellipse at 50% 0%,
              rgba(0, 212, 255, 0.1) 0%,
              transparent 50%
            )`,
            pointerEvents: "none",
          }}
        />
      </div>
    </div>
  );
};

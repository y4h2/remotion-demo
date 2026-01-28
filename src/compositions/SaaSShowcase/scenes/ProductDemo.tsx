import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FloatingUI } from "../components/FloatingUI";
import { COLORS } from "../utils/easing";

export const ProductDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Background grid animation
  const gridOpacity = interpolate(frame, [0, 30], [0, 0.15], {
    extrapolateRight: "clamp",
  });

  // Title animation
  const titleProgress = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 80, mass: 1 },
  });

  const titleY = interpolate(titleProgress, [0, 1], [-50, 0]);
  const titleOpacity = interpolate(titleProgress, [0, 0.5], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Holographic data streams
  const streamParticles = Array.from({ length: 30 }, (_, i) => ({
    x: Math.random() * 1920,
    y: -20 - Math.random() * 200,
    speed: 2 + Math.random() * 3,
    size: 2 + Math.random() * 3,
    delay: i * 5,
  }));

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${COLORS.backgroundStart} 0%, ${COLORS.backgroundEnd} 100%)`,
      }}
    >
      {/* Animated grid background */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          backgroundImage: `
            linear-gradient(rgba(0, 212, 255, ${gridOpacity}) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 212, 255, ${gridOpacity}) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
          transform: `perspective(500px) rotateX(60deg) translateY(${-frame * 2}px)`,
          transformOrigin: "center top",
          opacity: 0.5,
        }}
      />

      {/* Holographic data streams */}
      {streamParticles.map((particle, i) => {
        const y = ((frame * particle.speed + particle.y) % 1200) - 100;
        const opacity = interpolate(frame - particle.delay, [0, 20], [0, 0.6], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: particle.x,
              top: y,
              width: particle.size,
              height: particle.size * 8,
              background: `linear-gradient(to bottom, ${COLORS.primary}, transparent)`,
              borderRadius: particle.size,
              opacity,
              filter: "blur(1px)",
            }}
          />
        );
      })}

      {/* Title */}
      <div
        style={{
          position: "absolute",
          top: 60,
          left: 0,
          right: 0,
          textAlign: "center",
          transform: `translateY(${titleY}px)`,
          opacity: titleOpacity,
        }}
      >
        <h2
          style={{
            fontSize: 36,
            fontWeight: 600,
            fontFamily: "system-ui, -apple-system, sans-serif",
            color: COLORS.white,
            margin: 0,
            letterSpacing: 2,
            textShadow: `0 0 30px ${COLORS.primary}`,
          }}
        >
          POWERFUL ANALYTICS
        </h2>
        <p
          style={{
            fontSize: 18,
            color: COLORS.gray,
            marginTop: 12,
            fontFamily: "system-ui",
          }}
        >
          Real-time insights at your fingertips
        </p>
      </div>

      {/* Floating UI Dashboard */}
      <div
        style={{
          position: "absolute",
          top: "55%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      >
        <FloatingUI delay={20} scale={1.1} />
      </div>

      {/* Side decorative elements */}
      {/* Left data indicator */}
      <div
        style={{
          position: "absolute",
          left: 80,
          top: "50%",
          transform: "translateY(-50%)",
          opacity: interpolate(frame, [40, 60], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        {["LIVE", "SYNC", "AUTO"].map((text, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginBottom: 20,
              opacity: interpolate(frame - 40 - i * 10, [0, 15], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: [COLORS.accent, COLORS.primary, COLORS.secondary][i],
                boxShadow: `0 0 10px ${[COLORS.accent, COLORS.primary, COLORS.secondary][i]}`,
                animation: "pulse 1s infinite",
              }}
            />
            <span
              style={{
                color: COLORS.gray,
                fontSize: 12,
                fontFamily: "monospace",
                letterSpacing: 2,
              }}
            >
              {text}
            </span>
          </div>
        ))}
      </div>

      {/* Right feature tags */}
      <div
        style={{
          position: "absolute",
          right: 80,
          top: "50%",
          transform: "translateY(-50%)",
          opacity: interpolate(frame, [60, 80], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        {["AI-Powered", "Real-time", "Secure"].map((text, i) => (
          <div
            key={i}
            style={{
              background: `rgba(0, 212, 255, 0.1)`,
              border: `1px solid rgba(0, 212, 255, 0.3)`,
              borderRadius: 20,
              padding: "8px 16px",
              marginBottom: 12,
              opacity: interpolate(frame - 60 - i * 10, [0, 15], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              transform: `translateX(${interpolate(frame - 60 - i * 10, [0, 15], [20, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}px)`,
            }}
          >
            <span
              style={{
                color: COLORS.primary,
                fontSize: 13,
                fontFamily: "system-ui",
                fontWeight: 500,
              }}
            >
              {text}
            </span>
          </div>
        ))}
      </div>

      {/* Bottom glow effect */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 200,
          background: `linear-gradient(to top, rgba(0, 212, 255, 0.1), transparent)`,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

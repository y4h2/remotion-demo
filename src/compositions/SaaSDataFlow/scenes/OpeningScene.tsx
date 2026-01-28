import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const OpeningScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title animation
  const titleProgress = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 80, mass: 1 },
  });

  const titleScale = interpolate(titleProgress, [0, 1], [0.5, 1]);
  const titleOpacity = interpolate(titleProgress, [0, 0.5], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Subtitle animation with delay
  const subtitleProgress = spring({
    frame: frame - 15,
    fps,
    config: { damping: 15, stiffness: 100, mass: 0.8 },
  });

  const subtitleY = interpolate(subtitleProgress, [0, 1], [30, 0]);
  const subtitleOpacity = interpolate(subtitleProgress, [0, 0.5], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Decorative particles
  const particles = Array.from({ length: 20 }, (_, i) => ({
    x: 100 + (i % 5) * 400 + Math.sin(i * 1.5) * 100,
    y: 200 + Math.floor(i / 5) * 200 + Math.cos(i * 1.2) * 80,
    size: 4 + (i % 3) * 2,
    delay: i * 3,
    color: i % 2 === 0 ? "#00D4FF" : "#0066FF",
  }));

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #0A0F1C 0%, #1A1F3C 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Background particles */}
      {particles.map((particle, i) => {
        const particleProgress = spring({
          frame: frame - particle.delay,
          fps,
          config: { damping: 20, stiffness: 50 },
        });
        const particleOpacity = interpolate(particleProgress, [0, 1], [0, 0.5]);
        const floatY = Math.sin((frame + particle.delay) * 0.03) * 10;

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: particle.x,
              top: particle.y + floatY,
              width: particle.size,
              height: particle.size,
              borderRadius: "50%",
              background: particle.color,
              opacity: particleOpacity,
              boxShadow: `0 0 ${particle.size * 2}px ${particle.color}`,
            }}
          />
        );
      })}

      {/* Main title */}
      <h1
        style={{
          color: "white",
          fontSize: 80,
          fontWeight: 700,
          fontFamily: "system-ui, sans-serif",
          margin: 0,
          transform: `scale(${titleScale})`,
          opacity: titleOpacity,
          textShadow: "0 0 40px rgba(0, 212, 255, 0.5)",
          letterSpacing: -2,
        }}
      >
        Data Flow Simplified
      </h1>

      {/* Subtitle */}
      <p
        style={{
          color: "#A0AEC0",
          fontSize: 28,
          fontWeight: 400,
          fontFamily: "system-ui, sans-serif",
          margin: 0,
          marginTop: 24,
          transform: `translateY(${subtitleY}px)`,
          opacity: subtitleOpacity,
        }}
      >
        Transform your documents into insights
      </p>

      {/* Decorative line */}
      <div
        style={{
          width: interpolate(titleProgress, [0, 1], [0, 200]),
          height: 3,
          background: "linear-gradient(90deg, #00D4FF, #0066FF)",
          borderRadius: 2,
          marginTop: 40,
          boxShadow: "0 0 20px rgba(0, 212, 255, 0.5)",
        }}
      />
    </AbsoluteFill>
  );
};

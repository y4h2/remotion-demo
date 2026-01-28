import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "../utils/easing";

interface EnergyCoreProps {
  x: number;
  y: number;
  delay?: number;
  size?: number;
}

export const EnergyCore: React.FC<EnergyCoreProps> = ({
  x,
  y,
  delay = 0,
  size = 200,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterProgress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 12, stiffness: 80, mass: 1 },
  });

  const scale = interpolate(enterProgress, [0, 1], [0, 1]);
  const opacity = interpolate(enterProgress, [0, 0.3], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Rotation animations
  const rotation = (frame - delay) * 2;
  const innerRotation = (frame - delay) * -3;

  // Pulsing
  const pulsePhase = ((frame - delay) % 60) / 60;
  const pulseScale = interpolate(pulsePhase, [0, 0.5, 1], [1, 1.1, 1]);

  // Glow intensity
  const glowIntensity = interpolate(
    Math.sin((frame - delay) * 0.1),
    [-1, 1],
    [0.5, 1]
  );

  // Energy flow particles
  const particles = Array.from({ length: 12 }, (_, i) => {
    const angle = (i / 12) * Math.PI * 2 + (frame - delay) * 0.05;
    const radius = size * 0.3 + Math.sin(angle * 3 + frame * 0.1) * 10;
    return {
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius,
      size: 4 + Math.sin(angle * 2) * 2,
    };
  });

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translate(-50%, -50%) scale(${scale * pulseScale})`,
        opacity,
      }}
    >
      {/* Outer glow */}
      <div
        style={{
          position: "absolute",
          width: size * 2,
          height: size * 2,
          borderRadius: "50%",
          background: `radial-gradient(circle,
            rgba(0, 212, 255, ${0.4 * glowIntensity}) 0%,
            rgba(124, 58, 237, ${0.2 * glowIntensity}) 40%,
            transparent 70%)`,
          transform: "translate(-50%, -50%)",
          left: "50%",
          top: "50%",
          filter: "blur(30px)",
        }}
      />

      {/* Outer rings */}
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: size * (1.2 + i * 0.2),
            height: size * (1.2 + i * 0.2),
            border: `2px solid rgba(0, 212, 255, ${0.3 - i * 0.08})`,
            borderRadius: "50%",
            transform: `translate(-50%, -50%) rotate(${rotation + i * 40}deg) rotateX(70deg)`,
            left: "50%",
            top: "50%",
          }}
        />
      ))}

      {/* Inner hexagonal structure */}
      <div
        style={{
          position: "absolute",
          width: size * 0.7,
          height: size * 0.7,
          transform: `translate(-50%, -50%) rotate(${innerRotation}deg)`,
          left: "50%",
          top: "50%",
        }}
      >
        {[0, 60, 120, 180, 240, 300].map((angle, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              width: 3,
              height: size * 0.35,
              background: `linear-gradient(to bottom, ${COLORS.primary}, transparent)`,
              transform: `rotate(${angle}deg) translateY(-50%)`,
              left: "50%",
              top: "50%",
              transformOrigin: "center center",
              boxShadow: `0 0 10px ${COLORS.primary}`,
            }}
          />
        ))}
      </div>

      {/* Energy flow particles */}
      {particles.map((particle, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: particle.size,
            height: particle.size,
            background: i % 2 === 0 ? COLORS.primary : COLORS.secondary,
            borderRadius: "50%",
            left: "50%",
            top: "50%",
            transform: `translate(calc(-50% + ${particle.x}px), calc(-50% + ${particle.y}px))`,
            boxShadow: `0 0 ${particle.size * 2}px ${i % 2 === 0 ? COLORS.primary : COLORS.secondary}`,
          }}
        />
      ))}

      {/* Core orb */}
      <div
        style={{
          position: "absolute",
          width: size * 0.5,
          height: size * 0.5,
          borderRadius: "50%",
          background: `radial-gradient(circle at 30% 30%,
            ${COLORS.primary} 0%,
            ${COLORS.secondary} 50%,
            #1a0a3e 100%)`,
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          boxShadow: `
            0 0 40px rgba(0, 212, 255, ${0.8 * glowIntensity}),
            0 0 80px rgba(124, 58, 237, ${0.5 * glowIntensity}),
            inset 0 0 40px rgba(255, 255, 255, 0.2)
          `,
        }}
      />

      {/* Center icon */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          color: "white",
          fontSize: size * 0.15,
          fontWeight: 700,
          fontFamily: "system-ui",
          textShadow: `0 0 20px ${COLORS.primary}`,
        }}
      >
        AI
      </div>
    </div>
  );
};

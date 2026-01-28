import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "../utils/easing";

interface ParticleData {
  id: number;
  angle: number;
  distance: number;
  size: number;
  color: string;
  speed: number;
  delay: number;
}

export const ParticleExplosion: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const centerX = 960;
  const centerY = 540;

  // Generate particles
  const particles: ParticleData[] = React.useMemo(() => {
    return Array.from({ length: 120 }, (_, i) => ({
      id: i,
      angle: (i / 120) * Math.PI * 2 + Math.random() * 0.5,
      distance: 100 + Math.random() * 600,
      size: 3 + Math.random() * 8,
      color:
        i % 3 === 0
          ? COLORS.primary
          : i % 3 === 1
          ? COLORS.secondary
          : COLORS.accent,
      speed: 0.5 + Math.random() * 1.5,
      delay: Math.random() * 10,
    }));
  }, []);

  // Logo appearance
  const logoProgress = spring({
    frame: frame - 30,
    fps,
    config: { damping: 10, stiffness: 80, mass: 1 },
  });

  const logoScale = interpolate(logoProgress, [0, 1], [0, 1]);
  const logoOpacity = interpolate(logoProgress, [0, 0.5], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Logo rotation
  const logoRotation = interpolate(frame - 30, [0, 60], [0, 360], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Neon ring animations
  const ring1Scale = interpolate(frame, [20, 50], [0, 1.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ring1Opacity = interpolate(frame, [20, 40, 60], [0, 0.8, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const ring2Scale = interpolate(frame, [30, 60], [0, 2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ring2Opacity = interpolate(frame, [30, 50, 70], [0, 0.6, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Initial flash
  const flashOpacity = interpolate(frame, [0, 5, 15], [0, 0.8, 0], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse at center, ${COLORS.backgroundEnd} 0%, ${COLORS.backgroundStart} 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Initial flash */}
      <div
        style={{
          position: "absolute",
          top: centerY,
          left: centerX,
          width: 200,
          height: 200,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${COLORS.white} 0%, ${COLORS.primary} 50%, transparent 70%)`,
          transform: "translate(-50%, -50%)",
          opacity: flashOpacity,
          filter: "blur(30px)",
        }}
      />

      {/* Exploding particles */}
      {particles.map((particle) => {
        const particleProgress = interpolate(
          frame - particle.delay,
          [0, 45 * particle.speed],
          [0, 1],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        );

        const currentDistance = particle.distance * particleProgress;
        const x = centerX + Math.cos(particle.angle) * currentDistance;
        const y = centerY + Math.sin(particle.angle) * currentDistance;

        // Particle fades in then out
        const particleOpacity = interpolate(
          particleProgress,
          [0, 0.1, 0.7, 1],
          [0, 1, 1, 0]
        );

        // Particle size decreases as it moves away
        const currentSize = particle.size * (1 - particleProgress * 0.5);

        return (
          <div
            key={particle.id}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: currentSize,
              height: currentSize,
              borderRadius: "50%",
              background: particle.color,
              transform: "translate(-50%, -50%)",
              opacity: particleOpacity,
              boxShadow: `0 0 ${currentSize * 2}px ${particle.color}`,
            }}
          />
        );
      })}

      {/* Expanding rings */}
      <div
        style={{
          position: "absolute",
          top: centerY,
          left: centerX,
          width: 200,
          height: 200,
          borderRadius: "50%",
          border: `2px solid ${COLORS.primary}`,
          transform: `translate(-50%, -50%) scale(${ring1Scale})`,
          opacity: ring1Opacity,
          boxShadow: `0 0 20px ${COLORS.primary}, inset 0 0 20px ${COLORS.primary}`,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: centerY,
          left: centerX,
          width: 200,
          height: 200,
          borderRadius: "50%",
          border: `2px solid ${COLORS.secondary}`,
          transform: `translate(-50%, -50%) scale(${ring2Scale})`,
          opacity: ring2Opacity,
          boxShadow: `0 0 20px ${COLORS.secondary}, inset 0 0 20px ${COLORS.secondary}`,
        }}
      />

      {/* Logo container */}
      <div
        style={{
          position: "absolute",
          top: centerY,
          left: centerX,
          transform: `translate(-50%, -50%) scale(${logoScale})`,
          opacity: logoOpacity,
        }}
      >
        {/* Logo glow background */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: 300,
            height: 300,
            borderRadius: "50%",
            background: `radial-gradient(circle, rgba(0, 212, 255, 0.3) 0%, transparent 70%)`,
            transform: "translate(-50%, -50%)",
            filter: "blur(40px)",
          }}
        />

        {/* Rotating ring behind logo */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: 180,
            height: 180,
            border: `2px solid rgba(0, 212, 255, 0.5)`,
            borderRadius: "50%",
            transform: `translate(-50%, -50%) rotate(${logoRotation}deg)`,
          }}
        >
          {/* Ring markers */}
          {[0, 90, 180, 270].map((angle, i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                width: 8,
                height: 8,
                background: COLORS.primary,
                borderRadius: "50%",
                top: "50%",
                left: "50%",
                transform: `rotate(${angle}deg) translateY(-90px) translate(-50%, -50%)`,
                boxShadow: `0 0 10px ${COLORS.primary}`,
              }}
            />
          ))}
        </div>

        {/* Main logo */}
        <div
          style={{
            width: 140,
            height: 140,
            borderRadius: "50%",
            background: `linear-gradient(135deg, ${COLORS.primary} 0%, ${COLORS.secondary} 100%)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: `
              0 0 40px rgba(0, 212, 255, 0.6),
              0 0 80px rgba(124, 58, 237, 0.4),
              inset 0 0 30px rgba(255, 255, 255, 0.2)
            `,
            border: "2px solid rgba(255, 255, 255, 0.3)",
          }}
        >
          <span
            style={{
              fontSize: 36,
              fontWeight: 800,
              fontFamily: "system-ui, -apple-system, sans-serif",
              color: COLORS.white,
              textShadow: "0 2px 10px rgba(0,0,0,0.3)",
            }}
          >
            T2X
          </span>
        </div>
      </div>

      {/* Company name */}
      <div
        style={{
          position: "absolute",
          top: centerY + 140,
          left: centerX,
          transform: "translate(-50%, 0)",
          opacity: interpolate(frame, [50, 70], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <h1
          style={{
            fontSize: 64,
            fontWeight: 800,
            fontFamily: "system-ui, -apple-system, sans-serif",
            color: COLORS.white,
            margin: 0,
            letterSpacing: 8,
            textShadow: `
              0 0 20px ${COLORS.primary},
              0 0 40px ${COLORS.secondary}
            `,
          }}
        >
          Thought2X
        </h1>
      </div>
    </AbsoluteFill>
  );
};

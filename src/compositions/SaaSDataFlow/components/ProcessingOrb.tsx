import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

interface ProcessingOrbProps {
  x: number;
  y: number;
  delay?: number;
}

export const ProcessingOrb: React.FC<ProcessingOrbProps> = ({
  x,
  y,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterProgress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 15, stiffness: 80, mass: 1 },
  });

  const scale = interpolate(enterProgress, [0, 1], [0, 1]);
  const opacity = interpolate(enterProgress, [0, 0.3], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Pulsing animation
  const pulsePhase = ((frame - delay) % (fps * 2)) / (fps * 2);
  const pulseScale = interpolate(pulsePhase, [0, 0.5, 1], [1, 1.15, 1]);

  // Rotation for inner elements
  const rotation = (frame - delay) * 1.5;
  const innerRotation = (frame - delay) * -2;

  // Glow intensity
  const glowIntensity = interpolate(
    Math.sin((frame - delay) * 0.15),
    [-1, 1],
    [0.5, 1]
  );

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
          width: 300,
          height: 300,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(0, 212, 255, ${0.4 * glowIntensity}) 0%, transparent 70%)`,
          transform: "translate(-50%, -50%)",
          left: "50%",
          top: "50%",
          filter: "blur(20px)",
        }}
      />

      {/* Orbiting rings */}
      {[0, 60, 120].map((offsetAngle, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: 180 + i * 20,
            height: 180 + i * 20,
            border: `2px solid rgba(0, 212, 255, ${0.3 - i * 0.08})`,
            borderRadius: "50%",
            transform: `translate(-50%, -50%) rotate(${rotation + offsetAngle}deg) rotateX(60deg)`,
            left: "50%",
            top: "50%",
          }}
        />
      ))}

      {/* Inner rotating elements */}
      <div
        style={{
          position: "absolute",
          width: 100,
          height: 100,
          transform: `translate(-50%, -50%) rotate(${innerRotation}deg)`,
          left: "50%",
          top: "50%",
        }}
      >
        {[0, 90, 180, 270].map((angle, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              width: 12,
              height: 12,
              background: i % 2 === 0 ? "#00D4FF" : "#0066FF",
              borderRadius: "50%",
              left: "50%",
              top: "50%",
              transform: `rotate(${angle}deg) translateY(-40px) translate(-50%, -50%)`,
              boxShadow: `0 0 15px ${i % 2 === 0 ? "#00D4FF" : "#0066FF"}`,
            }}
          />
        ))}
      </div>

      {/* Core orb */}
      <div
        style={{
          width: 100,
          height: 100,
          borderRadius: "50%",
          background: `radial-gradient(circle at 30% 30%, #00D4FF 0%, #0066FF 50%, #003380 100%)`,
          boxShadow: `
            0 0 30px rgba(0, 212, 255, ${0.8 * glowIntensity}),
            0 0 60px rgba(0, 102, 255, ${0.6 * glowIntensity}),
            inset 0 0 30px rgba(255, 255, 255, 0.2)
          `,
        }}
      />

      {/* SaaS text */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          color: "white",
          fontSize: 20,
          fontWeight: 700,
          fontFamily: "system-ui, sans-serif",
          textShadow: "0 0 10px rgba(0, 212, 255, 0.8)",
          letterSpacing: 2,
        }}
      >
        SaaS
      </div>
    </div>
  );
};

import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

interface Particle3DProps {
  x: number;
  y: number;
  z: number;
  size: number;
  color: string;
  delay: number;
  explosionProgress: number;
  targetX?: number;
  targetY?: number;
}

export const Particle3D: React.FC<Particle3DProps> = ({
  x,
  y,
  z,
  size,
  color,
  delay,
  explosionProgress,
  targetX = 960,
  targetY = 540,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterProgress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 20, stiffness: 100, mass: 0.8 },
  });

  // Interpolate from center to final position
  const currentX = interpolate(explosionProgress, [0, 1], [targetX, x]);
  const currentY = interpolate(explosionProgress, [0, 1], [targetY, y]);
  const currentZ = interpolate(explosionProgress, [0, 1], [0, z]);

  // 3D perspective effect
  const perspective = 1000;
  const scale3D = perspective / (perspective + currentZ);
  const projectedX = currentX * scale3D;
  const projectedY = currentY * scale3D;

  const opacity = interpolate(enterProgress, [0, 0.3], [0, 0.8], {
    extrapolateRight: "clamp",
  });

  // Glow intensity based on z-depth
  const glowIntensity = interpolate(currentZ, [-500, 500], [1.5, 0.3]);

  return (
    <div
      style={{
        position: "absolute",
        left: projectedX,
        top: projectedY,
        width: size * scale3D,
        height: size * scale3D,
        borderRadius: "50%",
        background: color,
        opacity,
        transform: "translate(-50%, -50%)",
        boxShadow: `0 0 ${size * glowIntensity * 2}px ${color}`,
        filter: `blur(${Math.max(0, currentZ / 500)}px)`,
      }}
    />
  );
};

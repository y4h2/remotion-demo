import React from "react";
import { DataParticle } from "./DataParticle";

interface ParticleStreamProps {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  color: string;
  particleCount?: number;
  duration?: number;
  staggerDelay?: number;
  curveDirection?: "up" | "down";
}

export const ParticleStream: React.FC<ParticleStreamProps> = ({
  startX,
  startY,
  endX,
  endY,
  color,
  particleCount = 15,
  duration = 1.5,
  staggerDelay = 0.1,
  curveDirection = "up",
}) => {
  // Calculate control point for bezier curve
  const midX = (startX + endX) / 2;
  const curveOffset = curveDirection === "up" ? -150 : 150;
  const controlX = midX;
  const controlY = (startY + endY) / 2 + curveOffset;

  const particles = Array.from({ length: particleCount }, (_, i) => {
    // Add some randomness to particle properties
    const randomOffset = (Math.random() - 0.5) * 40;
    const randomSize = 6 + Math.random() * 6;

    return {
      id: i,
      delay: i * staggerDelay,
      controlX: controlX + randomOffset,
      controlY: controlY + randomOffset * 0.5,
      size: randomSize,
    };
  });

  return (
    <>
      {particles.map((particle) => (
        <DataParticle
          key={particle.id}
          startX={startX}
          startY={startY}
          endX={endX}
          endY={endY}
          controlX={particle.controlX}
          controlY={particle.controlY}
          delay={particle.delay}
          duration={duration}
          color={color}
          size={particle.size}
        />
      ))}
    </>
  );
};

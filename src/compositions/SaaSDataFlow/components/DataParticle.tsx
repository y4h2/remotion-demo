import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";

interface DataParticleProps {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  controlX: number;
  controlY: number;
  delay: number;
  duration: number;
  color: string;
  size?: number;
}

export const DataParticle: React.FC<DataParticleProps> = ({
  startX,
  startY,
  endX,
  endY,
  controlX,
  controlY,
  delay,
  duration,
  color,
  size = 8,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const delayFrames = Math.floor(delay * fps);
  const durationFrames = Math.floor(duration * fps);
  const adjustedFrame = frame - delayFrames;

  if (adjustedFrame < 0 || adjustedFrame > durationFrames) {
    return null;
  }

  const progress = adjustedFrame / durationFrames;

  // Quadratic bezier curve
  const t = progress;
  const x =
    (1 - t) * (1 - t) * startX + 2 * (1 - t) * t * controlX + t * t * endX;
  const y =
    (1 - t) * (1 - t) * startY + 2 * (1 - t) * t * controlY + t * t * endY;

  // Fade in and out
  const opacity = interpolate(progress, [0, 0.1, 0.9, 1], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Scale effect at end
  const scale = interpolate(progress, [0.8, 1], [1, 0.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Trail effect using multiple smaller particles
  const trailPositions = [0, 0.03, 0.06, 0.09].map((offset) => {
    const trailT = Math.max(0, t - offset);
    return {
      x:
        (1 - trailT) * (1 - trailT) * startX +
        2 * (1 - trailT) * trailT * controlX +
        trailT * trailT * endX,
      y:
        (1 - trailT) * (1 - trailT) * startY +
        2 * (1 - trailT) * trailT * controlY +
        trailT * trailT * endY,
      opacity: 1 - offset * 10,
      scale: 1 - offset * 5,
    };
  });

  return (
    <>
      {/* Trail */}
      {trailPositions.slice(1).map((pos, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: pos.x,
            top: pos.y,
            width: size * pos.scale,
            height: size * pos.scale,
            borderRadius: "50%",
            background: color,
            opacity: opacity * pos.opacity * 0.5,
            transform: "translate(-50%, -50%)",
            filter: "blur(2px)",
          }}
        />
      ))}

      {/* Main particle */}
      <div
        style={{
          position: "absolute",
          left: x,
          top: y,
          width: size * scale,
          height: size * scale,
          borderRadius: "50%",
          background: color,
          opacity,
          transform: "translate(-50%, -50%)",
          boxShadow: `0 0 ${size * 2}px ${color}, 0 0 ${size * 4}px ${color}`,
        }}
      />
    </>
  );
};

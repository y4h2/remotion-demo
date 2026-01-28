import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { DocumentIcon } from "../components/DocumentIcon";
import { ParticleStream } from "../components/ParticleStream";
import { ProcessingOrb } from "../components/ProcessingOrb";

export const DataFlowScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const centerX = width / 2;
  const centerY = height / 2;

  // Document positions (stationary in this scene)
  const documents = [
    { type: "excel" as const, x: 200, y: centerY - 50, scale: 0.9 },
    { type: "pdf" as const, x: width - 320, y: centerY - 50, scale: 0.9 },
    { type: "excel" as const, x: 280, y: centerY + 150, scale: 0.7 },
    { type: "pdf" as const, x: width - 400, y: centerY + 150, scale: 0.7 },
  ];

  // Particle streams from documents to center
  const streams = [
    { startX: 320, startY: centerY - 30, color: "#217346", curveDirection: "up" as const },
    { startX: width - 200, startY: centerY - 30, color: "#FF2116", curveDirection: "up" as const },
    { startX: 350, startY: centerY + 170, color: "#217346", curveDirection: "down" as const },
    { startX: width - 280, startY: centerY + 170, color: "#FF2116", curveDirection: "down" as const },
  ];

  // Orb visibility - appears after particles start flowing
  const orbDelay = 20;

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #0A0F1C 0%, #1A1F3C 100%)",
      }}
    >
      {/* Background ambient glow */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          background: `radial-gradient(circle at 50% 50%, rgba(0, 212, 255, ${0.15 * interpolate(frame, [0, 60], [0, 1], { extrapolateRight: "clamp" })}) 0%, transparent 50%)`,
        }}
      />

      {/* Section title */}
      <div
        style={{
          position: "absolute",
          top: 80,
          width: "100%",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            color: "#A0AEC0",
            fontSize: 24,
            fontWeight: 500,
            fontFamily: "system-ui, sans-serif",
            margin: 0,
            textTransform: "uppercase",
            letterSpacing: 4,
            opacity: interpolate(frame, [0, 20], [0, 1], {
              extrapolateRight: "clamp",
            }),
          }}
        >
          Data Flows Into Your System
        </h2>
      </div>

      {/* Static documents */}
      {documents.map((doc, i) => (
        <DocumentIcon
          key={i}
          type={doc.type}
          x={doc.x}
          y={doc.y}
          delay={0}
          scale={doc.scale}
        />
      ))}

      {/* Particle streams */}
      {streams.map((stream, i) => (
        <ParticleStream
          key={i}
          startX={stream.startX}
          startY={stream.startY}
          endX={centerX}
          endY={centerY}
          color={stream.color}
          particleCount={20}
          duration={2}
          staggerDelay={0.15}
          curveDirection={stream.curveDirection}
        />
      ))}

      {/* Processing orb in center */}
      <ProcessingOrb x={centerX} y={centerY} delay={orbDelay} />

      {/* Flow indicators */}
      <div
        style={{
          position: "absolute",
          bottom: 100,
          width: "100%",
          textAlign: "center",
          opacity: interpolate(frame, [40, 70], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <p
          style={{
            color: "#00D4FF",
            fontSize: 18,
            fontFamily: "system-ui, sans-serif",
            margin: 0,
            textShadow: "0 0 20px rgba(0, 212, 255, 0.5)",
          }}
        >
          Seamless data integration
        </p>
      </div>
    </AbsoluteFill>
  );
};

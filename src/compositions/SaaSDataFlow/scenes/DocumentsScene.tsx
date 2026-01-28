import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { DocumentIcon } from "../components/DocumentIcon";

export const DocumentsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Background gradient animation
  const gradientProgress = interpolate(frame, [0, fps * 2], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Document positions - entering from sides
  const documents = [
    {
      type: "excel" as const,
      startX: -150,
      endX: width / 2 - 200,
      y: height / 2 - 80,
      delay: 0,
    },
    {
      type: "pdf" as const,
      startX: width + 150,
      endX: width / 2 + 80,
      y: height / 2 - 80,
      delay: 10,
    },
    {
      type: "excel" as const,
      startX: -150,
      endX: width / 2 - 320,
      y: height / 2 + 100,
      delay: 20,
      scale: 0.8,
    },
    {
      type: "pdf" as const,
      startX: width + 150,
      endX: width / 2 + 200,
      y: height / 2 + 100,
      delay: 25,
      scale: 0.8,
    },
  ];

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #0A0F1C 0%, #1A1F3C 100%)",
      }}
    >
      {/* Animated background glow */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          background: `radial-gradient(circle at 30% 50%, rgba(33, 115, 70, ${0.1 * gradientProgress}) 0%, transparent 40%),
                       radial-gradient(circle at 70% 50%, rgba(255, 33, 22, ${0.1 * gradientProgress}) 0%, transparent 40%)`,
        }}
      />

      {/* Section title */}
      <div
        style={{
          position: "absolute",
          top: 100,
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
            opacity: interpolate(frame, [10, 30], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          Your Data Sources
        </h2>
      </div>

      {/* Document icons */}
      {documents.map((doc, i) => {
        const slideProgress = interpolate(
          frame - doc.delay,
          [0, 30],
          [0, 1],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        );
        const currentX = interpolate(slideProgress, [0, 1], [doc.startX, doc.endX]);

        return (
          <DocumentIcon
            key={i}
            type={doc.type}
            x={currentX}
            y={doc.y}
            delay={doc.delay}
            scale={doc.scale || 1}
          />
        );
      })}

      {/* Connecting hint */}
      <div
        style={{
          position: "absolute",
          bottom: 120,
          width: "100%",
          textAlign: "center",
          opacity: interpolate(frame, [60, 90], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <p
          style={{
            color: "#A0AEC0",
            fontSize: 20,
            fontFamily: "system-ui, sans-serif",
            margin: 0,
          }}
        >
          Excel spreadsheets • PDF reports • And more...
        </p>
      </div>
    </AbsoluteFill>
  );
};

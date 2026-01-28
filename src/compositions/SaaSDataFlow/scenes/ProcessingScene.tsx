import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ProcessingOrb } from "../components/ProcessingOrb";

export const ProcessingScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const centerX = width / 2;
  const centerY = height / 2;

  // Processing steps that appear
  const steps = [
    { label: "Parsing", icon: "📄", delay: 10 },
    { label: "Validating", icon: "✓", delay: 25 },
    { label: "Transforming", icon: "⚡", delay: 40 },
    { label: "Enriching", icon: "✨", delay: 55 },
  ];

  // Data points orbiting
  const dataPoints = Array.from({ length: 8 }, (_, i) => ({
    angle: (i * 360) / 8,
    radius: 200,
    delay: i * 5,
    color: i % 2 === 0 ? "#00D4FF" : "#0066FF",
  }));

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #0A0F1C 0%, #1A1F3C 100%)",
      }}
    >
      {/* Pulsing background */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          background: `radial-gradient(circle at 50% 50%, rgba(0, 212, 255, ${0.1 + 0.05 * Math.sin(frame * 0.1)}) 0%, transparent 60%)`,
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
          Intelligent Processing
        </h2>
      </div>

      {/* Orbiting data points */}
      {dataPoints.map((point, i) => {
        const orbitProgress = spring({
          frame: frame - point.delay,
          fps,
          config: { damping: 20, stiffness: 50 },
        });

        const currentAngle = point.angle + frame * 0.8;
        const rad = (currentAngle * Math.PI) / 180;
        const x = centerX + Math.cos(rad) * point.radius * orbitProgress;
        const y = centerY + Math.sin(rad) * point.radius * 0.4 * orbitProgress;

        const opacity = interpolate(orbitProgress, [0, 1], [0, 0.8]);
        const scale = interpolate(Math.sin(rad), [-1, 1], [0.6, 1]);

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: 16 * scale,
              height: 16 * scale,
              borderRadius: "50%",
              background: point.color,
              opacity,
              transform: "translate(-50%, -50%)",
              boxShadow: `0 0 20px ${point.color}`,
              zIndex: Math.sin(rad) > 0 ? 10 : 1,
            }}
          />
        );
      })}

      {/* Central orb */}
      <ProcessingOrb x={centerX} y={centerY} delay={0} />

      {/* Processing steps */}
      <div
        style={{
          position: "absolute",
          bottom: 150,
          width: "100%",
          display: "flex",
          justifyContent: "center",
          gap: 60,
        }}
      >
        {steps.map((step, i) => {
          const stepProgress = spring({
            frame: frame - step.delay,
            fps,
            config: { damping: 12, stiffness: 100 },
          });

          const scale = interpolate(stepProgress, [0, 1], [0, 1]);
          const opacity = interpolate(stepProgress, [0, 0.5], [0, 1], {
            extrapolateRight: "clamp",
          });

          // Completion indicator
          const isComplete = frame > step.delay + 30;
          const completionOpacity = interpolate(
            frame - step.delay - 30,
            [0, 15],
            [0, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          );

          return (
            <div
              key={i}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 12,
                transform: `scale(${scale})`,
                opacity,
              }}
            >
              <div
                style={{
                  width: 60,
                  height: 60,
                  borderRadius: "50%",
                  background: isComplete
                    ? `rgba(0, 212, 255, ${0.2 + 0.1 * completionOpacity})`
                    : "rgba(255, 255, 255, 0.1)",
                  border: `2px solid ${isComplete ? "#00D4FF" : "rgba(255, 255, 255, 0.2)"}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 24,
                  transition: "all 0.3s ease",
                  boxShadow: isComplete ? "0 0 20px rgba(0, 212, 255, 0.4)" : "none",
                }}
              >
                {step.icon}
              </div>
              <span
                style={{
                  color: isComplete ? "#00D4FF" : "#A0AEC0",
                  fontSize: 14,
                  fontWeight: 500,
                  fontFamily: "system-ui, sans-serif",
                }}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { EnergyCore } from "../components/EnergyCore";
import { COLORS } from "../utils/easing";

// Document icon component
const DocumentIcon: React.FC<{
  type: "excel" | "pdf" | "csv";
  x: number;
  y: number;
  delay: number;
  targetX: number;
  progress: number;
}> = ({ type, x, y, delay, targetX, progress }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterProgress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 12, stiffness: 100, mass: 0.8 },
  });

  const colors = {
    excel: { bg: "#217346", text: "XLS" },
    pdf: { bg: "#E53935", text: "PDF" },
    csv: { bg: "#43A047", text: "CSV" },
  };

  // Move towards center when progress > 0
  const currentX = interpolate(progress, [0, 1], [x, targetX]);
  const scale = interpolate(progress, [0.8, 1], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const opacity = interpolate(enterProgress, [0, 0.3], [0, 1], {
    extrapolateRight: "clamp",
  });

  const float = Math.sin((frame - delay) * 0.1) * 5;

  return (
    <div
      style={{
        position: "absolute",
        left: currentX,
        top: y + float,
        transform: `translate(-50%, -50%) scale(${scale * enterProgress})`,
        opacity,
      }}
    >
      <div
        style={{
          width: 70,
          height: 90,
          background: `linear-gradient(145deg, ${colors[type].bg} 0%, ${colors[type].bg}dd 100%)`,
          borderRadius: 8,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: `
            0 10px 30px rgba(0, 0, 0, 0.3),
            0 0 20px ${colors[type].bg}66
          `,
          border: "1px solid rgba(255, 255, 255, 0.2)",
        }}
      >
        {/* Fold corner */}
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            width: 0,
            height: 0,
            borderStyle: "solid",
            borderWidth: "0 18px 18px 0",
            borderColor: `transparent ${COLORS.backgroundEnd} transparent transparent`,
          }}
        />
        <span
          style={{
            color: "white",
            fontSize: 16,
            fontWeight: 700,
            fontFamily: "system-ui",
          }}
        >
          {colors[type].text}
        </span>
      </div>
    </div>
  );
};

// Output chart component
const OutputChart: React.FC<{
  type: "bar" | "pie" | "number";
  x: number;
  y: number;
  delay: number;
  sourceX: number;
  progress: number;
}> = ({ type, x, y, delay, sourceX, progress }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterProgress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 12, stiffness: 100, mass: 0.8 },
  });

  // Move from center when progress > 0
  const currentX = interpolate(progress, [0, 1], [sourceX, x]);
  const scale = interpolate(progress, [0, 0.3], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const opacity = interpolate(enterProgress, [0, 0.3], [0, 1], {
    extrapolateRight: "clamp",
  });

  const float = Math.sin((frame - delay) * 0.08 + 1) * 5;

  const renderContent = () => {
    switch (type) {
      case "bar":
        return (
          <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 50 }}>
            {[60, 80, 45, 90, 70].map((h, i) => (
              <div
                key={i}
                style={{
                  width: 10,
                  height: `${h}%`,
                  background: `linear-gradient(to top, ${COLORS.primary}, ${COLORS.secondary})`,
                  borderRadius: 2,
                }}
              />
            ))}
          </div>
        );
      case "pie":
        return (
          <div
            style={{
              width: 50,
              height: 50,
              borderRadius: "50%",
              background: `conic-gradient(
                ${COLORS.primary} 0deg 120deg,
                ${COLORS.secondary} 120deg 220deg,
                ${COLORS.accent} 220deg 360deg
              )`,
              boxShadow: `0 0 10px ${COLORS.primary}44`,
            }}
          />
        );
      case "number":
        return (
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                fontSize: 28,
                fontWeight: 800,
                color: COLORS.accent,
                fontFamily: "system-ui",
              }}
            >
              +127%
            </div>
            <div
              style={{
                fontSize: 10,
                color: COLORS.gray,
                fontFamily: "system-ui",
              }}
            >
              Growth
            </div>
          </div>
        );
    }
  };

  return (
    <div
      style={{
        position: "absolute",
        left: currentX,
        top: y + float,
        transform: `translate(-50%, -50%) scale(${scale * enterProgress})`,
        opacity,
      }}
    >
      <div
        style={{
          width: 100,
          height: 80,
          background: "rgba(26, 31, 53, 0.9)",
          borderRadius: 12,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: `
            0 10px 30px rgba(0, 0, 0, 0.3),
            0 0 20px ${COLORS.primary}33
          `,
          border: `1px solid ${COLORS.primary}44`,
        }}
      >
        {renderContent()}
      </div>
    </div>
  );
};

export const DataMagic: React.FC = () => {
  const frame = useCurrentFrame();

  const centerX = 960;
  const centerY = 540;

  // Animation phases
  const inputPhase = interpolate(frame, [0, 60], [0, 1], {
    extrapolateRight: "clamp",
  });

  const processPhase = interpolate(frame, [60, 100], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const outputPhase = interpolate(frame, [90, 140], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Title animation
  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Flow particles
  const flowParticles = Array.from({ length: 15 }, (_, i) => {
    const progress = ((frame * 3 + i * 8) % 100) / 100;
    const x = interpolate(progress, [0, 0.5, 1], [300, centerX, 1620]);
    const y = centerY + Math.sin(progress * Math.PI * 2) * 30;
    const opacity = interpolate(progress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);

    return { x, y, opacity, size: 4 + (i % 3) * 2 };
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${COLORS.backgroundStart} 0%, ${COLORS.backgroundEnd} 100%)`,
      }}
    >
      {/* Title */}
      <div
        style={{
          position: "absolute",
          top: 80,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: titleOpacity,
        }}
      >
        <h2
          style={{
            fontSize: 42,
            fontWeight: 700,
            fontFamily: "system-ui",
            color: COLORS.white,
            margin: 0,
            textShadow: `0 0 30px ${COLORS.primary}`,
          }}
        >
          Data Transformation
        </h2>
        <p
          style={{
            fontSize: 18,
            color: COLORS.gray,
            marginTop: 12,
            fontFamily: "system-ui",
          }}
        >
          Input raw data, get actionable insights
        </p>
      </div>

      {/* Flow line */}
      <div
        style={{
          position: "absolute",
          top: centerY,
          left: 250,
          width: 1420,
          height: 2,
          background: `linear-gradient(90deg,
            transparent 0%,
            ${COLORS.primary}44 20%,
            ${COLORS.primary} 50%,
            ${COLORS.secondary}44 80%,
            transparent 100%)`,
          transform: "translateY(-50%)",
        }}
      />

      {/* Flow particles */}
      {frame > 30 &&
        flowParticles.map((particle, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: particle.x,
              top: particle.y,
              width: particle.size,
              height: particle.size,
              borderRadius: "50%",
              background: i % 2 === 0 ? COLORS.primary : COLORS.secondary,
              opacity: particle.opacity * 0.8,
              transform: "translate(-50%, -50%)",
              boxShadow: `0 0 ${particle.size * 2}px ${i % 2 === 0 ? COLORS.primary : COLORS.secondary}`,
            }}
          />
        ))}

      {/* Input documents */}
      <DocumentIcon
        type="excel"
        x={250}
        y={400}
        delay={5}
        targetX={centerX - 100}
        progress={inputPhase}
      />
      <DocumentIcon
        type="pdf"
        x={200}
        y={540}
        delay={10}
        targetX={centerX}
        progress={inputPhase}
      />
      <DocumentIcon
        type="csv"
        x={250}
        y={680}
        delay={15}
        targetX={centerX + 100}
        progress={inputPhase}
      />

      {/* Input label */}
      <div
        style={{
          position: "absolute",
          left: 200,
          bottom: 180,
          opacity: interpolate(frame, [10, 30], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <span
          style={{
            fontSize: 14,
            color: COLORS.gray,
            fontFamily: "monospace",
            letterSpacing: 2,
          }}
        >
          INPUT
        </span>
      </div>

      {/* Energy Core */}
      <EnergyCore x={centerX} y={centerY} delay={20} size={180} />

      {/* Output charts */}
      <OutputChart
        type="bar"
        x={1670}
        y={400}
        delay={80}
        sourceX={centerX + 100}
        progress={outputPhase}
      />
      <OutputChart
        type="pie"
        x={1720}
        y={540}
        delay={85}
        sourceX={centerX}
        progress={outputPhase}
      />
      <OutputChart
        type="number"
        x={1670}
        y={680}
        delay={90}
        sourceX={centerX - 100}
        progress={outputPhase}
      />

      {/* Output label */}
      <div
        style={{
          position: "absolute",
          right: 180,
          bottom: 180,
          opacity: interpolate(frame, [100, 120], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <span
          style={{
            fontSize: 14,
            color: COLORS.gray,
            fontFamily: "monospace",
            letterSpacing: 2,
          }}
        >
          INSIGHTS
        </span>
      </div>

      {/* Processing indicator */}
      {processPhase > 0 && processPhase < 1 && (
        <div
          style={{
            position: "absolute",
            top: centerY + 150,
            left: centerX,
            transform: "translate(-50%, 0)",
            opacity: interpolate(processPhase, [0, 0.2, 0.8, 1], [0, 1, 1, 0]),
          }}
        >
          <span
            style={{
              fontSize: 14,
              color: COLORS.primary,
              fontFamily: "monospace",
              letterSpacing: 2,
            }}
          >
            PROCESSING...
          </span>
        </div>
      )}
    </AbsoluteFill>
  );
};

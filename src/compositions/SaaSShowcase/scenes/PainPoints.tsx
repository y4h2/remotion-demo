import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { GlitchText } from "../components/GlitchText";
import { COLORS } from "../utils/easing";

// Old way icon component with glitch and dissolve effect
const OldWayIcon: React.FC<{
  type: "excel" | "email" | "folder";
  x: number;
  y: number;
  delay: number;
  dissolveStart: number;
}> = ({ type, x, y, delay, dissolveStart }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterProgress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 15, stiffness: 100, mass: 0.8 },
  });

  // Floating chaotic movement
  const floatX = Math.sin((frame - delay) * 0.05 + delay) * 20;
  const floatY = Math.cos((frame - delay) * 0.07 + delay * 0.5) * 15;
  const rotate = Math.sin((frame - delay) * 0.03) * 10;

  // Dissolve effect
  const dissolveProgress = interpolate(
    frame,
    [dissolveStart, dissolveStart + 30],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Glitch effect
  const glitchActive = frame > dissolveStart - 15 && frame < dissolveStart + 15;
  const glitchOffset = glitchActive ? Math.sin(frame * 5) * 5 : 0;

  const opacity = interpolate(enterProgress, [0, 0.3], [0, 1], {
    extrapolateRight: "clamp",
  });

  const scale = interpolate(dissolveProgress, [0, 1], [1, 0]);

  // Generate dissolve particles
  const particles = dissolveProgress > 0 ? Array.from({ length: 20 }, (_, i) => ({
    angle: (i / 20) * Math.PI * 2,
    distance: dissolveProgress * 100 * (0.5 + Math.random()),
    size: 3 + Math.random() * 4,
    opacity: 1 - dissolveProgress,
  })) : [];

  const icons = {
    excel: (
      <svg viewBox="0 0 48 48" width="60" height="60">
        <rect x="8" y="4" width="32" height="40" rx="2" fill="#217346" />
        <text x="24" y="32" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">
          XLS
        </text>
      </svg>
    ),
    email: (
      <svg viewBox="0 0 48 48" width="60" height="60">
        <rect x="4" y="10" width="40" height="28" rx="2" fill="#4A90D9" />
        <path d="M4 12 L24 26 L44 12" stroke="white" strokeWidth="2" fill="none" />
      </svg>
    ),
    folder: (
      <svg viewBox="0 0 48 48" width="60" height="60">
        <path d="M4 14 L4 40 L44 40 L44 14 L24 14 L20 8 L4 8 Z" fill="#FFB74D" />
      </svg>
    ),
  };

  return (
    <div
      style={{
        position: "absolute",
        left: x + floatX + glitchOffset,
        top: y + floatY,
        transform: `translate(-50%, -50%) rotate(${rotate}deg) scale(${scale * enterProgress})`,
        opacity: opacity * (1 - dissolveProgress * 0.5),
      }}
    >
      {/* Glitch duplicates */}
      {glitchActive && (
        <>
          <div
            style={{
              position: "absolute",
              left: -3,
              opacity: 0.5,
              filter: "hue-rotate(90deg)",
            }}
          >
            {icons[type]}
          </div>
          <div
            style={{
              position: "absolute",
              left: 3,
              opacity: 0.5,
              filter: "hue-rotate(-90deg)",
            }}
          >
            {icons[type]}
          </div>
        </>
      )}

      {/* Main icon */}
      {icons[type]}

      {/* Dissolve particles */}
      {particles.map((p, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: p.size,
            height: p.size,
            background: type === "excel" ? "#217346" : type === "email" ? "#4A90D9" : "#FFB74D",
            borderRadius: "50%",
            transform: `translate(
              calc(-50% + ${Math.cos(p.angle) * p.distance}px),
              calc(-50% + ${Math.sin(p.angle) * p.distance}px)
            )`,
            opacity: p.opacity,
          }}
        />
      ))}
    </div>
  );
};

export const PainPoints: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Background noise/static effect
  const noiseOpacity = interpolate(
    Math.sin(frame * 0.5),
    [-1, 1],
    [0.02, 0.05]
  );

  // Text reveal timing
  const textRevealStart = 60;
  const textProgress = spring({
    frame: frame - textRevealStart,
    fps,
    config: { damping: 12, stiffness: 60, mass: 1 },
  });

  const textOpacity = interpolate(textProgress, [0, 0.5], [0, 1], {
    extrapolateRight: "clamp",
  });
  const textScale = interpolate(textProgress, [0, 1], [0.8, 1]);

  // Red warning scan line
  const scanLineY = (frame * 10) % 1200 - 100;

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${COLORS.backgroundStart} 0%, #1a0a0a 100%)`,
      }}
    >
      {/* Static noise overlay */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          opacity: noiseOpacity,
          pointerEvents: "none",
        }}
      />

      {/* Red warning scan line */}
      <div
        style={{
          position: "absolute",
          top: scanLineY,
          left: 0,
          right: 0,
          height: 4,
          background: `linear-gradient(90deg, transparent, #FF4040, transparent)`,
          boxShadow: "0 0 20px #FF4040",
          opacity: 0.5,
        }}
      />

      {/* Old way icons - scattered and chaotic */}
      <OldWayIcon type="excel" x={400} y={350} delay={5} dissolveStart={50} />
      <OldWayIcon type="email" x={700} y={280} delay={10} dissolveStart={55} />
      <OldWayIcon type="folder" x={1000} y={400} delay={8} dissolveStart={52} />
      <OldWayIcon type="excel" x={1300} y={300} delay={12} dissolveStart={58} />
      <OldWayIcon type="email" x={550} y={500} delay={15} dissolveStart={60} />
      <OldWayIcon type="folder" x={850} y={600} delay={7} dissolveStart={54} />
      <OldWayIcon type="email" x={1150} y={550} delay={18} dissolveStart={62} />
      <OldWayIcon type="folder" x={350} y={600} delay={20} dissolveStart={65} />
      <OldWayIcon type="excel" x={1450} y={500} delay={14} dissolveStart={57} />

      {/* "Old Way" label that dissolves */}
      <div
        style={{
          position: "absolute",
          top: 150,
          left: "50%",
          transform: "translate(-50%, 0)",
          opacity: interpolate(frame, [10, 30, 45, 60], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <span
          style={{
            fontSize: 24,
            color: "#FF6B6B",
            fontFamily: "monospace",
            letterSpacing: 4,
            textShadow: "0 0 10px #FF4040",
          }}
        >
          THE OLD WAY
        </span>
      </div>

      {/* Problem labels */}
      <div
        style={{
          position: "absolute",
          top: 700,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          gap: 80,
          opacity: interpolate(frame, [20, 40, 50, 65], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        {["Scattered Data", "Manual Work", "Lost Time"].map((text, i) => (
          <div
            key={i}
            style={{
              color: "#FF6B6B",
              fontSize: 16,
              fontFamily: "system-ui",
              padding: "8px 16px",
              border: "1px solid #FF6B6B44",
              borderRadius: 4,
              background: "rgba(255, 64, 64, 0.1)",
            }}
          >
            {text}
          </div>
        ))}
      </div>

      {/* Main message - "Say Goodbye to Chaos" */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: `translate(-50%, -50%) scale(${textScale})`,
          opacity: textOpacity,
          textAlign: "center",
        }}
      >
        <GlitchText
          text="SAY GOODBYE"
          fontSize={72}
          glitchIntensity={0.5}
          startFrame={textRevealStart}
          isActive={frame > textRevealStart}
        />
        <div style={{ marginTop: 20 }}>
          <span
            style={{
              fontSize: 36,
              color: COLORS.primary,
              fontFamily: "system-ui",
              fontWeight: 600,
              textShadow: `0 0 30px ${COLORS.primary}`,
            }}
          >
            to the chaos
          </span>
        </div>
      </div>

      {/* Vignette effect */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `radial-gradient(ellipse at center, transparent 40%, ${COLORS.backgroundStart} 100%)`,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

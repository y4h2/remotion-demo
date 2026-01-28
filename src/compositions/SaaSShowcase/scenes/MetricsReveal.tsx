import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { SlotNumber } from "../components/SlotNumber";
import { COLORS } from "../utils/easing";

// 3D Arrow component
const GrowthArrow: React.FC<{ delay: number }> = ({ delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterProgress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 12, stiffness: 80, mass: 1 },
  });

  const translateY = interpolate(enterProgress, [0, 1], [50, 0]);
  const opacity = interpolate(enterProgress, [0, 0.5], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Floating animation
  const float = Math.sin((frame - delay) * 0.08) * 10;

  return (
    <div
      style={{
        transform: `translateY(${translateY + float}px)`,
        opacity,
      }}
    >
      <svg width="80" height="120" viewBox="0 0 80 120">
        <defs>
          <linearGradient id="arrowGradient" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor={COLORS.accent} />
            <stop offset="100%" stopColor={COLORS.primary} />
          </linearGradient>
          <filter id="arrowGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path
          d="M40 0 L70 40 L50 40 L50 120 L30 120 L30 40 L10 40 Z"
          fill="url(#arrowGradient)"
          filter="url(#arrowGlow)"
        />
      </svg>
    </div>
  );
};

// Comparison card component
const ComparisonCard: React.FC<{
  before: string;
  after: string;
  label: string;
  delay: number;
}> = ({ before, after, label, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterProgress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 15, stiffness: 80, mass: 1 },
  });

  const scale = interpolate(enterProgress, [0, 1], [0.8, 1]);
  const opacity = interpolate(enterProgress, [0, 0.3], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Strikethrough animation for "before"
  const strikeProgress = interpolate(frame - delay, [30, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        transform: `scale(${scale})`,
        opacity,
        background: "rgba(26, 31, 53, 0.8)",
        borderRadius: 16,
        padding: "24px 32px",
        border: `1px solid ${COLORS.primary}33`,
        boxShadow: `0 10px 40px rgba(0, 0, 0, 0.3), 0 0 20px ${COLORS.primary}22`,
        minWidth: 200,
      }}
    >
      <div
        style={{
          fontSize: 12,
          color: COLORS.gray,
          fontFamily: "system-ui",
          marginBottom: 16,
          textTransform: "uppercase",
          letterSpacing: 2,
        }}
      >
        {label}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        {/* Before value */}
        <div style={{ position: "relative" }}>
          <span
            style={{
              fontSize: 24,
              color: "#FF6B6B",
              fontFamily: "system-ui",
              fontWeight: 600,
              opacity: 0.6,
            }}
          >
            {before}
          </span>
          {/* Strikethrough line */}
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: 0,
              width: `${strikeProgress * 100}%`,
              height: 2,
              background: "#FF6B6B",
              transform: "translateY(-50%)",
            }}
          />
        </div>

        {/* Arrow */}
        <svg width="24" height="24" viewBox="0 0 24 24" fill={COLORS.gray}>
          <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
        </svg>

        {/* After value */}
        <span
          style={{
            fontSize: 32,
            color: COLORS.accent,
            fontFamily: "system-ui",
            fontWeight: 700,
            textShadow: `0 0 20px ${COLORS.accent}66`,
          }}
        >
          {after}
        </span>
      </div>
    </div>
  );
};

export const MetricsReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Background particles floating upward
  const particles = Array.from({ length: 40 }, (_, i) => ({
    x: (i % 10) * 200 + Math.random() * 100,
    startY: 1080 + Math.random() * 200,
    speed: 1 + Math.random() * 2,
    size: 2 + Math.random() * 4,
    delay: i * 3,
  }));

  // Title animation
  const titleProgress = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 80, mass: 1 },
  });

  const titleY = interpolate(titleProgress, [0, 1], [-30, 0]);
  const titleOpacity = interpolate(titleProgress, [0, 0.5], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${COLORS.backgroundStart} 0%, ${COLORS.backgroundEnd} 100%)`,
      }}
    >
      {/* Rising particles */}
      {particles.map((particle, i) => {
        const y = particle.startY - (frame - particle.delay) * particle.speed * 3;
        const opacity =
          y > 0 && y < 1080
            ? interpolate(y, [0, 200, 880, 1080], [0, 0.5, 0.5, 0])
            : 0;

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: particle.x,
              top: y,
              width: particle.size,
              height: particle.size,
              borderRadius: "50%",
              background: i % 2 === 0 ? COLORS.primary : COLORS.accent,
              opacity,
              boxShadow: `0 0 ${particle.size * 2}px ${i % 2 === 0 ? COLORS.primary : COLORS.accent}`,
            }}
          />
        );
      })}

      {/* Title */}
      <div
        style={{
          position: "absolute",
          top: 80,
          left: 0,
          right: 0,
          textAlign: "center",
          transform: `translateY(${titleY}px)`,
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
          Incredible Results
        </h2>
      </div>

      {/* Main metric - center */}
      <div
        style={{
          position: "absolute",
          top: "35%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          textAlign: "center",
        }}
      >
        <SlotNumber
          value={300}
          suffix="%"
          delay={15}
          duration={60}
          fontSize={120}
          color={COLORS.white}
        />
        <div
          style={{
            fontSize: 24,
            color: COLORS.gray,
            fontFamily: "system-ui",
            marginTop: 16,
            opacity: interpolate(frame, [40, 60], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          Efficiency Improvement
        </div>
      </div>

      {/* Growth arrow */}
      <div
        style={{
          position: "absolute",
          top: "28%",
          right: "25%",
          transform: "translate(50%, -50%)",
        }}
      >
        <GrowthArrow delay={30} />
      </div>

      {/* Comparison cards */}
      <div
        style={{
          position: "absolute",
          bottom: 120,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          gap: 60,
        }}
      >
        <ComparisonCard
          before="8 hours"
          after="15 min"
          label="Report Generation"
          delay={50}
        />
        <ComparisonCard
          before="5 tools"
          after="1 platform"
          label="Tools Required"
          delay={60}
        />
        <ComparisonCard
          before="3 days"
          after="Instant"
          label="Time to Insights"
          delay={70}
        />
      </div>

      {/* Decorative glow */}
      <div
        style={{
          position: "absolute",
          top: "30%",
          left: "50%",
          width: 600,
          height: 300,
          background: `radial-gradient(ellipse, ${COLORS.primary}22 0%, transparent 70%)`,
          transform: "translate(-50%, -50%)",
          filter: "blur(60px)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

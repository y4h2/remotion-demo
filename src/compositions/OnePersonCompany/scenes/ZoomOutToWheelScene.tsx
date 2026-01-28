import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  spring,
  Easing,
} from "remotion";
import { TerminalWindow } from "../components/TerminalWindow";
import { CenterNode } from "../components/CenterNode";
import { WheelSegment } from "../components/WheelSegment";

// Define all areas
const areas = [
  { icon: "🎯", label: "客户与问题", color: "#FF6B6B", angle: 0 },
  { icon: "💎", label: "价值主张", color: "#4ECDC4", angle: 36 },
  { icon: "📈", label: "分发与增长", color: "#45B7D1", angle: 72 },
  { icon: "💰", label: "商业模式", color: "#96CEB4", angle: 108 },
  { icon: "📦", label: "交付体系", color: "#FFEAA7", angle: 144 },
  { icon: "✨", label: "产品体验", color: "#DDA0DD", angle: 180 },
  { icon: "📊", label: "数据决策", color: "#98D8C8", angle: 216 },
  { icon: "🏗️", label: "资产沉淀", color: "#F7DC6F", angle: 252 },
  { icon: "🛡️", label: "风险合规", color: "#BB8FCE", angle: 288 },
  { icon: "🧠", label: "自我系统", color: "#85C1E9", angle: 324 },
];

const TARGET_RADIUS = 320;

// Timeline (total 180 frames = 6 seconds):
// 0-90: Terminal typing + display
// 60-120: Terminal starts shrinking (overlaps with typing end)
// 90-150: Terminal fades, center node appears
// 120-180: Wheel segments expand

export const ZoomOutToWheelScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // === Terminal Animation ===
  // Terminal shrinks starting at frame 60
  const terminalScale = interpolate(frame, [60, 130], [1, 0.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Terminal opacity fades out
  const terminalOpacity = interpolate(frame, [80, 120], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Terminal moves up slightly as it shrinks
  const terminalY = interpolate(frame, [60, 130], [0, -50], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // === Center Node Animation ===
  // Center node appears as terminal fades
  const centerNodeOpacity = interpolate(frame, [100, 130], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const centerNodeScale = spring({
    frame: Math.max(0, frame - 100),
    fps,
    config: { damping: 12, stiffness: 80 },
  });

  // === Wheel Segments Animation ===
  // Segments start appearing after center node
  const segmentsStartFrame = 110;

  // === Background zoom effect ===
  const bgScale = interpolate(frame, [60, 150], [1.1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // === Title Animation ===
  const titleOpacity = interpolate(frame, [150, 170], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Floating animation for terminal
  const floatY = frame < 60 ? Math.sin(frame * 0.05) * 8 : 0;

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(180deg, #0a0f1c 0%, #1a1f3c 100%)",
        fontFamily:
          "'Inter', 'Noto Sans SC', -apple-system, BlinkMacSystemFont, sans-serif",
        overflow: "hidden",
      }}
    >
      {/* Background grid with zoom effect */}
      <div
        style={{
          position: "absolute",
          top: "-10%",
          left: "-10%",
          right: "-10%",
          bottom: "-10%",
          transform: `scale(${bgScale})`,
          transformOrigin: "center center",
          backgroundImage: `
            linear-gradient(rgba(0, 212, 255, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 212, 255, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
          opacity: 0.5,
        }}
      />

      {/* Central glow - intensifies during transition */}
      <div
        style={{
          position: "absolute",
          top: "45%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: interpolate(frame, [60, 150], [400, 900]),
          height: interpolate(frame, [60, 150], [400, 900]),
          background:
            "radial-gradient(circle, rgba(0, 212, 255, 0.12) 0%, transparent 60%)",
          filter: "blur(60px)",
          opacity: interpolate(frame, [60, 100, 150], [0.3, 0.8, 0.5]),
        }}
      />

      {/* Terminal - shrinks and fades */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: `translate(-50%, calc(-50% + ${terminalY + floatY}px)) scale(${terminalScale})`,
          opacity: terminalOpacity,
          transformOrigin: "center center",
        }}
      >
        <TerminalWindow />
      </div>

      {/* Wheel container - appears as terminal fades */}
      <div
        style={{
          position: "absolute",
          top: "45%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 800,
          height: 800,
          opacity: centerNodeOpacity,
        }}
      >
        {/* Wheel segments expanding outward */}
        {areas.map((area, index) => {
          // Staggered animation - each segment starts 5 frames after previous
          const segmentDelay = segmentsStartFrame + index * 5;
          const segmentFrame = Math.max(0, frame - segmentDelay);

          // Spring animation for radius
          const springProgress = spring({
            frame: segmentFrame,
            fps,
            config: {
              damping: 14,
              stiffness: 70,
              mass: 1,
            },
          });

          const currentRadius = springProgress * TARGET_RADIUS;

          // Opacity fades in
          const opacity = interpolate(segmentFrame, [0, 20], [0, 1], {
            extrapolateRight: "clamp",
          });

          // Scale bounces in
          const scale = interpolate(
            springProgress,
            [0, 0.5, 1],
            [0.2, 1.1, 1],
            {
              extrapolateRight: "clamp",
            }
          );

          return (
            <WheelSegment
              key={area.label}
              icon={area.icon}
              label={area.label}
              color={area.color}
              angle={area.angle}
              radius={currentRadius}
              scale={scale}
              opacity={opacity}
              isHighlighted={false}
            />
          );
        })}

        {/* Center node */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: `translate(-50%, -50%) scale(${centerNodeScale})`,
          }}
        >
          <CenterNode glowIntensity={1.3} showLabel={frame > 140} />
        </div>
      </div>

      {/* Hint text - before zoom */}
      <div
        style={{
          position: "absolute",
          bottom: 80,
          left: "50%",
          transform: "translateX(-50%)",
          fontSize: 24,
          color: "#a0aec0",
          opacity: interpolate(frame, [50, 70, 80, 100], [0, 0.8, 0.8, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        这就是一人公司的全部吗？
      </div>

      {/* Title - after wheel reveals */}
      <div
        style={{
          position: "absolute",
          top: 60,
          left: "50%",
          transform: "translateX(-50%)",
          textAlign: "center",
          opacity: titleOpacity,
        }}
      >
        <div
          style={{
            fontSize: 42,
            fontWeight: 700,
            color: "#ffffff",
            textShadow: "0 0 30px rgba(0, 212, 255, 0.5)",
          }}
        >
          一人公司全景图
        </div>
        <div
          style={{
            fontSize: 22,
            color: "#a0aec0",
            marginTop: 12,
          }}
        >
          10个核心领域，缺一不可
        </div>
      </div>
    </AbsoluteFill>
  );
};

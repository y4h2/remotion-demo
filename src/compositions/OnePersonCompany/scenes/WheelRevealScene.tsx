import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  spring,
} from "remotion";
import { CenterNode } from "../components/CenterNode";
import { WheelSegment } from "../components/WheelSegment";

// Define all areas (excluding center "code")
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

export const WheelRevealScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(180deg, #0a0f1c 0%, #1a1f3c 100%)",
        fontFamily:
          "'Inter', 'Noto Sans SC', -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      {/* Background grid pattern */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `
            linear-gradient(rgba(0, 212, 255, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 212, 255, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
          opacity: 0.5,
        }}
      />

      {/* Central glow */}
      <div
        style={{
          position: "absolute",
          top: "45%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 800,
          height: 800,
          background:
            "radial-gradient(circle, rgba(0, 212, 255, 0.08) 0%, transparent 60%)",
          filter: "blur(60px)",
        }}
      />

      {/* Wheel container */}
      <div
        style={{
          position: "absolute",
          top: "45%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 800,
          height: 800,
        }}
      >
        {/* Segments expanding outward */}
        {areas.map((area, index) => {
          // Staggered animation - each segment starts 6 frames after the previous
          const segmentDelay = index * 6;
          const segmentFrame = Math.max(0, frame - segmentDelay);

          // Spring animation for radius
          const springProgress = spring({
            frame: segmentFrame,
            fps,
            config: {
              damping: 15,
              stiffness: 80,
              mass: 1,
            },
          });

          const currentRadius = springProgress * TARGET_RADIUS;

          // Opacity fades in
          const opacity = interpolate(segmentFrame, [0, 15], [0, 1], {
            extrapolateRight: "clamp",
          });

          // Scale bounces in
          const scale = interpolate(
            springProgress,
            [0, 0.5, 1],
            [0.3, 1.1, 1],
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
            transform: "translate(-50%, -50%)",
          }}
        >
          <CenterNode glowIntensity={1.2} showLabel={true} />
        </div>
      </div>

      {/* Title appearing */}
      <div
        style={{
          position: "absolute",
          top: 60,
          left: "50%",
          transform: "translateX(-50%)",
          textAlign: "center",
          opacity: interpolate(frame, [50, 70], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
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

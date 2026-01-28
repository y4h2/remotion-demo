import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { CenterNode } from "../components/CenterNode";
import { WheelSegment } from "../components/WheelSegment";
import { AreaHighlight } from "../components/AreaHighlight";

// Define all areas with full info
const areas = [
  {
    icon: "🎯",
    label: "客户与问题",
    color: "#FF6B6B",
    angle: 0,
    subtitle: "你在帮谁省什么？",
  },
  {
    icon: "💎",
    label: "价值主张",
    color: "#4ECDC4",
    angle: 36,
    subtitle: "你凭什么是首选？",
  },
  {
    icon: "📈",
    label: "分发与增长",
    color: "#45B7D1",
    angle: 72,
    subtitle: "怎么让人看到你？",
  },
  {
    icon: "💰",
    label: "商业模式",
    color: "#96CEB4",
    angle: 108,
    subtitle: "怎么赚钱才健康？",
  },
  {
    icon: "📦",
    label: "交付体系",
    color: "#FFEAA7",
    angle: 144,
    subtitle: "从做出来到交付",
  },
  {
    icon: "✨",
    label: "产品体验",
    color: "#DDA0DD",
    angle: 180,
    subtitle: "让用户愿意用",
  },
  {
    icon: "📊",
    label: "数据决策",
    color: "#98D8C8",
    angle: 216,
    subtitle: "用事实驱动迭代",
  },
  {
    icon: "🏗️",
    label: "资产沉淀",
    color: "#F7DC6F",
    angle: 252,
    subtitle: "让投入产生复利",
  },
  {
    icon: "🛡️",
    label: "风险合规",
    color: "#BB8FCE",
    angle: 288,
    subtitle: "别被清零",
  },
  {
    icon: "🧠",
    label: "自我系统",
    color: "#85C1E9",
    angle: 324,
    subtitle: "精力、学习、节奏",
  },
];

const TARGET_RADIUS = 320;
const FRAMES_PER_AREA = 39; // ~1.3 seconds per area

export const AreasCarouselScene: React.FC = () => {
  const frame = useCurrentFrame();
  useVideoConfig();

  // Determine which area is currently highlighted
  const activeIndex = Math.min(
    Math.floor(frame / FRAMES_PER_AREA),
    areas.length - 1
  );

  // Progress within current area (0 to 1)
  const areaProgress = (frame % FRAMES_PER_AREA) / FRAMES_PER_AREA;

  const activeArea = areas[activeIndex];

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

      {/* Highlight glow for active area */}
      <div
        style={{
          position: "absolute",
          top: "45%",
          left: "50%",
          transform: `translate(-50%, -50%) rotate(${activeArea.angle}deg)`,
          width: 200,
          height: TARGET_RADIUS + 100,
          background: `linear-gradient(to top, transparent 0%, ${activeArea.color}22 50%, ${activeArea.color}44 100%)`,
          filter: "blur(40px)",
          transformOrigin: "center bottom",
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
        {/* All segments */}
        {areas.map((area, index) => {
          const isActive = index === activeIndex;

          return (
            <WheelSegment
              key={area.label}
              icon={area.icon}
              label={area.label}
              color={area.color}
              angle={area.angle}
              radius={TARGET_RADIUS}
              scale={1}
              opacity={isActive ? 1 : 0.5}
              isHighlighted={isActive}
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
          <CenterNode
            glowIntensity={activeIndex === -1 ? 1.2 : 0.6}
            showLabel={true}
          />
        </div>
      </div>

      {/* Title */}
      <div
        style={{
          position: "absolute",
          top: 50,
          left: "50%",
          transform: "translateX(-50%)",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: 36,
            fontWeight: 700,
            color: "#ffffff",
            textShadow: "0 0 20px rgba(0, 212, 255, 0.4)",
          }}
        >
          一人公司全景图
        </div>
      </div>

      {/* Area highlight card */}
      <AreaHighlight
        icon={activeArea.icon}
        title={activeArea.label}
        subtitle={activeArea.subtitle}
        color={activeArea.color}
        progress={areaProgress}
      />

      {/* Progress indicator */}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: 8,
        }}
      >
        {areas.map((area, index) => (
          <div
            key={area.label}
            style={{
              width: index === activeIndex ? 24 : 8,
              height: 8,
              borderRadius: 4,
              backgroundColor:
                index === activeIndex ? area.color : "rgba(255, 255, 255, 0.3)",
              transition: "all 0.3s ease",
            }}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};

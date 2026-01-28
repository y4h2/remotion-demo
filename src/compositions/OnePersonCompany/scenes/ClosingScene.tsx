import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  spring,
} from "remotion";
import { AreaCard } from "../components/AreaCard";

// 12个领域（与 CanvasPanoramaScene 相同的位置）
const areas = [
  { icon: "🎯", title: "市场与人群", subtitle: "你服务谁", color: "#FF6B6B", x: 40, y: 20 },
  { icon: "💎", title: "价值主张", subtitle: "什么结果", color: "#4ECDC4", x: 440, y: 10 },
  { icon: "📦", title: "产品形态", subtitle: "工具还是服务", color: "#F39C12", x: 840, y: 30 },
  { icon: "📈", title: "分发与增长", subtitle: "让人看到你", color: "#45B7D1", x: 1240, y: 20 },
  { icon: "💰", title: "定价与商业", subtitle: "让钱可持续", color: "#96CEB4", x: 1640, y: 40 },
  { icon: "🚀", title: "交付与成功", subtitle: "用出结果", color: "#E74C3C", x: 2040, y: 30 },
  { icon: "📊", title: "数据飞轮", subtitle: "数据驱动", color: "#98D8C8", x: 40, y: 400 },
  { icon: "⚙️", title: "运营与流程", subtitle: "解放重复", color: "#9B59B6", x: 440, y: 420 },
  { icon: "🔧", title: "技术与架构", subtitle: "服务商业", color: "#00D4FF", isCodeArea: true, x: 840, y: 400 },
  { icon: "🛡️", title: "合规与风险", subtitle: "别被清零", color: "#BB8FCE", x: 1240, y: 420 },
  { icon: "🏗️", title: "资产与复利", subtitle: "护城河", color: "#F7DC6F", x: 1640, y: 400 },
  { icon: "🧠", title: "个人系统", subtitle: "精力节奏", color: "#85C1E9", x: 2040, y: 420 },
];

// 与 CanvasPanoramaScene 相同的画布尺寸
const CANVAS_WIDTH = 2400;
const CANVAS_HEIGHT = 1200;

export const ClosingScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 主信息动画
  const messageOpacity = interpolate(frame, [15, 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const messageScale = spring({
    frame: frame - 15,
    fps,
    config: { damping: 15, stiffness: 100 },
  });

  // 副标题动画
  const subtitleOpacity = interpolate(frame, [40, 55], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 背景卡片发光
  const glowPhase = frame * 0.06;

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #0a0f1c 0%, #1a1f3c 50%, #0d1225 100%)",
        fontFamily:
          "'Inter', 'Noto Sans SC', -apple-system, BlinkMacSystemFont, sans-serif",
        overflow: "hidden",
      }}
    >
      {/* 背景全景图 - 模糊淡化 */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%) scale(0.65)",
          width: CANVAS_WIDTH,
          height: CANVAS_HEIGHT,
          opacity: interpolate(Math.sin(glowPhase), [-1, 1], [0.15, 0.25]),
          filter: "blur(2px)",
        }}
      >
        {/* 背景光晕 */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundImage: `
              radial-gradient(circle at 30% 20%, rgba(0, 212, 255, 0.1) 0%, transparent 40%),
              radial-gradient(circle at 70% 80%, rgba(78, 205, 196, 0.08) 0%, transparent 40%)
            `,
          }}
        />

        {/* 卡片 */}
        {areas.map((area, index) => (
          <div
            key={area.title}
            style={{
              position: "absolute",
              left: area.x,
              top: area.y,
            }}
          >
            <AreaCard
              index={index}
              icon={area.icon}
              title={area.title}
              subtitle={area.subtitle}
              color={area.color}
              isCodeArea={area.isCodeArea}
              terminalOpacity={1}
              terminalScale={1}
              compact
            />
          </div>
        ))}
      </div>

      {/* 主信息覆盖 */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
          zIndex: 10,
        }}
      >
        {/* 半透明背景 */}
        <div
          style={{
            position: "absolute",
            width: 900,
            height: 350,
            background: "radial-gradient(ellipse, rgba(10, 15, 28, 0.92) 0%, transparent 70%)",
            filter: "blur(50px)",
          }}
        />

        {/* 主标题 */}
        <div
          style={{
            transform: `scale(${messageScale})`,
            opacity: messageOpacity,
            textAlign: "center",
            position: "relative",
          }}
        >
          <div
            style={{
              fontSize: 76,
              fontWeight: 800,
              background:
                "linear-gradient(135deg, #00d4ff 0%, #ffffff 50%, #00d4ff 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              filter: "drop-shadow(0 0 50px rgba(0, 212, 255, 0.7))",
            }}
          >
            代码只是副产品
          </div>
        </div>

        {/* 副标题 */}
        <div
          style={{
            opacity: subtitleOpacity,
            textAlign: "center",
            position: "relative",
          }}
        >
          <div
            style={{
              fontSize: 32,
              color: "#b0bec5",
            }}
          >
            一人公司需要掌握的 12 个领域
          </div>
        </div>
      </div>

      {/* 装饰性角落元素 */}
      {[
        { top: 40, left: 40, borderTop: "3px solid", borderLeft: "3px solid" },
        { top: 40, right: 40, borderTop: "3px solid", borderRight: "3px solid" },
        { bottom: 40, left: 40, borderBottom: "3px solid", borderLeft: "3px solid" },
        { bottom: 40, right: 40, borderBottom: "3px solid", borderRight: "3px solid" },
      ].map((corner, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: 60,
            height: 60,
            ...corner,
            borderColor: "rgba(0, 212, 255, 0.3)",
            opacity: interpolate(frame, [0, 30], [0, 1]),
          }}
        />
      ))}
    </AbsoluteFill>
  );
};

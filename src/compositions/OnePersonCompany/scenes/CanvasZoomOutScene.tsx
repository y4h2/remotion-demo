import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  Easing,
} from "remotion";
import { z } from "zod";
import { TerminalWindow } from "../components/TerminalWindow";
import { WheelSegment } from "../components/WheelSegment";

// Schema for adjustable props
export const canvasZoomOutSchema = z.object({
  initialScale: z.number().min(0.5).max(5).default(1.3),
  zoomStartFrame: z.number().min(0).max(100).default(50),
  zoomEndFrame: z.number().min(50).max(180).default(150),
});

export type CanvasZoomOutProps = z.infer<typeof canvasZoomOutSchema>;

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

const TARGET_RADIUS = 380;
const TERMINAL_WIDTH = 1200;
const TERMINAL_HEIGHT = 700;

// Timeline (180 frames = 6 seconds):
// 0-60: Terminal typing, camera stays zoomed in
// 60-150: Camera smoothly zooms out, revealing the wheel
// 150-180: Full view with title

export const CanvasZoomOutScene: React.FC<CanvasZoomOutProps> = ({
  initialScale = 1.3,
  zoomStartFrame = 50,
  zoomEndFrame = 150,
}) => {
  const frame = useCurrentFrame();

  // === Canvas zoom effect ===
  // initialScale controls how zoomed in we start (adjustable via slider)
  // End at normal scale (1 = see full wheel)
  const canvasScale = interpolate(frame, [zoomStartFrame, zoomEndFrame], [initialScale, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Terminal transforms into center node
  const terminalScale = interpolate(frame, [80, 140], [1, 0.15], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });

  const terminalOpacity = interpolate(frame, [100, 140], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Center code icon appears
  const centerIconOpacity = interpolate(frame, [110, 140], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const centerIconScale = interpolate(frame, [110, 150], [0.5, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.5)),
  });

  // Wheel segments fade in as they come into view
  const segmentsOpacity = interpolate(frame, [70, 120], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Title animation
  const titleOpacity = interpolate(frame, [145, 165], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const titleY = interpolate(frame, [145, 165], [20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Hint text
  const hintOpacity = interpolate(frame, [40, 55, 70, 90], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Floating animation for terminal (only when zoomed in)
  const floatY = frame < 60 ? Math.sin(frame * 0.06) * 5 : 0;

  // Pulsing glow for center
  const glowPulse = Math.sin(frame * 0.1) * 0.2 + 0.8;

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(180deg, #0a0f1c 0%, #1a1f3c 100%)",
        fontFamily:
          "'Inter', 'Noto Sans SC', -apple-system, BlinkMacSystemFont, sans-serif",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* ===== CANVAS CONTAINER - Everything zooms together ===== */}
      <div
        style={{
          transform: `scale(${canvasScale})`,
          transformOrigin: "center center",
          width: 1200,
          height: 1200,
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Background grid - part of the canvas */}
        <div
          style={{
            position: "absolute",
            top: -2000,
            left: -2000,
            width: 5000,
            height: 5000,
            backgroundImage: `
              linear-gradient(rgba(0, 212, 255, 0.04) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 212, 255, 0.04) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
          }}
        />

        {/* Central glow */}
        <div
          style={{
            position: "absolute",
            width: 600,
            height: 600,
            background:
              "radial-gradient(circle, rgba(0, 212, 255, 0.15) 0%, transparent 70%)",
            filter: "blur(40px)",
            opacity: glowPulse,
          }}
        />

        {/* ===== WHEEL SEGMENTS ===== */}
        <div
          style={{
            position: "absolute",
            width: 900,
            height: 900,
            opacity: segmentsOpacity,
          }}
        >
          {areas.map((area) => (
            <WheelSegment
              key={area.label}
              icon={area.icon}
              label={area.label}
              color={area.color}
              angle={area.angle}
              radius={TARGET_RADIUS}
              scale={1}
              opacity={1}
              isHighlighted={false}
            />
          ))}
        </div>

        {/* ===== TERMINAL - Centered ===== */}
        <div
          style={{
            position: "absolute",
            width: TERMINAL_WIDTH,
            height: TERMINAL_HEIGHT,
            transform: `translateY(${floatY}px) scale(${terminalScale})`,
            opacity: terminalOpacity,
            transformOrigin: "center center",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <TerminalWindow />
        </div>

        {/* ===== CENTER CODE ICON ===== */}
        <div
          style={{
            position: "absolute",
            transform: `scale(${centerIconScale})`,
            opacity: centerIconOpacity,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          {/* Glow layers */}
          <div
            style={{
              position: "absolute",
              width: 180,
              height: 180,
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(0, 212, 255, 0.5) 0%, transparent 70%)",
              filter: "blur(20px)",
            }}
          />

          {/* Main circle */}
          <div
            style={{
              width: 120,
              height: 120,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #00d4ff 0%, #0099cc 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 0 40px rgba(0, 212, 255, 0.6)",
              border: "3px solid rgba(255, 255, 255, 0.3)",
            }}
          >
            <span style={{ fontSize: 56 }}>💻</span>
          </div>

          {/* Label */}
          <div
            style={{
              textAlign: "center",
              marginTop: 16,
            }}
          >
            <div
              style={{
                fontSize: 28,
                fontWeight: 700,
                color: "#00d4ff",
                textShadow: "0 0 20px rgba(0, 212, 255, 0.5)",
              }}
            >
              代码
            </div>
            <div
              style={{
                fontSize: 18,
                color: "#a0aec0",
                marginTop: 4,
              }}
            >
              只是工具
            </div>
          </div>
        </div>
      </div>

      {/* ===== UI OVERLAY (not affected by canvas zoom) ===== */}

      {/* Hint text */}
      <div
        style={{
          position: "absolute",
          bottom: 100,
          left: "50%",
          transform: "translateX(-50%)",
          fontSize: 28,
          color: "#a0aec0",
          opacity: hintOpacity,
          textShadow: "0 2px 10px rgba(0, 0, 0, 0.5)",
        }}
      >
        这就是一人公司的全部吗？
      </div>

      {/* Title */}
      <div
        style={{
          position: "absolute",
          top: 50,
          left: "50%",
          transform: `translateX(-50%) translateY(${titleY}px)`,
          textAlign: "center",
          opacity: titleOpacity,
        }}
      >
        <div
          style={{
            fontSize: 48,
            fontWeight: 700,
            color: "#ffffff",
            textShadow: "0 0 30px rgba(0, 212, 255, 0.5)",
          }}
        >
          一人公司全景图
        </div>
        <div
          style={{
            fontSize: 24,
            color: "#a0aec0",
            marginTop: 12,
          }}
        >
          10个核心领域，缺一不可
        </div>
      </div>

      {/* Vignette effect - enhances focus during zoom */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background:
            "radial-gradient(ellipse at center, transparent 30%, rgba(10, 15, 28, 0.6) 100%)",
          pointerEvents: "none",
          opacity: interpolate(frame, [0, 60, 140, 180], [1, 1, 0, 0]),
        }}
      />
    </AbsoluteFill>
  );
};

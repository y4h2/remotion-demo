import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

interface AreaCardProps {
  index: number;
  icon: string;
  title: string;
  subtitle: string;
  color: string;
  focusPoints?: string[];      // 关注点
  deliverables?: string[];     // 常见产物
  keyQuestions?: string[];     // 关键问题
  metrics?: string[];          // 指标/检查点
  isCodeArea?: boolean;
  terminalOpacity?: number;
  terminalScale?: number;
  compact?: boolean; // 紧凑模式，只显示图标和标题
}

export const AreaCard: React.FC<AreaCardProps> = ({
  index,
  icon,
  title,
  subtitle,
  color,
  focusPoints = [],
  deliverables = [],
  keyQuestions = [],
  metrics = [],
  isCodeArea = false,
  terminalOpacity = 1,
  terminalScale = 1,
  compact = false,
}) => {
  const frame = useCurrentFrame();

  // 微妙的发光动画
  const glowIntensity = interpolate(
    Math.sin(frame * 0.05 + index * 0.7),
    [-1, 1],
    [0.4, 0.8]
  );

  if (compact) {
    // 紧凑模式 - 只有图标和标题
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 12,
        }}
      >
        {/* 图标圆圈 */}
        <div
          style={{
            width: 72,
            height: 72,
            borderRadius: "50%",
            backgroundColor: `${color}25`,
            border: `3px solid ${color}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 36,
            boxShadow: `0 0 ${20 * glowIntensity}px ${color}${Math.round(glowIntensity * 60).toString(16).padStart(2, "0")}`,
          }}
        >
          {icon}
        </div>

        {/* 标题 */}
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              fontSize: 20,
              fontWeight: 700,
              color: "#ffffff",
              textShadow: `0 0 20px ${color}50`,
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: 14,
              color: color,
              marginTop: 4,
              fontWeight: 500,
            }}
          >
            {subtitle}
          </div>
        </div>

        {/* 代码标识 */}
        {isCodeArea && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              padding: "6px 12px",
              backgroundColor: "#00d4ff15",
              border: "1px solid #00d4ff40",
              borderRadius: 20,
              opacity: terminalOpacity,
              transform: `scale(${0.8 + terminalScale * 0.2})`,
            }}
          >
            <span style={{ fontSize: 16 }}>💻</span>
            <span
              style={{
                fontSize: 13,
                color: "#00d4ff",
                fontWeight: 600,
              }}
            >
              代码
            </span>
          </div>
        )}
      </div>
    );
  }

  // 渲染单个内容区块
  const renderSection = (sectionTitle: string, items: string[], sectionColor: string) => {
    if (items.length === 0) return null;
    return (
      <div style={{ marginTop: 8 }}>
        <div
          style={{
            fontSize: 11,
            fontWeight: 600,
            color: sectionColor,
            marginBottom: 4,
            textTransform: "uppercase",
            letterSpacing: 0.5,
          }}
        >
          {sectionTitle}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
          {items.map((item, i) => (
            <div
              key={i}
              style={{
                fontSize: 10,
                color: "#9ca3af",
                display: "flex",
                alignItems: "flex-start",
                gap: 6,
                lineHeight: 1.4,
              }}
            >
              <span
                style={{
                  color: sectionColor,
                  flexShrink: 0,
                  fontSize: 6,
                  marginTop: 4,
                  opacity: 0.7,
                }}
              >
                ●
              </span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // 完整模式 - 无背景框
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 6,
        maxWidth: 320,
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        {/* 图标圆圈 */}
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: "50%",
            backgroundColor: `${color}20`,
            border: `2px solid ${color}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 20,
            boxShadow: `0 0 ${20 * glowIntensity}px ${color}${Math.round(glowIntensity * 40).toString(16).padStart(2, "0")}`,
            flexShrink: 0,
          }}
        >
          {icon}
        </div>

        {/* 标题 */}
        <div>
          <div
            style={{
              fontSize: 16,
              fontWeight: 700,
              color: "#ffffff",
              textShadow: `0 0 10px ${color}40`,
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: 11,
              color: color,
              fontWeight: 500,
              marginTop: 1,
            }}
          >
            {subtitle}
          </div>
        </div>
      </div>

      {/* 内容区块 */}
      <div style={{ paddingLeft: 4 }}>
        {renderSection("关注点", focusPoints, color)}
        {renderSection("常见产物", deliverables, "#6b7280")}
        {renderSection("关键问题", keyQuestions, "#f59e0b")}
        {renderSection("指标/检查点", metrics, "#10b981")}
      </div>

      {/* 代码标识 */}
      {isCodeArea && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            padding: "4px 10px",
            backgroundColor: "#00d4ff10",
            border: "1px solid #00d4ff50",
            borderRadius: 8,
            width: "fit-content",
            opacity: terminalOpacity,
            transform: `scale(${0.85 + terminalScale * 0.15})`,
            marginTop: 4,
          }}
        >
          <span style={{ fontSize: 14 }}>💻</span>
          <span
            style={{
              fontSize: 11,
              color: "#00d4ff",
              fontWeight: 600,
            }}
          >
            代码在这里
          </span>
        </div>
      )}
    </div>
  );
};

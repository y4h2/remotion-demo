import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

interface BarChartProps {
  data: number[];
  colors?: string[];
  delay?: number;
  width?: number;
  height?: number;
}

export const BarChart: React.FC<BarChartProps> = ({
  data,
  colors = ["#00D4FF", "#0066FF", "#00D4FF", "#0066FF", "#00D4FF"],
  delay = 0,
  width = 280,
  height = 150,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const maxValue = Math.max(...data);
  const barWidth = (width - (data.length - 1) * 12) / data.length;

  return (
    <div
      style={{
        width,
        height,
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "space-between",
        gap: 12,
      }}
    >
      {data.map((value, i) => {
        const barDelay = delay + i * 5;
        const barProgress = spring({
          frame: frame - barDelay,
          fps,
          config: { damping: 12, stiffness: 80, mass: 0.6 },
        });

        const barHeight = interpolate(
          barProgress,
          [0, 1],
          [0, (value / maxValue) * height]
        );

        const glowIntensity = interpolate(
          Math.sin((frame + i * 10) * 0.1),
          [-1, 1],
          [0.3, 0.7]
        );

        return (
          <div
            key={i}
            style={{
              width: barWidth,
              height: barHeight,
              background: `linear-gradient(180deg, ${colors[i % colors.length]} 0%, ${colors[i % colors.length]}80 100%)`,
              borderRadius: 6,
              boxShadow: `0 0 ${15 * glowIntensity}px ${colors[i % colors.length]}60`,
              position: "relative",
            }}
          >
            {/* Highlight */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "30%",
                background: "linear-gradient(180deg, rgba(255,255,255,0.3) 0%, transparent 100%)",
                borderRadius: "6px 6px 0 0",
              }}
            />
          </div>
        );
      })}
    </div>
  );
};

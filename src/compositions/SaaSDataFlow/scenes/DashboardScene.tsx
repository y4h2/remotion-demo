import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DashboardCard } from "../components/DashboardCard";
import { BarChart } from "../components/BarChart";

export const DashboardScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();

  // Title animation
  const titleProgress = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 100 },
  });

  // Dashboard metrics
  const metrics = [
    { label: "Total Records", value: "12,847", change: "+23%", positive: true },
    { label: "Processing Rate", value: "99.8%", change: "+0.3%", positive: true },
    { label: "Time Saved", value: "142h", change: "this month", positive: true },
  ];

  // Chart data
  const chartData = [65, 85, 45, 90, 70, 55, 80];

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #0A0F1C 0%, #1A1F3C 100%)",
      }}
    >
      {/* Background ambient */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          background: `radial-gradient(circle at 50% 30%, rgba(0, 212, 255, 0.08) 0%, transparent 50%)`,
        }}
      />

      {/* Section title */}
      <div
        style={{
          position: "absolute",
          top: 60,
          width: "100%",
          textAlign: "center",
          opacity: interpolate(titleProgress, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(titleProgress, [0, 1], [20, 0])}px)`,
        }}
      >
        <h2
          style={{
            color: "white",
            fontSize: 36,
            fontWeight: 600,
            fontFamily: "system-ui, sans-serif",
            margin: 0,
            textShadow: "0 0 30px rgba(0, 212, 255, 0.3)",
          }}
        >
          Your Insights Dashboard
        </h2>
        <p
          style={{
            color: "#A0AEC0",
            fontSize: 18,
            fontFamily: "system-ui, sans-serif",
            margin: "12px 0 0 0",
          }}
        >
          Real-time analytics at your fingertips
        </p>
      </div>

      {/* Metrics cards row */}
      <div
        style={{
          position: "absolute",
          top: 180,
          width: "100%",
          display: "flex",
          justifyContent: "center",
          gap: 30,
        }}
      >
        {metrics.map((metric, i) => (
          <DashboardCard
            key={i}
            relative
            width={280}
            height={140}
            delay={15 + i * 8}
            title={metric.label}
          >
            <div style={{ textAlign: "center", width: "100%" }}>
              <div
                style={{
                  color: "white",
                  fontSize: 42,
                  fontWeight: 700,
                  fontFamily: "system-ui, sans-serif",
                  marginBottom: 8,
                }}
              >
                {(() => {
                  const countDelay = 15 + i * 8;
                  const countProgress = spring({
                    frame: frame - countDelay,
                    fps,
                    config: { damping: 20, stiffness: 60 },
                  });

                  // Animate number counting
                  const numericValue = parseInt(metric.value.replace(/[^0-9]/g, "")) || 0;
                  const currentValue = Math.floor(numericValue * countProgress);

                  if (metric.value.includes(",")) {
                    return currentValue.toLocaleString();
                  } else if (metric.value.includes("%")) {
                    return `${(parseFloat(metric.value) * countProgress).toFixed(1)}%`;
                  } else if (metric.value.includes("h")) {
                    return `${currentValue}h`;
                  }
                  return metric.value;
                })()}
              </div>
              <div
                style={{
                  color: metric.positive ? "#10B981" : "#EF4444",
                  fontSize: 16,
                  fontWeight: 500,
                  fontFamily: "system-ui, sans-serif",
                }}
              >
                {metric.change}
              </div>
            </div>
          </DashboardCard>
        ))}
      </div>

      {/* Main chart card */}
      <DashboardCard
        x={width / 2 - 350}
        y={380}
        width={700}
        height={280}
        delay={40}
        title="Weekly Performance"
      >
        <div style={{ display: "flex", flexDirection: "column", width: "100%", height: "100%" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 20,
              paddingRight: 20,
            }}
          >
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, i) => (
              <span
                key={i}
                style={{
                  color: "#A0AEC0",
                  fontSize: 12,
                  fontFamily: "system-ui, sans-serif",
                  width: 80,
                  textAlign: "center",
                }}
              >
                {day}
              </span>
            ))}
          </div>
          <div style={{ flex: 1, display: "flex", alignItems: "flex-end", paddingBottom: 10 }}>
            <BarChart
              data={chartData}
              delay={50}
              width={640}
              height={160}
              colors={["#00D4FF", "#0088CC", "#00D4FF", "#0066FF", "#00D4FF", "#0088CC", "#00D4FF"]}
            />
          </div>
        </div>
      </DashboardCard>

      {/* CTA */}
      <div
        style={{
          position: "absolute",
          bottom: 60,
          width: "100%",
          textAlign: "center",
        }}
      >
        {(() => {
          const ctaProgress = spring({
            frame: frame - 70,
            fps,
            config: { damping: 15, stiffness: 80 },
          });

          return (
            <div
              style={{
                opacity: interpolate(ctaProgress, [0, 1], [0, 1]),
                transform: `translateY(${interpolate(ctaProgress, [0, 1], [20, 0])}px)`,
              }}
            >
              <div
                style={{
                  display: "inline-block",
                  padding: "16px 40px",
                  background: "linear-gradient(90deg, #00D4FF, #0066FF)",
                  borderRadius: 30,
                  color: "white",
                  fontSize: 18,
                  fontWeight: 600,
                  fontFamily: "system-ui, sans-serif",
                  boxShadow: "0 10px 40px rgba(0, 212, 255, 0.4)",
                }}
              >
                Start Your Free Trial
              </div>
            </div>
          );
        })()}
      </div>
    </AbsoluteFill>
  );
};

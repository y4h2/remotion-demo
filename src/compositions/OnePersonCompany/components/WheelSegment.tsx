import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

interface WheelSegmentProps {
  icon: string;
  label: string;
  color: string;
  angle: number; // Position angle in degrees (0 = top)
  radius: number; // Distance from center
  scale?: number;
  opacity?: number;
  isHighlighted?: boolean;
}

export const WheelSegment: React.FC<WheelSegmentProps> = ({
  icon,
  label,
  color,
  angle,
  radius,
  scale = 1,
  opacity = 1,
  isHighlighted = false,
}) => {
  const frame = useCurrentFrame();

  // Convert angle to radians and calculate position
  // Adjust by -90 degrees so 0 is at top
  const angleRad = ((angle - 90) * Math.PI) / 180;
  const x = Math.cos(angleRad) * radius;
  const y = Math.sin(angleRad) * radius;

  // Highlight animation
  const highlightScale = isHighlighted
    ? interpolate(Math.sin(frame * 0.15), [-1, 1], [1, 1.1])
    : 1;

  const glowIntensity = isHighlighted ? 1 : 0.3;

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(${scale * highlightScale})`,
        opacity,
        transition: "transform 0.3s ease",
      }}
    >
      {/* Connection line to center */}
      <svg
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          pointerEvents: "none",
          overflow: "visible",
        }}
        width="4"
        height="4"
      >
        <line
          x1="0"
          y1="0"
          x2={-x}
          y2={-y}
          stroke={`rgba(255, 255, 255, ${0.15 * opacity})`}
          strokeWidth="2"
          strokeDasharray="4 4"
        />
      </svg>

      {/* Segment circle */}
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
        }}
      >
        {/* Glow effect */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: isHighlighted ? 120 : 90,
            height: isHighlighted ? 120 : 90,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${color}${Math.round(glowIntensity * 60).toString(16).padStart(2, "0")} 0%, transparent 70%)`,
            filter: `blur(${isHighlighted ? 15 : 8}px)`,
          }}
        />

        {/* Main circle */}
        <div
          style={{
            width: isHighlighted ? 80 : 70,
            height: isHighlighted ? 80 : 70,
            borderRadius: "50%",
            backgroundColor: isHighlighted ? color : `${color}33`,
            border: `3px solid ${color}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: isHighlighted
              ? `0 0 30px ${color}80, inset 0 0 20px rgba(255, 255, 255, 0.1)`
              : `0 0 15px ${color}40`,
            transition: "all 0.3s ease",
          }}
        >
          <span
            style={{
              fontSize: isHighlighted ? 36 : 30,
              filter: isHighlighted
                ? "drop-shadow(0 0 8px rgba(255,255,255,0.5))"
                : "none",
            }}
          >
            {icon}
          </span>
        </div>

        {/* Label */}
        <div
          style={{
            textAlign: "center",
            maxWidth: 120,
          }}
        >
          <div
            style={{
              fontSize: isHighlighted ? 18 : 14,
              fontWeight: 600,
              color: isHighlighted ? "#ffffff" : "#e2e8f0",
              textShadow: isHighlighted
                ? `0 0 15px ${color}`
                : "0 2px 4px rgba(0,0,0,0.5)",
              whiteSpace: "nowrap",
            }}
          >
            {label}
          </div>
        </div>
      </div>
    </div>
  );
};

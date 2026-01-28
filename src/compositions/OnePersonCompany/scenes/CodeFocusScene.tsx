import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { TerminalWindow } from "../components/TerminalWindow";

export const CodeFocusScene: React.FC = () => {
  const frame = useCurrentFrame();
  useVideoConfig();

  // Subtle floating animation
  const floatY = Math.sin(frame * 0.05) * 10;

  // Fade in at start
  const opacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(180deg, #0a0f1c 0%, #1a1f3c 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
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

      {/* Ambient glow */}
      <div
        style={{
          position: "absolute",
          top: "30%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 800,
          height: 800,
          background:
            "radial-gradient(circle, rgba(0, 212, 255, 0.1) 0%, transparent 60%)",
          filter: "blur(60px)",
        }}
      />

      {/* Terminal window */}
      <div
        style={{
          transform: `translateY(${floatY}px)`,
          opacity,
        }}
      >
        <TerminalWindow />
      </div>

      {/* Hint text at bottom */}
      <div
        style={{
          position: "absolute",
          bottom: 60,
          left: "50%",
          transform: "translateX(-50%)",
          fontSize: 24,
          color: "#a0aec0",
          opacity: interpolate(frame, [60, 80], [0, 0.7], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        这就是一人公司的全部吗？
      </div>
    </AbsoluteFill>
  );
};

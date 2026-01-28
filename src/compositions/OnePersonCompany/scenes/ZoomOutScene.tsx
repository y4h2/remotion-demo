import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from "remotion";
import { TerminalWindow } from "../components/TerminalWindow";
import { CenterNode } from "../components/CenterNode";

export const ZoomOutScene: React.FC = () => {
  const frame = useCurrentFrame();
  useVideoConfig();

  // Terminal shrinks and moves to center
  const terminalScale = interpolate(frame, [0, 70], [1, 0], {
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const terminalOpacity = interpolate(frame, [0, 50], [1, 0], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Center node appears
  const centerNodeOpacity = interpolate(frame, [40, 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const centerNodeScale = interpolate(frame, [40, 70], [0.5, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.5)),
  });

  // Camera zoom out effect on background
  const bgScale = interpolate(frame, [0, 90], [1.2, 1], {
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Text animation
  const textOpacity = interpolate(frame, [60, 80], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(180deg, #0a0f1c 0%, #1a1f3c 100%)",
        fontFamily:
          "'Inter', 'Noto Sans SC', -apple-system, BlinkMacSystemFont, sans-serif",
        overflow: "hidden",
      }}
    >
      {/* Scaling background container */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          transform: `scale(${bgScale})`,
          transformOrigin: "center center",
        }}
      >
        {/* Background grid pattern */}
        <div
          style={{
            position: "absolute",
            top: -100,
            left: -100,
            right: -100,
            bottom: -100,
            backgroundImage: `
              linear-gradient(rgba(0, 212, 255, 0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 212, 255, 0.03) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
            opacity: 0.5,
          }}
        />
      </div>

      {/* Radial light burst effect */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: interpolate(frame, [30, 70], [200, 600]),
          height: interpolate(frame, [30, 70], [200, 600]),
          background:
            "radial-gradient(circle, rgba(0, 212, 255, 0.15) 0%, transparent 70%)",
          filter: "blur(40px)",
          opacity: interpolate(frame, [30, 50, 70, 90], [0, 0.8, 0.8, 0.3]),
        }}
      />

      {/* Shrinking terminal */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: `translate(-50%, -50%) scale(${terminalScale})`,
          opacity: terminalOpacity,
        }}
      >
        <TerminalWindow />
      </div>

      {/* Center node appearing */}
      <div
        style={{
          position: "absolute",
          top: "45%",
          left: "50%",
          transform: `translate(-50%, -50%) scale(${centerNodeScale})`,
          opacity: centerNodeOpacity,
        }}
      >
        <CenterNode glowIntensity={1.5} showLabel={false} />
      </div>

      {/* "Let's zoom out" text */}
      <div
        style={{
          position: "absolute",
          bottom: 100,
          left: "50%",
          transform: "translateX(-50%)",
          textAlign: "center",
          opacity: textOpacity,
        }}
      >
        <div
          style={{
            fontSize: 36,
            fontWeight: 600,
            color: "#ffffff",
            textShadow: "0 0 30px rgba(0, 212, 255, 0.5)",
          }}
        >
          让我们换个视角...
        </div>
      </div>
    </AbsoluteFill>
  );
};

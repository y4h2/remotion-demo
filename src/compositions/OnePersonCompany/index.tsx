import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, interpolate } from "remotion";
import { z } from "zod";
import { CanvasPanoramaScene, canvasPanoramaSchema } from "./scenes/CanvasPanoramaScene";
import { ClosingScene } from "./scenes/ClosingScene";

// Export schema for Root.tsx
export const onePersonCompanySchema = z.object({
  initialScale: canvasPanoramaSchema.shape.initialScale,
  zoomStartFrame: canvasPanoramaSchema.shape.zoomStartFrame,
  zoomEndFrame: canvasPanoramaSchema.shape.zoomEndFrame,
});

export type OnePersonCompanyProps = z.infer<typeof onePersonCompanySchema>;

// Scene timing configuration (in frames at 30fps)
// Simplified: Terminal -> Panorama (6s) -> Closing (3s) = 9s (270 frames)
const SCENE_CONFIG = {
  panorama: { start: 0, duration: 180 }, // 6s: terminal typing + zoom out to panorama
  closing: { start: 180, duration: 90 }, // 3s: final message
};

// Transition overlay component for smooth fades
const TransitionOverlay: React.FC<{
  frame: number;
  fadeInStart: number;
  fadeInEnd: number;
  fadeOutStart: number;
  fadeOutEnd: number;
}> = ({ frame, fadeInStart, fadeInEnd, fadeOutStart, fadeOutEnd }) => {
  let opacity = 0;

  if (frame >= fadeInStart && frame < fadeInEnd) {
    opacity = interpolate(frame, [fadeInStart, fadeInEnd], [0, 1]);
  } else if (frame >= fadeInEnd && frame < fadeOutStart) {
    opacity = 1;
  } else if (frame >= fadeOutStart && frame <= fadeOutEnd) {
    opacity = interpolate(frame, [fadeOutStart, fadeOutEnd], [1, 0]);
  }

  if (opacity === 0) return null;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0a0f1c",
        opacity,
        pointerEvents: "none",
      }}
    />
  );
};

export const OnePersonCompany: React.FC<OnePersonCompanyProps> = ({
  initialScale = 1.3,
  zoomStartFrame = 50,
  zoomEndFrame = 150,
}) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0a0f1c",
        fontFamily:
          "'Inter', 'Noto Sans SC', -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      {/* Scene 1: Canvas Panorama - Terminal to Full Layout (frames 0-180) */}
      <Sequence
        from={SCENE_CONFIG.panorama.start}
        durationInFrames={SCENE_CONFIG.panorama.duration}
      >
        <CanvasPanoramaScene
          initialScale={initialScale}
          zoomStartFrame={zoomStartFrame}
          zoomEndFrame={zoomEndFrame}
        />
      </Sequence>

      {/* Scene 2: Closing (frames 180-270) */}
      <Sequence
        from={SCENE_CONFIG.closing.start}
        durationInFrames={SCENE_CONFIG.closing.duration}
      >
        <ClosingScene />
      </Sequence>

      {/* Transition: Panorama to Closing */}
      <TransitionOverlay
        frame={frame}
        fadeInStart={175}
        fadeInEnd={180}
        fadeOutStart={180}
        fadeOutEnd={185}
      />
    </AbsoluteFill>
  );
};

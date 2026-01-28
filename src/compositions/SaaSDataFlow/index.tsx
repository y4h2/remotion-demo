import React from "react";
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  interpolate,
} from "remotion";
import { OpeningScene } from "./scenes/OpeningScene";
import { DocumentsScene } from "./scenes/DocumentsScene";
import { DataFlowScene } from "./scenes/DataFlowScene";
import { ProcessingScene } from "./scenes/ProcessingScene";
import { DashboardScene } from "./scenes/DashboardScene";

// Scene timing configuration (in frames at 30fps)
const SCENES = {
  opening: { start: 0, duration: 90 }, // 3s
  documents: { start: 75, duration: 120 }, // 4s, starts 0.5s before opening ends
  dataFlow: { start: 180, duration: 150 }, // 5s
  processing: { start: 315, duration: 120 }, // 4s
  dashboard: { start: 420, duration: 120 }, // 4s
};

// Transition duration in frames (0.5s at 30fps)
const TRANSITION_DURATION = 15;

interface FadeTransitionProps {
  children: React.ReactNode;
  startFrame: number;
  duration: number;
}

const FadeTransition: React.FC<FadeTransitionProps> = ({
  children,
  startFrame,
  duration,
}) => {
  const frame = useCurrentFrame();

  // Fade in at start
  const fadeIn = interpolate(frame, [0, TRANSITION_DURATION], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Fade out at end
  const fadeOut = interpolate(
    frame,
    [duration - TRANSITION_DURATION, duration],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const opacity = Math.min(fadeIn, fadeOut);

  return (
    <AbsoluteFill style={{ opacity }}>
      {children}
    </AbsoluteFill>
  );
};

export const SaaSDataFlow: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #0A0F1C 0%, #1A1F3C 100%)",
      }}
    >
      {/* Scene 1: Opening */}
      <Sequence from={SCENES.opening.start} durationInFrames={SCENES.opening.duration}>
        <FadeTransition
          startFrame={SCENES.opening.start}
          duration={SCENES.opening.duration}
        >
          <OpeningScene />
        </FadeTransition>
      </Sequence>

      {/* Scene 2: Documents */}
      <Sequence from={SCENES.documents.start} durationInFrames={SCENES.documents.duration}>
        <FadeTransition
          startFrame={SCENES.documents.start}
          duration={SCENES.documents.duration}
        >
          <DocumentsScene />
        </FadeTransition>
      </Sequence>

      {/* Scene 3: Data Flow */}
      <Sequence from={SCENES.dataFlow.start} durationInFrames={SCENES.dataFlow.duration}>
        <FadeTransition
          startFrame={SCENES.dataFlow.start}
          duration={SCENES.dataFlow.duration}
        >
          <DataFlowScene />
        </FadeTransition>
      </Sequence>

      {/* Scene 4: Processing */}
      <Sequence from={SCENES.processing.start} durationInFrames={SCENES.processing.duration}>
        <FadeTransition
          startFrame={SCENES.processing.start}
          duration={SCENES.processing.duration}
        >
          <ProcessingScene />
        </FadeTransition>
      </Sequence>

      {/* Scene 5: Dashboard */}
      <Sequence from={SCENES.dashboard.start} durationInFrames={SCENES.dashboard.duration}>
        <FadeTransition
          startFrame={SCENES.dashboard.start}
          duration={SCENES.dashboard.duration}
        >
          <DashboardScene />
        </FadeTransition>
      </Sequence>
    </AbsoluteFill>
  );
};

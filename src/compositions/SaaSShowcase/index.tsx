import React from "react";
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  interpolate,
} from "remotion";
import { ParticleExplosion } from "./scenes/ParticleExplosion";
import { PainPoints } from "./scenes/PainPoints";
import { ProductDemo } from "./scenes/ProductDemo";
import { DataMagic } from "./scenes/DataMagic";
import { MetricsReveal } from "./scenes/MetricsReveal";
import { ClosingCTA } from "./scenes/ClosingCTA";
import { COLORS } from "./utils/easing";

// Scene timing configuration (in frames at 30fps)
// Total: ~26 seconds (780 frames)
const SCENES = {
  explosion: { start: 0, duration: 90 }, // 3s - Opening particle explosion
  painPoints: { start: 75, duration: 120 }, // 4s - Pain points showcase
  productDemo: { start: 180, duration: 180 }, // 6s - Product interface demo
  dataMagic: { start: 345, duration: 150 }, // 5s - Data transformation
  metrics: { start: 480, duration: 120 }, // 4s - Metrics reveal
  closing: { start: 585, duration: 195 }, // 6.5s - Closing CTA (extended to fill)
};

// Transition duration in frames (0.5s at 30fps)
const TRANSITION_DURATION = 15;

interface FadeTransitionProps {
  children: React.ReactNode;
  duration: number;
  fadeIn?: boolean;
  fadeOut?: boolean;
}

const FadeTransition: React.FC<FadeTransitionProps> = ({
  children,
  duration,
  fadeIn = true,
  fadeOut = true,
}) => {
  const frame = useCurrentFrame();

  // Fade in at start
  const fadeInOpacity = fadeIn
    ? interpolate(frame, [0, TRANSITION_DURATION], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;

  // Fade out at end
  const fadeOutOpacity = fadeOut
    ? interpolate(
        frame,
        [duration - TRANSITION_DURATION, duration],
        [1, 0],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }
      )
    : 1;

  const opacity = Math.min(fadeInOpacity, fadeOutOpacity);

  return <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>;
};

export const SaaSShowcase: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${COLORS.backgroundStart} 0%, ${COLORS.backgroundEnd} 100%)`,
      }}
    >
      {/* Scene 1: Particle Explosion Opening */}
      <Sequence
        from={SCENES.explosion.start}
        durationInFrames={SCENES.explosion.duration}
      >
        <FadeTransition duration={SCENES.explosion.duration} fadeIn={false}>
          <ParticleExplosion />
        </FadeTransition>
      </Sequence>

      {/* Scene 2: Pain Points */}
      <Sequence
        from={SCENES.painPoints.start}
        durationInFrames={SCENES.painPoints.duration}
      >
        <FadeTransition duration={SCENES.painPoints.duration}>
          <PainPoints />
        </FadeTransition>
      </Sequence>

      {/* Scene 3: Product Demo (Core Scene) */}
      <Sequence
        from={SCENES.productDemo.start}
        durationInFrames={SCENES.productDemo.duration}
      >
        <FadeTransition duration={SCENES.productDemo.duration}>
          <ProductDemo />
        </FadeTransition>
      </Sequence>

      {/* Scene 4: Data Magic / Transformation */}
      <Sequence
        from={SCENES.dataMagic.start}
        durationInFrames={SCENES.dataMagic.duration}
      >
        <FadeTransition duration={SCENES.dataMagic.duration}>
          <DataMagic />
        </FadeTransition>
      </Sequence>

      {/* Scene 5: Metrics Reveal */}
      <Sequence
        from={SCENES.metrics.start}
        durationInFrames={SCENES.metrics.duration}
      >
        <FadeTransition duration={SCENES.metrics.duration}>
          <MetricsReveal />
        </FadeTransition>
      </Sequence>

      {/* Scene 6: Closing CTA */}
      <Sequence
        from={SCENES.closing.start}
        durationInFrames={SCENES.closing.duration}
      >
        <FadeTransition duration={SCENES.closing.duration} fadeOut={false}>
          <ClosingCTA />
        </FadeTransition>
      </Sequence>
    </AbsoluteFill>
  );
};

import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  staticFile,
  Sequence,
} from "remotion";
import { Video } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";

// Epic title component with animation
const EpicTitle: React.FC<{ text: string; subtitle?: string }> = ({
  text,
  subtitle,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = interpolate(frame, [0, 0.5 * fps], [0, 1], {
    extrapolateRight: "clamp",
  });

  const scale = interpolate(frame, [0, 0.5 * fps], [1.2, 1], {
    extrapolateRight: "clamp",
  });

  const subtitleOpacity = interpolate(
    frame,
    [0.3 * fps, 0.8 * fps],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const glowIntensity = interpolate(
    frame,
    [0, 1 * fps, 2 * fps],
    [0, 20, 10],
    {
      extrapolateRight: "clamp",
    }
  );

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "transparent",
      }}
    >
      <div
        style={{
          opacity,
          transform: `scale(${scale})`,
          textAlign: "center",
        }}
      >
        <h1
          style={{
            color: "#D4AF37",
            fontSize: 72,
            fontWeight: "bold",
            fontFamily: "Arial Black, sans-serif",
            textTransform: "uppercase",
            letterSpacing: 8,
            textShadow: `0 0 ${glowIntensity}px #D4AF37, 0 0 ${glowIntensity * 2}px #8B0000`,
            margin: 0,
          }}
        >
          {text}
        </h1>
        {subtitle && (
          <p
            style={{
              color: "#C0C0C0",
              fontSize: 28,
              fontFamily: "Arial, sans-serif",
              letterSpacing: 4,
              opacity: subtitleOpacity,
              marginTop: 20,
              textShadow: "0 0 10px #000",
            }}
          >
            {subtitle}
          </p>
        )}
      </div>
    </AbsoluteFill>
  );
};

// Animated caption/subtitle overlay
const Caption: React.FC<{ text: string; position?: "top" | "bottom" }> = ({
  text,
  position = "bottom",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = interpolate(frame, [0, 0.3 * fps], [0, 1], {
    extrapolateRight: "clamp",
  });

  const translateY = interpolate(frame, [0, 0.3 * fps], [20, 0], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: position === "top" ? "flex-start" : "flex-end",
        alignItems: "center",
        padding: 60,
      }}
    >
      <div
        style={{
          opacity,
          transform: `translateY(${translateY}px)`,
          backgroundColor: "rgba(0, 0, 0, 0.7)",
          padding: "15px 40px",
          borderRadius: 4,
          borderLeft: "4px solid #D4AF37",
        }}
      >
        <p
          style={{
            color: "#FFFFFF",
            fontSize: 24,
            fontFamily: "Arial, sans-serif",
            margin: 0,
            textShadow: "0 2px 4px rgba(0,0,0,0.5)",
          }}
        >
          {text}
        </p>
      </div>
    </AbsoluteFill>
  );
};

// Vignette overlay effect
const Vignette: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.8) 100%)",
        pointerEvents: "none",
      }}
    />
  );
};

// Red tint overlay for dramatic effect
const DramaticOverlay: React.FC<{ intensity?: number }> = ({
  intensity = 0.15,
}) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: `rgba(139, 0, 0, ${intensity})`,
        mixBlendMode: "overlay",
        pointerEvents: "none",
      }}
    />
  );
};

// Scene 1: Space/Galaxy intro
const SpaceIntroScene: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Video
        src={staticFile("videos/epic_space_galaxy_cinematic_1_pexels.mp4")}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
        volume={0}
        trimBefore={0}
        trimAfter={4 * fps}
      />
      <Vignette />
      <DramaticOverlay intensity={0.1} />
      <Sequence from={0.5 * fps} premountFor={0.5 * fps}>
        <EpicTitle
          text="WARHAMMER 40K"
          subtitle="In the grim darkness of the far future"
        />
      </Sequence>
    </AbsoluteFill>
  );
};

// Scene 2: Warrior/Battle scene
const WarriorScene: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Video
        src={staticFile("videos/dark_warrior_soldier_armor_1_pexels.mp4")}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
        volume={0}
        trimBefore={2 * fps}
        trimAfter={8 * fps}
      />
      <Vignette />
      <DramaticOverlay intensity={0.2} />
      <Sequence from={1 * fps} premountFor={0.5 * fps}>
        <Caption text="There is only war..." position="bottom" />
      </Sequence>
    </AbsoluteFill>
  );
};

// Scene 3: Second warrior clip
const BattleScene: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Video
        src={staticFile("videos/dark_warrior_soldier_armor_2_pexels.mp4")}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
        volume={0}
        trimBefore={1 * fps}
        trimAfter={5 * fps}
      />
      <Vignette />
      <DramaticOverlay intensity={0.25} />
      <Sequence from={0.5 * fps} premountFor={0.5 * fps}>
        <Caption text="The Emperor Protects" position="bottom" />
      </Sequence>
    </AbsoluteFill>
  );
};

// Scene 4: Epic space finale
const SpaceFinaleScene: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();

  const zoomScale = interpolate(frame, [0, 4 * fps], [1, 1.1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <div
        style={{
          width: "100%",
          height: "100%",
          transform: `scale(${zoomScale})`,
        }}
      >
        <Video
          src={staticFile("videos/epic_space_galaxy_cinematic_2_pexels.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          volume={0}
          trimBefore={5 * fps}
          trimAfter={10 * fps}
        />
      </div>
      <Vignette />
      <DramaticOverlay intensity={0.15} />
      <Sequence from={1 * fps} premountFor={0.5 * fps}>
        <EpicTitle text="FOR THE EMPEROR" />
      </Sequence>
    </AbsoluteFill>
  );
};

// Main composition with transitions
export const MyComposition: React.FC = () => {
  const { fps } = useVideoConfig();

  const scene1Duration = 4 * fps; // 4 seconds
  const scene2Duration = 5 * fps; // 5 seconds
  const scene3Duration = 4 * fps; // 4 seconds
  const scene4Duration = 5 * fps; // 5 seconds
  const transitionDuration = 0.5 * fps; // 0.5 second transitions

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <TransitionSeries>
        {/* Scene 1: Space intro with title */}
        <TransitionSeries.Sequence durationInFrames={scene1Duration}>
          <SpaceIntroScene />
        </TransitionSeries.Sequence>

        {/* Fade transition */}
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: transitionDuration })}
        />

        {/* Scene 2: Warrior scene */}
        <TransitionSeries.Sequence durationInFrames={scene2Duration}>
          <WarriorScene />
        </TransitionSeries.Sequence>

        {/* Slide transition */}
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: transitionDuration })}
        />

        {/* Scene 3: Battle scene */}
        <TransitionSeries.Sequence durationInFrames={scene3Duration}>
          <BattleScene />
        </TransitionSeries.Sequence>

        {/* Fade transition */}
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: transitionDuration })}
        />

        {/* Scene 4: Epic finale */}
        <TransitionSeries.Sequence durationInFrames={scene4Duration}>
          <SpaceFinaleScene />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};

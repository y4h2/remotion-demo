import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { GlowButton } from "../components/GlowButton";
import { NeonText } from "../components/NeonText";
import { COLORS } from "../utils/easing";

export const ClosingCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const centerX = 960;
  const centerY = 540;

  // Convergence animation - elements move to center
  const convergeProgress = interpolate(frame, [0, 40], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Logo reveal
  const logoProgress = spring({
    frame: frame - 20,
    fps,
    config: { damping: 10, stiffness: 60, mass: 1 },
  });

  const logoScale = interpolate(logoProgress, [0, 1], [0.5, 1]);
  const logoOpacity = interpolate(logoProgress, [0, 0.5], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Rotating outer ring
  const ringRotation = (frame - 20) * 0.5;

  // Background particles converging to center
  const particles = Array.from({ length: 50 }, (_, i) => {
    const angle = (i / 50) * Math.PI * 2;
    const maxRadius = 800;
    const currentRadius = maxRadius * (1 - convergeProgress * 0.8);
    const x = centerX + Math.cos(angle) * currentRadius;
    const y = centerY + Math.sin(angle) * currentRadius;
    const opacity = interpolate(convergeProgress, [0, 0.5, 1], [0.2, 0.5, 0]);

    return { x, y, opacity, size: 3 + (i % 4) };
  });

  // Slogan animation
  const sloganProgress = spring({
    frame: frame - 50,
    fps,
    config: { damping: 15, stiffness: 80, mass: 1 },
  });

  // Button animation
  const buttonProgress = spring({
    frame: frame - 70,
    fps,
    config: { damping: 12, stiffness: 60, mass: 1 },
  });

  // URL animation
  const urlOpacity = interpolate(frame, [85, 100], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Starfield background
  const stars = Array.from({ length: 100 }, (_, i) => ({
    x: Math.random() * 1920,
    y: Math.random() * 1080,
    size: 1 + Math.random() * 2,
    twinkleOffset: i * 0.1,
  }));

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse at center, ${COLORS.backgroundEnd} 0%, ${COLORS.backgroundStart} 100%)`,
      }}
    >
      {/* Starfield */}
      {stars.map((star, i) => {
        const twinkle = interpolate(
          Math.sin((frame + star.twinkleOffset * 30) * 0.1),
          [-1, 1],
          [0.3, 1]
        );

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: star.x,
              top: star.y,
              width: star.size,
              height: star.size,
              borderRadius: "50%",
              background: COLORS.white,
              opacity: twinkle * 0.6,
            }}
          />
        );
      })}

      {/* Converging particles */}
      {particles.map((particle, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: particle.x,
            top: particle.y,
            width: particle.size,
            height: particle.size,
            borderRadius: "50%",
            background: i % 2 === 0 ? COLORS.primary : COLORS.secondary,
            opacity: particle.opacity,
            transform: "translate(-50%, -50%)",
            boxShadow: `0 0 ${particle.size * 2}px ${i % 2 === 0 ? COLORS.primary : COLORS.secondary}`,
          }}
        />
      ))}

      {/* Central glow burst */}
      <div
        style={{
          position: "absolute",
          top: centerY,
          left: centerX,
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: `radial-gradient(circle,
            rgba(0, 212, 255, ${0.3 * logoProgress}) 0%,
            rgba(124, 58, 237, ${0.2 * logoProgress}) 40%,
            transparent 70%)`,
          transform: "translate(-50%, -50%)",
          filter: "blur(40px)",
        }}
      />

      {/* Outer rotating ring */}
      <div
        style={{
          position: "absolute",
          top: centerY,
          left: centerX,
          width: 280,
          height: 280,
          border: `2px solid rgba(0, 212, 255, ${0.4 * logoOpacity})`,
          borderRadius: "50%",
          transform: `translate(-50%, -50%) rotate(${ringRotation}deg)`,
          opacity: logoOpacity,
        }}
      >
        {/* Ring accent dots */}
        {[0, 60, 120, 180, 240, 300].map((angle, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              width: 8,
              height: 8,
              background: i % 2 === 0 ? COLORS.primary : COLORS.secondary,
              borderRadius: "50%",
              top: "50%",
              left: "50%",
              transform: `rotate(${angle}deg) translateY(-140px) translate(-50%, -50%)`,
              boxShadow: `0 0 10px ${i % 2 === 0 ? COLORS.primary : COLORS.secondary}`,
            }}
          />
        ))}
      </div>

      {/* Main logo */}
      <div
        style={{
          position: "absolute",
          top: centerY - 100,
          left: centerX,
          transform: `translate(-50%, -50%) scale(${logoScale})`,
          opacity: logoOpacity,
        }}
      >
        <div
          style={{
            width: 180,
            height: 180,
            borderRadius: "50%",
            background: `linear-gradient(135deg, ${COLORS.primary} 0%, ${COLORS.secondary} 100%)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: `
              0 0 60px rgba(0, 212, 255, 0.6),
              0 0 120px rgba(124, 58, 237, 0.4),
              inset 0 0 40px rgba(255, 255, 255, 0.2)
            `,
            border: "3px solid rgba(255, 255, 255, 0.3)",
          }}
        >
          <span
            style={{
              fontSize: 48,
              fontWeight: 800,
              fontFamily: "system-ui",
              color: COLORS.white,
              textShadow: "0 4px 20px rgba(0,0,0,0.3)",
            }}
          >
            T2X
          </span>
        </div>
      </div>

      {/* Brand name */}
      <div
        style={{
          position: "absolute",
          top: centerY + 60,
          left: centerX,
          transform: "translate(-50%, 0)",
        }}
      >
        <NeonText
          text="Thought2X"
          fontSize={56}
          delay={40}
          color={COLORS.white}
          glowColor={COLORS.primary}
        />
      </div>

      {/* Slogan */}
      <div
        style={{
          position: "absolute",
          top: centerY + 140,
          left: centerX,
          transform: "translate(-50%, 0)",
          opacity: interpolate(sloganProgress, [0, 0.5], [0, 1], {
            extrapolateRight: "clamp",
          }),
        }}
      >
        <p
          style={{
            fontSize: 22,
            color: COLORS.gray,
            fontFamily: "system-ui",
            margin: 0,
            letterSpacing: 4,
          }}
        >
          Transform Data Into Decisions
        </p>
      </div>

      {/* CTA Button */}
      <div
        style={{
          position: "absolute",
          top: centerY + 220,
          left: centerX,
          transform: "translate(-50%, 0)",
          opacity: interpolate(buttonProgress, [0, 0.5], [0, 1], {
            extrapolateRight: "clamp",
          }),
        }}
      >
        <GlowButton text="Start Free Trial" delay={70} />
      </div>

      {/* Website URL */}
      <div
        style={{
          position: "absolute",
          bottom: 60,
          left: centerX,
          transform: "translate(-50%, 0)",
          opacity: urlOpacity,
        }}
      >
        <span
          style={{
            fontSize: 18,
            color: COLORS.primary,
            fontFamily: "monospace",
            letterSpacing: 2,
            textShadow: `0 0 10px ${COLORS.primary}`,
          }}
        >
          thought2x.com
        </span>
      </div>

      {/* Corner accents */}
      {/* Top left */}
      <div
        style={{
          position: "absolute",
          top: 40,
          left: 40,
          width: 80,
          height: 80,
          borderTop: `2px solid ${COLORS.primary}44`,
          borderLeft: `2px solid ${COLORS.primary}44`,
          opacity: logoOpacity,
        }}
      />
      {/* Top right */}
      <div
        style={{
          position: "absolute",
          top: 40,
          right: 40,
          width: 80,
          height: 80,
          borderTop: `2px solid ${COLORS.primary}44`,
          borderRight: `2px solid ${COLORS.primary}44`,
          opacity: logoOpacity,
        }}
      />
      {/* Bottom left */}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: 40,
          width: 80,
          height: 80,
          borderBottom: `2px solid ${COLORS.primary}44`,
          borderLeft: `2px solid ${COLORS.primary}44`,
          opacity: logoOpacity,
        }}
      />
      {/* Bottom right */}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          right: 40,
          width: 80,
          height: 80,
          borderBottom: `2px solid ${COLORS.primary}44`,
          borderRight: `2px solid ${COLORS.primary}44`,
          opacity: logoOpacity,
        }}
      />
    </AbsoluteFill>
  );
};

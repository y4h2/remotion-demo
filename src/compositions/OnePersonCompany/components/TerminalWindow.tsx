import React from "react";
import { useCurrentFrame } from "remotion";

interface TerminalWindowProps {
  scale?: number;
  opacity?: number;
}

const codeLines = [
  "$ npm run build",
  "",
  "Building project...",
  "✓ Compiled successfully",
  "",
  "$ git push origin main",
  "Enumerating objects: 42",
  "Writing objects: 100%",
  "✓ Push complete",
  "",
  "$ npm run deploy",
  "Deploying to production...",
  "✓ Deployed successfully",
];

export const TerminalWindow: React.FC<TerminalWindowProps> = ({
  scale = 1,
  opacity = 1,
}) => {
  const frame = useCurrentFrame();

  // Calculate how many characters to show based on frame
  const charsPerFrame = 2;
  const totalChars = frame * charsPerFrame;

  // Build displayed text with cursor
  let charCount = 0;
  let displayLines: string[] = [];
  let cursorLineIndex = 0;

  for (let i = 0; i < codeLines.length; i++) {
    const line = codeLines[i];
    if (charCount + line.length <= totalChars) {
      displayLines.push(line);
      charCount += line.length + 1; // +1 for newline
      cursorLineIndex = i;
    } else {
      const remainingChars = totalChars - charCount;
      displayLines.push(line.slice(0, remainingChars));
      cursorLineIndex = i;
      break;
    }
  }

  // Cursor blink effect
  const cursorVisible = Math.floor(frame / 15) % 2 === 0;

  return (
    <div
      style={{
        transform: `scale(${scale})`,
        opacity,
        width: 1200,
        height: 700,
        backgroundColor: "#1a1a2e",
        borderRadius: 16,
        overflow: "hidden",
        boxShadow: "0 25px 80px rgba(0, 212, 255, 0.3)",
        fontFamily: "'SF Mono', 'Monaco', 'Inconsolata', monospace",
      }}
    >
      {/* Terminal header */}
      <div
        style={{
          height: 40,
          backgroundColor: "#16213e",
          display: "flex",
          alignItems: "center",
          padding: "0 16px",
          gap: 8,
        }}
      >
        <div
          style={{
            width: 14,
            height: 14,
            borderRadius: "50%",
            backgroundColor: "#ff5f56",
          }}
        />
        <div
          style={{
            width: 14,
            height: 14,
            borderRadius: "50%",
            backgroundColor: "#ffbd2e",
          }}
        />
        <div
          style={{
            width: 14,
            height: 14,
            borderRadius: "50%",
            backgroundColor: "#27c93f",
          }}
        />
        <span
          style={{
            marginLeft: 20,
            color: "#a0aec0",
            fontSize: 14,
          }}
        >
          terminal — one-person-company
        </span>
      </div>

      {/* Terminal content */}
      <div
        style={{
          padding: 24,
          fontSize: 18,
          lineHeight: 1.6,
          color: "#e2e8f0",
        }}
      >
        {displayLines.map((line, index) => (
          <div key={index} style={{ minHeight: 28 }}>
            <span
              style={{
                color: line.startsWith("$")
                  ? "#00d4ff"
                  : line.startsWith("✓")
                    ? "#27c93f"
                    : "#e2e8f0",
              }}
            >
              {line}
            </span>
            {index === cursorLineIndex && cursorVisible && (
              <span
                style={{
                  display: "inline-block",
                  width: 10,
                  height: 22,
                  backgroundColor: "#00d4ff",
                  marginLeft: 2,
                  verticalAlign: "middle",
                }}
              />
            )}
          </div>
        ))}
      </div>

      {/* Glow effect */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse at center, rgba(0, 212, 255, 0.05) 0%, transparent 70%)",
        }}
      />
    </div>
  );
};

import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";

type TerminalWindowProps = {
  lines: string[];
  x: number;
  y: number;
  width: number;
  delay: number;
};

export const TerminalWindow: React.FC<TerminalWindowProps> = ({
  lines,
  x,
  y,
  width,
  delay,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: frame - delay,
    fps,
    config: { damping: 20, stiffness: 100 },
  });

  const opacity = interpolate(entrance, [0, 1], [0, 0.9]);
  const scale = interpolate(entrance, [0, 1], [0.95, 1]);

  // Total text content
  const totalChars = lines.reduce((sum, line) => sum + line.length, 0);
  // Typing over 2 seconds (60 frames at 30fps)
  const typingFrames = 60;
  const elapsed = Math.max(0, frame - delay);
  const charsToShow = Math.floor(
    interpolate(elapsed, [0, typingFrames], [0, totalChars], {
      extrapolateRight: "clamp",
    })
  );

  // Build visible lines
  let remaining = charsToShow;
  const visibleLines: string[] = [];
  for (const line of lines) {
    if (remaining <= 0) break;
    const chars = Math.min(remaining, line.length);
    visibleLines.push(line.slice(0, chars));
    remaining -= chars;
  }

  // Blinking cursor
  const cursorOpacity = Math.sin(frame * 0.3) > 0 ? 1 : 0;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width,
        opacity,
        transform: `scale(${scale})`,
        borderRadius: 8,
        overflow: "hidden",
        border: "1px solid #333",
      }}
    >
      {/* Title bar */}
      <div
        style={{
          background: "#1a1a1a",
          padding: "8px 12px",
          display: "flex",
          gap: 6,
          alignItems: "center",
        }}
      >
        <div
          style={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            background: "#ff5f57",
          }}
        />
        <div
          style={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            background: "#ffbd2e",
          }}
        />
        <div
          style={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            background: "#28c840",
          }}
        />
      </div>
      {/* Body */}
      <div
        style={{
          background: "#0d0d0d",
          padding: "10px 14px",
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 13,
          lineHeight: 1.6,
        }}
      >
        {visibleLines.map((line, i) => (
          <div key={i} style={{ color: i === 0 ? "#22d3ee" : "#4ade80" }}>
            {i === 0 ? "$ " : ""}
            {line}
            {i === visibleLines.length - 1 && (
              <span style={{ opacity: cursorOpacity, color: "#fff" }}>|</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

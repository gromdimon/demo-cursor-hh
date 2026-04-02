import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";

type CodeSnippetProps = {
  code: string;
  x: number;
  y: number;
  delay: number;
  color?: string;
};

export const CodeSnippet: React.FC<CodeSnippetProps> = ({
  code,
  x,
  y,
  delay,
  color = "#22d3ee",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: frame - delay,
    fps,
    config: { damping: 15, stiffness: 120 },
  });

  const opacity = interpolate(entrance, [0, 1], [0, 0.7]);
  const scale = interpolate(entrance, [0, 1], [0.8, 1]);
  const translateY = interpolate(entrance, [0, 1], [20, 0]);

  // Slow float upward over 3 seconds (90 frames at 30fps)
  const floatY = interpolate(frame - delay, [0, 90], [0, -30], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        opacity,
        transform: `scale(${scale}) translateY(${translateY + floatY}px)`,
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 14,
        color,
        background: "rgba(13, 13, 13, 0.9)",
        border: `1px solid ${color}30`,
        borderRadius: 6,
        padding: "6px 12px",
        whiteSpace: "nowrap",
      }}
    >
      {code}
    </div>
  );
};

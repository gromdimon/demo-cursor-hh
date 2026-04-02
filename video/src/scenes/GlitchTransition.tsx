import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";

export const GlitchTransition: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const duration = fps; // 1 second
  const progress = frame / duration;

  // Fade to black then back (0 -> 1 -> 0)
  const blackOpacity = interpolate(
    frame,
    [0, duration * 0.5, duration],
    [0, 1, 0],
    { extrapolateRight: "clamp" }
  );

  // Glitch slices fading out
  const sliceOpacity = interpolate(frame, [0, duration], [1, 0], {
    extrapolateRight: "clamp",
  });

  // Scanline position
  const scanlineY = interpolate(frame, [0, duration], [0, 1080], {
    extrapolateRight: "clamp",
  });

  const slices = Array.from({ length: 12 }, (_, i) => {
    const sliceHeight = 1080 / 12;
    const offset = Math.sin(progress * Math.PI * 2 + i * 0.8) * 40;
    const isEven = i % 2 === 0;

    return (
      <div
        key={i}
        style={{
          position: "absolute",
          top: i * sliceHeight,
          left: 0,
          width: "100%",
          height: sliceHeight,
          transform: `translateX(${offset}px)`,
          opacity: sliceOpacity,
          background: isEven
            ? "rgba(34, 211, 238, 0.063)"
            : "rgba(74, 222, 128, 0.063)",
        }}
      />
    );
  });

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        position: "relative",
        overflow: "hidden",
        background: "#0d0d0d",
      }}
    >
      {slices}

      {/* Scanline */}
      <div
        style={{
          position: "absolute",
          top: scanlineY,
          left: 0,
          right: 0,
          height: 3,
          background: "#22d3ee",
          opacity: 0.8,
          boxShadow: "0 0 20px #22d3ee, 0 0 40px #22d3ee",
        }}
      />

      {/* Black fade overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "#000",
          opacity: blackOpacity,
        }}
      />
    </div>
  );
};

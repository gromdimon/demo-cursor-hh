import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";

export const WipeTransition: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = fps;

  // red line sweeps left to right
  const lineX = interpolate(frame, [0, duration * 0.6], [0, 1080], {
    extrapolateRight: "clamp",
  });

  // black fills in behind the line
  const fillWidth = interpolate(frame, [duration * 0.1, duration * 0.7], [0, 1080], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // fade out at the end
  const fadeOut = interpolate(frame, [duration * 0.7, duration], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        position: "relative",
        overflow: "hidden",
        background: "#000",
      }}
    >
      {/* black fill sweeping in */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: fillWidth,
          height: "100%",
          background: "#000",
        }}
      />

      {/* red sweep line */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: lineX,
          width: 4,
          height: "100%",
          background: "#ff0000",
          opacity: fadeOut,
        }}
      />
    </div>
  );
};

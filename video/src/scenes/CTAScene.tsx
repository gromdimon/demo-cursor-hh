import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";

type CTASceneProps = {
  handle: string;
  tagline: string;
};

export const CTAScene: React.FC<CTASceneProps> = ({ handle, tagline }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const taglineSpring = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 100 },
  });
  const taglineOpacity = interpolate(taglineSpring, [0, 1], [0, 1]);
  const taglineY = interpolate(taglineSpring, [0, 1], [30, 0]);

  const handleSpring = spring({
    frame: frame - 15,
    fps,
    config: { damping: 18, stiffness: 100 },
  });
  const handleOpacity = interpolate(handleSpring, [0, 1], [0, 1]);
  const handleY = interpolate(handleSpring, [0, 1], [20, 0]);

  const labelSpring = spring({
    frame: frame - 30,
    fps,
    config: { damping: 18, stiffness: 100 },
  });
  const labelOpacity = interpolate(labelSpring, [0, 1], [0, 1]);

  // red block accent - grows in
  const blockWidth = interpolate(frame, [0, 20], [0, 80], {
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
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* red accent block - top left */}
      <div
        style={{
          position: "absolute",
          top: 80,
          left: 80,
          width: blockWidth,
          height: blockWidth,
          background: "#ff0000",
        }}
      />

      {/* center content */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
        }}
      >
        <div
          style={{
            opacity: taglineOpacity,
            transform: `translateY(${taglineY}px)`,
            fontFamily: "'Satoshi', system-ui, sans-serif",
            fontSize: 52,
            fontWeight: 700,
            color: "#fff",
            textAlign: "center",
            textTransform: "lowercase",
          }}
        >
          {tagline}
        </div>

        {/* red divider */}
        <div
          style={{
            width: 60,
            height: 3,
            background: "#ff0000",
            opacity: handleOpacity,
          }}
        />

        <div
          style={{
            opacity: handleOpacity,
            transform: `translateY(${handleY}px)`,
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 28,
            color: "#ff0000",
          }}
        >
          {handle}
        </div>

        <div
          style={{
            opacity: labelOpacity,
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 18,
            color: "#666",
          }}
        >
          cursor meetup hamburg - apr 2026
        </div>
      </div>

      {/* red accent block - bottom right */}
      <div
        style={{
          position: "absolute",
          bottom: 80,
          right: 80,
          width: blockWidth,
          height: blockWidth,
          background: "#ff0000",
          opacity: 0.6,
        }}
      />
    </div>
  );
};

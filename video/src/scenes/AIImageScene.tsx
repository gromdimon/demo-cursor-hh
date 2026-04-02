import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate, Img } from "remotion";

type AIImageSceneProps = {
  imagePath: string;
  caption: string;
};

export const AIImageScene: React.FC<AIImageSceneProps> = ({
  imagePath,
  caption,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Image fade in over 1 second (30 frames)
  const imageOpacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Slow zoom 1.0 -> 1.1 over 3 seconds (90 frames)
  const zoom = interpolate(frame, [0, 90], [1.0, 1.1], {
    extrapolateRight: "clamp",
  });

  // Caption slide up with spring, delay 0.5s (15 frames)
  const captionSpring = spring({
    frame: frame - 15,
    fps,
    config: { damping: 15, stiffness: 120 },
  });

  const captionY = interpolate(captionSpring, [0, 1], [40, 0]);
  const captionOpacity = interpolate(captionSpring, [0, 1], [0, 1]);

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
      {/* Image */}
      <Img
        src={imagePath}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: imageOpacity,
          transform: `scale(${zoom})`,
        }}
      />

      {/* Dark gradient overlay at bottom */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "40%",
          background:
            "linear-gradient(to bottom, transparent, rgba(0,0,0,0.85))",
        }}
      />

      {/* Caption */}
      <div
        style={{
          position: "absolute",
          bottom: 60,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            opacity: captionOpacity,
            transform: `translateY(${captionY}px)`,
            fontFamily: "'Inter', sans-serif",
            fontSize: 36,
            color: "#fff",
            textAlign: "center",
            maxWidth: 800,
            lineHeight: 1.3,
          }}
        >
          {caption}
        </div>
      </div>
    </div>
  );
};

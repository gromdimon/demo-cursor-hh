import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Img,
  staticFile,
} from "remotion";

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

  const resolvedImageSrc = imagePath.startsWith("http")
    ? imagePath
    : staticFile(imagePath.replace(/^\/+/, ""));

  const imageOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  const zoom = interpolate(frame, [0, 90], [1.0, 1.05], {
    extrapolateRight: "clamp",
  });

  const captionSpring = spring({
    frame: frame - 15,
    fps,
    config: { damping: 18, stiffness: 100 },
  });

  const captionY = interpolate(captionSpring, [0, 1], [30, 0]);
  const captionOpacity = interpolate(captionSpring, [0, 1], [0, 1]);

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
      <Img
        src={resolvedImageSrc}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: imageOpacity,
          transform: `scale(${zoom})`,
        }}
      />

      {/* bottom gradient */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "35%",
          background: "linear-gradient(to bottom, transparent, #000)",
        }}
      />

      {/* red accent line */}
      <div
        style={{
          position: "absolute",
          bottom: 110,
          left: 80,
          width: 60,
          height: 3,
          background: "#ff0000",
          opacity: captionOpacity,
        }}
      />

      {/* caption */}
      <div
        style={{
          position: "absolute",
          bottom: 50,
          left: 80,
          right: 80,
          opacity: captionOpacity,
          transform: `translateY(${captionY}px)`,
          fontFamily: "'Satoshi', system-ui, sans-serif",
          fontSize: 32,
          fontWeight: 400,
          color: "#fff",
          lineHeight: 1.4,
        }}
      >
        {caption}
      </div>
    </div>
  );
};

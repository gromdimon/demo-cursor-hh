import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";

type Block = {
  x: number;
  y: number;
  w: number;
  h: number;
};

const blocks: Block[] = [
  { x: 220, y: 320, w: 160, h: 60 },
  { x: 420, y: 320, w: 160, h: 60 },
  { x: 620, y: 320, w: 160, h: 60 },
  { x: 320, y: 420, w: 160, h: 60 },
  { x: 520, y: 420, w: 160, h: 60 },
  { x: 420, y: 520, w: 160, h: 60 },
];

export const PortConceptScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const appear = spring({ frame, fps, config: { damping: 18, stiffness: 110 } });
  const opacity = interpolate(appear, [0, 1], [0, 1]);

  // jam clears after ~1s
  const clearSpring = spring({
    frame: frame - 30,
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  const routeProgress = interpolate(clearSpring, [0, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // one "agent crane" block slides down to "pick" and then right to "route"
  const craneY = interpolate(clearSpring, [0, 1], [140, 240], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const craneX = interpolate(clearSpring, [0, 1], [180, 320], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#000",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* swiss grid */}
      {[0.25, 0.5, 0.75].map((pos) => (
        <div
          key={pos}
          style={{
            position: "absolute",
            top: 0,
            left: pos * 1080,
            width: 1,
            height: "100%",
            background: "#1a1a1a",
            opacity,
          }}
        />
      ))}
      {[0.25, 0.5, 0.75].map((pos) => (
        <div
          key={`h-${pos}`}
          style={{
            position: "absolute",
            top: pos * 1080,
            left: 0,
            width: "100%",
            height: 1,
            background: "#1a1a1a",
            opacity,
          }}
        />
      ))}

      {/* container blocks */}
      {blocks.map((b, i) => {
        const isRouted = i === 0;
        const dx = isRouted ? interpolate(routeProgress, [0, 1], [0, 300]) : 0;
        const dy = isRouted ? interpolate(routeProgress, [0, 1], [0, -140]) : 0;

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: b.x + dx,
              top: b.y + dy,
              width: b.w,
              height: b.h,
              border: "1px solid #333",
              background: "#0b0b0b",
              opacity,
            }}
          />
        );
      })}

      {/* congestion marker */}
      <div
        style={{
          position: "absolute",
          left: 420,
          top: 520,
          width: 160,
          height: 60,
          border: "1px solid #ff0000",
          opacity: interpolate(routeProgress, [0, 0.2], [1, 0], {
            extrapolateRight: "clamp",
          }),
        }}
      />

      {/* red route line */}
      <div
        style={{
          position: "absolute",
          left: 240,
          top: 350,
          width: 560 * routeProgress,
          height: 3,
          background: "#ff0000",
          opacity,
        }}
      />

      {/* minimal crane */}
      <div
        style={{
          position: "absolute",
          left: craneX,
          top: craneY,
          width: 140,
          height: 12,
          background: "#ff0000",
          opacity,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: craneX + 40,
          top: craneY,
          width: 3,
          height: 140,
          background: "#ff0000",
          opacity,
        }}
      />
    </div>
  );
};


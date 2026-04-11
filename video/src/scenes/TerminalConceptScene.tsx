import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";

export const TerminalConceptScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const appear = spring({ frame, fps, config: { damping: 18, stiffness: 110 } });
  const opacity = interpolate(appear, [0, 1], [0, 1]);

  const cursorBlink = frame % 20 < 10 ? 1 : 0;

  // blocks move from terminal to feed
  const flow = spring({
    frame: frame - 25,
    fps,
    config: { damping: 16, stiffness: 120 },
  });
  const flowT = interpolate(flow, [0, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const blockX = interpolate(flowT, [0, 1], [250, 690]);
  const blockY = interpolate(flowT, [0, 1], [500, 420]);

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

      {/* terminal frame */}
      <div
        style={{
          position: "absolute",
          left: 140,
          top: 260,
          width: 420,
          height: 360,
          border: "1px solid #333",
          background: "#050505",
          opacity,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 140,
          top: 260,
          width: 420,
          height: 36,
          borderBottom: "1px solid #222",
          opacity,
        }}
      />
      {/* cursor */}
      <div
        style={{
          position: "absolute",
          left: 180,
          top: 320,
          width: 10,
          height: 22,
          background: "#ff0000",
          opacity: opacity * cursorBlink,
        }}
      />

      {/* output lines (abstract) */}
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: 200,
            top: 360 + i * 44,
            width: 300 - i * 30,
            height: 8,
            background: "#111",
            opacity,
          }}
        />
      ))}

      {/* feed card target */}
      <div
        style={{
          position: "absolute",
          left: 650,
          top: 300,
          width: 290,
          height: 480,
          border: "1px solid #333",
          background: "#070707",
          opacity,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 680,
          top: 340,
          width: 230,
          height: 160,
          border: "1px solid #222",
          opacity,
        }}
      />
      {[0, 1, 2].map((i) => (
        <div
          key={`feed-${i}`}
          style={{
            position: "absolute",
            left: 680,
            top: 530 + i * 40,
            width: 220 - i * 20,
            height: 10,
            background: "#111",
            opacity,
          }}
        />
      ))}

      {/* moving block */}
      <div
        style={{
          position: "absolute",
          left: blockX,
          top: blockY,
          width: 110,
          height: 44,
          background: "#ff0000",
          opacity,
        }}
      />

      {/* connector line */}
      <div
        style={{
          position: "absolute",
          left: 520,
          top: 520,
          width: 240 * flowT,
          height: 3,
          background: "#ff0000",
          opacity,
        }}
      />
    </div>
  );
};


import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";

type HeadlineSceneProps = {
  headline: string;
};

const pipelineSteps = [
  "generate content",
  "render video",
  "post to x",
];

export const HeadlineScene: React.FC<HeadlineSceneProps> = ({ headline }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // headline entrance
  const headlineSpring = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 120 },
  });
  const headlineOpacity = interpolate(headlineSpring, [0, 1], [0, 1]);
  const headlineY = interpolate(headlineSpring, [0, 1], [40, 0]);

  // red line grows under headline
  const lineWidth = interpolate(frame, [10, 40], [0, 300], {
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
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* grid lines - swiss style */}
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
          }}
        />
      ))}

      {/* headline */}
      <div
        style={{
          opacity: headlineOpacity,
          transform: `translateY(${headlineY}px)`,
          fontFamily: "'Satoshi', system-ui, sans-serif",
          fontSize: 72,
          fontWeight: 800,
          color: "#fff",
          textAlign: "center",
          maxWidth: 800,
          lineHeight: 1.2,
          textTransform: "lowercase",
        }}
      >
        {headline}
      </div>

      {/* red underline */}
      <div
        style={{
          width: lineWidth,
          height: 4,
          background: "#ff0000",
          marginTop: 20,
        }}
      />

      {/* pipeline steps */}
      <div
        style={{
          marginTop: 60,
          display: "flex",
          gap: 40,
          alignItems: "center",
        }}
      >
        {pipelineSteps.map((step, i) => {
          const stepDelay = 20 + i * 15;
          const stepSpring = spring({
            frame: frame - stepDelay,
            fps,
            config: { damping: 15, stiffness: 100 },
          });
          const stepOpacity = interpolate(stepSpring, [0, 1], [0, 1]);
          const stepX = interpolate(stepSpring, [0, 1], [20, 0]);

          return (
            <React.Fragment key={i}>
              {i > 0 && (
                <div
                  style={{
                    color: "#ff0000",
                    fontSize: 20,
                    fontFamily: "'JetBrains Mono', monospace",
                    opacity: stepOpacity,
                  }}
                >
                  →
                </div>
              )}
              <div
                style={{
                  opacity: stepOpacity,
                  transform: `translateX(${stepX}px)`,
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 22,
                  color: "#999",
                  border: "1px solid #333",
                  padding: "12px 20px",
                }}
              >
                {step}
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

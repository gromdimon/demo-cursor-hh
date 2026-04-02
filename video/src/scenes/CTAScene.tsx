import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";

type CTASceneProps = {
  handle: string;
  tagline: string;
};

const coreParticles = Array.from({ length: 15 }, (_, i) => ({
  id: i,
  angle: (i / 15) * Math.PI * 2,
  radius: 200 + (i % 3) * 60,
}));

export const CTAScene: React.FC<CTASceneProps> = ({ handle, tagline }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Tagline entrance
  const taglineSpring = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 100 },
  });

  const taglineOpacity = interpolate(taglineSpring, [0, 1], [0, 1]);
  const taglineY = interpolate(taglineSpring, [0, 1], [30, 0]);

  // Handle entrance, delayed 0.5s (15 frames)
  const handleSpring = spring({
    frame: frame - 15,
    fps,
    config: { damping: 20, stiffness: 100 },
  });

  const handleOpacity = interpolate(handleSpring, [0, 1], [0, 1]);
  const handleY = interpolate(handleSpring, [0, 1], [20, 0]);

  // Pulsing glow
  const glowIntensity = 5 + Math.sin(frame * 0.1) * 3;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        position: "relative",
        overflow: "hidden",
        background: "#0d0d0d",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Settling particles */}
      {coreParticles.map((p) => {
        const s = spring({
          frame,
          fps,
          config: { damping: 25, stiffness: 60 },
        });

        const currentRadius = interpolate(s, [0, 1], [p.radius + 100, p.radius]);
        const px = 540 + Math.cos(p.angle + frame * 0.01) * currentRadius;
        const py = 540 + Math.sin(p.angle + frame * 0.01) * currentRadius;
        const particleOpacity = interpolate(s, [0, 1], [0, 0.4]);

        return (
          <div
            key={p.id}
            style={{
              position: "absolute",
              left: px,
              top: py,
              width: 4,
              height: 4,
              borderRadius: "50%",
              background: "#22d3ee",
              opacity: particleOpacity,
            }}
          />
        );
      })}

      {/* Center box */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
          padding: "40px 60px",
          border: "1px solid rgba(34, 211, 238, 0.125)",
          borderRadius: 16,
          boxShadow: `0 0 ${glowIntensity}px rgba(34, 211, 238, 0.15), 0 0 ${glowIntensity * 2}px rgba(34, 211, 238, 0.05)`,
        }}
      >
        {/* Tagline */}
        <div
          style={{
            opacity: taglineOpacity,
            transform: `translateY(${taglineY}px)`,
            fontFamily: "'Inter', sans-serif",
            fontSize: 48,
            fontWeight: 700,
            color: "#fff",
            textAlign: "center",
          }}
        >
          {tagline}
        </div>

        {/* Handle */}
        <div
          style={{
            opacity: handleOpacity,
            transform: `translateY(${handleY}px)`,
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 32,
            color: "#22d3ee",
          }}
        >
          {handle}
        </div>
      </div>
    </div>
  );
};

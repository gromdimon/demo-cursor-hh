import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Sequence,
} from "remotion";
import { CodeSnippet } from "../components/CodeSnippet";
import { TerminalWindow } from "../components/TerminalWindow";

type CodeRainSceneProps = {
  headline: string;
};

const snippets = [
  { code: 'await agent.run()', x: 80, y: 120, delay: 0, color: "#22d3ee" },
  { code: 'const video = render()', x: 700, y: 200, delay: 8, color: "#4ade80" },
  { code: 'post(x, media)', x: 150, y: 750, delay: 16, color: "#22d3ee" },
  { code: 'gemini.generate()', x: 650, y: 650, delay: 12, color: "#a78bfa" },
  { code: 'import { pipeline }', x: 400, y: 100, delay: 20, color: "#4ade80" },
  { code: '// AI agent', x: 850, y: 450, delay: 6, color: "#666" },
];

const terminalLines = [
  "cursor run-pipeline",
  "-> Generating content...",
  "-> Rendering video...",
  "-> Posting to X...",
  "Done. Posted successfully.",
];

const particles = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  startX: (i * 137) % 1080,
  startY: (i * 89) % 1080,
  speed: 0.5 + (i % 5) * 0.3,
  size: 2 + (i % 3),
}));

export const CodeRainScene: React.FC<CodeRainSceneProps> = ({ headline }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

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
      {/* Floating code snippets */}
      {snippets.map((s, i) => (
        <CodeSnippet key={i} {...s} />
      ))}

      {/* Floating particles */}
      {particles.map((p) => {
        const px = (p.startX + frame * p.speed * 0.5) % 1080;
        const py = (p.startY + frame * p.speed) % 1080;
        return (
          <div
            key={p.id}
            style={{
              position: "absolute",
              left: px,
              top: py,
              width: p.size,
              height: p.size,
              borderRadius: "50%",
              background: "#22d3ee",
              opacity: 0.3,
            }}
          />
        );
      })}

      {/* Terminal window, starts at 0.5s (15 frames) */}
      <Sequence from={15}>
        <TerminalWindow
          lines={terminalLines}
          x={300}
          y={680}
          width={420}
          delay={0}
        />
      </Sequence>

      {/* Headline with letter-by-letter animation, starts at 0.3s (9 frames) */}
      <Sequence from={9}>
        <HeadlineText text={headline} />
      </Sequence>
    </div>
  );
};

const HeadlineText: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        position: "absolute",
        top: "35%",
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          maxWidth: 800,
          fontFamily: "'Inter', sans-serif",
          fontSize: 72,
          fontWeight: 900,
          color: "#fff",
          textShadow: "0 0 30px #22d3ee, 0 0 60px #22d3ee40",
        }}
      >
        {text.split("").map((char, i) => {
          const s = spring({
            frame: frame - i * 2,
            fps,
            config: { damping: 12, stiffness: 200 },
          });

          const opacity = interpolate(s, [0, 1], [0, 1]);
          const translateY = interpolate(s, [0, 1], [20, 0]);

          return (
            <span
              key={i}
              style={{
                opacity,
                transform: `translateY(${translateY}px)`,
                display: "inline-block",
                whiteSpace: char === " " ? "pre" : undefined,
              }}
            >
              {char}
            </span>
          );
        })}
      </div>
    </div>
  );
};

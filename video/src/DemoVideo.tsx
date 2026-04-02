import React from "react";
import { useVideoConfig, Sequence } from "remotion";
import { AIImageScene } from "./scenes/AIImageScene";
import { GlitchTransition } from "./scenes/GlitchTransition";
import { CodeRainScene } from "./scenes/CodeRainScene";
import { CTAScene } from "./scenes/CTAScene";

type DemoVideoProps = {
  headline: string;
  caption: string;
  imagePath: string;
};

export const DemoVideo: React.FC<DemoVideoProps> = ({
  headline,
  caption,
  imagePath,
}) => {
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#0d0d0d",
        position: "relative",
      }}
    >
      {/* Scene 1: AI Image (0-3s) */}
      <Sequence from={0} durationInFrames={3 * fps}>
        <AIImageScene imagePath={imagePath} caption={caption} />
      </Sequence>

      {/* Scene 2: Glitch Transition (3-4s) */}
      <Sequence from={3 * fps} durationInFrames={1 * fps}>
        <GlitchTransition />
      </Sequence>

      {/* Scene 3: Code Rain (4-7s) */}
      <Sequence from={4 * fps} durationInFrames={3 * fps}>
        <CodeRainScene headline={headline} />
      </Sequence>

      {/* Scene 4: CTA (7-10s) */}
      <Sequence from={7 * fps} durationInFrames={3 * fps}>
        <CTAScene
          tagline="Build fast. Distribute faster."
          handle="@gromdimon"
        />
      </Sequence>
    </div>
  );
};

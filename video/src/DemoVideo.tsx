import React from "react";
import {
  useVideoConfig,
  Sequence,
  Audio,
  staticFile,
  useCurrentFrame,
  interpolate,
} from "remotion";
import { AIImageScene } from "./scenes/AIImageScene";
import { WipeTransition } from "./scenes/WipeTransition";
import { HeadlineScene } from "./scenes/HeadlineScene";
import { CTAScene } from "./scenes/CTAScene";
import { ConceptScene, type Concept } from "./scenes/ConceptScene";

type DemoVideoProps = {
  concept: Concept;
  headline: string;
  videoCaption: string;
  tweetCaption: string;
  imagePath: string;
  musicEnabled?: boolean;
  musicPath?: string;
  musicVolume?: number;
};

export const DemoVideo: React.FC<DemoVideoProps> = ({
  concept,
  headline,
  videoCaption,
  imagePath,
  musicEnabled = false,
  musicPath = "audio/port.mp3",
  musicVolume = 0.18,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fadeIn = interpolate(frame, [0, 12], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [300 - 18, 300], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const volume = musicVolume * Math.min(fadeIn, fadeOut);

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#000",
        position: "relative",
      }}
    >
      {musicEnabled ? (
        <Audio
          src={staticFile(musicPath)}
          volume={volume}
          name="music"
        />
      ) : null}

      {/* scene 1: ai image (0-3s) */}
      <Sequence from={0} durationInFrames={3 * fps}>
        <AIImageScene imagePath={imagePath} caption={videoCaption} />
      </Sequence>

      {/* scene 2: wipe transition (3-4s) */}
      <Sequence from={3 * fps} durationInFrames={1 * fps}>
        <WipeTransition />
      </Sequence>

      {/* scene 3: headline + pipeline (4-7s) */}
      <Sequence from={4 * fps} durationInFrames={3 * fps}>
        <ConceptScene concept={concept} />
        <HeadlineScene headline={headline} />
      </Sequence>

      {/* scene 4: cta (7-10s) */}
      <Sequence from={7 * fps} durationInFrames={3 * fps}>
        <CTAScene
          tagline="build fast. distribute faster."
          handle="@gromdimon"
        />
      </Sequence>
    </div>
  );
};

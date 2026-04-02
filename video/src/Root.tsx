import "./index.css";
import { Composition } from "remotion";
import { DemoVideo } from "./DemoVideo";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="DemoVideo"
      component={DemoVideo}
      durationInFrames={300}
      fps={30}
      width={1080}
      height={1080}
      defaultProps={{
        headline: "AI Agents Are Taking Over Hamburg",
        caption: "Built and posted by an AI agent. Live at Cursor Meetup Hamburg.",
        imagePath: "https://placehold.co/1080x1080/0d0d0d/22d3ee?text=AI+Agent",
      }}
    />
  );
};

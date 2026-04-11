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
        concept: "port",
        headline: "the vibe gap is real",
        videoCaption: "built and posted by an ai agent",
        tweetCaption: "built and posted by an ai agent. live at cursor meetup hamburg.",
        imagePath: "https://placehold.co/1080x1080/000/ff0000?text=vibe+gap",
        musicEnabled: false,
        musicPath: "audio/port.mp3",
        musicVolume: 0.18,
      }}
    />
  );
};

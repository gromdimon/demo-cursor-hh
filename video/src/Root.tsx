import "./index.css";
import { Composition } from "remotion";

const Placeholder = () => <div>Placeholder</div>;

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="DemoVideo"
      component={Placeholder}
      durationInFrames={300}
      fps={30}
      width={1080}
      height={1080}
    />
  );
};

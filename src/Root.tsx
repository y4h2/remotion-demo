import "./index.css";
import { Composition } from "remotion";
import { MyComposition } from "./Composition";
import { SaaSDataFlow } from "./compositions/SaaSDataFlow";
import {
  OnePersonCompany,
  onePersonCompanySchema,
} from "./compositions/OnePersonCompany";
import { SaaSShowcase } from "./compositions/SaaSShowcase";

// Total duration calculation:
// Scene 1: 4s (120 frames) + Scene 2: 5s (150 frames) + Scene 3: 4s (120 frames) + Scene 4: 5s (150 frames)
// = 18s (540 frames)
// Minus 3 transitions at 0.5s each (15 frames each) = 1.5s (45 frames)
// Total: 540 - 45 = 495 frames (~16.5 seconds)

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Warhammer40K"
        component={MyComposition}
        durationInFrames={495}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="SaaSDataFlow"
        component={SaaSDataFlow}
        durationInFrames={540}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="OnePersonCompany"
        component={OnePersonCompany}
        durationInFrames={270}
        fps={30}
        width={1920}
        height={1080}
        schema={onePersonCompanySchema}
        defaultProps={{
          initialScale: 1.3,
          zoomStartFrame: 50,
          zoomEndFrame: 150,
        }}
      />
      <Composition
        id="SaaSShowcase"
        component={SaaSShowcase}
        durationInFrames={780}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};

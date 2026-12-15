import { Composition } from "remotion";
import { BellAd, BELL_AD_DURATION } from "./BellAd";
import { LotusAd, LOTUS_AD_DURATION } from "./LotusAd";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="BellAd"
        component={BellAd}
        durationInFrames={BELL_AD_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LotusAd"
        component={LotusAd}
        durationInFrames={LOTUS_AD_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};

import { Composition } from "remotion";
import { BellAd, BELL_AD_DURATION } from "./BellAd";
import { BellClipsText, BELL_CLIPS_TEXT_DURATION } from "./BellClipsText";
import { BellVoiceAd, BELL_VOICE_DURATION } from "./BellVoiceAd";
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
      <Composition
        id="BellClipsText"
        component={BellClipsText}
        durationInFrames={BELL_CLIPS_TEXT_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BellVoiceAd"
        component={BellVoiceAd}
        durationInFrames={BELL_VOICE_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};

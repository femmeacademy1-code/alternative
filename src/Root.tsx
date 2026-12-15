import { Composition } from "remotion";
import { BellAd, BELL_AD_DURATION } from "./BellAd";
import { BellClipsText, BELL_CLIPS_TEXT_DURATION } from "./BellClipsText";
import { BellVoiceAd, BELL_VOICE_DURATION } from "./BellVoiceAd";
import { BannerComp, BANNER_DURATION } from "./Banners";
import { LotusFlow, LOTUS_FLOW_DURATION } from "./LotusFlow";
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
      <Composition
        id="BannerSquare"
        component={BannerComp}
        durationInFrames={BANNER_DURATION}
        fps={30}
        width={1080}
        height={1080}
      />
      <Composition
        id="BannerWide"
        component={BannerComp}
        durationInFrames={BANNER_DURATION}
        fps={30}
        width={1200}
        height={628}
      />
      <Composition
        id="BannerPortrait"
        component={BannerComp}
        durationInFrames={BANNER_DURATION}
        fps={30}
        width={1080}
        height={1350}
      />
      <Composition
        id="BannerMpu"
        component={BannerComp}
        durationInFrames={BANNER_DURATION}
        fps={30}
        width={300}
        height={250}
      />
      <Composition
        id="LotusFlow"
        component={LotusFlow}
        durationInFrames={LOTUS_FLOW_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};

import {
  AbsoluteFill,
  Audio,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CREAM, LOGO, ORANGE, fontFamily } from "./BellAd";
import { HIGHLIGHT, LogoTag, SubPill, Title, shadow } from "./BellClipsText";

export type ReelScene = {
  src: string;
  frames: number;
  title: string;
  hl?: string[];
  sub?: string;
};

export type ReelProps = {
  scenes: ReelScene[];
  endTop: string;
  endMain: string;
  endHl: string;
  endSub?: string;
};

const OVERLAP = 12;
const END_FRAMES = 90;

export const reelDuration = (scenes: ReelScene[]) =>
  scenes.reduce((a, s) => a + s.frames - OVERLAP, 0) + OVERLAP + END_FRAMES - OVERLAP;

const Shot: React.FC<{ s: ReelScene; index: number }> = ({ s, index }) => {
  const frame = useCurrentFrame();
  const fade = interpolate(frame, [0, OVERLAP], [0, 1], { extrapolateRight: "clamp" });
  const zoom =
    index % 2 === 0
      ? interpolate(frame, [0, s.frames], [1.0, 1.14])
      : interpolate(frame, [0, s.frames], [1.14, 1.0]);
  const bar = spring({ frame: frame - 3, fps: 30, config: { damping: 200 } });
  return (
    <AbsoluteFill style={{ opacity: index === 0 ? 1 : fade, direction: "rtl", fontFamily }}>
      <OffthreadVideo
        src={staticFile(`clips/lotus/${s.src}.mp4`)}
        muted
        style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${zoom})` }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0) 28%, rgba(0,0,0,0.78) 100%)",
        }}
      />
      <AbsoluteFill style={{ justifyContent: "flex-end", padding: "0 70px 220px" }}>
        <div
          style={{ width: 200 * bar, height: 16, borderRadius: 8, background: ORANGE, marginBottom: 30 }}
        />
        <Title text={s.title} hl={s.hl} />
        {s.sub ? <SubPill text={s.sub} delay={20} /> : null}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const End: React.FC<{ top: string; main: string; hl: string; sub?: string }> = ({
  top,
  main,
  hl,
  sub,
}) => {
  const frame = useCurrentFrame();
  const fade = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: "clamp" });
  const pop = spring({ frame: frame - 8, fps: 30, config: { damping: 10 } });
  const pulse = 1 + 0.045 * Math.sin(frame / 4);
  return (
    <AbsoluteFill
      style={{
        opacity: fade,
        background: "rgb(34,24,18)",
        direction: "rtl",
        fontFamily,
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: "0 70px 120px",
      }}
    >
      <div style={{ background: CREAM, borderRadius: 40, padding: "28px 48px" }}>
        <Img src={LOGO} style={{ width: 420, display: "block" }} />
      </div>
      <div style={{ marginTop: 60, color: "#fff", fontSize: 72, fontWeight: 700, textShadow: shadow }}>
        {top}
      </div>
      <div
        style={{
          marginTop: 10,
          color: "#fff",
          fontSize: 132,
          fontWeight: 800,
          lineHeight: 1.05,
          whiteSpace: "nowrap",
          textShadow: shadow,
          transform: `scale(${pop})`,
        }}
      >
        {main} <span style={{ color: HIGHLIGHT }}>{hl}</span>
      </div>
      {sub ? <div style={{ color: CREAM, fontSize: 42, marginTop: 8 }}>{sub}</div> : null}
      <div
        style={{
          marginTop: 56,
          transform: `scale(${pulse})`,
          background: `linear-gradient(90deg, ${ORANGE}, #e0813f)`,
          color: "#fff",
          fontSize: 62,
          fontWeight: 800,
          padding: "32px 66px",
          borderRadius: 70,
        }}
      >
        שלחו לנו הודעה בוואטסאפ
      </div>
    </AbsoluteFill>
  );
};

export const ReelFlow: React.FC<ReelProps> = ({ scenes, endTop, endMain, endHl, endSub }) => {
  const { durationInFrames } = useVideoConfig();
  const starts: number[] = [];
  scenes.reduce((acc, s) => {
    starts.push(acc);
    return acc + s.frames - OVERLAP;
  }, 0);
  const endFrom =
    starts[starts.length - 1] + scenes[scenes.length - 1].frames - OVERLAP;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio
        src={staticFile("audio/lotus-music.m4a")}
        volume={(f) =>
          interpolate(f, [durationInFrames - 25, durationInFrames], [0.9, 0], {
            extrapolateLeft: "clamp",
          })
        }
      />
      {scenes.map((s, i) => (
        <Sequence key={i} from={starts[i]} durationInFrames={s.frames}>
          <Shot s={s} index={i} />
        </Sequence>
      ))}
      <Sequence from={0} durationInFrames={endFrom + OVERLAP}>
        <LogoTag />
      </Sequence>
      <Sequence from={endFrom} durationInFrames={durationInFrames - endFrom}>
        <End top={endTop} main={endMain} hl={endHl} sub={endSub} />
      </Sequence>
    </AbsoluteFill>
  );
};

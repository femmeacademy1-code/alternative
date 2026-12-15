import {
  AbsoluteFill,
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
import { HIGHLIGHT } from "./BellClipsText";

export const BANNER_DURATION = 360;

type Clip = { src: string; from: number; frames: number; position: string };
const CLIPS: Clip[] = [
  { src: "night.mp4", from: 0, frames: 120, position: "50% 70%" },
  { src: "couple.mp4", from: 105, frames: 150, position: "50% 62%" },
  { src: "sunset-a.mp4", from: 240, frames: 120, position: "50% 60%" },
];

const useU = () => {
  const { width, height } = useVideoConfig();
  const u = Math.min(width, height) / 1080;
  const px = (n: number, min = 0) => Math.max(min, n * u);
  return { width, height, u, px };
};

const Layer: React.FC<Clip> = ({ src, frames, position }) => {
  const frame = useCurrentFrame();
  const fade = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: "clamp" });
  const zoom = interpolate(frame, [0, frames], [1, 1.1]);
  return (
    <AbsoluteFill style={{ opacity: fade }}>
      <OffthreadVideo
        src={staticFile(`clips/${src}`)}
        muted
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: position,
          transform: `scale(${zoom})`,
        }}
      />
    </AbsoluteFill>
  );
};

const Msg: React.FC<{
  lines: React.ReactNode;
  duration: number;
  last?: boolean;
}> = ({ lines, duration, last }) => {
  const frame = useCurrentFrame();
  const { px, width } = useU();
  const s = spring({ frame: frame - 4, fps: 30, config: { damping: 14 } });
  const out = last
    ? 1
    : interpolate(frame, [duration - 10, duration], [1, 0], { extrapolateLeft: "clamp" });
  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-end",
        alignItems: "flex-start",
        padding: `0 ${px(60, 12)}px ${px(70, 12)}px`,
        opacity: out,
      }}
    >
      <div
        style={{
          transform: `translateY(${interpolate(s, [0, 1], [px(60), 0])}px)`,
          opacity: s,
          maxWidth: width * 0.92,
          color: "#fff",
          fontSize: px(96, 17),
          fontWeight: 800,
          lineHeight: 1.1,
          textShadow: "0 4px 20px rgba(0,0,0,0.7)",
        }}
      >
        {lines}
      </div>
    </AbsoluteFill>
  );
};

const Cta: React.FC = () => {
  const frame = useCurrentFrame();
  const { px } = useU();
  const pulse = 1 + 0.04 * Math.sin(frame / 4);
  return (
    <div
      style={{
        marginTop: px(26, 6),
        transform: `scale(${pulse})`,
        transformOrigin: "100% 50%",
        background: `linear-gradient(90deg, ${ORANGE}, #e0813f)`,
        color: "#fff",
        fontSize: px(58, 12),
        fontWeight: 800,
        padding: `${px(16, 4)}px ${px(46, 10)}px`,
        borderRadius: px(60, 14),
        display: "inline-block",
        boxShadow: "0 8px 22px rgba(196,106,47,0.55)",
      }}
    >
      דברו איתנו בוואטסאפ
    </div>
  );
};

const Banner: React.FC = () => {
  const { px, height } = useU();
  const frame = useCurrentFrame();
  const badgePulse = 1 + 0.05 * Math.sin(frame / 5);
  const hl = { color: HIGHLIGHT };
  return (
    <AbsoluteFill style={{ background: "#000", direction: "rtl", fontFamily }}>
      {CLIPS.map((c) => (
        <Sequence key={c.src} from={c.from} durationInFrames={c.frames}>
          <Layer {...c} />
        </Sequence>
      ))}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 28%, rgba(0,0,0,0.78) 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: px(36, 8),
          left: px(40, 8),
          background: CREAM,
          borderRadius: px(22, 6),
          padding: `${px(10, 3)}px ${px(20, 5)}px`,
        }}
      >
        <Img src={LOGO} style={{ width: px(230, 64), display: "block" }} />
      </div>
      <div
        style={{
          position: "absolute",
          top: px(36, 8),
          right: px(40, 8),
          transform: `scale(${badgePulse})`,
          transformOrigin: "100% 0%",
          background: CREAM,
          color: "#72544b",
          border: `${px(5, 2)}px solid ${ORANGE}`,
          fontSize: px(52, 11),
          fontWeight: 800,
          padding: `${px(10, 3)}px ${px(32, 7)}px`,
          borderRadius: px(50, 12),
        }}
      >
        להשכרה ולקנייה
      </div>
      <Sequence from={0} durationInFrames={110}>
        <Msg
          duration={110}
          lines={
            <>
              פתרונות <span style={hl}>לינה</span>
              <br />
              לסדנאות, אירועים
              <br />
              וחתונות בטבע
            </>
          }
        />
      </Sequence>
      <Sequence from={105} durationInFrames={140}>
        <Msg
          duration={140}
          lines={
            <>
              הקמה עצמאית
              <br />
              <span style={hl}>תוך דקות</span>
              <br />
              עמיד למים · אטום וחזק
            </>
          }
        />
      </Sequence>
      <Sequence from={240} durationInFrames={120}>
        <Msg
          last
          duration={120}
          lines={
            <>
              החל מ-<span style={hl}>3,600 ₪</span> לאוהל
              <div style={{ fontSize: px(36, 9), fontWeight: 400, opacity: 0.85, marginTop: px(6) }}>
                לא כולל מע״מ
              </div>
              <Cta />
            </>
          }
        />
      </Sequence>
      <div style={{ height }} />
    </AbsoluteFill>
  );
};

export const BannerComp = Banner;

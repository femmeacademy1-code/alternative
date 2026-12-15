import {
  AbsoluteFill,
  Audio,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { fontFamily } from "./BellAd";
import {
  EndCard,
  HIGHLIGHT,
  LogoTag,
  RentBadge,
  Stamp,
} from "./BellClipsText";

const SPEED = 1.1;
const LEAD = 0.3;
// The filler word and the pause after it (26.55s to 27.47s) were cut from the audio.
const CUT_FROM = 26.55;
const CUT_TO = 27.47;
const toFrame = (t: number) => {
  const kept = t >= CUT_TO ? t - (CUT_TO - CUT_FROM) : Math.min(t, CUT_FROM);
  return Math.round(((kept - LEAD) / SPEED) * 30);
};

export const BELL_VOICE_DURATION = 918;
const CTA_FROM = 800;

type Clip = { src: string; from: number; frames: number; position?: string };

const CLIPS: Clip[] = [
  { src: "bell-inside.mp4", from: 0, frames: 180 },
  { src: "sunset-a.mp4", from: 150, frames: 135 },
  { src: "forest.mp4", from: 270, frames: 150, position: "59.5% 50%" },
  { src: "sunset-b.mp4", from: 405, frames: 135 },
  { src: "night.mp4", from: 525, frames: 120 },
  { src: "couple.mp4", from: 630, frames: 185 },
];

// [start, end] are seconds in the original recording.
const CUES: { s: number; e: number; text: string; hl: string[] }[] = [
  { s: 0.3, e: 4.0, text: "מחפשים פתרון אירוח לסדנאות, ללינה ולאירועים אלטרנטיביים?", hl: ["אירוח", "אלטרנטיביים?"] },
  { s: 4.35, e: 7.3, text: "חושבים על מרחב אירוח נוסף בחצר ביתכם או בעסק?", hl: ["נוסף"] },
  { s: 7.7, e: 9.8, text: "בלי צורך באישורים ובתשתיות מיוחדות", hl: ["באישורים", "ובתשתיות"] },
  { s: 9.9, e: 12.75, text: "הקמה ופירוק עצמאי תוך מספר דקות בלבד", hl: ["דקות"] },
  { s: 12.95, e: 16.0, text: "גם כשגשום בחוץ, נעים לכם בפנים", hl: ["נעים"] },
  { s: 16.1, e: 18.25, text: "בד עבה ועמיד לכל מזג אוויר", hl: ["ועמיד"] },
  { s: 18.3, e: 20.95, text: "רצפת PVC עבה ואטימות מלאה למים", hl: ["ואטימות", "למים"] },
  { s: 21.3, e: 24.4, text: "האוהל מגיע עם פתח ייעודי למזגן ופתח ייעודי לקמין", hl: ["למזגן", "לקמין"] },
  { s: 24.5, e: 26.15, text: "רשתות על כל הפתחים", hl: ["רשתות"] },
  { s: 27.5, e: 29.0, text: "נותן לכם פתרון מושלם", hl: ["מושלם"] },
  { s: 29.0, e: 31.0, text: "גם לטבע וגם לחצר הביתית", hl: ["לטבע", "לחצר"] },
  { s: 31.0, e: 34.1, text: "אפשר להזמין אצלנו. לחצו כאן ונמשיך משם", hl: ["להזמין"] },
];

const Caption: React.FC<{ text: string; hl: string[]; frames: number }> = ({
  text,
  hl,
  frames,
}) => {
  const frame = useCurrentFrame();
  const pop = spring({ frame, fps: 30, config: { damping: 12, stiffness: 200 } });
  const out = interpolate(frame, [frames - 4, frames], [1, 0], {
    extrapolateLeft: "clamp",
  });
  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-end",
        alignItems: "center",
        padding: "0 60px 300px",
        direction: "rtl",
        fontFamily,
        opacity: out,
      }}
    >
      <div
        style={{
          transform: `scale(${interpolate(pop, [0, 1], [0.8, 1])})`,
          textAlign: "center",
          fontSize: 88,
          fontWeight: 800,
          lineHeight: 1.18,
          color: "#fff",
          background: "rgba(0,0,0,0.42)",
          borderRadius: 30,
          padding: "20px 40px",
          WebkitTextStroke: "7px rgba(0,0,0,0.55)",
          paintOrder: "stroke fill",
          textShadow: "0 6px 24px rgba(0,0,0,0.6)",
        }}
      >
        {text.split(" ").map((w, i) => (
          <span
            key={i}
            style={{
              color: hl.includes(w) ? HIGHLIGHT : "#fff",
              marginInline: 10,
              display: "inline-block",
            }}
          >
            {w}
          </span>
        ))}
      </div>
    </AbsoluteFill>
  );
};

const VideoLayer: React.FC<Clip> = ({ src, frames, position }) => {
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
          objectPosition: position ?? "50% 50%",
          transform: `scale(${zoom})`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0.6) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

export const BellVoiceAd: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("audio/vo.m4a")} />
    {CLIPS.map((c) => (
      <Sequence key={c.src} from={c.from} durationInFrames={c.frames}>
        <VideoLayer {...c} />
      </Sequence>
    ))}
    <Sequence from={0} durationInFrames={CTA_FROM}>
      <RentBadge />
      <LogoTag />
    </Sequence>
    <Sequence from={toFrame(12.95)} durationInFrames={toFrame(20.95) - toFrame(12.95)}>
      <Stamp text="עמיד למים" />
    </Sequence>
    {CUES.map((c, i) => {
      const from = Math.max(0, toFrame(c.s));
      const frames = Math.max(8, toFrame(c.e) - from);
      return (
        <Sequence key={i} from={from} durationInFrames={frames}>
          <Caption text={c.text} hl={c.hl} frames={frames} />
        </Sequence>
      );
    })}
    <Sequence from={CTA_FROM} durationInFrames={BELL_VOICE_DURATION - CTA_FROM}>
      <EndCard lift={420} />
    </Sequence>
  </AbsoluteFill>
);

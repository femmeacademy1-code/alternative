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
} from "remotion";
import { CREAM, LOGO, ORANGE, fontFamily } from "./BellAd";
import { HIGHLIGHT, LogoTag, SubPill, Title, shadow } from "./BellClipsText";

type Scene = {
  src: string;
  frames: number;
  title: string;
  hl?: string[];
  sub?: string;
  position?: string;
};

const OVERLAP = 12;

const SCENES: Scene[] = [
  { src: "hook", frames: 108, title: "חולמים על מרחב משלכם?", hl: ["מרחב"] },
  { src: "clinic", frames: 90, title: "קליניקה", hl: ["קליניקה"] },
  { src: "office", frames: 90, title: "משרד", hl: ["משרד"], sub: "שלא בסלון" },
  { src: "gong", frames: 96, title: "מקום מפלט נעים", hl: ["מפלט"] },
  { src: "unroll", frames: 108, title: "בלי שיפוץ, בלי הלוואה", hl: ["בלי"], sub: "ובלי שנה של אבק" },
  { src: "ext", frames: 114, title: "אוהל לוטוס", hl: ["לוטוס"], sub: "הדרך הקצרה לחלום" },
  { src: "interior", frames: 90, title: "תקרה גבוהה ואור טבעי", hl: ["טבעי"] },
  { src: "windows", frames: 78, title: "ארבעה חלונות גדולים", hl: ["חלונות"], sub: "עם רשת ושתי דלתות" },
  { src: "ac", frames: 90, title: "פתחים לחשמל ולמזגן", hl: ["חשמל", "ולמזגן"], sub: "לשימוש בכל עונה" },
  { src: "ext2", frames: 96, title: "קטרים 4 עד 8 מטר", hl: ["4"] },
  { src: "therapy", frames: 102, title: "מחדר אישי", hl: ["אישי"], sub: "ועד מרחב לסדנאות" },
];

const starts: number[] = [];
SCENES.reduce((acc, s) => {
  starts.push(acc);
  return acc + s.frames - OVERLAP;
}, 0);
const LAST_END =
  starts[starts.length - 1] + SCENES[SCENES.length - 1].frames;
const END_FROM = LAST_END - OVERLAP;
export const LOTUS_FLOW_DURATION = END_FROM + 105;

const Shot: React.FC<{ s: Scene; index: number }> = ({ s, index }) => {
  const frame = useCurrentFrame();
  const fade = interpolate(frame, [0, OVERLAP], [0, 1], { extrapolateRight: "clamp" });
  const dir = index % 2 === 0;
  const zoom = dir
    ? interpolate(frame, [0, s.frames], [1.0, 1.14])
    : interpolate(frame, [0, s.frames], [1.14, 1.0]);
  const bar = spring({ frame: frame - 4, fps: 30, config: { damping: 200 } });
  return (
    <AbsoluteFill style={{ opacity: fade, direction: "rtl", fontFamily }}>
      <OffthreadVideo
        src={staticFile(`clips/lotus/${s.src}.mp4`)}
        muted
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: s.position ?? "50% 50%",
          transform: `scale(${zoom})`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0) 28%, rgba(0,0,0,0.78) 100%)",
        }}
      />
      <AbsoluteFill style={{ justifyContent: "flex-end", padding: "0 70px 220px" }}>
        <div
          style={{
            width: 200 * bar,
            height: 16,
            borderRadius: 8,
            background: ORANGE,
            marginBottom: 30,
          }}
        />
        <Title text={s.title} hl={s.hl} />
        {s.sub ? <SubPill text={s.sub} delay={24} /> : null}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const End: React.FC = () => {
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
      <div
        style={{
          marginTop: 60,
          color: "#fff",
          fontSize: 78,
          fontWeight: 700,
          textShadow: shadow,
        }}
      >
        אוהל לוטוס
      </div>
      <div
        style={{
          marginTop: 10,
          color: "#fff",
          fontSize: 124,
          fontWeight: 800,
          lineHeight: 1.05,
          whiteSpace: "nowrap",
          textShadow: shadow,
          transform: `scale(${pop})`,
        }}
      >
        החל מ-<span style={{ color: HIGHLIGHT }}>6,800 ₪</span>
      </div>
      <div style={{ color: CREAM, fontSize: 40, marginTop: 8 }}>לא כולל מע״מ</div>
      <div
        style={{
          marginTop: 50,
          color: "#fff",
          fontSize: 56,
          fontWeight: 700,
          lineHeight: 1.2,
        }}
      >
        ספרו לנו מה יהיה
        <br />
        בחדר הבא שלכם
      </div>
      <div
        style={{
          marginTop: 44,
          transform: `scale(${pulse})`,
          background: `linear-gradient(90deg, ${ORANGE}, #e0813f)`,
          color: "#fff",
          fontSize: 62,
          fontWeight: 800,
          padding: "32px 66px",
          borderRadius: 70,
        }}
      >
        דברו איתנו בוואטסאפ
      </div>
      <div style={{ color: "#fff", fontSize: 58, fontWeight: 700, marginTop: 36, direction: "ltr" }}>
        053-227-7714
      </div>
    </AbsoluteFill>
  );
};

export const LotusFlow: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Audio src={staticFile("audio/lotus-music.m4a")} />
    {SCENES.map((s, i) => (
      <Sequence key={s.src} from={starts[i]} durationInFrames={s.frames}>
        <Shot s={s} index={i} />
      </Sequence>
    ))}
    <Sequence from={0} durationInFrames={END_FROM + OVERLAP}>
      <LogoTag />
    </Sequence>
    <Sequence from={END_FROM} durationInFrames={LOTUS_FLOW_DURATION - END_FROM}>
      <End />
    </Sequence>
  </AbsoluteFill>
);

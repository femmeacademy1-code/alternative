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

export const HIGHLIGHT = "#ffb36b";

type ClipDef = {
  src: string;
  from: number;
  frames: number;
  position?: string;
  title: string;
  hl?: string[];
  sub?: string;
  stamp?: string;
};

const CLIPS: ClipDef[] = [
  {
    src: "bell-inside.mp4",
    from: 0,
    frames: 180,
    title: "פתרונות לינה",
    hl: ["לינה"],
    sub: "לסדנאות, אירועים וחתונות בטבע",
  },
  {
    src: "night.mp4",
    from: 165,
    frames: 120,
    title: "הטבע הוא חדר האירוח שלכם",
    hl: ["אירוח"],
    sub: "אירוח, סדנאות וקמפינג",
  },
  {
    src: "sunset-a.mp4",
    from: 270,
    frames: 135,
    title: "עוד מרחב לאירוח, ממש בחצר",
    hl: ["מרחב"],
    sub: "חדר שינה נוסף לבית",
  },
  {
    src: "forest.mp4",
    from: 390,
    frames: 150,
    position: "59.5% 50%",
    title: "מקימים לבד, תוך דקות",
    hl: ["דקות"],
    sub: "פותחים, מותחים, וזהו",
  },
  {
    src: "sunset-b.mp4",
    from: 525,
    frames: 135,
    title: "גשם בחוץ, נעים בפנים",
    hl: ["נעים"],
    sub: "אוקספורד אטום וחזק · לחימום ולקירור",
    stamp: "עמיד למים",
  },
  {
    src: "couple.mp4",
    from: 645,
    frames: 150,
    title: "קמפינג רומנטי",
    hl: ["רומנטי"],
    sub: "רגעים של שניים, בלב הטבע",
  },
];

const CTA_FROM = 780;
export const BELL_CLIPS_TEXT_DURATION = 885;

export const shadow = "0 6px 28px rgba(0,0,0,0.65)";

const Word: React.FC<{ text: string; delay: number; hl: boolean }> = ({
  text,
  delay,
  hl,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({
    frame: frame - delay,
    fps,
    config: { damping: 11, stiffness: 140 },
  });
  return (
    <span
      style={{
        display: "inline-block",
        opacity: interpolate(s, [0, 0.4], [0, 1], { extrapolateRight: "clamp" }),
        transform: `translateY(${interpolate(s, [0, 1], [70, 0])}px) scale(${interpolate(s, [0, 1], [0.5, 1])}) rotate(${interpolate(s, [0, 1], [-6, 0])}deg)`,
        color: hl ? HIGHLIGHT : "#fff",
        textShadow: shadow,
        marginInlineStart: 22,
      }}
    >
      {text}
    </span>
  );
};

export const Title: React.FC<{ text: string; hl?: string[] }> = ({ text, hl = [] }) => (
  <div
    style={{
      fontSize: 132,
      fontWeight: 800,
      lineHeight: 1.05,
      marginInlineStart: -22,
    }}
  >
    {text.split(" ").map((w, i) => (
      <Word
        key={i}
        text={w}
        delay={10 + i * 5}
        hl={hl.some((h) => w.replace(/[,.]/g, "").includes(h))}
      />
    ))}
  </div>
);

export const SubPill: React.FC<{ text: string; delay: number }> = ({ text, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: { damping: 14 } });
  const sweep = interpolate(frame - delay, [10, 40], [-30, 130], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        marginTop: 34,
        alignSelf: "flex-start",
        transform: `translateX(${interpolate(s, [0, 1], [260, 0])}px)`,
        opacity: s,
      }}
    >
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          background: `linear-gradient(90deg, ${ORANGE}, #e0813f)`,
          color: "#fff",
          fontSize: 78,
          fontWeight: 800,
          lineHeight: 1.15,
          padding: "20px 48px",
          borderRadius: 24,
          boxShadow: "0 14px 36px rgba(196,106,47,0.55)",
        }}
      >
        {text}
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: `${sweep}%`,
            width: "18%",
            background:
              "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.45), rgba(255,255,255,0))",
            transform: "skewX(-20deg)",
          }}
        />
      </div>
    </div>
  );
};

export const RentBadge: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 1 + 0.05 * Math.sin(frame / 5);
  return (
    <div
      style={{
        position: "absolute",
        top: 130,
        right: 70,
        direction: "rtl",
        fontFamily,
        transform: `scale(${pulse})`,
        transformOrigin: "100% 0%",
        background: CREAM,
        color: "#72544b",
        fontSize: 68,
        fontWeight: 800,
        padding: "16px 44px",
        borderRadius: 60,
        boxShadow: "0 12px 34px rgba(0,0,0,0.4)",
        border: `6px solid ${ORANGE}`,
      }}
    >
      להשכרה ולקנייה
    </div>
  );
};

export const LogoTag: React.FC = () => {
  const frame = useCurrentFrame();
  const fade = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        top: 118,
        left: 70,
        opacity: fade,
        background: CREAM,
        borderRadius: 28,
        padding: "14px 26px",
        boxShadow: "0 12px 34px rgba(0,0,0,0.4)",
      }}
    >
      <Img src={LOGO} style={{ width: 250, display: "block" }} />
    </div>
  );
};

export const Stamp: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const s = spring({ frame: frame - 18, fps: 30, config: { damping: 8, stiffness: 120 } });
  return (
    <div
      style={{
        position: "absolute",
        top: 430,
        right: 90,
        transform: `scale(${s}) rotate(-9deg)`,
        background: "#fff",
        color: ORANGE,
        border: `10px solid ${ORANGE}`,
        borderRadius: 36,
        padding: "18px 50px",
        fontSize: 104,
        fontWeight: 800,
        boxShadow: "0 16px 40px rgba(0,0,0,0.5)",
      }}
    >
      {text}
    </div>
  );
};

const ClipScene: React.FC<ClipDef> = ({ src, frames, position, title, hl, sub, stamp }) => {
  const frame = useCurrentFrame();
  const fade = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: "clamp" });
  const zoom = interpolate(frame, [0, frames], [1, 1.1]);
  const bar = spring({ frame: frame - 4, fps: 30, config: { damping: 200 } });
  return (
    <AbsoluteFill style={{ opacity: fade, direction: "rtl", fontFamily }}>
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
            "linear-gradient(180deg, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0.78) 100%)",
        }}
      />
      {stamp ? <Stamp text={stamp} /> : null}
      <AbsoluteFill
        style={{ justifyContent: "flex-end", padding: "0 70px 220px" }}
      >
        <div
          style={{
            width: 200 * bar,
            height: 16,
            borderRadius: 8,
            background: ORANGE,
            marginBottom: 30,
          }}
        />
        <Title text={title} hl={hl} />
        {sub ? <SubPill text={sub} delay={26} /> : null}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const EndCard: React.FC<{ lift?: number }> = ({ lift = 0 }) => {
  const frame = useCurrentFrame();
  const fade = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: "clamp" });
  const pulse = 1 + 0.045 * Math.sin(frame / 4);
  const pop = spring({ frame: frame - 8, fps: 30, config: { damping: 10 } });
  return (
    <AbsoluteFill
      style={{
        opacity: fade,
        background: "rgba(34,24,18,1)",
        direction: "rtl",
        fontFamily,
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: `0 70px ${lift}px`,
      }}
    >
      <div
        style={{ background: CREAM, borderRadius: 40, padding: "28px 48px" }}
      >
        <Img src={LOGO} style={{ width: 380, display: "block" }} />
      </div>
      <div
        style={{
          marginTop: 50,
          color: "#fff",
          fontSize: 150,
          fontWeight: 800,
          lineHeight: 1.02,
          textShadow: shadow,
          transform: `scale(${pop})`,
        }}
      >
        להשכרה
        <br />
        <span style={{ color: HIGHLIGHT }}>ולקנייה</span>
      </div>
      <div
        style={{
          marginTop: 44,
          color: "#fff",
          fontSize: 86,
          fontWeight: 800,
          whiteSpace: "nowrap",
          textShadow: shadow,
          transform: `scale(${pop})`,
        }}
      >
        החל מ-<span style={{ color: HIGHLIGHT }}>3,600 ₪</span> לאוהל
      </div>
      <div style={{ color: CREAM, fontSize: 40, marginTop: 6 }}>
        לא כולל מע״מ
      </div>
      <div
        style={{
          marginTop: 50,
          transform: `scale(${pulse})`,
          background: `linear-gradient(90deg, ${ORANGE}, #e0813f)`,
          color: "#fff",
          fontSize: 66,
          fontWeight: 800,
          padding: "34px 70px",
          borderRadius: 70,
        }}
      >
        דברו איתנו בוואטסאפ
      </div>
      <div
        style={{
          color: "#fff",
          fontSize: 64,
          fontWeight: 700,
          marginTop: 44,
          direction: "ltr",
        }}
      >
        053-227-7714
      </div>
    </AbsoluteFill>
  );
};

export const BellClipsText: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {CLIPS.map((c) => (
      <Sequence key={c.src} from={c.from} durationInFrames={c.frames}>
        <ClipScene {...c} />
      </Sequence>
    ))}
    <Sequence from={0} durationInFrames={CTA_FROM}>
      <RentBadge />
      <LogoTag />
    </Sequence>
    <Sequence from={CTA_FROM} durationInFrames={BELL_CLIPS_TEXT_DURATION - CTA_FROM}>
      <EndCard />
    </Sequence>
  </AbsoluteFill>
);

import {
  AbsoluteFill,
  OffthreadVideo,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { CREAM, fontFamily, useReveal } from "./BellAd";

type ClipDef = {
  src: string;
  from: number;
  frames: number;
  position?: string;
  title: string;
  sub?: string;
};

const CLIPS: ClipDef[] = [
  {
    src: "night.mp4",
    from: 0,
    frames: 120,
    title: "אירוח בטבע",
    sub: "סדנה · קמפינג",
  },
  {
    src: "sunset-a.mp4",
    from: 105,
    frames: 135,
    title: "מרחב נוסף לאירוח",
    sub: "בחצר הבית",
  },
  {
    src: "forest.mp4",
    from: 225,
    frames: 150,
    position: "59.5% 50%",
    title: "הקמה עצמאית",
    sub: "פתיחה והקמה בכמה דקות בלבד",
  },
  {
    src: "sunset-b.mp4",
    from: 360,
    frames: 135,
    title: "נגד גשם",
    sub: "ניתן לחימום ולקירור",
  },
  {
    src: "couple.mp4",
    from: 480,
    frames: 150,
    title: "עמיד, אטום וחזק",
  },
  {
    src: "bell-inside.mp4",
    from: 615,
    frames: 180,
    title: "מהבד הכי איכותי בשוק",
    sub: "אוקספורד",
  },
];

export const BELL_CLIPS_TEXT_DURATION = 795;

const ClipScene: React.FC<ClipDef> = ({ src, position, title, sub }) => {
  const frame = useCurrentFrame();
  const fade = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: "clamp",
  });
  const a = useReveal(14);
  const b = useReveal(26);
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
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(0,0,0,0.7) 100%)",
        }}
      />
      <AbsoluteFill
        style={{ justifyContent: "flex-end", padding: "0 80px 250px" }}
      >
        <div
          style={{
            ...a,
            color: "#fff",
            fontSize: 124,
            fontWeight: 800,
            lineHeight: 1.05,
          }}
        >
          {title}
        </div>
        {sub ? (
          <div
            style={{ ...b, color: CREAM, fontSize: 62, fontWeight: 400, marginTop: 24 }}
          >
            {sub}
          </div>
        ) : null}
      </AbsoluteFill>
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
  </AbsoluteFill>
);

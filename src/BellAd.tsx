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
import { loadFont } from "@remotion/google-fonts/Assistant";

const { fontFamily } = loadFont("normal", {
  weights: ["400", "700", "800"],
  subsets: ["hebrew", "latin"],
});

const GREEN = "#52725a";
const BROWN = "#72544b";
const ORANGE = "#c46a2f";
const CREAM = "#f3ece2";

const VIDEO_SUNSET = staticFile("clips/sunset.mp4");
const VIDEO_FOREST = staticFile("clips/forest.mp4");
const VIDEO_INSIDE = staticFile("clips/interiors.mp4");
const VIDEO_COUPLE = staticFile("clips/couple.mp4");
const PHOTO_TENTS = staticFile("img/user-tents.jpg");
const LOGO = staticFile("img/16677773.png");

const SCENES = {
  hook: 100,
  brand: 130,
  inside: 120,
  features: 150,
  sizes: 190,
  cta: 130,
};
export const BELL_AD_DURATION =
  SCENES.hook +
  SCENES.brand +
  SCENES.inside +
  SCENES.features +
  SCENES.sizes +
  SCENES.cta;

const FADE = 12;

const useReveal = (delay = 0) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: { damping: 200 } });
  return {
    opacity: s,
    transform: `translateY(${interpolate(s, [0, 1], [60, 0])}px)`,
  };
};

const Photo: React.FC<{
  src: string;
  duration: number;
  dark?: number;
  video?: boolean;
  position?: string;
}> = ({ src, duration, dark = 0.45, video = false, position = "50% 50%" }) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, duration], [1.05, 1.22]);
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}>
      {video ? (
        <OffthreadVideo
          src={src}
          muted
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: position,
            transform: `scale(${1 + (scale - 1) * 0.4})`,
          }}
        />
      ) : (
        <Img
          src={src}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: position,
            transform: `scale(${scale})`,
          }}
        />
      )}
      <AbsoluteFill
        style={{
          background: `linear-gradient(180deg, rgba(0,0,0,${dark}) 0%, rgba(0,0,0,0.05) 40%, rgba(0,0,0,${dark + 0.2}) 100%)`,
        }}
      />
    </AbsoluteFill>
  );
};

const Scene: React.FC<{ duration: number; children: React.ReactNode }> = ({
  duration,
  children,
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(
    frame,
    [0, FADE, duration - FADE, duration],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  return (
    <AbsoluteFill style={{ opacity, direction: "rtl", fontFamily }}>
      {children}
    </AbsoluteFill>
  );
};

const Hook: React.FC = () => {
  const a = useReveal(8);
  const b = useReveal(24);
  return (
    <Scene duration={SCENES.hook}>
      <Photo video src={VIDEO_SUNSET} duration={SCENES.hook} />
      <AbsoluteFill
        style={{ justifyContent: "flex-end", padding: "0 80px 260px" }}
      >
        <div
          style={{
            ...a,
            color: "#fff",
            fontSize: 150,
            fontWeight: 800,
            lineHeight: 1.05,
          }}
        >
          החלום שלכם
          <br />
          בלב הטבע
        </div>
        <div
          style={{
            ...b,
            color: CREAM,
            fontSize: 64,
            fontWeight: 400,
            marginTop: 36,
          }}
        >
          מתחיל באוהל פעמון
        </div>
      </AbsoluteFill>
    </Scene>
  );
};

const Brand: React.FC = () => {
  const frame = useCurrentFrame();
  const a = useReveal(6);
  const b = useReveal(20);
  const c = useReveal(34);
  const pill = (text: string, delay: number) => {
    const s = spring({
      frame: frame - delay,
      fps: 30,
      config: { damping: 14 },
    });
    return (
      <div
        key={text}
        style={{
          transform: `scale(${s})`,
          background: "rgba(243,236,226,0.92)",
          color: BROWN,
          fontSize: 48,
          fontWeight: 700,
          padding: "18px 40px",
          borderRadius: 60,
        }}
      >
        {text}
      </div>
    );
  };
  return (
    <Scene duration={SCENES.brand}>
      <Photo video src={VIDEO_FOREST} duration={SCENES.brand} dark={0.5} position="35% 50%" />
      <AbsoluteFill
        style={{ justifyContent: "flex-start", padding: "260px 80px 0" }}
      >
        <div style={{ ...a, color: ORANGE, fontSize: 60, fontWeight: 700 }}>
          Alternative Dream
        </div>
        <div
          style={{
            ...b,
            color: "#fff",
            fontSize: 170,
            fontWeight: 800,
            lineHeight: 1,
            marginTop: 10,
          }}
        >
          אוהלי
          <br />
          פעמון
        </div>
        <div style={{ ...c, color: CREAM, fontSize: 56, marginTop: 36 }}>
          לגלאמפינג, אירוח ומגורים בטבע
        </div>
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          justifyContent: "flex-end",
          alignItems: "flex-start",
          padding: "0 80px 220px",
          gap: 20,
          flexDirection: "column",
        }}
      >
        {pill("בד אוקספורד פרימיום", 40)}
        {pill("100% אטום למים", 52)}
        {pill("אחריות יצרן 12 חודשים", 64)}
      </AbsoluteFill>
    </Scene>
  );
};

const Inside: React.FC = () => {
  const a = useReveal(8);
  const b = useReveal(22);
  return (
    <Scene duration={SCENES.inside}>
      <Photo video src={VIDEO_INSIDE} duration={SCENES.inside} dark={0.4} />
      <AbsoluteFill
        style={{ justifyContent: "flex-end", padding: "0 80px 260px" }}
      >
        <div
          style={{
            ...a,
            color: "#fff",
            fontSize: 130,
            fontWeight: 800,
            lineHeight: 1.05,
          }}
        >
          בפנים,
          <br />
          קסם אמיתי
        </div>
        <div style={{ ...b, color: CREAM, fontSize: 56, marginTop: 30 }}>
          מרווח, אוורירי ומוכן לאירוח
        </div>
      </AbsoluteFill>
    </Scene>
  );
};

const FEATURES = [
  ["בד אוקספורד פרימיום", "עמיד לעובש, לקרעים, שחיקה וקרינת UV"],
  ["אטימות מלאה למים", "ציפוי PU מתקדם לכל מזג אוויר"],
  ["חלונות ודלתות עם רשתות", "אוורור מושלם בכל עונה"],
  ["הכול כלול", "מוט מרכזי, יתדות, חבלי עיגון ותיק נשיאה"],
];

const Features: React.FC = () => {
  const frame = useCurrentFrame();
  const title = useReveal(4);
  return (
    <Scene duration={SCENES.features}>
      <AbsoluteFill style={{ background: CREAM }} />
      <AbsoluteFill style={{ padding: "180px 70px 0" }}>
        <div
          style={{ ...title, color: GREEN, fontSize: 96, fontWeight: 800 }}
        >
          למה לבחור בנו?
        </div>
        <div style={{ marginTop: 70, display: "flex", flexDirection: "column", gap: 44 }}>
          {FEATURES.map(([h, p], i) => {
            const s = spring({
              frame: frame - (16 + i * 14),
              fps: 30,
              config: { damping: 200 },
            });
            return (
              <div
                key={h}
                style={{
                  opacity: s,
                  transform: `translateX(${interpolate(s, [0, 1], [-120, 0])}px)`,
                  background: "#fff",
                  borderRadius: 36,
                  padding: "44px 48px",
                  display: "flex",
                  alignItems: "center",
                  gap: 40,
                  boxShadow: "0 12px 40px rgba(114,84,75,0.15)",
                }}
              >
                <div
                  style={{
                    width: 110,
                    height: 110,
                    borderRadius: 55,
                    background: GREEN,
                    color: "#fff",
                    fontSize: 64,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  ✓
                </div>
                <div>
                  <div style={{ color: BROWN, fontSize: 60, fontWeight: 800 }}>
                    {h}
                  </div>
                  <div style={{ color: "#6b6b6b", fontSize: 42, marginTop: 8 }}>
                    {p}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </Scene>
  );
};

const SIZES = [
  ["3M", "2-3 אנשים", "₪3,600"],
  ["4M", "4-5 אנשים", "₪4,000"],
  ["5M", "6-7 אנשים", "₪5,000"],
  ["7M", "10-12 אנשים", "₪7,500"],
];

const Sizes: React.FC = () => {
  const frame = useCurrentFrame();
  const title = useReveal(4);
  return (
    <Scene duration={SCENES.sizes}>
      <AbsoluteFill style={{ background: CREAM }} />
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 760,
          overflow: "hidden",
        }}
      >
        <Photo src={PHOTO_TENTS} duration={SCENES.sizes} dark={0.2} position="50% 35%" />
      </div>
      <AbsoluteFill style={{ padding: "560px 70px 0" }}>
        <div
          style={{
            ...title,
            background: GREEN,
            color: "#fff",
            fontSize: 80,
            fontWeight: 800,
            padding: "26px 50px",
            borderRadius: 40,
            alignSelf: "flex-start",
          }}
        >
          מידה לכל חלום
        </div>
        <div style={{ marginTop: 50, display: "flex", flexDirection: "column", gap: 28 }}>
          {SIZES.map(([n, cap, price], i) => {
            const s = spring({
              frame: frame - (22 + i * 14),
              fps: 30,
              config: { damping: 200 },
            });
            return (
              <div
                key={n}
                style={{
                  opacity: s,
                  transform: `translateY(${interpolate(s, [0, 1], [50, 0])}px)`,
                  background: "#fff",
                  borderRadius: 32,
                  padding: "30px 44px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  boxShadow: "0 10px 30px rgba(114,84,75,0.14)",
                }}
              >
                <div>
                  <div style={{ color: BROWN, fontSize: 64, fontWeight: 800 }}>
                    פעמון {n}
                  </div>
                  <div style={{ color: "#6b6b6b", fontSize: 40 }}>{cap}</div>
                </div>
                <div
                  style={{
                    color: ORANGE,
                    fontSize: 72,
                    fontWeight: 800,
                    direction: "ltr",
                  }}
                >
                  {price}
                </div>
              </div>
            );
          })}
        </div>
        <div style={{ color: "#8a8a8a", fontSize: 36, marginTop: 28 }}>
          המחירים לא כוללים מע״מ
        </div>
      </AbsoluteFill>
    </Scene>
  );
};

const Cta: React.FC = () => {
  const frame = useCurrentFrame();
  const a = useReveal(6);
  const b = useReveal(20);
  const c = useReveal(34);
  const pulse = 1 + 0.04 * Math.sin(frame / 4);
  return (
    <Scene duration={SCENES.cta}>
      <Photo video src={VIDEO_COUPLE} duration={SCENES.cta} dark={0.65} />
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          padding: "0 70px",
        }}
      >
        <div
          style={{
            ...a,
            background: CREAM,
            borderRadius: 40,
            padding: "30px 50px",
          }}
        >
          <Img src={LOGO} style={{ width: 380, display: "block" }} />
        </div>
        <div
          style={{
            ...b,
            color: "#fff",
            fontSize: 110,
            fontWeight: 800,
            lineHeight: 1.1,
            marginTop: 70,
          }}
        >
          משלוח חינם
          <br />
          עד הבית
        </div>
        <div style={{ ...b, color: CREAM, fontSize: 50, marginTop: 20 }}>
          תוך 3-14 ימי עסקים למלאי זמין
        </div>
        <div
          style={{
            ...c,
            marginTop: 80,
          }}
        >
          <div
            style={{
              transform: `scale(${pulse})`,
              background: ORANGE,
              color: "#fff",
              fontSize: 62,
              fontWeight: 800,
              padding: "36px 70px",
              borderRadius: 70,
            }}
          >
            דברו איתנו בוואטסאפ
          </div>
          <div
            style={{
              color: "#fff",
              fontSize: 58,
              fontWeight: 700,
              marginTop: 44,
              direction: "ltr",
            }}
          >
            053-227-7714
          </div>
          <div style={{ color: CREAM, fontSize: 40, marginTop: 14 }}>
            altnativedream.com
          </div>
        </div>
      </AbsoluteFill>
    </Scene>
  );
};

export const BellAd: React.FC = () => {
  let from = 0;
  const seq = (d: number, node: React.ReactNode) => {
    const el = (
      <Sequence key={from} from={from} durationInFrames={d}>
        {node}
      </Sequence>
    );
    from += d;
    return el;
  };
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {seq(SCENES.hook, <Hook />)}
      {seq(SCENES.brand, <Brand />)}
      {seq(SCENES.inside, <Inside />)}
      {seq(SCENES.features, <Features />)}
      {seq(SCENES.sizes, <Sizes />)}
      {seq(SCENES.cta, <Cta />)}
    </AbsoluteFill>
  );
};

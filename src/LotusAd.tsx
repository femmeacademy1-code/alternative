import {
  AbsoluteFill,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
} from "remotion";
import {
  BROWN,
  CREAM,
  GREEN,
  LOGO,
  ORANGE,
  Photo,
  Scene,
  useReveal,
} from "./BellAd";

const VIDEO_INSIDE = staticFile("clips/lotus-inside.mp4");
const VIDEO_NIGHT = staticFile("clips/lotus-night.mp4");
const PHOTO_RUG = staticFile("img/c8ed406b.jpg");
const PHOTO_ROW = staticFile("img/71656ce0.jpg");

const SCENES = {
  hook: 110,
  pain: 120,
  solution: 120,
  features: 160,
  sizes: 130,
  cta: 150,
};
export const LOTUS_AD_DURATION = Object.values(SCENES).reduce((a, b) => a + b);

const Hook: React.FC = () => {
  const a = useReveal(8);
  const b = useReveal(24);
  return (
    <Scene duration={SCENES.hook}>
      <Photo video src={VIDEO_INSIDE} duration={SCENES.hook} dark={0.45} />
      <AbsoluteFill
        style={{ justifyContent: "flex-end", padding: "0 80px 260px" }}
      >
        <div
          style={{
            ...a,
            color: "#fff",
            fontSize: 140,
            fontWeight: 800,
            lineHeight: 1.05,
          }}
        >
          חולמים על
          <br />
          מרחב משלכם?
        </div>
        <div style={{ ...b, color: CREAM, fontSize: 58, marginTop: 36 }}>
          קליניקה · משרד · מקום מפלט נעים
        </div>
      </AbsoluteFill>
    </Scene>
  );
};

const PAIN = ["בשיפוץ", "בהלוואה", "בשנה של אבק"];

const Pain: React.FC = () => {
  const frame = useCurrentFrame();
  const title = useReveal(4);
  return (
    <Scene duration={SCENES.pain}>
      <AbsoluteFill style={{ background: CREAM }} />
      <AbsoluteFill
        style={{ justifyContent: "center", padding: "0 80px", gap: 30 }}
      >
        <div style={{ ...title, color: BROWN, fontSize: 84, fontWeight: 700 }}>
          בדרך כלל החלום נתקע
        </div>
        {PAIN.map((t, i) => {
          const s = interpolate(frame, [20 + i * 16, 34 + i * 16], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return (
            <div
              key={t}
              style={{
                opacity: s,
                transform: `translateX(${(1 - s) * 90}px)`,
                color: ORANGE,
                fontSize: 128,
                fontWeight: 800,
                lineHeight: 1.1,
              }}
            >
              {t}
            </div>
          );
        })}
      </AbsoluteFill>
    </Scene>
  );
};

const Solution: React.FC = () => {
  const a = useReveal(6);
  const b = useReveal(20);
  const c = useReveal(34);
  return (
    <Scene duration={SCENES.solution}>
      <Photo src={PHOTO_RUG} duration={SCENES.solution} dark={0.5} position="50% 60%" />
      <AbsoluteFill
        style={{ justifyContent: "flex-end", padding: "0 80px 240px" }}
      >
        <div style={{ ...a, color: ORANGE, fontSize: 64, fontWeight: 700 }}>
          אוהל הלוטוס
        </div>
        <div
          style={{
            ...b,
            color: "#fff",
            fontSize: 124,
            fontWeight: 800,
            lineHeight: 1.05,
            marginTop: 10,
          }}
        >
          הדרך הקצרה
          <br />
          לחלום הזה
        </div>
        <div style={{ ...c, color: CREAM, fontSize: 54, marginTop: 32, lineHeight: 1.3 }}>
          מבנה קל ופריק, בלי בנייה.
          <br />
          תקרה גבוהה ואור טבעי.
        </div>
      </AbsoluteFill>
    </Scene>
  );
};

const FEATURES = [
  "בד אוקספורד עמיד למים ולעובש",
  "ארבעה חלונות גדולים עם רשת ושתי דלתות",
  "פתחים לחשמל ולמזגן, לשימוש בכל עונה",
  "קטרים של 4 עד 8 מטר",
];

const Features: React.FC = () => {
  const frame = useCurrentFrame();
  const title = useReveal(4);
  return (
    <Scene duration={SCENES.features}>
      <AbsoluteFill style={{ background: CREAM }} />
      <AbsoluteFill style={{ padding: "200px 70px 0" }}>
        <div style={{ ...title, color: GREEN, fontSize: 96, fontWeight: 800 }}>
          מה מקבלים?
        </div>
        <div
          style={{
            marginTop: 70,
            display: "flex",
            flexDirection: "column",
            gap: 44,
          }}
        >
          {FEATURES.map((h, i) => {
            const s = spring({
              frame: frame - (16 + i * 16),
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
                  padding: "48px 48px",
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
                <div style={{ color: BROWN, fontSize: 56, fontWeight: 800, lineHeight: 1.2 }}>
                  {h}
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </Scene>
  );
};

const Sizes: React.FC = () => {
  const a = useReveal(10);
  const b = useReveal(26);
  const c = useReveal(42);
  return (
    <Scene duration={SCENES.sizes}>
      <Photo src={PHOTO_ROW} duration={SCENES.sizes} dark={0.35} position="50% 55%" />
      <AbsoluteFill
        style={{ justifyContent: "flex-end", padding: "0 80px 240px" }}
      >
        <div style={{ ...a, color: CREAM, fontSize: 64, fontWeight: 700 }}>
          מחדר אישי ועד מרחב לסדנאות
        </div>
        <div style={{ ...b, color: "#fff", fontSize: 76, fontWeight: 700, marginTop: 20 }}>
          החל מ-
        </div>
        <div
          style={{
            ...b,
            color: "#fff",
            fontSize: 250,
            fontWeight: 800,
            lineHeight: 1,
          }}
        >
          6,800 ₪
        </div>
        <div style={{ ...c, color: CREAM, fontSize: 44, marginTop: 20 }}>
          לא כולל מע״מ
        </div>
      </AbsoluteFill>
    </Scene>
  );
};

const Cta: React.FC = () => {
  const frame = useCurrentFrame();
  const a = useReveal(6);
  const b = useReveal(20);
  const c = useReveal(36);
  const pulse = 1 + 0.04 * Math.sin(frame / 4);
  return (
    <Scene duration={SCENES.cta}>
      <Photo video src={VIDEO_NIGHT} duration={SCENES.cta} dark={0.65} />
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
            fontSize: 84,
            fontWeight: 800,
            lineHeight: 1.15,
            marginTop: 60,
          }}
        >
          ספרו לנו מה יהיה
          <br />
          בחדר הבא שלכם
        </div>
        <div style={{ ...b, color: CREAM, fontSize: 46, marginTop: 24 }}>
          נעזור לכם לבחור גודל ולהפוך את החלום למקום
        </div>
        <div style={{ ...c, marginTop: 70 }}>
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
            שלחו לנו הודעה בוואטסאפ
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
        </div>
      </AbsoluteFill>
    </Scene>
  );
};

export const LotusAd: React.FC = () => {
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
      {seq(SCENES.pain, <Pain />)}
      {seq(SCENES.solution, <Solution />)}
      {seq(SCENES.features, <Features />)}
      {seq(SCENES.sizes, <Sizes />)}
      {seq(SCENES.cta, <Cta />)}
    </AbsoluteFill>
  );
};

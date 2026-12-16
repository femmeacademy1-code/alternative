import { AbsoluteFill, Img, staticFile } from "remotion";
import { CREAM, LOGO, ORANGE, BROWN, fontFamily } from "./BellAd";
import { HIGHLIGHT, shadow } from "./BellClipsText";
import { CenterBar, CenterTitle, HandSub, GREEN_BRAND, hand } from "./centered";

const Logo: React.FC<{ w?: number }> = ({ w = 250 }) => (
  <div
    style={{
      background: CREAM,
      borderRadius: 26,
      padding: "12px 24px",
      boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
    }}
  >
    <Img src={LOGO} style={{ width: w, display: "block" }} />
  </div>
);

export type PhotoPostProps = {
  img: string;
  title: string;
  hl: string[];
  sub: string;
  position?: string;
};

export const PhotoPost: React.FC<PhotoPostProps> = ({ img, title, hl, sub, position }) => (
  <AbsoluteFill style={{ direction: "rtl", fontFamily, background: "#000" }}>
    <Img
      src={staticFile(img)}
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
          "radial-gradient(ellipse at 50% 55%, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.35) 60%, rgba(0,0,0,0.25) 100%)",
      }}
    />
    <div style={{ position: "absolute", top: 56, left: 56 }}>
      <Logo />
    </div>
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "0 60px 40px" }}>
      <CenterBar />
      <CenterTitle text={title} hl={hl} size={116} animate={false} />
      <div style={{ marginTop: 44, display: "flex" }}>
        <HandSub text={sub} size={70} animate={false} />
      </div>
    </AbsoluteFill>
  </AbsoluteFill>
);

const Dots: React.FC<{ n: number; total: number }> = ({ n, total }) => (
  <div style={{ display: "flex", gap: 14, direction: "rtl" }}>
    {Array.from({ length: total }).map((_, i) => (
      <div
        key={i}
        style={{
          width: i + 1 === n ? 44 : 16,
          height: 16,
          borderRadius: 8,
          background: i + 1 === n ? ORANGE : "rgba(114,84,75,0.3)",
        }}
      />
    ))}
  </div>
);

export type SlideProps = {
  n: number;
  total: number;
  img: string;
  title: string;
  hl: string[];
  desc: string;
  position?: string;
};

export const UseSlide: React.FC<SlideProps> = ({ n, total, img, title, hl, desc, position }) => (
  <AbsoluteFill style={{ direction: "rtl", fontFamily, background: CREAM }}>
    <div style={{ height: 800, position: "relative", overflow: "hidden" }}>
      <Img
        src={staticFile(img)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: position ?? "50% 50%",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 48,
          right: 56,
          background: ORANGE,
          color: "#fff",
          fontSize: 64,
          fontWeight: 800,
          width: 110,
          height: 110,
          borderRadius: 55,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 10px 26px rgba(0,0,0,0.35)",
        }}
      >
        {n - 1}
      </div>
      <div style={{ position: "absolute", top: 48, left: 56 }}>
        <Logo w={210} />
      </div>
    </div>
    <div
      style={{
        height: 550 - 130,
        padding: "0 56px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        gap: 18,
      }}
    >
      <CenterTitle text={title} hl={hl} size={120} animate={false} color={BROWN} hlColor={ORANGE} noShadow />
      <div style={{ fontFamily: hand, color: GREEN_BRAND, fontSize: 78, fontWeight: 600, lineHeight: 1.2 }}>{desc}</div>
    </div>
    <div style={{ position: "absolute", bottom: 56, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <Dots n={n} total={total} />
    </div>
  </AbsoluteFill>
);

export const CoverSlide: React.FC<{ total: number }> = ({ total }) => (
  <AbsoluteFill style={{ direction: "rtl", fontFamily, background: "#000" }}>
    <Img
      src={staticFile("img/c222598f.jpg")}
      style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "40% 50%" }}
    />
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0.85) 100%)",
      }}
    />
    <div style={{ position: "absolute", top: 56, left: 56 }}>
      <Logo />
    </div>
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", textAlign: "center", padding: "0 64px 90px" }}>
      <div style={{ color: HIGHLIGHT, fontSize: 70, fontWeight: 800, textShadow: shadow }}>
        אוהל לוטוס
      </div>
      <div
        style={{
          color: "#fff",
          fontSize: 150,
          fontWeight: 800,
          lineHeight: 1.02,
          textShadow: shadow,
          marginTop: 8,
        }}
      >
        5 שימושים
        <br />
        לאוהל בחצר
      </div>
      <div style={{ marginTop: 40, display: "flex" }}>
        <HandSub text="החליקו לגלות" size={96} animate={false} />
      </div>
    </AbsoluteFill>
    <div style={{ position: "absolute", bottom: 56, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <Dots n={1} total={total} />
    </div>
  </AbsoluteFill>
);

export const CtaSlide: React.FC<{ total: number }> = ({ total }) => (
  <AbsoluteFill
    style={{
      direction: "rtl",
      fontFamily,
      background: "rgb(34,24,18)",
      justifyContent: "center",
      alignItems: "center",
      textAlign: "center",
      padding: "0 70px 40px",
    }}
  >
    <Logo w={400} />
    <div style={{ marginTop: 70, color: "#fff", fontSize: 100, fontWeight: 800, lineHeight: 1.1 }}>
      ספרו לנו מה יהיה
      <br />
      <span style={{ color: HIGHLIGHT }}>בחדר הבא שלכם</span>
    </div>
    <div style={{ marginTop: 40, display: "flex" }}>
      <HandSub text="נעזור לכם לבחור גודל ולהפוך את החלום למקום" size={70} animate={false} />
    </div>
    <div
      style={{
        marginTop: 60,
        background: `linear-gradient(90deg, ${ORANGE}, #e0813f)`,
        color: "#fff",
        fontSize: 62,
        fontWeight: 800,
        padding: "30px 70px",
        borderRadius: 70,
      }}
    >
      שלחו לנו הודעה
    </div>
    <div style={{ marginTop: 40, color: CREAM, fontSize: 44 }}>החל מ-6,800 ₪ · לא כולל מע״מ</div>
    <div style={{ position: "absolute", bottom: 56, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <Dots n={total} total={total} />
    </div>
  </AbsoluteFill>
);

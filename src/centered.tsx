import { spring, useCurrentFrame } from "remotion";
import { CREAM, ORANGE, fontFamily } from "./BellAd";
import { HIGHLIGHT, shadow } from "./BellClipsText";

export const GREEN_BRAND = "#52725a";
export const hand = fontFamily;

/** Centered animated title (words pop in). */
export const CenterTitle: React.FC<{
  text: string;
  hl?: string[];
  size?: number;
  animate?: boolean;
  color?: string;
  hlColor?: string;
  noShadow?: boolean;
}> = ({ text, hl = [], size = 132, animate = true, color = "#fff", hlColor = HIGHLIGHT, noShadow }) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        textAlign: "center",
        color,
        fontSize: size,
        fontWeight: 800,
        lineHeight: 1.06,
        textShadow: noShadow ? "none" : shadow,
      }}
    >
      {text.split(" ").map((w, i) => {
        const p = animate ? spring({ frame: frame - i * 4, fps: 30, config: { damping: 12 } }) : 1;
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              marginInline: 12,
              color: hl.some((h) => w.includes(h)) ? hlColor : "inherit",
              transform: `scale(${0.6 + 0.4 * p}) translateY(${(1 - p) * 30}px)`,
              opacity: Math.min(1, p * 1.4),
            }}
          >
            {w}
          </span>
        );
      })}
    </div>
  );
};

/** Subtitle: big, delicate handwriting, brand green. On photos it sits in a cream card so green stays legible. */
export const HandSub: React.FC<{
  text: string;
  size?: number;
  delay?: number;
  card?: boolean;
  animate?: boolean;
}> = ({ text, size = 96, delay = 14, card = true, animate = true }) => {
  const frame = useCurrentFrame();
  const p = animate ? spring({ frame: frame - delay, fps: 30, config: { damping: 14 } }) : 1;
  return (
    <div
      style={{
        alignSelf: "center",
        textAlign: "center",
        fontFamily: hand,
        color: GREEN_BRAND,
        fontSize: size,
        fontWeight: 700,
        lineHeight: 1.15,
        padding: card ? "0 10px" : 0,
        WebkitTextStroke: card ? "12px #f3ece2" : undefined,
        paintOrder: "stroke fill",
        textShadow: card ? "0 6px 22px rgba(0,0,0,0.45)" : "none",
        strokeLinejoin: "round",
        transform: `scale(${0.7 + 0.3 * p})`,
        opacity: Math.min(1, p * 1.5),
      }}
    >
      {text}
    </div>
  );
};

export const CenterBar: React.FC<{ w?: number }> = ({ w = 200 }) => (
  <div style={{ width: w, height: 14, borderRadius: 7, background: ORANGE, margin: "0 auto 30px" }} />
);

export { CREAM };

import { Composition } from "remotion";
import { BellAd, BELL_AD_DURATION } from "./BellAd";
import { BellClipsText, BELL_CLIPS_TEXT_DURATION } from "./BellClipsText";
import { BellVoiceAd, BELL_VOICE_DURATION } from "./BellVoiceAd";
import { BannerComp, BANNER_DURATION } from "./Banners";
import { LotusFlow, LOTUS_FLOW_DURATION } from "./LotusFlow";
import { Still } from "remotion";
import { CoverSlide, CtaSlide, PhotoPost, UseSlide } from "./Posts";
import { ReelFlow, reelDuration, type ReelScene } from "./ReelFlow";
import { LotusAd, LOTUS_AD_DURATION } from "./LotusAd";


const LOTUS_DREAM: ReelScene[] = [
  { src: "gong", frames: 96, title: "מקום מפלט נעים", hl: ["מפלט"], sub: "בחצר שלכם" },
  { src: "clinic", frames: 84, title: "קליניקה", hl: ["קליניקה"] },
  { src: "office", frames: 84, title: "משרד", hl: ["משרד"], sub: "שלא בסלון" },
  { src: "unroll", frames: 96, title: "בלי שיפוץ, בלי הלוואה", hl: ["בלי"], sub: "ובלי שנה של אבק" },
  { src: "ext", frames: 108, title: "אוהל לוטוס", hl: ["לוטוס"], sub: "הדרך הקצרה לחלום" },
  { src: "interior", frames: 120, rate: 0.7, title: "תקרה גבוהה", hl: ["גבוהה"], sub: "מרחב שנושם" },
  { src: "windows", frames: 98, rate: 0.85, title: "ואור טבעי", hl: ["טבעי"], sub: "ארבעה חלונות גדולים" },
  { src: "ac", frames: 90, title: "פתחים לחשמל ולמזגן", hl: ["חשמל", "ולמזגן"], sub: "לשימוש בכל עונה" },
  { src: "ext2", frames: 96, title: "קטרים 4 עד 8 מטר", hl: ["4"] },
  { src: "therapy", frames: 102, title: "מחדר אישי", hl: ["אישי"], sub: "ועד מרחב לסדנאות" },
];

const REEL_A: ReelScene[] = [
  { src: "unroll", frames: 96, title: "קליניקה בחצר?", hl: ["קליניקה"], sub: "תוך דקות" },
  { src: "ext", frames: 96, title: "בלי בנייה", hl: ["בנייה"], sub: "ובלי שיפוץ" },
  { src: "interior", frames: 96, title: "תקרה גבוהה", hl: ["גבוהה"], sub: "ואור טבעי" },
  { src: "therapy", frames: 105, title: "והחלום נהיה מקום", hl: ["מקום"] },
];
const REEL_B: ReelScene[] = [
  { src: "windows", frames: 96, title: "כמה עולה מרחב בחצר?", hl: ["כמה"] },
  { src: "therapy", frames: 96, title: "בערך 20 מטר רבוע", hl: ["20"], sub: "7,500 ₪" },
  { src: "clinic", frames: 96, title: "בערך 28 מטר רבוע", hl: ["28"], sub: "9,100 ₪" },
  { src: "ext2", frames: 105, title: "בערך 50 מטר רבוע", hl: ["50"], sub: "11,700 ₪" },
];
const REEL_C: ReelScene[] = [
  { src: "gong", frames: 102, title: "מקום מפלט נעים", hl: ["מפלט"], sub: "בחצר שלכם" },
  { src: "office", frames: 96, title: "סדנאות, טיפולים", hl: ["סדנאות,"], sub: "ומשרד שלא בסלון" },
  { src: "ac", frames: 96, title: "נעים בכל עונה", hl: ["עונה"], sub: "פתח למזגן וחשמל" },
  { src: "ext2", frames: 105, title: "חלום שמתחיל באוהל", hl: ["חלום"] },
];
const SLIDES = 7;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="BellAd"
        component={BellAd}
        durationInFrames={BELL_AD_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LotusAd"
        component={LotusAd}
        durationInFrames={LOTUS_AD_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BellClipsText"
        component={BellClipsText}
        durationInFrames={BELL_CLIPS_TEXT_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BellVoiceAd"
        component={BellVoiceAd}
        durationInFrames={BELL_VOICE_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="BannerSquare"
        component={BannerComp}
        durationInFrames={BANNER_DURATION}
        fps={30}
        width={1080}
        height={1080}
      />
      <Composition
        id="BannerWide"
        component={BannerComp}
        durationInFrames={BANNER_DURATION}
        fps={30}
        width={1200}
        height={628}
      />
      <Composition
        id="BannerPortrait"
        component={BannerComp}
        durationInFrames={BANNER_DURATION}
        fps={30}
        width={1080}
        height={1350}
      />
      <Composition
        id="BannerMpu"
        component={BannerComp}
        durationInFrames={BANNER_DURATION}
        fps={30}
        width={300}
        height={250}
      />
      <Composition
        id="LotusFlow"
        component={LotusFlow}
        durationInFrames={LOTUS_FLOW_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Still id="PostA" component={PhotoPost} width={1080} height={1350}
        defaultProps={{ img: "img/71656ce0.jpg", title: "הקליניקה שלך לא חייבת לחכות לשיפוץ", hl: ["לשיפוץ"], sub: "אוהל לוטוס · החל מ-6,800 ₪", position: "50% 60%" }} />
      <Still id="PostB" component={PhotoPost} width={1080} height={1350}
        defaultProps={{ img: "img/6fb61681.jpg", title: "20, 40, ואפילו 60 מטר רבוע, ישר בחצר", hl: ["60"], sub: "בלי בנייה. בלי שיפוץ.", position: "52% 50%" }} />
      <Still id="Slide1" component={CoverSlide} width={1080} height={1350} defaultProps={{ total: SLIDES }} />
      <Still id="Slide2" component={UseSlide} width={1080} height={1350}
        defaultProps={{ n: 2, total: SLIDES, img: "img/s/clinic.jpg", title: "קליניקה", hl: ["קליניקה"], desc: "חדר טיפולים נעים בחצר, בלי לחכות לשיפוץ.", position: "50% 45%" }} />
      <Still id="Slide3" component={UseSlide} width={1080} height={1350}
        defaultProps={{ n: 3, total: SLIDES, img: "img/s/office.jpg", title: "משרד", hl: ["משרד"], desc: "פינת עבודה שקטה, לא בסלון.", position: "50% 55%" }} />
      <Still id="Slide4" component={UseSlide} width={1080} height={1350}
        defaultProps={{ n: 4, total: SLIDES, img: "img/s/gong.jpg", title: "סדנאות", hl: ["סדנאות"], desc: "מרחב לקבוצות, יוגה, צלילה קולית ועוד.", position: "50% 60%" }} />
      <Still id="Slide5" component={UseSlide} width={1080} height={1350}
        defaultProps={{ n: 5, total: SLIDES, img: "img/46d18d42.jpg", title: "אירוח", hl: ["אירוח"], desc: "יחידת אירוח לאורחים, מוארת ומזמינה.", position: "50% 60%" }} />
      <Still id="Slide6" component={UseSlide} width={1080} height={1350}
        defaultProps={{ n: 6, total: SLIDES, img: "img/c8ed406b.jpg", title: "חדר שינה נוסף", hl: ["נוסף"], desc: "מרחב לילה לבית, בלי להרחיב את הבית.", position: "50% 50%" }} />
      <Still id="Slide7" component={CtaSlide} width={1080} height={1350} defaultProps={{ total: SLIDES }} />
      <Composition id="ReelA" component={ReelFlow} fps={30} width={1080} height={1920}
        durationInFrames={reelDuration(REEL_A)}
        defaultProps={{ scenes: REEL_A, endTop: "אוהל לוטוס", endMain: "החל מ-", endHl: "6,800 ₪", endSub: "לא כולל מע״מ" }} />
      <Composition id="ReelB" component={ReelFlow} fps={30} width={1080} height={1920}
        durationInFrames={reelDuration(REEL_B)}
        defaultProps={{ scenes: REEL_B, endTop: "אוהלי לוטוס", endMain: "החל מ-", endHl: "6,800 ₪", endSub: "לא כולל מע״מ, שטח משוער לפי הקוטר" }} />
      <Composition id="ReelC" component={ReelFlow} fps={30} width={1080} height={1920}
        durationInFrames={reelDuration(REEL_C)}
        defaultProps={{ scenes: REEL_C, endTop: "אוהל לוטוס", endMain: "החל מ-", endHl: "6,800 ₪", endSub: "לא כולל מע״מ" }} />
      <Composition id="LotusDream" component={ReelFlow} fps={30} width={1080} height={1920}
        durationInFrames={reelDuration(LOTUS_DREAM)}
        defaultProps={{ scenes: LOTUS_DREAM, endTop: "אוהל לוטוס", endMain: "החל מ-", endHl: "6,800 ₪", endSub: "לא כולל מע״מ" }} />
    </>
  );
};

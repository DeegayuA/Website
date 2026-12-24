import type { InkPalette } from "@/components/HeroFluid";
import type { ThingName } from "@/components/SeasonThings";
import { festivalYear } from "@/lib/season";

/**
 * The festival looks of the home page. One thin cable runs across the hero.
 * Each festival hangs its own things on it, or lets them stand or walk on it.
 * lib/season.ts decides the days, globals.css has the colours ([data-season]).
 * To see a look on another day, open the home page with ?season=vesak
 */
export type SeasonKey =
  | "christmas"
  | "new-year"
  | "pongal"
  | "independence"
  | "sivarathri"
  | "avurudu"
  | "vesak"
  | "poson"
  | "eid"
  | "esala"
  | "deepavali"
  | "poya"
  | "monsoon";

export interface Season {
  /** For the menu with all looks */
  name: string;
  /** hang: on the cable below the menu. stand and walk: on a line above the
      name. sky: one thing behind the name, without a cable. */
  mode: "hang" | "stand" | "walk" | "sky";
  /** From left to right. A "+" in front means that phones leave it out. The tall
      things hang at the sides, where they have room beside the name. */
  things: (ThingName | `+${ThingName}`)[];
  /** What falls through the hero, one after the other */
  falls: ThingName[];
  /** How it falls. drift: slowly, like snow. tumble: it turns over in the air. */
  way?: "drift" | "tumble" | "rise" | "rain";
  /** Shown in turn with the job titles below the name */
  greeting?: { en: string; si: string; ta: string };
  /** Colours of the ink that flows through the name */
  ink: InkPalette;
  /** stand and walk: height of the tallest thing in the middle, in em (1 em is 16 units of a drawing) */
  tall?: number;
}

const ink = (...hex: string[]): InkPalette =>
  hex.map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255) as [number, number, number]);

/** Independence came on 4 February 1948, so 2027 has the 79th Independence Day */
const count = festivalYear() - 1948;
const ending = { one: "st", two: "nd", few: "rd" } as Partial<Record<Intl.LDMLPluralRule, string>>;
export const independence = {
  count,
  ending: ending[new Intl.PluralRules("en", { type: "ordinal" }).select(count)] ?? "th",
};

export const seasons: Record<SeasonKey, Season> = {
  christmas: {
    name: "Christmas",
    mode: "hang",
    things: ["christmas-star", "bulb-1", "+bulb-2", "bulb-3", "+bulb-4", "bulb-2", "+bulb-1", "+bulb-3", "christmas-star"],
    falls: ["snow", "snow", "snowflake-1", "snow", "snow", "snowflake-2"],
    greeting: { en: "Merry Christmas", si: "සුබ නත්තලක් වේවා", ta: "இனிய நத்தார் வாழ்த்துக்கள்" },
    ink: ink("#C8102E", "#0F8A4B", "#E8A800", "#B01225", "#14A05A", "#F2C14E"),
  },
  "new-year": {
    name: "New Year",
    mode: "hang",
    things: ["spark-1", "+spark-2", "+spark-3", "year-card", "year-card", "year-card", "year-card", "+spark-1", "+spark-2", "spark-3"],
    falls: ["paper-1", "paper-2", "gold-dust", "paper-3", "paper-4"],
    way: "tumble",
    greeting: { en: "Happy New Year", si: "සුබ නව වසරක් වේවා", ta: "இனிய புத்தாண்டு வாழ்த்துக்கள்" },
    ink: ink("#E0A100", "#D9367C", "#3B82D6", "#7C5CE0", "#F2C14E", "#4A35B8"),
  },
  pongal: {
    name: "Thai Pongal",
    mode: "stand",
    tall: 6,
    things: ["+kolam", "clay-lamp-1", "pongal-pot", "clay-lamp-2", "+kolam"],
    falls: ["marigold", "petal-1", "petal-1"],
    way: "tumble",
    greeting: { en: "Happy Thai Pongal", si: "සුබ තෛපොංගල් දිනයක් වේවා", ta: "இனிய தைப்பொங்கல் வாழ்த்துக்கள்" },
    ink: ink("#E58A00", "#3E9B3A", "#E3B200", "#C8451F", "#F2A516", "#5FA83A"),
  },
  independence: {
    name: "Independence Day",
    mode: "hang",
    things: ["pennant-1", "+pennant-2", "count", "national-flag", "water-lily", "+pennant-3", "pennant-4"],
    falls: ["lily", "paper-1", "paper-2", "paper-3", "paper-4"],
    way: "tumble",
    greeting: {
      en: `Happy ${count}${independence.ending} Independence Day`,
      si: `සුබ ${count} වැනි නිදහස් දිනයක් වේවා`,
      ta: `இனிய ${count}ஆவது சுதந்திர தின வாழ்த்துக்கள்`,
    },
    ink: ink("#8D153A", "#EB7400", "#0E9B76", "#F0B400", "#B02A4C", "#00705A"),
  },
  sivarathri: {
    name: "Maha Sivarathri",
    mode: "hang",
    things: ["hanging-lamp", "+bilva-leaf", "bilva-leaf", "bilva-leaf", "bilva-leaf", "+bilva-leaf", "hanging-lamp"],
    falls: ["bilva-leaf"],
    way: "tumble",
    greeting: { en: "Blessed Maha Sivarathri", si: "සුබ මහා ශිව රාත්‍රී දිනයක් වේවා", ta: "மகா சிவராத்திரி வாழ்த்துக்கள்" },
    ink: ink("#6C7BE0", "#C98A1B", "#3A45A8", "#F2A516", "#6B2F8C", "#3F9A4A"),
  },
  avurudu: {
    name: "Sinhala and Tamil New Year",
    mode: "hang",
    things: ["avurudu-sun", "erabadu", "+erabadu", "koha", "+erabadu", "erabadu", "palm-tassel"],
    falls: ["petal-1", "petal-1", "petal-2"],
    way: "tumble",
    greeting: { en: "Happy Sinhala and Tamil New Year", si: "සුබ අලුත් අවුරුද්දක් වේවා", ta: "சித்திரைப் புத்தாண்டு வாழ்த்துக்கள்" },
    ink: ink("#E4432D", "#EFA400", "#5FA83A", "#C9331C", "#F2C14E", "#D9622B"),
  },
  vesak: {
    name: "Vesak",
    mode: "hang",
    things: ["vesak-lantern-1", "vesak-bucket-1", "+vesak-bucket-2", "vesak-bucket-1", "+vesak-bucket-2", "vesak-bucket-2", "vesak-lantern-2"],
    falls: ["araliya"],
    greeting: { en: "Blessed Vesak", si: "සුබ වෙසක් මංගල්‍යයක් වේවා", ta: "இனிய வெசாக் வாழ்த்துக்கள்" },
    ink: ink("#E0487C", "#3F8FE0", "#EFA400", "#3FA66B", "#A23FB8", "#F2C14E"),
  },
  poson: {
    name: "Poson",
    mode: "hang",
    things: ["lotus-1", "temple-flag", "+lotus-2", "temple-flag", "+lotus-2", "temple-flag", "lotus-1"],
    falls: ["araliya", "petal-1"],
    greeting: { en: "Blessed Poson", si: "පින්බර පොසොන් මංගල්‍යයක් වේවා", ta: "இனிய பொசன் வாழ்த்துக்கள்" },
    ink: ink("#E7A3BC", "#4F9A6A", "#8FB7D9", "#E0A100", "#D0708F", "#2E88A8"),
  },
  eid: {
    name: "Eid",
    mode: "hang",
    things: ["crescent", "eid-star", "+eid-star", "eid-star", "+eid-star", "eid-star", "fanous"],
    falls: ["small-star", "gold-dust"],
    greeting: { en: "Eid Mubarak", si: "ඊද් මුබාරක්", ta: "ஈத் முபாரக்" },
    ink: ink("#1E9E77", "#E0A100", "#3B82C6", "#8C6BD6", "#14805E", "#F2C14E"),
  },
  esala: {
    name: "Kandy Esala Perahera",
    mode: "walk",
    tall: 9.4,
    things: ["torch-bearer", "drummer", "drummer", "elephant", "torch-bearer", "tusker", "torch-bearer", "elephant", "drummer", "drummer", "torch-bearer"],
    falls: ["ember"],
    way: "rise",
    ink: ink("#B9262F", "#E0A100", "#F28A1C", "#3B74C9", "#8E1420", "#F2C14E"),
  },
  deepavali: {
    name: "Deepavali",
    mode: "stand",
    tall: 8.2,
    things: ["+kolam", "clay-lamp-1", "clay-lamp-2", "brass-lamp", "clay-lamp-2", "clay-lamp-1", "+kolam"],
    falls: ["gold-dust", "marigold", "petal-2"],
    way: "tumble",
    greeting: { en: "Happy Deepavali", si: "සුබ දීපවාලි උත්සවයක් වේවා", ta: "இனிய தீபாவளி வாழ்த்துக்கள்" },
    ink: ink("#F2A516", "#D9367C", "#C4572B", "#7C5CE0", "#F28A1C", "#A82262"),
  },
  poya: {
    name: "Full moon (Poya)",
    mode: "sky",
    things: ["full-moon"],
    falls: ["firefly"],
    way: "rise",
    ink: ink("#F3E7C4", "#8FA3C8", "#D3BF8B", "#5E6E9E", "#E0A100", "#A9B8CC"),
  },
  monsoon: {
    name: "Rainy season",
    mode: "hang",
    things: ["rain-drop", "+rain-drop", "rain-drop", "+rain-drop", "rain-drop", "+rain-drop", "rain-drop", "+rain-drop", "rain-drop", "+rain-drop", "rain-drop"],
    falls: ["rain"],
    way: "rain",
    ink: ink("#3B8FC4", "#7FB6D6", "#2A7080", "#5B7FA6", "#1C8FA8", "#9AB8C8"),
  },
};

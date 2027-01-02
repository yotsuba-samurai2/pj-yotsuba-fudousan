import type { BusinessKey } from "./column-shared";

// Keep the article image stable across languages. Unlisted pages use their usual illustration.
export type PhotoPlate = {
  id: string;
  reveal: string;
  layout: "wide" | "side" | "portrait";
  /** Leave some pictures completely still, even when scrolling. */
  light?: "sun" | "shade" | "reflection" | "twilight" | "morning";
};

const plates: Record<BusinessKey, Partial<Record<string, PhotoPlate>>> = {
  realestate: {
    "gakudou-houkago-jido-club-bukken-youken": { id: "10", reveal: "hill", layout: "wide", light: "sun" },
    "kodate-akiya-group-home-ni-kasu": { id: "B", reveal: "09", layout: "side" },
    "houkago-day-bukken-youto-chiiki-1kai": { id: "A", reveal: "10", layout: "wide", light: "morning" },
    "gasoline-stand-atochi-chika-tank-tenyo-bukken": { id: "27", reveal: "C", layout: "wide", light: "twilight" },
    "koshu-yokujo-sauna-bukken-youken": { id: "14", reveal: "06", layout: "portrait", light: "shade" },
    "shinkyu-seikotsuin-bukken-youto-hokenjo-todokede": { id: "05", reveal: "window", layout: "side", light: "reflection" },
    "shuzo-craft-beer-jozosho-bukken-youken": { id: "02", reveal: "14", layout: "side" },
    "chuka-shihon-kisei-soukin-nihon-fudosan-kessai": { id: "01", reveal: "taiwan", layout: "wide" },
    "yakkyoku-bukken-youken-kozo-setsubi": { id: "09", reveal: "18", layout: "side", light: "morning" },
    "kessai-toujitsu-nani-ga-okiru": { id: "18", reveal: "B", layout: "side", light: "morning" },
  },
  legal: {
    "shokuhin-seizogyo-kyoka-bukken-setsubi-kijun": { id: "15", reveal: "02", layout: "wide", light: "morning" },
    "kougyoujou-live-house-kozo-setsubi-kyoka": { id: "23", reveal: "hk", layout: "portrait", light: "shade" },
    "tsukemono-seizogyo-kyoka-2024-haccp": { id: "26", reveal: "cliff", layout: "portrait" },
    "group-home-kinrin-setsumei": { id: "hill", reveal: "05", layout: "wide", light: "sun" },
    "taiwan-inkan-shomei-isan-bunkatsu": { id: "album", reveal: "01", layout: "side" },
    "fuzoku-eigyo-5go-game-center-amusement-kyoka-youken-nagare": { id: "tiles", reveal: "11", layout: "side" },
    "kaihatsu-kyoka-toshikeikakuho-29jo-nagare": { id: "20", reveal: "22", layout: "wide", light: "sun" },
    "fuzoku-eigyo-1go-settai-inshoku-kyoka-bukken-kyori": { id: "hk", reveal: "23", layout: "side", light: "reflection" },
    "koshu-yokujo-sauna-eigyo-kyoka-shinsei": { id: "06", reveal: "tiles", layout: "portrait", light: "morning" },
    "shinya-shurui-teikyo-todokede-yoken": { id: "30", reveal: "07", layout: "wide", light: "twilight" },
  },
  labor: {
    "shakaihoken-tekiyo-kakudai-2027": { id: "work", reveal: "room", layout: "wide", light: "shade" },
    "group-home-yakin-shukuchoku-roudou-chigai": { id: "13", reveal: "30", layout: "wide", light: "twilight" },
    "shogu-kaizen-sharoushi-gyoseishoshi-dochira": { id: "room", reveal: "work", layout: "side", light: "morning" },
    "jigyo-shokei-daihyo-kotai-yakuin-shakaihoken-tetsuzuki": { id: "03", reveal: "19", layout: "side", light: "reflection" },
    "nihongo-kyoin-hensei-roudoujikan-jokin-kansan-shaho": { id: "19", reveal: "03", layout: "wide", light: "sun" },
    "reizo-reito-souko-teion-sagyo-roumu-anzeneisei": { id: "07", reveal: "27", layout: "wide" },
    "kojin-jigyo-shibou-jigyo-shokei-roumu": { id: "24", reveal: "A", layout: "portrait", light: "shade" },
    "shuro-a-riyosha-roudoushasei-saitei-chingin": { id: "11", reveal: "24", layout: "side", light: "reflection" },
    "homon-kaigo-idou-jikan-roudou-jikan": { id: "steps", reveal: "13", layout: "portrait" },
    "drugstore-tenpo-hanbai-toroku-hanbaisha-shift-roumu": { id: "taiwan", reveal: "steps", layout: "wide", light: "twilight" },
  },
};

export function photoForColumn(site: BusinessKey, slug: string) {
  const group = plates[site];
  return Object.hasOwn(group, slug) ? group[slug] : undefined;
}

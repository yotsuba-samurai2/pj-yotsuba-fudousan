// Verified labels in the Tokyo listing feed. Never strip 駅 from arbitrary stops
// (e.g. 富山駅) or infer walking times from bus journeys. Keep all source fields intact.
const tokyoStations = new Set([
  "後楽園", "春日", "茗荷谷", "新大塚", "護国寺", "千石", "本郷三丁目", "本駒込",
  "大塚", "巣鴨", "駒込", "西巣鴨", "巣鴨新田", "北池袋", "千川", "東長崎",
  "落合南長崎", "東池袋", "池袋", "東池袋四丁目", "飯田橋", "千駄木", "日暮里",
  "江戸川橋", "神楽坂", "湯島", "桜新町",
]);

export function stationFilterKey(label: string): string {
  const name = label.trim();
  return name.endsWith("駅") && tokyoStations.has(name.slice(0, -1)) ? name.slice(0, -1) : name;
}

export function knownTokyoStation(label: string) {
  const station = stationFilterKey(label);
  return tokyoStations.has(station) ? station : undefined;
}

export function accessStations(text: string): string[] {
  const quoted = Array.from(text.matchAll(/[「『]([^」』]+)[」』]駅/g), match => match[1]);
  const walking = Array.from(
    text.matchAll(/(?:^|[\s、／/・])([^\s「」『』、／/・]+)駅\s*徒歩\s*[0-9０-９]+\s*分/g),
    match => match[1],
  ).filter(name => tokyoStations.has(name));
  return [...quoted, ...walking];
}

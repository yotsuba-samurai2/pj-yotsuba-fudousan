import type { PublicProperty } from "./property-shared";
import { isDiscountedBrokerFee } from "./broker-fee";
import { rentalSchoolDistrict } from "./rental-school-district";
import { rentalSubtotal } from "./property-search-facts";
import { accessStations, stationFilterKey } from "./property-stations";
export { stationFilterKey };

export type PropertyFilters = { maxMonthly?: number; fee?: string; school?: string; layout?: string; station?: string; pets?: string };

export function filterProperties(properties: PublicProperty[], f: PropertyFilters) {
  const station = stationFilterKey(f.station ?? "");
  return properties.filter(p => {
    if (f.maxMonthly && (rentalSubtotal(p) ?? Infinity) > f.maxMonthly) return false;
    if (f.fee === "discount" && !isDiscountedBrokerFee(p)) return false;
    if (f.school) { const d = rentalSchoolDistrict(p); if (d?.status !== "determined" || d.school.slug !== f.school) return false; }
    if (f.layout && (p.spec.dealType !== "rental" || p.spec.layout !== f.layout)) return false;
    if (station && !rentalStations(p).includes(station)) return false;
    if (f.pets) {
      if (p.spec.dealType !== "rental") return false;
      const terms = p.spec.conditions.normalize("NFKC");
      if (!/ペット(?:飼育)?(?:可|相談)|ペット飼育相談/.test(terms)) return false;
      if (f.pets === "multiple" && !/多頭(?:飼育)?(?:可|相談)|(?:2|3|二|三)匹(?:まで|可)/.test(terms)) return false;
    }
    return true;
  });
}
export function rentalStations(p: PublicProperty): string[] {
  const structured = p.access.map(a => a.station);
  const stations = p.spec.dealType === "rental" ? accessStations(p.spec.accessText) : [];
  return [...new Set([...structured, ...stations].map(stationFilterKey).filter(Boolean))];
}

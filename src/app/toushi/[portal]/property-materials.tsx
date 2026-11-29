import type { InvestorLocale } from "@/lib/investor-locales";
import type { getDocument, InvestorKind } from "@/lib/investor-lounge";
import { investorCopy } from "./copy";
import s from "./portal.module.css";

const materials = ["drawing","rentRoll","map"] as const;

export default function PropertyMaterials({locale, kind, demo, path, documents}: {
  locale: InvestorLocale; kind: InvestorKind; demo: boolean; path: string;
  documents: Record<(typeof materials)[number], ReturnType<typeof getDocument>>;
}) {
  const t = (key: Parameters<typeof investorCopy>[1]) => investorCopy(locale,key);
  return <div className={s.detailMaterials}>
    {materials.map(key => {
      const doc=documents[key];
      return <section key={key} className={s.materialSection} aria-labelledby={"material-"+key}>
        <h4 id={"material-"+key}>{t(key)}</h4>
        {demo ? <>
          {key === "rentRoll" ? kind === "land" || kind === "residence" ? <p>{t("noRentRoll")}</p> :
            <table className={s.rentRoll}><thead><tr><th scope="col">{t("unit")}</th><th scope="col">{t("monthlyRent")}</th><th scope="col">{t("occupancyStatus")}</th></tr></thead>
              <tbody>{[["A","¥320,000","leased"],["B","¥240,000","leased"],["C","—","vacant"]].map(([id,rent,status])=><tr key={id}><th scope="row">{id}</th><td>{rent}</td><td>{t(status === "leased" ? "leased" : "vacant")}</td></tr>)}</tbody></table>
          : <svg viewBox="0 0 400 160" className={s.materialDrawing} aria-hidden="true">
            <rect width="400" height="160" fill="#f6eddc"/>
            {key === "map" ? <>
              <path d="M0 113 400 56M102 0 144 160M291 0 322 160M0 40 400 100" stroke="#d5c4a6" strokeWidth="13" fill="none"/>
              <circle cx="201" cy="79" r="12" fill="#701d33" stroke="#fff4de" strokeWidth="4"/>
            </> : kind === "land" ? <path d="M103 37h184l23 92H84Z" fill="#eddcc0" stroke="#8d6944" strokeWidth="3"/> : <>
              <rect x="80" y="28" width="240" height="104" fill="#fcf6ea" stroke="#8d6944" strokeWidth="3"/>
              <path d="M162 28v59h158M246 28v59M162 104v28M80 108h82" fill="none" stroke="#8d6944" strokeWidth="3"/>
            </>}
          </svg>}
          <p className={s.materialNote}>{t("fictionalMaterial")}</p>
        </> : doc ?
          <a href={path + "/doc/" + doc.id} target="_blank" rel="noopener noreferrer">{t("openDoc")} ↗</a> :
          <p className={s.materialNote}>{t("gatedMaterial")}</p>}
      </section>;
    })}
  </div>;
}

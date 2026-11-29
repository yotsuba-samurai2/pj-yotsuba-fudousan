import type { InvestorKind } from "@/lib/investor-lounge";
import Image from "next/image";
import s from "./portal.module.css";

export default function PropertyIllustration({kind,label,artNo}: {kind:InvestorKind;label:string;artNo?:number}) {
  return <div className={s.propertyFallback}>
    {artNo ? <Image src={"/investor-illustrations/" + String(artNo).padStart(2,"0") + ".webp"} fill unoptimized alt="" sizes="(max-width: 620px) 100vw, 33vw"/> : <svg className={s.illustrationArt} viewBox="0 0 360 202.5" fill="none" aria-hidden="true" focusable="false">
      <circle cx="244" cy="75" r="39" fill="#d8b36f" fillOpacity=".27"/>
      {kind === "land" ? <>
        <path d="m31 141 149-60 147 60-147 46Z" fill="#ebddbe" stroke="#ae874e"/>
        <path d="m101 138 82-31 72 31-78 25Z" fill="#d9b477" fillOpacity=".44" stroke="#835e30" strokeWidth="1.6"/>
        <path d="m31 141 149 46 147-46M74 149l150-58m-95 80L273 105m-98 80 142-50M71 125l157 47m-120-62 163 49m-132-62 171 52" stroke="#b39160" strokeOpacity=".65"/>
        <circle cx="101" cy="138" r="3" fill="#754333"/><circle cx="183" cy="107" r="3" fill="#754333"/><circle cx="255" cy="138" r="3" fill="#754333"/><circle cx="177" cy="163" r="3" fill="#754333"/>
      </> : kind === "residence" ? <>
        <path d="m39 157 141-44 141 44-141 33Z" fill="#e8d8b8" stroke="#ad8a55"/>
        <path d="m89 132 99-34 86 23v32l-96 25-89-24Z" fill="#eddfc4" stroke="#836038" strokeWidth="1.5"/>
        <path d="m119 97 74-27 63 18v32l-71 21-66-19Z" fill="#d7b98a" stroke="#836038" strokeWidth="1.5"/>
        <path d="m119 97 66 18 71-27m-71 27v26m-7 2v35m-89-46 89 25 96-36m-158 22v18m16-13v17m74-16v21m21-28v22m20-27v22" stroke="#896746" strokeOpacity=".85"/>
      </> : <>
        <path d="m42 164 138-51 140 51-140 26Z" fill="#e8d8b8" stroke="#ad8a55"/>
        <path d="m116 151 0-80 64-26 70 20 0 88-69 23Z" fill="#eddfc4" stroke="#836038" strokeWidth="1.5"/>
        <path d="m180 45 1 131 69-23V65Z" fill="#d7b98a" stroke="#836038" strokeWidth="1.5"/>
        <path d="m116 71 65 22 69-28m-134 22 65 22 69-28m-134 22 65 22 69-28m-134 22 65 22 69-28m-134 22 65 22 69-28m-117-52v80m18-74v80m48-84v83m19-91v85" stroke="#896746" strokeOpacity=".78"/>
        <path d="m72 166 24-9m169-2 31 7" stroke="#ad8a55"/>
      </>}
    </svg>}
    <span>{label}</span>
  </div>;
}

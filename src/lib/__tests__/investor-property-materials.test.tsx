import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import PropertyMaterials from "../../app/toushi/[portal]/property-materials";
import { investorCover, investorGallery, investorThumbnail, parseInvestorCatalogSnapshot } from "../investor-lounge";

const l = {ja:"資料の見本",en:"Fixture",zh:"示例","zh-tw":"範例"};
const map = {id:"test-map",kind:"map" as const,storageKey:"member-gallery/test-map.webp",approved:true,redactionChecked:true,caption:l};
const rent = {id:"test-rent",kind:"rentRoll" as const,storageKey:"member-gallery/test-rent.webp",approved:true,redactionChecked:false};
const snapshot = {id:"test-building",title:l,summary:l,kind:"building",priceYen:50000000,approvedForQr:true,photos:[map,rent]};
const empty = {drawing:null,rentRoll:null,map:null};
const props = {locale:"ja" as const,kind:"residence" as const,path:"/test",itemId:"test-building",demo:false,documents:empty};

it("renders supplied maps immediately, explains missing materials without invented gates",()=>{
 const out=renderToStaticMarkup(<PropertyMaterials {...props} images={{drawing:[],rentRoll:[],map:[map]}}/>);
 expect(out).toContain("?photo=test-map");
 expect(out).toContain("この物件の賃貸明細は掲載されていません。");
 expect(out).not.toContain("開示条件を確認のうえ");
 expect(out).not.toContain("ネームアップ");
});
it("identifies real property-specific conditions rather than applying a generic warning",()=>{
 const out=renderToStaticMarkup(<PropertyMaterials {...props} kind="building" requiresNameUp requiresNda images={{drawing:[],rentRoll:[],map:[]}}/>);
 expect(out).toContain("ネームアップと秘密保持契約の締結後");
});
it("keeps approved maps on the protected media route and does not make them the cover; denies unredacted rent data",()=>{
 const list=parseInvestorCatalogSnapshot([snapshot])!;
 expect(investorGallery(list[0])).toEqual([map]);
 expect(investorCover(list[0])).toBeNull();
 expect(investorThumbnail(list,"test-building","test-map")).toEqual(map.storageKey);
 expect(investorThumbnail(list,"test-building","test-rent")).toBeNull();
 expect(investorThumbnail([],"test-building","test-map")).toBeNull();
});

it("retains source-defined current/projected yield and skips unverified percentages", async()=>{
 const { investorGrossYield }=await import("../investor-lounge");
 const [building]=parseInvestorCatalogSnapshot([{...snapshot,grossYield:{percent:5.79,basis:"projected"}}])!;
 expect(investorGrossYield(building)).toEqual({percent:5.79,basis:"projected"});
 expect(investorGrossYield({...building,grossYield:undefined,summary:{...l,ja:"想定 6.5%"}})).toBeUndefined();
 expect(investorGrossYield({...building,grossYield:undefined,summary:{...l,ja:"資料上の表面利回り6.82%（保証なし）"}})).toEqual({percent:6.82,basis:"source"});
});

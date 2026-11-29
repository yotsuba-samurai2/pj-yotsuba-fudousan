import Image from "next/image";
import { LINE_URL, OFFICE } from "@/lib/shared/office-public";
import { investorEmail, investorLocale, investorLanguage, investorHome, investorContact } from "@/lib/investor-locales";
import { investorCopy } from "./copy";
import { notFound } from "next/navigation";
import { investorMaterialsPath, isInvestorPortal } from "@/lib/investor-path";
import { cookies } from "next/headers";
import { activeFolders, COOKIE, OVERVIEW_COOKIE, getDocument, isInvestorId, investorBudget, investorBudgets, investorKind, investorKindFilters, investorKindGroup, investorPriceBand, investorGallery, investorGrossYield, investorCover, investorRegion, investorRegions, type InvestorBudget, type InvestorCatalogItem, type InvestorKindFilter, type InvestorRegion } from "@/lib/investor-lounge";
import { loadInvestorCatalog } from "@/lib/investor-catalog";
import { authorizeInvestorMember } from "@/lib/investor-invite-control";
import { auditInvestorView, authorizeInvestorOverviewActor } from "@/lib/investor-audit";
import LanguageNav from "./language-nav";
import ClubWordmark from "./club-wordmark";
import CopyEmail from "./copy-email";
import InvestorLogin from "./investor-login";
import PropertyIllustration from "./property-illustration";
import PropertyMaterials from "./property-materials";
import PropertySearchRequest from "./property-search-request";
import s from "./portal.module.css";

// This note belongs to the signed-in catalog, not the sign-in page or a listing detail.
const listingPolicy = {
  ja: "主に非公開物件をご案内しています。公開されたばかりの物件や、四葉不動産が直接取り扱う物件は、公開物件でも掲載します。",
  en: "Most listings here are off-market. We also include publicly listed properties that have just come to market or that Yotsuba Real Estate handles directly.",
  zh: "这里主要介绍非公开房源。对于刚公开上市的房源，或由四叶不动产直接经办的房源，即使已对外公开，我们也会刊登。",
  "zh-tw": "這裡以未公開物件為主。剛對外公開的物件，以及由四葉不動產直接經手的物件，即使已公開銷售，也會刊登。",
} as const;

const guides = [
  { tag: "01", ja: ["一棟収益物件を見るとき", "満室想定の数字だけでなく、現在の賃料、空室、契約更新の時期を確認します。維持管理費と今後の修繕費も見比べると、購入後の収支を考えやすくなります。"], zh: ["筛选整栋收益型房产", "除了满租假设下的数字，也要核对当前租金、空置情况及租约续签时间。把日常运营费用和未来维修费用纳入比较，更容易判断买入后的收支。"], en: ["Buying a whole income-producing building", "Check actual rent, vacancies and lease renewals, not just projected full occupancy. Compare operating and future repair costs before estimating cash flow."], "zh-tw": ["評估整棟收益型不動產", "不要只看滿租預估，也要核對目前租金、空置情況及租約續約時間，並將日常維運及未來修繕費用納入評估。"] },
  { tag: "02", ja: ["土地から計画するとき", "土地代だけで判断せず、接道、建てられる規模、工事費、完成から賃貸開始までの期間も見ます。必要に応じて、一級建築士と計画の前提を確認します。"], zh: ["从购地开始规划", "不要只看地价，还要核对临路条件、可建规模、工程预算及从完工到开始出租所需的时间。需要时可与一级建筑师一起核对规划的前提。"], en: ["Planning a development on land", "Look beyond land cost: check road access, buildable size, construction costs and time to first rental. A licensed architect can help check the assumptions."], "zh-tw": ["從購地開始規劃", "除了地價，也要確認臨路條件、可建規模、工程費用及從完工到出租所需的時間。必要時可與一級建築士確認計畫的前提。"] },
  { tag: "03", ja: ["非公開物件の資料を希望するとき", "掲載されていない資料が必要なときは、物件番号を添えて浦松までお知らせください。ネームアップや秘密保持契約が必要な場合は、物件ごとに明記しています。"], zh: ["索取非公开房源资料", "如需页面上未刊登的资料，请将房源编号告知浦松。需要提供买方身份信息或签署保密协议的项目会单独标明。"], en: ["Requesting off-market materials", "If you need a document that is not shown, contact Uramatsu with the property reference. Listings state any buyer identification or NDA requirements."], "zh-tw": ["索取未公開物件資料", "如需頁面未刊登的資料，請將物件編號告知浦松。需要提供買方身分資料或簽署保密協議的案件會另外標明。"] },
] as const;

function wechatLink() {
  try {
    const url = new URL(process.env.INVESTOR_WECHAT_URL || "");
    return url.protocol === "https:" && !url.username && !url.password && !url.port &&
      ["u.wechat.com","weixin.qq.com","open.weixin.qq.com"].includes(url.hostname) ? url.href : null;
  } catch { return null; }
}

export const dynamic = "force-dynamic";

type Query = Promise<{ lang?: string; status?: string; budget?: string; kind?: string; region?: string; view?: string; folder?: string; item?: string }>;
export default async function InvestorPage({ searchParams, params }: { searchParams: Query; params: Promise<{portal:string}> }) {
  const path = investorMaterialsPath();
  if (!path || !isInvestorPortal((await params).portal)) notFound();
  const { lang, status, budget: rawBudget, kind: rawKind, region: rawRegion, view, folder, item } = await searchParams;
  const budget = investorBudget(rawBudget);
  const kind = investorKind(rawKind);
  const region = investorRegion(rawRegion);
  const locale = investorLocale(lang);
  const t = (key: Parameters<typeof investorCopy>[1]) => investorCopy(locale, key);
  const jar = await cookies();
  const overviewActor = view === "members" ? await authorizeInvestorOverviewActor(jar.get(OVERVIEW_COOKIE)?.value) : null;
  const commonMember = !!overviewActor;
  const member = view === "private" ? await authorizeInvestorMember(jar.get(COOKIE)?.value) : null;
  if (!commonMember && !member) return <InvestorLogin path={path} locale={locale}
    item={isInvestorId(item) ? item : undefined} budget={budget} kind={kind} region={region} status={status}/>;
  const folders = activeFolders(member);
  const selected = !item && folder ? folders.find(entry => entry.id === folder) : undefined;
  const ready = !!member;
  const privateUrl = (folderId?: string) => path + "?" + new URLSearchParams({
    view: "private", ...(locale !== "ja" ? {lang: locale} : {}), ...(folderId ? {folder: folderId} : {}),
  }).toString();
  const base = (criteria: { budget?: InvestorBudget; kind?: InvestorKindFilter; region?: InvestorRegion } = { budget, kind, region }) => path + "?" + new URLSearchParams({
    view: commonMember ? "members" : "private", ...(locale !== "ja" ? {lang: locale} : {}), ...(criteria.budget ? {budget: criteria.budget} : {}), ...(criteria.kind ? {kind: criteria.kind} : {}), ...(criteria.region ? {region: criteria.region} : {}),
  }).toString();
  const showOverview = !!ready || commonMember;
  const listings = ready && member ? await loadInvestorCatalog(member.id) : commonMember ? await loadInvestorCatalog(null) : [];
  const selectedItem = isInvestorId(item) ? listings.find(listing=>listing.id === item) : undefined;
  const actor = member?.id ?? overviewActor;
  if (!actor || !(await auditInvestorView(actor, selected?.id, selectedItem?.id))) {
    return <InvestorLogin path={path} locale={locale} budget={budget} kind={kind} region={region} status="unavailable"/>;
  }
  const itemUrl = (value: string) => base() + "&item=" + encodeURIComponent(value);
  const entries = item ? (selectedItem ? [selectedItem] : []) : listings.filter((x) => (!budget || (x.priceYen !== null && investorPriceBand(x.priceYen) === budget)) && (!kind || investorKindGroup(x.kind) === kind) && (!region || x.region === region));
  const media = selectedItem ? investorGallery(selectedItem) : [];
  const gallery = media.filter(asset => asset.kind !== "map" && asset.kind !== "rentRoll");
  const cover = selectedItem ? investorCover(selectedItem) : null;
  const comment = selectedItem?.editorComment?.[locale];
  const wechat = showOverview ? wechatLink() : null;
  const demo = process.env.NODE_ENV === "development" && process.env.INVESTOR_LOCAL_DEMO === "1";
  type Listing = InvestorCatalogItem;
  const cardAction = (entry: Listing, preview: ReturnType<typeof investorCover>) => {
    const kinds = new Set([preview, ...investorGallery(entry)].filter(image => image != null).map(image => image.kind));
    if (kinds.has("photo") && kinds.has("floorplan")) return t("viewPhotosPlans");
    if (kinds.has("floorplan") || kinds.has("siteplan")) return t("viewPlans");
    if (kinds.has("photo")) return t("viewPhotos");
    if (kinds.has("cg")) return t("viewRenderings");
    return t(kinds.size ? "viewImages" : "viewListing");
  };
  const number = (n: number) => n.toLocaleString(investorLanguage[locale]);
  const price = (listing: Listing) => {
    if (listing.priceYen === null) return t("priceOnRequest");
    if (!listing.showExactPrice) return t(investorPriceBand(listing.priceYen));
    if (locale === "en") return new Intl.NumberFormat("en", {style:"currency",currency:"JPY",maximumFractionDigits:0}).format(listing.priceYen);
    if (listing.priceYen % 100_000_000 !== 0 && listing.priceYen < 100_000_000) return number(listing.priceYen / 10_000) + (locale === "zh" ? "万日元" : locale === "zh-tw" ? "萬日圓" : "万円");
    return number(listing.priceYen / 100_000_000) + (locale === "zh" ? "亿日元" : locale === "zh-tw" ? "億日圓" : "億円");
  };
  const grossYield = (listing: Listing) => {
    const y = investorGrossYield(listing);
    if (!y) return null;
    const label = t(y.basis === "current" ? "grossYieldCurrent" : y.basis === "projected" ? "grossYieldProjected" : "grossYieldSource");
    return <p className={s.cardYield}><span>{label}</span> <b>{number(y.percent)}%</b></p>;
  };
  const facts = (listing: Listing) => <dl className={s.facts}>
    {listing.landM2 != null && <div><dt>{t("landM2")}</dt><dd>{number(listing.landM2)} m²</dd></div>}
    {listing.floorM2 != null && <div><dt>{t("floorM2")}</dt><dd>{number(listing.floorM2)} m²</dd></div>}
    {listing.kind !== "land" && listing.builtYear != null && <div><dt>{t("builtYear")}</dt><dd>{listing.builtYear}</dd></div>}
    {listing.buildingCoverage != null && <div><dt>{t("buildingCoverage")}</dt><dd>{number(listing.buildingCoverage)}%</dd></div>}
    {listing.floorAreaRatio != null && <div><dt>{t("floorAreaRatio")}</dt><dd>{number(listing.floorAreaRatio)}%</dd></div>}
  </dl>;
  const tags = (listing: Listing) => (listing.requiresNameUp || listing.requiresNda) && <div className={s.disclosureTags}>
    {listing.requiresNameUp && <span>{t("nameUpBadge")}</span>}
    {listing.requiresNda && <span>{t("ndaBadge")}</span>}
  </div>;
  const cardArea = (listing: Listing) => listing.kind === "land"
    ? listing.landM2 != null && <p className={s.cardMeasure}>{t("landM2")} {number(listing.landM2)} m²</p>
    : listing.floorM2 != null && <p className={s.cardMeasure}>{t("floorM2")} {number(listing.floorM2)} m²</p>;
  const contactChat = locale === "zh" ? wechat : LINE_URL;
  const chatName = locale === "zh" ? "WeChat" : "LINE";
  const subject = t("requestSubject") + (selectedItem ? " [" + selectedItem.id + "]" : "");
  const mailHref = "mailto:" + investorEmail + "?subject=" + encodeURIComponent(subject) +
    (selectedItem ? "&body=" + encodeURIComponent(t("number") + "\n" + selectedItem.id) : "");
  const backToList = base() + (selectedItem ? "#listing-" + selectedItem.id : "");
  const dock = showOverview && <aside className={s.contactDock} aria-label={t("ctaTitle")}>
    {selectedItem && <span className={s.contactRef}>{selectedItem.id}</span>}
    <div className={s.contactDockActions}>
      <a href={demo ? "#request-heading" : mailHref}>{t("emailCta")}</a>
      <a href={demo || !contactChat ? "#request-heading" : contactChat} rel="noreferrer">{chatName}</a>
    </div>
  </aside>;
  return <div className={s.site + (showOverview ? " " + s.withDock : "")} lang={investorLanguage[locale]}>
    <header className={s.header}><a className={s.clubBrand} href={investorHome[locale]}><span className={s.clubSeal} aria-hidden="true"/><ClubWordmark locale={locale}/></a><LanguageNav path={path} locale={locale} view={member ? "private" : commonMember ? "members" : undefined} item={isInvestorId(item) ? item : undefined} folder={selected?.id} budget={budget} kind={kind} region={region}/></header>
    <main id="main" className={s.main}>
      {demo && <p className={s.notice}>{t("demo")}</p>}
      {!commonMember && !selectedItem && <section className={s.hero}>
        <p className={s.eyebrow}>YOTSUBA REAL ESTATE</p>
        <h1>{t(ready ? "privateTitle" : commonMember ? "memberTitle" : "title")}</h1>
        <p>{t("intro")}</p>
        <a href={investorContact[locale]} className={s.contact}>{t("contact")} →</a>
      </section>}
      <PropertySearchRequest locale={locale}/>
      <div className={s.content + (commonMember || selectedItem ? " " + s.catalogContent : "")}>
        {member && !selectedItem ? <section className={s.panel} aria-labelledby="private-title">
          <div className={s.row}><div><p className={s.eyebrow}>PRIVATE ACCESS</p><h2 id="private-title">{t("assignments")}</h2></div>
          </div>
          {!ready ? <p role="alert">{t("unavailableDocs")}</p> : folder && !selected ? <p>{t("folderMissing")} <a href={privateUrl()}>{t("back")}</a></p> : folders.length === 0
          ? <p>{t("noDocs")}</p>
          : selected ? <><p><a href={privateUrl()}>{t("folders")}</a></p>
            <h3>{selected.title[locale]}</h3><ul className={s.list}>{selected.files.map(file => <li key={file.id}>
              <a href={path + "/doc/" + file.id} target="_blank" rel="noopener noreferrer"><span>{file.title[locale]}</span><span>{t("openDoc")} ↗</span></a>
            </li>)}</ul></> : <ul className={s.list}>{folders.map(entry => <li key={entry.id}>
              <a href={privateUrl(entry.id)}><span>{entry.title[locale]}</span><span>{t("openFolder")} →</span></a>
            </li>)}</ul>}
          <p className={s.note}>{t("auditNotice")}</p>
        </section> : null}
        {showOverview && <section className={s.panel} aria-labelledby="overview-title">
          {selectedItem ? <p id="overview-title" className={s.eyebrow}>{t("detail")}</p> : <h2 id="overview-title">{t("overview")}</h2>}
          {!item && !folder && <p className={s.note}>{listingPolicy[locale]}</p>}
          {item ? <p><a className={s.returnToList} href={backToList}>{t("backOverview")}</a></p> :           <div className={s.filterGroups}><fieldset><legend>{t("budget")}</legend><div className={s.filters}>
            <a href={base({kind, region})} aria-current={!budget ? "page" : undefined}>{t("all")}</a>
            {investorBudgets.map(band => <a key={band} href={base({budget: band, kind, region})} aria-current={budget === band ? "page" : undefined}>{t(band)}</a>)}
          </div></fieldset>
          <fieldset><legend>{t("region")}</legend><div className={s.filters}>
            <a href={base({budget, kind})} aria-current={!region ? "page" : undefined}>{t("all")}</a>
            {investorRegions.map(value => <a key={value} href={base({budget, kind, region: value})} aria-current={region === value ? "page" : undefined} title={value === "tokyo" ? t("tokyoRest") : undefined}>{t(value)}</a>)}
          </div></fieldset>
          <fieldset><legend>{t("propertyKind")}</legend><div className={s.filters}>
            <a href={base({budget, region})} aria-current={!kind ? "page" : undefined}>{t("all")}</a>
            {investorKindFilters.map(value => <a key={value} href={base({budget, kind: value, region})} aria-current={kind === value ? "page" : undefined}>{t(value)}</a>)}
          </div></fieldset></div>}

          {!entries.length ? <p>{item ? t("listingGone") : t("empty")}</p> :
            selectedItem ? <article className={s.propertyDetail} aria-label={selectedItem.title[locale]}>
              <p className={s.itemMeta}>{selectedItem.id} · {t(investorKindGroup(selectedItem.kind))}</p>
              <h1>{selectedItem.title[locale]}</h1><p>{selectedItem.summary[locale]}</p>
              {comment && <section className={s.editorNote} aria-labelledby="editor-note">
                <h2 id="editor-note">{t("editorComment")}</h2><p>{comment}</p>
              </section>}
              <div className={s.propertyDetailArt} data-media-kind={cover?.kind}>
                {cover ? <a className={s.coverImage} href={path + "/thumb/" + selectedItem.id} target="_blank" rel="noopener noreferrer" aria-label={t(cover.kind ?? "materialImage") + " · " + t("openImage")}>
                  <Image fill unoptimized src={path + "/thumb/" + selectedItem.id} alt={t(cover.kind ?? "materialImage")} sizes="100vw"/>
                </a> : <PropertyIllustration kind={selectedItem.kind} label={t("illustration")} artNo={selectedItem.illustrationNo}/>}
              </div>
              <p className={s.itemMeta}>{cover ? t(cover.kind ?? "materialImage") : t("illustrationNote")}</p>
              {tags(selectedItem)}<p className={s.cardBudget}>{price(selectedItem)}</p>{grossYield(selectedItem)}{facts(selectedItem)}
              <dl className={s.facts}>
                {selectedItem.area && <div><dt>{t("area")}</dt><dd>{selectedItem.area[locale]}</dd></div>}
                {selectedItem.occupancy && <div><dt>{t("occupancy")}</dt><dd>{selectedItem.occupancy[locale]}</dd></div>}
              </dl>
              {gallery.length > 0 && <section className={s.gallery} aria-labelledby="gallery-title">
                <h2 id="gallery-title">{t("gallery")}</h2>
                <div className={s.photoGallery}>{gallery.map((photo,index) => {
                  const url = path + "/thumb/" + selectedItem.id + "?photo=" + encodeURIComponent(photo.id);
                  const label = t(photo.kind ?? "materialImage");
                  const description = photo.caption?.[locale] ?? (label + " " + (index + 1));
                  return <figure key={photo.id}>
                    <a className={s.galleryLink} href={url} target="_blank" rel="noopener noreferrer" aria-label={description + " · " + t("openImage")}>
                      <Image unoptimized width={800} height={533} loading="lazy" src={url} alt={description}/>
                      <span aria-hidden="true">↗</span>
                    </a>
                    <figcaption><b>{label}</b>{photo.caption && " · " + photo.caption[locale]}</figcaption>
                  </figure>;
                })}</div>
              </section>}
              {selectedItem.videoUrl && <p className={s.detailActions}><a className={s.propertyRequest} href={selectedItem.videoUrl} target="_blank" rel="noopener noreferrer">{t("viewVideo")} ↗</a></p>}
              <PropertyMaterials locale={locale} kind={selectedItem.kind} demo={demo} path={path}
                images={{drawing:media.filter(a=>a.kind==="floorplan" || a.kind==="siteplan"),rentRoll:media.filter(a=>a.kind==="rentRoll"),map:media.filter(a=>a.kind==="map")}}
                itemId={selectedItem.id} requiresNameUp={selectedItem.requiresNameUp} requiresNda={selectedItem.requiresNda}
                documents={{drawing:getDocument(member,selectedItem.materials?.drawing ?? ""),rentRoll:getDocument(member,selectedItem.materials?.rentRoll ?? ""),map:getDocument(member,selectedItem.materials?.map ?? "")}}/>
              <p className={s.detailActions}><a className={s.returnToList} href={backToList}>{t("backOverview")}</a><a className={s.propertyRequest} href="#request-heading">{t("ctaTitle")} →</a></p>
            </article> : <ul className={s.propertyGrid}>
              {entries.map(entry => {
                const preview = investorCover(entry);
                return <li key={entry.id} id={"listing-" + entry.id}><a className={s.propertyCard} href={itemUrl(entry.id)}>
                <div className={s.photoMount}><div className={s.propertyArt} data-media-kind={preview?.kind}>
                  {preview ? <><Image fill unoptimized src={path + "/thumb/" + entry.id} alt="" sizes="(max-width: 640px) 100vw, 33vw"/>
                    <span className={s.coverBadge}>{t(preview.kind ?? "materialImage")}</span></> :
                    <PropertyIllustration kind={entry.kind} label={t("illustration")} artNo={entry.illustrationNo}/>}
                </div></div>
                <div className={s.cardText}>
                  <p className={s.itemMeta}>{entry.id} · {t(investorKindGroup(entry.kind))}</p>
                  <h3>{entry.title[locale]}</h3>
                  {entry.area && <p>{entry.area[locale]}</p>}
                  {tags(entry)}<p className={s.cardBudget}>{price(entry)}</p>{grossYield(entry)}{cardArea(entry)}
                  <span className={s.cardMore}>{cardAction(entry, preview)} <span aria-hidden="true">→</span></span>
                </div>
              </a></li>;
              })}
            </ul>}

        </section>}
        {commonMember && !item && <section className={s.panel} aria-labelledby="details-process">
          <div className={s.row}><div><p className={s.eyebrow}>REQUEST DETAILS</p><h2 id="details-process">{t("detailsProcess")}</h2></div>
          </div>
          <ol className={s.process}>
            <li>{t("number")}</li>
            <li>{t("nameUp")}</li>
            <li>{t("emailDelivery")}</li>
          </ol>
        </section>}
      </div>
      {showOverview && <section className={s.panel} aria-labelledby="request-heading">
        <h2 id="request-heading">{t("ctaTitle")}</h2><p>{t("ctaCopy")}</p>
        {demo ? <p>{t("demoContact")}</p> : <div className={s.actions}><div className={s.requestEmail}><a href={mailHref}>{t("emailCta")}</a><CopyEmail locale={locale}/></div><a href={OFFICE.telHref}>{t("phoneCta")} {OFFICE.tel}</a>
          {contactChat ? <a href={contactChat} rel="noreferrer">{chatName}</a> : <a href={mailHref}>{t("wechatFallback")}</a>}</div>}
        <p className={s.notice}>{t("confidentiality")}</p>
      </section>}
      {showOverview && !item && <section className={s.guides} aria-labelledby="guide-title">
        <p className={s.eyebrow}>INVESTOR NOTES</p>
        <h2 id="guide-title">{t("notes")}</h2>
        <div className={s.guideGrid}>{guides.map(guide => <article className={s.panel} key={guide.tag}>
          <p className={s.eyebrow}>{guide.tag}</p><h3>{guide[locale][0]}</h3><p>{guide[locale][1]}</p>
        </article>)}</div>
      </section>}
    </main>
    <footer className={s.header+" "+s.clubFooter}>
      <span>{t("company")}</span>
      <form method="post" action={path + "/session"}>
        <input type="hidden" name="intent" value="logout"/>
        <input type="hidden" name="lang" value={locale}/>
        <button type="submit" className={s.outline}>{t("leave")}</button>
      </form>
    </footer>
    {dock}
  </div>;
}

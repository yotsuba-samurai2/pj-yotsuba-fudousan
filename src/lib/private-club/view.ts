import {createHash} from "node:crypto";
import { NextResponse } from "next/server";
import { escape as e, TOKEN, type Lang } from "./policy";
const text={
 ja:{brand:"四葉倶楽部",head:"別館",intro:"個別開示室の新規ログインは現在受け付けておりません。物件のご案内については、四葉不動産にお問い合わせください。",denied:"閲覧できません。リンクの有効期限またはご利用のブラウザをご確認ください。",again:"入口へ",exit:"ログアウト",list:"ご覧いただける物件",detail:"概要・詳細",docs:"写真・資料",price:"ご案内価格",yen:"円",back:"物件一覧へ",service:"現在ご利用いただけません。しばらくしてからお試しください。",blank:"資料の掲載はありません。",privacy:"資料の転送・転載はご遠慮ください。"},
 en:{brand:"Yotsuba Club",head:"Annex",intro:"New sign-ins are currently closed. Please contact Yotsuba Real Estate for property inquiries.",denied:"Access unavailable. Check that the link has not expired and that you are using the same browser.",again:"Return to entrance",exit:"Sign out",list:"Properties available to you",detail:"Property details",docs:"Photos and documents",price:"Indicative price",yen:" JPY",back:"Back to properties",service:"Temporarily unavailable. Please try again later.",blank:"No documents posted.",privacy:"Do not forward or reproduce these materials."},
 zh:{brand:"四叶俱乐部",head:"别馆",intro:"目前暂停新的登录申请。如需了解房源，请联系四叶不动产。",denied:"无法查看。请确认链接是否已过期，以及是否使用了申请时的浏览器。",again:"返回入口",exit:"退出登录",list:"您可查看的房源",detail:"房源详情",docs:"照片及资料",price:"参考报价",yen:"日元",back:"返回房源列表",service:"暂时无法使用，请稍后重试。",blank:"暂无资料。",privacy:"请勿转发或转载资料。"},
 "zh-tw":{brand:"四葉俱樂部",head:"別館",intro:"目前暫停新的登入申請。若需了解物件，請洽四葉不動產。",denied:"無法閱覽。請確認連結是否過期，以及是否使用了申請時的瀏覽器。",again:"返回入口",exit:"登出",list:"您可閱覽的物件",detail:"物件詳情",docs:"照片與資料",price:"參考報價",yen:"日圓",back:"返回物件列表",service:"暫時無法使用，請稍後再試。",blank:"暫無資料。",privacy:"請勿轉傳或轉載本資料。"}
} as const;
export const t=(l:Lang)=>text[l];
export const url=(base:string,path:string,l:Lang)=>base+(path?"/"+path:"")+"?lang="+l;
export const inputLang=(l:Lang)=>`<input type="hidden" name="lang" value="${l}">`;
export const inviteScript=`(()=>{const token=location.hash.slice(1);history.replaceState(null,"",location.pathname+location.search);if(/^[A-Za-z0-9_-]{43}$/.test(token)){const field=document.querySelector("[name=proof]");field.value=token;field.form.requestSubmit();}})();`;
const inviteScriptHash=createHash("sha256").update(inviteScript).digest("base64");
export const headers={
 "Cache-Control":"private, no-store, no-cache, max-age=0, must-revalidate","Vercel-CDN-Cache-Control":"no-store","CDN-Cache-Control":"no-store",
 "Pragma":"no-cache","Expires":"0","Vary":"Cookie","X-Robots-Tag":"noindex, nofollow, noarchive, nosnippet, noimageindex",
 "Referrer-Policy":"no-referrer","X-Frame-Options":"DENY","X-Content-Type-Options":"nosniff","Permissions-Policy":"camera=(), microphone=(), geolocation=()",
 "Content-Security-Policy":`default-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'; style-src 'unsafe-inline'; script-src 'none'; img-src 'self'; object-src 'none'`
};
export function page(l:Lang,body:string,status=200,options:{base?:string; form?:boolean; open?:boolean; proof?:string}={}){
 const v=t(l);
 const locales=["ja","en","zh","zh-tw"] as const,labels=["日本語","English","简体","繁體"];
 const nav=!options.base?"":options.proof&&TOKEN.test(options.proof)
  ?`<nav><form class="language-form" action="${e(options.base)}/redeem" method="post"><input type="hidden" name="proof" value="${e(options.proof)}">${locales.map((x,i)=>`<button type="submit" name="lang" value="${x}" lang="${x}"${l===x?' aria-current="true"':""}>${labels[i]}</button>`).join(" · ")}</form></nav>`
  :`<nav>${locales.map((x,i)=>`<a href="${url(options.base!, "",x)}" lang="${x}">${labels[i]}</a>`).join(" · ")}</nav>`;
 const css=`*{box-sizing:border-box}html{background:#f6f1e9;color:#2e2828;font:16px/1.65 system-ui,sans-serif}body{max-width:860px;padding:clamp(18px,6vw,64px) 20px;margin:0 auto}main{padding:clamp(20px,5vw,49px);background:#fffdf9;border:1px solid #d6c6af;border-top:4px solid #752b37}header{border-bottom:1px solid #d6c6af;margin-bottom:30px;padding-bottom:20px}small{letter-spacing:.12em;color:#6c5152}h1,h2,h3{font-family:Georgia,"Hiragino Mincho ProN",serif;line-height:1.4}h1{color:#632536;margin:.25em 0}h2{font-size:1.3em}a{color:#732f3f}input,button{font:inherit;max-width:100%}input[type=email]{width:min(100%,30em);display:block;margin:5px 0 1em;padding:10px;border:1px solid #927774}button{color:white;background:#70283b;padding:9px 18px;border:0;border-radius:4px;cursor:pointer}button:disabled{opacity:.4}article{border-top:1px solid #d6c6af;padding-block:12px}p{white-space:pre-line;overflow-wrap:anywhere}footer{margin-top:34px;color:#705e57;font-size:.85em}nav{margin-top:10px}.language-form button{color:#732f3f;background:transparent;padding:4px 6px;text-decoration:underline}.language-form button[aria-current]{font-weight:700}img{max-width:100%;height:auto}.annex-hero{display:block;width:100%;max-height:clamp(125px,39vw,330px);object-fit:cover;object-position:center 46%;border:1px solid #d6c6af;border-radius:3px;margin-bottom:14px}label{font-weight:600}`;
 // A no-referrer document makes a browser send Origin: null on form navigation.
 // Preserve the exact Origin for our same-origin POST checks, but never send a
 // referrer across origins.
 return new NextResponse(`<!doctype html><html lang="${l}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex,nofollow,noarchive"><title>${v.brand} | ${v.head}</title><style>${css}</style></head><body><main><header><small>YOTSUBA CLUB · PRIVATE ANNEX</small><h1>${v.brand}　${v.head}</h1>${nav}</header>${body}<footer>${v.privacy}</footer></main></body></html>`,{status,headers:{...headers,...(options.form?{"Referrer-Policy":"same-origin"}:{}),...(options.open?{"Content-Security-Policy":headers["Content-Security-Policy"].replace("script-src 'none'", "script-src 'sha256-"+inviteScriptHash+"'")}:{}),"Content-Type":"text/html; charset=utf-8"}});
}
export function price(yen:string|null,l:Lang,band?:string|null){
if(yen===null){
 if(band==="upper_two_hundred_oku")return {ja:"参考価格：200億円台後半",en:"Indicative: high JPY 20 billions",zh:"参考价：200多亿日元（偏高区间）","zh-tw":"參考價：200多億日圓（偏高區間）"}[l];
 return {ja:"価格は個別にご案内",en:"Price available upon request",zh:"价格请单独咨询","zh-tw":"價格請另行洽詢"}[l];
}
const n=BigInt(yen);if(l==="en")return "JPY "+new Intl.NumberFormat("en").format(n);const u=BigInt(100000000),unit=l==="ja"?"億円":l==="zh"?"亿日元":"億日圓";if(n%BigInt(10000)===BigInt(0)){const frac=(n%u).toString().padStart(8,"0").replace(/0+$/,"");return (n/u).toString()+(frac?"."+frac:"")+unit;}return new Intl.NumberFormat(l).format(n)+t(l).yen;}
const instructions={
 ja:"四葉倶楽部に、案内を受けたメールアドレスでログインし、お手元の専用リンクから入り直してください。",
 en:"Sign in to Yotsuba Club with the registered email used for your invitation, then reopen your personal link.",
 zh:"请使用收到邀请时登记的邮箱登录四叶俱乐部，再次打开您的专属链接。",
 "zh-tw":"請使用收到邀請時登記的電子信箱登入四葉俱樂部，再重新開啟您的專屬連結。"
};
export function login(l:Lang,entry?:string){return page(l,`<p>${instructions[l]}</p>${entry?`<p><a href="${entry}?lang=${l}">四葉倶楽部 / Yotsuba Club</a></p>`:""}`);}
const annexAbout = {
 ja:"高額物件を集めました。ごく限られたお客様に、物件の概要をご案内します。ご自身の検討用としてご覧いただき、第三者への転送はご遠慮ください。",
 en:"We have curated a selection of high-value properties. Brief overviews are available to a select group of clients for their own consideration. Please do not forward them to others.",
 zh:"我们精选了一批高价房源，仅向少数受邀客户提供房源概要。资料仅供您本人参考，请勿转发给他人。",
 "zh-tw":"我們精選了一批高價物件，僅向少數受邀客戶提供物件概要。資料僅供您本人參考，請勿轉傳給他人。"
} as const;
const aboutAnnex=(l:Lang)=>`<p>${annexAbout[l]}</p>`;
const annexSignIn={
 ja:["四葉倶楽部と同じ登録メールアドレスでログインできます。", "登録メールアドレス", "ログイン", "今月の別館専用リンクを開き、表示された欄に登録メールアドレスを貼り付けてください。", "ログインできませんでした。登録メールアドレスを確認し、もう一度お試しください。"],
 en:["Sign in with the email address registered with Yotsuba Club.", "Registered email address", "Sign in", "Open your Annex link for this month and paste your registered email into the field.", "Could not sign in. Check your registered email address and try again."],
 zh:["请使用在四叶俱乐部登记的邮箱登录。", "已登记的邮箱", "登录", "请打开本月的别馆专属链接，在输入框中粘贴已登记的邮箱。", "登录失败。请核对已登记的邮箱后重试。"],
 "zh-tw":["請使用在四葉俱樂部登記的電子信箱登入。", "已登記的電子信箱", "登入", "請開啟本月的別館專屬連結，在欄位中貼上已登記的電子信箱。", "登入失敗。請確認已登記的電子信箱後再試一次。"]
} as const;
const annexInviteCopy={
 ja:["ご案内を受けた登録メールアドレスでログインすると、別館が開きます。", "招待リンクを開けませんでした。ご案内を受けたメールアドレスか、有効期限をご確認ください。"],
 en:["Sign in with the registered email address used for this invitation to open the Annex.", "Could not open this invitation. Check the email address it was issued to and whether the link has expired."],
 zh:["请使用收到此邀请时登记的邮箱登录，即可打开别馆。", "无法打开邀请。请确认收到邀请时使用的邮箱，以及链接是否已过期。"],
 "zh-tw":["請使用收到此邀請時登記的電子信箱登入，即可開啟別館。", "無法開啟邀請。請確認收到邀請時使用的電子信箱，以及連結是否已過期。"]
} as const;
export function annexLogin(l:Lang,entry:string,base:string,signedIn:boolean,status:string|null,proof?:string){
 const [intro,label,button,signed,retry]=annexSignIn[l];
 if(signedIn||!proof)return page(l,`${aboutAnnex(l)}<p>${signed}</p>`,200,{base});
 const invite=proof&&TOKEN.test(proof)?proof:null;
 const error=status==="unavailable"?t(l).service:status==="invite-retry"?annexInviteCopy[l][1]:status==="members-retry"?retry:"";
 return page(l,`${aboutAnnex(l)}<p>${intro}</p><p>${invite?annexInviteCopy[l][0]:instructions[l]}</p>${error?`<p role="alert">${error}</p>`:""}<form action="${e(entry)}/session" method="post">${inputLang(l)}<input type="hidden" name="intent" value="members"><input type="hidden" name="destination" value="annex">${invite?`<input type="hidden" name="annex_invite" value="${e(invite)}">`:""}<label for="annex-email">${label}</label><input id="annex-email" name="email" type="email" autocomplete="email" autocapitalize="none" spellcheck="false" maxlength="254" required><button type="submit">${button}</button></form>`,200,{base,form:true,proof:invite??undefined});
}
const standaloneCopy={
 ja:["別館専用リンクを開き、案内を受けたメールアドレスでログインしてください。本館への登録は不要です。","専用リンクまたはメールアドレスを確認してください。"],
 en:["Open your Annex invitation and sign in with the invited email address. No Main Club account is needed.","Check your invitation link and email address."],
 zh:["请打开别馆专属链接，使用受邀邮箱登录。无需注册本馆。","请核对专属链接及邮箱。"],
 "zh-tw":["請開啟別館專屬連結，並使用受邀電子信箱登入。無須註冊本館。","請確認專屬連結及電子信箱。"]
} as const;
export function standaloneAnnex(l:Lang,base:string,proof?:string,failed=false,open=false){
 const [intro,retry]=standaloneCopy[l], [,label,button]=annexSignIn[l];
 const valid=proof&&TOKEN.test(proof)?proof:null;
 const hero='<img class="annex-hero" width="1200" height="675" fetchpriority="high" src="/hero/annex-ginza-wako.webp" alt="Ginza Wako clock tower">';
 if(open)return page(l,hero+aboutAnnex(l)+'<p>'+intro+'</p><form action="'+e(base)+'/redeem" method="post">'+inputLang(l)+'<input type="hidden" name="proof"></form><script>'+inviteScript+'</script>',200,{form:true,open:true});
 const form=valid?'<form action="'+e(base)+'/sign-in" method="post">'+inputLang(l)+'<input type="hidden" name="proof" value="'+e(valid)+'"><label for="annex-email">'+label+'</label><input id="annex-email" name="email" type="email" autocomplete="email" autocapitalize="none" spellcheck="false" maxlength="254" required><button type="submit">'+button+'</button></form>':"";
 return page(l,hero+aboutAnnex(l)+'<p>'+intro+'</p>'+(failed?'<p role="alert">'+retry+'</p>':'')+form,200,{base,form:!!valid,proof:valid??undefined});
}
export function opening(l:Lang,base:string){return page(l,`<p>${instructions[l]}</p><form action="${base}/redeem" method="post">${inputLang(l)}<input type="hidden" name="proof"></form><script>${inviteScript}</script>`,200,{form:true,open:true});}
export const denied=(l:Lang,entry?:string)=>page(l,`<p>${instructions[l]}</p>${entry?`<p><a href="${entry}?lang=${l}">四葉倶楽部 / Yotsuba Club</a></p>`:""}`,404);
export const unavailable=(l:Lang)=>page(l,`<p>${t(l).service}</p>`,503);
export function listing(l:Lang,base:string,rows:{id:string;title:string;summary:string;price:string|null;band?:string|null;priceLabel?:string}[]){const v=t(l);
 return page(l,`${base.endsWith("/annex")?aboutAnnex(l):""}<h2>${v.list}</h2>${inquiry(l)}${rows.map(c=>`<article><h3><a href="${url(base,"item/"+c.id,l)}">${e(c.title)}</a></h3><strong>${c.priceLabel?e(c.priceLabel):price(c.price,l,c.band)}</strong><p>${e(c.summary)}</p></article>`).join("")}<form action="${base}/logout" method="post">${inputLang(l)}<button>${v.exit}</button></form>`,200,{base,form:true});}
const inquiryText = {
 ja: ["詳細はお問い合わせください。物件名をお知らせいただければ、提供条件を確認し、詳細PDFを個別にご案内します。", "詳細資料について問い合わせる", "四葉倶楽部別館：物件のお問い合わせ"],
 en: ["The Annex shows property overviews only. To ask for the PDF, contact us with the property name. We will check the disclosure terms and respond to you directly.", "Ask about the property PDF", "Yotsuba Club Annex: property inquiry"],
 zh: ["别馆仅展示房源概要。如需详细PDF，请注明房源名称与我们联系。我们会先确认资料的提供条件，再单独回复。", "咨询详细资料", "四叶俱乐部别馆：房源咨询"],
 "zh-tw": ["別館僅提供物件概要。如需詳細PDF，請註明物件名稱與我們聯絡。我們會先確認資料的提供條件，再個別回覆。", "洽詢詳細資料", "四葉俱樂部別館：物件洽詢"],
} as const;
function inquiry(lang:Lang){
 const [copy,label,subject]=inquiryText[lang];
 return `<p>${copy} <a href="mailto:uramatsujoji@luck428.com?subject=${encodeURIComponent(subject)}">${label}</a></p>`;
}
export function detail(l:Lang,base:string,c:{title:string;summary:string;price:string|null;band?:string|null;priceLabel?:string},photos:{id:string;mime:string}[]=[]){
 const v=t(l);
 const images=photos.filter(a=>["image/jpeg","image/png","image/webp"].includes(a.mime)).map(a=>`<figure><img loading="lazy" src="${url(base,"asset/"+e(a.id),l)}" alt="${e(c.title)}"></figure>`).join("");
 return page(l,`<h2>${e(c.title)}</h2><p>${c.price!==null?v.price+"：":""}<strong>${c.priceLabel?e(c.priceLabel):price(c.price,l,c.band)}</strong></p><p>${e(c.summary)}</p>${images}${inquiry(l)}<p><a href="${url(base,"",l)}">${v.back}</a></p>`);
}

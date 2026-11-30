// Optional Playwright check, using only a freshly launched headless test shell.
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import path from "node:path";
export async function checkWatchUi({origin,authOrigin,token,id,expiresAt,memberCookie,lounge}) {
  const { chromium }=createRequire(import.meta.url)(process.env.CLUB_WATCH_PLAYWRIGHT);
  const browser=await chromium.launch({executablePath:process.env.CLUB_WATCH_TEST_SHELL,headless:true,args:[
    "--disable-background-networking","--disable-sync","--disable-component-update",
    "--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1, EXCLUDE localhost",
  ]});
  let tab;
  try {
    const context=await browser.newContext({viewport:{width:1280,height:900},locale:"ja-JP",serviceWorkers:"block"});
    await context.route("**/*",r=>[origin,authOrigin].includes(new URL(r.request().url()).origin)?r.continue():r.abort());
    await context.addInitScript(data=>{
      if (location.origin!==data.origin) return;
      // Synthetic, local-only identity; no existing auth/session/browser storage.
      const user={id:data.id,email:"fixture-browser@example.invalid",aud:"authenticated",role:"authenticated",created_at:"2000-01-01T00:00:00Z",app_metadata:{},user_metadata:{}};
      localStorage.setItem("sb-127-auth-token",JSON.stringify({access_token:data.token,refresh_token:"fake-local-refresh",token_type:"bearer",expires_in:3600,expires_at:data.expiresAt,user}));
    },{origin,token,id,expiresAt});
    tab=await context.newPage();tab.setDefaultTimeout(18_000);
    const watched=r=>r.url().startsWith(origin+"/api/admin/investor-access") && r.request().method()==="GET";
    let reads=0;tab.on("request",r=>{if(r.url().startsWith(origin+"/api/admin/investor-access"))reads++;});
    await tab.goto(origin+"/admin/investor-access");
    const live=tab.getByText("ライブ更新中（15秒ごと）",{exact:true});
    await live.waitFor();
    // Keep the actual timer interval: a headless foreground tab must obtain an unsolicited update.
    await tab.waitForResponse(watched,{timeout:25_000});
    const waitRead=(fn)=>Promise.all([tab.waitForResponse(watched),fn()]);
    await waitRead(()=>tab.getByRole("button",{name:"自動更新を止める"}).click());
    await tab.getByText("自動更新停止中",{exact:true}).waitFor();
    const pausedReads=reads;await tab.waitForTimeout(15_500);assert.equal(reads,pausedReads);
    await waitRead(()=>tab.getByRole("button",{name:"今すぐ更新",exact:true}).click());
    const history=tab.getByRole("region",{name:"閲覧履歴",exact:true}), inv=tab.getByRole("region",{name:"招待ごとの利用許可・停止",exact:true});
    await history.getByLabel("物件ID（詳細表示）").fill("item-0002");
    await history.getByLabel("操作",{exact:true}).selectOption("item_view");
    await waitRead(()=>history.getByRole("button",{name:"条件を適用"}).click());
    await history.getByRole("cell",{name:"item-0002",exact:true}).waitFor();
    assert.equal(await history.locator("tbody tr").count(),1);
    assert.ok(!(await history.innerText()).includes("owner-0001"));
    await waitRead(()=>history.getByRole("button",{name:"条件を解除"}).click());
    await history.getByLabel("招待・確認版ID").fill("archive-fixture");
    await waitRead(()=>history.getByRole("button",{name:"条件を適用"}).click());
    await history.getByText("1ページ目・50件",{exact:false}).waitFor();
    await waitRead(()=>history.getByRole("button",{name:"過去の記録へ"}).click());
    await tab.getByText("過去ページを表示中・自動更新停止",{exact:true}).waitFor();
    await history.getByText("2ページ目・50件",{exact:false}).waitFor();
    await waitRead(()=>history.getByRole("button",{name:"条件を解除"}).click());
    const entry=inv.getByRole("row").filter({has:tab.getByRole("cell",{name:"guest-ui01",exact:true})});
    await entry.getByRole("cell",{name:"ui-fixture@example.invalid",exact:true}).waitFor();
    assert.equal(await inv.getByRole("columnheader",{name:/招待期限/}).count(),0);
    await entry.getByRole("button",{name:"利用を確認…"}).click();
    let box=inv.getByRole("group",{name:"招待の変更確認"});
    await box.getByRole("button",{name:"この招待1件の利用を確定する"}).click();
    await entry.getByRole("cell",{name:"有効",exact:true}).waitFor();
    await entry.getByRole("button",{name:"招待を停止…"}).click();
    await box.getByRole("button",{name:"キャンセル"}).click();assert.equal(await box.count(),0);
    await entry.getByRole("cell",{name:"有効",exact:true}).waitFor();
    await entry.getByRole("button",{name:"招待を停止…"}).click();
    await box.getByRole("button",{name:"この招待1件を停止する"}).click();
    await entry.getByText("停止済み",{exact:false}).waitFor();
    const badPath=origin+"/api/admin/investor-access**";
    await tab.route(badPath,r=>r.fulfill({status:503,contentType:"application/json",body:"{}"}));
    await tab.getByRole("button",{name:"今すぐ更新",exact:true}).click();
    await tab.getByText("更新失敗",{exact:true}).waitFor();
    await history.getByRole("cell",{name:"guest-0001",exact:true}).first().waitFor(); // retains last successful snapshot, visibly stale
    await tab.unroute(badPath);
    await waitRead(()=>tab.getByRole("button",{name:"今すぐ更新",exact:true}).click());
    await tab.getByText("自動更新停止中",{exact:true}).waitFor();
    await waitRead(()=>tab.getByRole("button",{name:"自動更新を再開"}).click());
    await live.waitFor();
    if(process.env.CLUB_WATCH_QA_DIR) await tab.screenshot({path:path.join(process.env.CLUB_WATCH_QA_DIR,"watch-desktop-fixture.png")});
    await tab.setViewportSize({width:390,height:844});
    // Do not mistake AdminLayout's mobile sidebar entrance/exit transition
    // for obstruction, or capture an intermediate animation frame as evidence.
    await tab.waitForFunction(()=>document.querySelector("aside")?.getBoundingClientRect().right <= 1);
    await tab.getByRole("button",{name:"今すぐ更新",exact:true}).click({trial:true});
    assert.ok(await tab.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
    if(process.env.CLUB_WATCH_QA_DIR) await tab.screenshot({path:path.join(process.env.CLUB_WATCH_QA_DIR,"watch-mobile-fixture.png")});
    const guestContext=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:"block"});
    await guestContext.route("**/*",r=>[origin,authOrigin].includes(new URL(r.request().url()).origin)?r.continue():r.abort());
    const [cookieName,cookieValue]=memberCookie.split("=");
    await guestContext.addCookies([{name:cookieName,value:cookieValue,url:origin+lounge,httpOnly:true,sameSite:"Strict"}]);
    const ordinary=await guestContext.newPage();
    await ordinary.goto(origin+lounge+"?view=private&item=item-0001");
    await ordinary.getByRole("heading",{name:"SYNTHETIC_ITEM_1",exact:true}).waitFor();
    assert.equal(await ordinary.locator('a[href^="/admin"]').count(),0);
    await ordinary.goto(origin+"/admin/investor-access");await ordinary.waitForURL(origin+"/admin/login");
    await guestContext.close();
    console.log("PASS: third owner uses the ordinary member view, no admin links and no admin session.");
    console.log("PASS: synthetic desktop/mobile owner console, actual automatic 15s refresh, pause/manual/resume, retrospective filters and pagination, stale outage and recovery, cancel and confirm one invite.");
  } catch(error) {
    if (tab) {
      console.error("Isolated UI state:",tab.url(),(await tab.locator("main").innerText().catch(()=>"")).slice(0,900));
      if (process.env.CLUB_WATCH_QA_DIR) await tab.screenshot({path:path.join(process.env.CLUB_WATCH_QA_DIR,"watch-debug-fixture.png")}).catch(()=>{});
    }
    throw error;
  } finally {await browser.close();}
}

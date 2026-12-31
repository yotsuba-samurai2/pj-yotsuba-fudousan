import Link from "next/link";
import styles from "./InheritanceFees.module.css";
import type { ReactNode } from "react";
import type { LangCode } from "@/config/languages";
import { SECTIONS, type Section } from "@/lib/legal/ryokin-sections";
import { localizeFeeText } from "@/lib/legal/ryokin-i18n";
import { addLocalePrefix } from "@/lib/locale";
import { ESTIMATE_CONTACT, intake } from "@/lib/legal/inheritance-intake";
import { LINE_URL } from "@/lib/shared/office-public";
import { ReadingArea, SampleMessage } from "@/components/legal/InheritanceTools";

const copy = {
  ja: {
    title: "相続の費用例（税込・日本円）", tax: "税込", intro: "取得済みの書類を生かし、依頼する作業を選べます。ご相談と見積りは無料です。契約前に報酬と実費を分けて書面でお示しします。",
    documents: "日本の戸籍収集のみ・1件", docNote: "取得・郵送実費は別途。台湾など外国の書類取得、翻訳・認証、銀行手続きは含みません。",
    bank: "日本の銀行1行・海外調整なし", bankNote: "口座の解約・名義変更の手続き。戸籍収集は別です。手元の書類と銀行の委任・本人確認の条件を確認します。",
    international: "日本の銀行1行と海外のご家族", rule: "必要な作業に合う小計を1つだけご覧ください。各行は合算しません。国籍や居住地だけで加算しません。",
    coordination: "海外在住の相続人1名と署名方法の確認・書類回収などの追加調整が必要な場合",
    transfer: "上の調整に加え、解約元1口座からの海外送金事務も受任できる場合",
    extra: "証明書・郵送の実費、銀行の送金・為替費用、翻訳・認証、他の専門家の報酬は別途です。",
    foreign: "外国の銀行の解約は別のご相談です。国・地域と銀行の要件を確認し、日本側の書類だけでもお見積りします。",
    planning: "生前対策・遺言書案の作成（1件）", trust: "家族信託の計算条件を見る", ask: "この範囲で見積りを相談する",
    self: "日本の銀行手続きは自分で進めたいです。戸籍の収集だけをお願いできますか。",
    undecided: "どこまで自分でできるか分かりません。書類の準備と銀行手続きの費用を分けて教えてください。",
    sample: "戸籍は手元にあります。日本の銀行手続きをお願いする場合の費用を知りたいです。",
  },
  "zh-tw": {
    title: "繼承費用範例（含稅・日圓）", tax: "含稅", intro: "可以利用已備妥的文件，只委託需要協助的部分。諮詢及報價免費。簽約前會以書面分列服務費與實際支出。",
    documents: "僅代辦日本戶籍謄本・每件", docNote: "取得文件及郵寄費用另計。不含台灣等海外文件的取得、翻譯、驗證及銀行手續。",
    bank: "日本一家銀行・無額外海外協調", bankNote: "辦理帳戶結清或名義變更。收集戶籍謄本另計。先確認現有文件及銀行的委任與身分確認方式。",
    international: "日本一家銀行與海外家屬", rule: "請只看符合委託範圍的一項小計，各項不相加。不會只因國籍或居住地而加收費用。",
    coordination: "需另外聯繫一位住在海外的繼承人，確認簽署方式、收回文件等",
    transfer: "包含上述協調，並可受託代辦從一個結清帳戶匯款至海外的相關手續",
    extra: "證明文件、郵寄、銀行匯款、外匯、翻譯、驗證及其他專業人士的費用另計。",
    foreign: "結清海外銀行帳戶需另行確認。了解所在國家或地區及銀行要求後，也可只就日本文件報價。",
    planning: "生前規劃・擬定遺囑草案（每件）", trust: "查看家族信託的計費方式", ask: "詢問這些項目的報價",
    self: "日本銀行的手續想自己辦理，可以只委託貴所收集日本戶籍謄本嗎？",
    undecided: "還不確定哪些手續可以自己辦。可以分別說明準備文件和銀行手續的費用嗎？",
    sample: "我已經備妥戶籍謄本。想了解委託辦理日本銀行的繼承手續，費用怎麼算？",
  },
  en: {
    title: "Inheritance fee examples in JPY, including tax", tax: "JPY, tax included", intro: "Use the records you have and choose which tasks to delegate. Consultations and estimates are free. We itemize fees and expenses in writing before you sign.",
    documents: "Japanese family registers only, per case", docNote: "Certificate and postage costs are extra. This excludes Taiwanese and other foreign records, translation, certification and bank procedures.",
    bank: "One bank in Japan, no extra overseas work", bankNote: "Closing an account or changing its holder. Record collection is separate. We check your documents and the bank’s authorization and ID requirements.",
    international: "One bank in Japan and an heir abroad", rule: "Choose the one subtotal that fits. Do not add the rows. Nationality or residence alone does not trigger a surcharge.",
    coordination: "Includes extra coordination with one heir abroad, such as signing instructions and document collection",
    transfer: "Includes that coordination plus remittance paperwork for one source account being closed, if accepted",
    extra: "Certificates, postage, bank transfer and exchange costs, translations, certifications and other professionals’ fees are extra.",
    foreign: "Closing an account at a foreign bank is a separate inquiry. We check the country or region and bank requirements and can quote for just the records needed from Japan.",
    planning: "Planning ahead · draft will, per case", trust: "How family trust fees are calculated", ask: "Request an estimate for this work",
    self: "I plan to handle the bank procedures myself. Could you collect just the Japanese family registers?",
    undecided: "I’m not sure which steps I can handle. Could you quote separately for gathering records and for the bank procedures?",
    sample: "I already have the family registers. How much would it cost to handle the procedures at a bank in Japan?",
  },
  zh: {
    title: "继承费用示例（含税・日元）", tax: "含税", intro: "可以使用已有的材料，只委托需要协助的部分。咨询和报价免费。签约前会以书面形式分别列出服务费和实际支出。",
    documents: "仅代办日本户籍材料・每件", docNote: "材料取得和邮寄费用另计。不含台湾等境外材料的取得、翻译、认证及银行手续。",
    bank: "日本一家银行・无需额外境外协调", bankNote: "办理账户注销或户名变更。收集户籍材料另计。先确认现有材料及银行的委托和身份核实要求。",
    international: "日本一家银行与境外家属", rule: "请只看符合委托范围的一项小计，各项不相加。不会仅因国籍或居住地而加收费用。",
    coordination: "需要额外联系一位住在境外的继承人，确认签名方式、收取材料等",
    transfer: "包括上述协调，并可受托代办从一个注销账户向境外汇款的相关手续",
    extra: "证明材料、邮寄、银行汇款、外汇、翻译、认证和其他专业人士的费用另计。",
    foreign: "注销境外银行账户需另行确认。了解所在国家或地区及银行要求后，也可只为日本材料报价。",
    planning: "生前规划・起草遗嘱（每件）", trust: "查看家族信托计费方式", ask: "咨询这些项目的报价",
    self: "日本银行的手续我想自己办。可以只委托贵所收集日本户籍材料吗？",
    undecided: "还不确定哪些手续可以自己办。能否分别说明准备材料和银行手续的费用？",
    sample: "我已经备好户籍材料。想了解委托办理日本银行的继承手续，费用是多少？",
  },
};

/** Keep the short service-page examples and the detailed schedule on the same rates and copy. */
export function InheritanceFeeExamples({ locale, detailLabel }: { locale: LangCode; detailLabel: string }) {
  const c = copy[locale];
  const section = SECTIONS.find(s => s.href === "/legal/services/inheritance");
  const examples = [
    ["戸籍収集（代行）", c.documents, c.docNote],
    ["金融機関 解約・名義変更", c.bank, c.bankNote],
  ].flatMap(([name, label, note]) => {
    const row = section?.rows.find(r => r.name === name);
    const price = row && localizeFeeText(row.price, locale);
    return price ? [{ name, label, note, price }] : [];
  });
  return (
    <section id="fee-examples" className="scroll-mt-28 border-y border-primary/30 py-5">
      <h2 className="font-serif text-xl font-semibold text-primary-dark">{c.title}</h2>
      <p className="mt-2 text-sm leading-6">{c.intro}</p>
      <dl className="mt-4 divide-y divide-border">
        {examples.map(({ name, label, price, note }) => (
          <div key={name} className="grid gap-1 py-3 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-4">
            <dt className="font-semibold">{label}</dt>
            <dd>
              <strong className="tabular-nums text-primary-dark">{price}</strong>
              <p className="text-sm leading-6">{note}</p>
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-sm leading-6 text-text-muted">{c.extra}</p>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
        <Link className="inline-flex min-h-11 items-center rounded-lg bg-primary-dark px-4 py-2 font-semibold text-white"
          href={addLocalePrefix(ESTIMATE_CONTACT, locale)}>{c.ask}</Link>
        <Link className="inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4"
          href={addLocalePrefix("/legal/ryokin#documents", locale)}>{detailLabel}</Link>
      </div>
    </section>
  );
}

export function InheritanceFees({ section, locale, note }: { section: Section; locale: LangCode; note: ReactNode }) {
  const c = copy[locale];
  function item(name: string) {
    const row = section.rows.find(r => r.name === name);
    if (!row || row.value == null) throw new Error("Missing inheritance fee: " + name);
    return { value: row.value, price: localizeFeeText(row.price, locale) ?? row.price };
  }
  const documents = item("戸籍収集（代行）");
  const bank = item("金融機関 解約・名義変更").value;
  const coordination = item("海外在住相続人対応加算").value;
  const transfer = item("海外送金事務代行報酬").value;
  const format = (value: number) => value.toLocaleString("en-US");
  const money = (value: number) => localizeFeeText(format(value) + "円", locale) ?? "JPY " + format(value);
  const ask = <Link className="mt-3 inline-flex min-h-11 items-center rounded-lg bg-primary-dark px-4 py-2 font-semibold text-white"
    href={addLocalePrefix(ESTIMATE_CONTACT, locale)}>{c.ask}</Link>;
  const example = (choice: 0 | 1 | 2) => <SampleMessage initialChoice={choice} locale={locale} text={c.sample} choices={{ self: c.self, undecided: c.undecided }} />;
  const price = (amount: string) => (
    <p className="mt-1 text-xl font-bold tabular-nums text-[#1B4332]">
      {amount} <span className="inline-block text-xs font-medium">{c.tax}</span>
    </p>
  );
  return <ReadingArea>
    <section className={styles.examples + " my-5 rounded-xl border border-primary/25 bg-white text-sm leading-6 [overflow-wrap:anywhere] [&_h4]:text-base [&_h4]:font-bold [&_section]:scroll-mt-28 [&_section]:border-t [&_section]:border-border [&_section]:p-5"}>
      <section id="documents" className="rounded-t-xl bg-primary-tint">
        <h3 className="font-serif text-xl font-semibold text-primary-dark">{c.title}</h3>
        <p className="mt-2">{c.intro}</p>
        <h4 className="mt-4">{c.documents}</h4>
        {price(documents.price)}
        <p className="mt-2">{c.docNote}</p>
        {ask}
        {example(0)}
      </section>
      <section id="bank">
        <h4>{c.bank}</h4>
        {price(money(bank))}
        <p>{c.bankNote}</p><p className="mt-2">{c.extra}</p>
        {ask}
        {example(1)}
      </section>
      <section id="international">
        <h4>{c.international}</h4>
        <p className="mt-2 font-semibold text-primary">{c.rule}</p>
        {([ [c.coordination, [bank, coordination]], [c.transfer, [bank, coordination, transfer]] ] as const).map(([label, parts]) =>
          <div key={label} className="mt-3 border-l-2 border-[#2D6A4F] pl-3">
            <p>{label}</p>
            <p className="tabular-nums text-text-muted">{parts.map(format).join(" + ")}</p>
            {price(money(parts.reduce<number>((sum, n) => sum + n, 0)))}
          </div>)}
        <p className="mt-4">{c.extra}</p>
        <div className="my-3 rounded-lg bg-primary-tint p-3">{note}</div>
        <p>{c.foreign}</p>
        {ask}
        {example(2)}
        <a className="inline-block py-2 text-primary underline" rel="noreferrer" href={LINE_URL}>{intake[locale].line}</a>
      </section>
      <section id="planning">
        <h4>{c.planning}</h4>
        {price(item("遺言書案作成").price)}
        <a href="#family-trust" className="mt-2 block font-semibold text-primary underline">{c.trust}</a>
        {ask}
      </section>
    </section>
  </ReadingArea>;
}

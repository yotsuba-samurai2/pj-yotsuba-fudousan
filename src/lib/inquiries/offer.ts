/** Internal review hint only. No effect on acceptance, delivery, or customer replies. */
export function possibleOffer(message: string): boolean {
  const text = message.normalize("NFKC").toLowerCase().replace(/\s+/gu, "");
  // Protect possible client referrals, specific instructions and requests for estimates.
  if (/(?:相続人|相続した|亡くな|遺産分割|戸籍謄本|委任した|依頼した|査定をお願い|見積も?りをお願い|入居希望|内見希望|お客様を.{0,32}紹介したい|案件のご紹介|客付け|物件のご紹介)/u.test(text)) return false;
  return /(?:相互リンク|被リンク|営業代行|テレアポ代行|集客支援|営業支援|リード獲得|アポ獲得|無料掲載|広告掲載|seo対策|meo対策|ホームページ制作|web制作|採用支援|人材紹介サービス|補助金活用支援|コスト削減|弊社サービス|当社サービス|業務提携|協業|販売代理店|貴社の集客).{0,75}(?:ご提案|ご案内|ご紹介|ご連絡|ご興味|しませんか|お打ち合わせ|お時間|させていただ|しております|のお願い|募集して)|(?:ご提案|ご案内|ご紹介).{0,28}(?:営業代行|集客支援|弊社サービス|相互リンク)|(?:backlink|guestpost|seoservices|linkexchange|交換連結|交换链接)/u.test(text);
}

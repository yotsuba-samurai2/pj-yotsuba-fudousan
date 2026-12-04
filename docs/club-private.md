# High-value private exhibition room

Keep the ordinary Club URL, login and cookie scope unchanged. The old standalone private entry only shows instructions; its email request, confirmation and redemption routes no longer work. The new invitation flow is under the existing ordinary Club path so the browser sends its narrowly scoped session cookie. There is no email sender.

Only the established owner account can issue and revoke in the private-room admin. Enter an email already registered with the ordinary Club and select the expressly approved listings. The returned recipient-specific URL is shown to the operator once and is not sent automatically. It expires 168 hours after issue by default, or 30 days after issue if the owner explicitly selects the monthly setting; reissuing for the same recipient invalidates their previous URL. Revoking stops access on the next request. Do not send any real links to chat logs, public tools, credentials stores or source control.

The 256-bit secret is in a fragment and is not transmitted in the HTTP URL or referrer. The entry removes it before a same-origin form POST. Every list, item, and photo request requires both the independently validated ordinary Club email session and the matching live invitation for the requested property. The secret is hashed in the private DB table, never stored as clear text in that DB. All responses are uncached and excluded from indexing. No new property records have been added in this change.

Ordinary Club sign-in proves knowledge of the registered address, not control of its inbox. A recipient who shares both their email and their link can enable another person to view their materials. Keep name-up, CA/NDA or verified-identity properties out of this method unless their authorized disclosure process permits it. Previously saved copies and screenshots cannot be revoked.

For deployment apply the additive premium_link migration to the private schema only. It is RLS-protected and grants no access to public/data API roles. Apply no changes to ordinary member data, authentication, email or page. Retain previous private data and tables without using old sessions. Verify with synthetic recipient and property; never use a real customer's link in tests.

## 四葉倶楽部別館

/club-annex is the short, non-indexed link to the annex entrance. The actual
listing and item routes stay under the existing Club cookie path, with the same
registered-member session and individual invitation checks. New invitations
use the annex path and earlier invitations continue to work.

Both paths display the approved title, price (or reference band), overview
and authorized photos only. Detailed descriptions and PDFs are not returned,
even for authorized invitees. Source files are retained internally. Only
permission-cleared, scrubbed photos may be added to the private asset store. The contact link opens
the visitor's own email composer; staff confirm the disclosure scope and
provide the PDF individually. No automatic mail is sent.

別館の入口には会員用メールアドレス欄があります。登録名簿・認証経路・セッションは通常の四葉倶楽部と共通です（名簿の複製や認証メールの追加なし）。別館の個別物件は、会員ログインとは別に従来の招待リンクが必要です。未ログインで招待リンクから入った場合は、同じブラウザーで登録メールを入力すると、権限が一致した場合だけ別館が開きます。

月次更新は、閲覧を引き続き認める会員と物件の組み合わせにだけ30日間の専用URLを発行します。無断延長や自動送信はありません。旧URLは再発行時または既存の有効期限で無効になります。本館の閲覧権限や既存の招待期限は変更しません。

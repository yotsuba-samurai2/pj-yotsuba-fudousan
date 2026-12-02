# High-value private exhibition room

Keep the ordinary Club URL, login and cookie scope unchanged. The old standalone private entry only shows instructions; its email request, confirmation and redemption routes no longer work. The new invitation flow is under the existing ordinary Club path so the browser sends its narrowly scoped session cookie. There is no email sender.

Only the established owner account can issue and revoke in the private-room admin. Enter an email already registered with the ordinary Club and select the expressly approved listings. The returned recipient-specific URL is shown to the operator once and is not sent automatically. It expires exactly 168 hours after issue; reissuing for the same recipient invalidates their previous URL. Revoking stops access on the next request. Do not send any real links to chat logs, public tools, credentials stores or source control.

The 256-bit secret is in a fragment and is not transmitted in the HTTP URL or referrer. The entry removes it before a same-origin form POST. Every list, item, and photo or PDF request requires both the independently validated ordinary Club email session and the matching live invitation for the requested property. The secret is hashed in the private DB table, never stored as clear text in that DB. All responses are uncached and excluded from indexing. No new property records have been added in this change.

Ordinary Club sign-in proves knowledge of the registered address, not control of its inbox. A recipient who shares both their email and their link can enable another person to view their materials. Keep name-up, CA/NDA or verified-identity properties out of this method unless their authorized disclosure process permits it. Previously saved copies and screenshots cannot be revoked.

For deployment apply the additive premium_link migration to the private schema only. It is RLS-protected and grants no access to public/data API roles. Apply no changes to ordinary member data, authentication, email or page. Retain previous private data and tables without using old sessions. Verify with synthetic recipient and property; never use a real customer's link in tests.

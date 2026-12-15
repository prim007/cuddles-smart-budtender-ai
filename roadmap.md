# Roadmap

## Blog sponsorship (15 December 2026)
- [x] Add one labelled sponsor space on blog articles with an "Advertise here" fallback, and an /advertise offer page whose enquiries go to demo requests.
- [ ] First paid sponsor — waits on a business booking; add it to src/data/sponsors.ts with its dates.

## Selected image and promo findings (10 December 2026)
- [x] Enforce server-side watermarks for free images, including streamed and JSON responses; real-PNG server tests and image/promo tests pass. Deploy verified separately; no paid generation used for testing.
- [x] Recheck confirmed-account promo ownership across the three forms, issuer, validator, claim page and admin sync. Both supplied findings are absent from the saved scan, so their statuses cannot be updated; other findings untouched.

## Chat report privacy
- [x] Restrict monthly report generation and viewing to verified admins; remove public links and sharing.
- [x] Deploy and verify anonymous/member denials, temporary admin report/month selection, non-cacheable responses, and six privacy-rule tests; temporary admin role removed.

## Visitor and signup improvements (19 November 2026)
- [x] Repair chat anchor navigation when the homepage chat loads later.
- [x] Add a clear optional account link on the popular education page, preserving existing chat and tracking; replace an unsupported signup user-count claim.
- [x] Verify chat arrival and signup form navigation on desktop and mobile; prepare a tracked invitation for the owner to share. Account creation/email delivery unchanged and not tested.

## Selected SEO finding (12 November 2026)
- [x] Improve Durban search wording and local visitor guidance using actual directory listings; verified metadata, eight listings, map-button destination and mobile layout.

## Homepage audience separation
- [x] Add Individuals and Businesses choices using existing Cuddles styling, with static coming-soon pages and no paid integrations.
- [x] Verify both links, coming-soon headings, return navigation and mobile layout.

## Knowledge refresh
- [x] Add five newer published articles (including the 750 g draft-law explainer) as 10 passages and 77 LëF Labs flower catalogue notes to RAG.
- [x] Ingest all 87 documents; verify embeddings, real-query retrieval and live chat identifies the 750 g figure as a proposal.

## Cuddles companion
- [x] Add personal helper conversations and shared conversations with accepted friends.
- [x] Keep private records out of shared conversations; require approval to save personal tasks.
- [x] Verify privacy-rule tests, signed-out route protection and invalid-session rejection; build clean.
- [ ] Verify signed-in messaging, live Cuddles replies and private tasks — blocked: requesting user has no matching app account/session; sign in to the preview first.

## Image studio
- [x] Add Create meme/image to chatbot options and repair generated-image downloads.
- [x] Add signed-in cannabis image and meme creation with downloads.
- [x] Protect image spending; verify model generation, signed-out protection, controls, and layouts.
- [x] Verify signed-in creation and download through the page — real meme downloaded with a valid PNG signature.

- [x] Revise the Privacy Policy for current Cuddles AI services.
- [x] Add Terms and Conditions and POPIA pages.
- [x] Add public routes, footer links, and sitemap entries.
- [x] Verify all three pages on desktop and mobile.
## Phone alerts
- [x] Web push alerts without Firebase (T-break milestones, "You made it!", daily check-in, smoke-break reminders).
- [ ] BOOKMARK: Firebase Cloud Messaging for future Play Store / App Store apps — blocked on the Firebase service-account JSON key (Google org policy). Connect via Firebase connector with "Include web push".

## Marketing (plan: /mnt/documents/marketing/plan.md, 2026-10-14)
- [x] Home page trust claims: removed same-day delivery promise, "2,500+ happy users", "4.9★", "95% match accuracy", fake "N people chatting right now" counter, "Used worldwide"/"world's smartest", and the invented 35%/50% dispensary stats. Verified live at 5 widths.
- [ ] Same claims still on other pages: Shop ("Order now, delivered today"), What is Cuddles (2 mentions), city pages (Durban/Bloemfontein blurbs + "same-day delivery" FAQ), Checkout metadata, Tripple444 menu note.
- [ ] Branded SEO wording — title/copy should say "Cuddles AI cannabis budtender South Africa" (name searches currently return a Korean toy).
- [ ] Free directory listings: THC Directory (Consultants category) and Toke.
- [ ] Share law posts + international map in 420SA forum, r/WeedSouthAfrica, SA grower Facebook groups — education only, no selling.
- [ ] Pitch Rolling Stoner and Cannabiz Africa (free SA AI budtender + 750 g rules explainer).
- [ ] Localise the B2B page before approaching dispensaries: SA till systems, rand price, fix /pricing 404.
- [ ] Ask Budbase to link back / share their guest post.
- [ ] Tripple444 menu still shows sample prices — needs the real menu.

## Moat building (31 Oct 2026)
- [x] Shops: weekly "your shop this week" report + setup checklist on /insights, fed by topic-only widget question records.
- [x] Insight: public monthly anonymised "What South Africans asked Cuddles" report page.
- [x] Community: tracked WhatsApp/Facebook share buttons on posts and the report; "get your shop's story written" request page.
- [ ] Verify a shop owner sees their weekly report signed in, and topics appear after real website chats — blocked: no shop owner account available to test as.

<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Architecture rules
- Course checkout uses allowlisted shared course prices, embedded Stripe sessions and verified payment status; private booking records are written only by trusted server processing so browser input cannot confirm a booking.
- The shared booking page renders all course packages from `src/data/booking.ts`, derived from course data; do not duplicate prices or offer superseded plans.
- All editable content (courses, plans, dates, faculty, resources, news, FAQs, launch mode/countdown) lives in `src/data/*`; pages render from it — so the Academy can grow without redesigns.
- Unconfirmed facts are written as `[Insert …]` strings and rendered via `<Text>`/`<Placeholder>` — never invent fees, dates, CPD, accreditation or specs.
- Dark sections use `.surface-ink`/`.surface-charcoal` scopes; custom utilities must reference raw tokens (`var(--primary)`), not `var(--color-*)`, so scopes re-theme correctly.
- Analytics go through `track()` in `src/lib/analytics.ts` (dataLayer) for future GTM/GA4.
- Homepage brand lettering uses a dedicated natural-width wordmark style, independent of editorial display utilities, to avoid stretching the Academy identity.
- Keep the homepage image in normal layout flow, below the brand on phones and alongside it on desktop, with actions in a separate row; this prevents image/action overlap at any viewport or scroll position.
- Course campaign highlights are selected in site campaign data and inherited from the document body through semantic CSS tokens; this keeps site-wide accents in sync without recolouring the logo or Titan resource palettes.
- Shared campaign presentation rules cover page headings, primary actions, facts, form labels and selected filters; central styling prevents individual pages drifting away from the active campaign.
- Reusable contextual course CTA copy lives in site data and renders through CourseCta; this keeps course discovery and launch-mode actions consistent across shared sections.
- BOPT stages render in one accessible, manually controlled image-led viewer from course data; shared selection state keeps the genuine photograph and caption together without a long stack or scroll-dependent mismatches.
- Both stage viewers use explicit Previous/Next buttons and direct stage selection rather than hover-driven changes, so the same sequence can be followed with touch, mouse or keyboard.
- Course identity, approved inclusions and teaching blocks live in shared programme data; pages and enquiries must not retain superseded qualification claims.
- Preserve superseded course URLs as permanent redirects to the current course, keeping all active links and sitemap entries on the canonical destination.
- Sourced units, contact days and the illustrative stage journey remain distinct; manufacturer PDFs and tutor portraits use asset pointers with source attribution to preserve provenance.
- Generic BOPT restoration imagery uses the shared, proportionally scaled landscape composite of supplied internal/external crown photographs; retain case-specific healing and long-term outcome images so clinical explanations remain accurate.
- Composite catalogue implant photography with uniform proportional scaling only, never generative redrawing or nonuniform stretching, to preserve the manufacturer's product geometry.
- Shared tutor data uses proportionally cropped square headshots with comparable head size and eye level; retain genuine faces and clothing rather than generating replacement portraits.
- Mount the scroll-aware back-to-top control in the shared layout so all pages offer the same accessible, reduced-motion-aware navigation.
- Event photography lives in src/data/gallery.ts with categories; pages reuse it via PhotoStrip so the gallery and page photos stay in sync.
- Supplied marketing narratives live in shared course-copy data and programme data; the interest page selects its course through validated search parameters so course-specific actions retain the correct context.
- Generated Implant live-surgery illustrations (tutor likenesses, requested by the owner) are isolated in implant-media data and a dedicated image component; do not mix them into genuine event galleries or clinical/product imagery.
- Guided course copy and approved illustrative media live in shared course data; keep conventional kit images separate from guided-kit inclusion imagery to prevent equipment misidentification.
- Headline course inclusions render through the shared IncludedKit component in campaign accent styling, so heroes, pathway cards and booking boxes present them identically instead of as plain list items.
- Website form submissions are stored server-side and emailed via fixed templates; booking welcome emails send once from trusted payment processing, keyed by checkout session to avoid duplicates.
- Legal page wording lives in `src/content/legal/*.md` (rendered by `LegalDocument` via `src/data/legal.ts`); owner-supplied policies stay verbatim so the site matches the documents the Academy approved.
- Cookie/privacy consent goes only through `src/lib/consent.ts` (`readChoice`/`canTrack`/`saveChoices`) with the defaults script first in the root head; one shared banner keeps every tag on the same stored answer.
- The booking agreement wording lives in `src/data/booking-terms.ts` and is shared by the booking page, confirmation page and welcome email, so the three never drift apart.

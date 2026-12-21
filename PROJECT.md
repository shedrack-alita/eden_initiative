# EDEN Initiative for Sustainable Development

## Phase 1

This repository contains EDEN’s Phase 1 website. The homepage, institutional pages, Knowledge Hub, project concepts, news, contact, volunteering, partnership, contribution and newsletter pages are built with Next.js App Router, React, TypeScript and Tailwind CSS. The site exports static routes into `out/`. All fonts, icons and photographs are served locally. Radix supplies the on-demand search dialog, Lucide supplies interface icons and CSS handles carousel transitions.

- Run `npm ci` then `npm run build`. Serve the contents of `out/` from a web root with directory index support.
- Edit institutional copy, topic definitions, project concepts and sample readings in `app/content.ts`.
- The header, search dialog and footer live in `app/shell.tsx`, `app/search.tsx` and `app/footer.tsx`. The homepage uses `app/page.tsx` and `app/highlights.tsx`. Static routes use `app/[slug]/page.tsx` and `app/inner.tsx`. The interactive directory and forms live in `app/directory.tsx` and `app/interest.tsx`.
- Site metadata and structured data live in `app/seo.ts`. The route list drives `app/sitemap.ts`. Build scripts create responsive images, check the export and add security policies. See `README.md` for Hostinger deployment.
- The public identity package supplies the formal EDEN header, mobile wordmark, campaign vegetation mark, white footer, submark, motif and line icons. The palette and fonts follow the December 2026 identity board. Font licences accompany the local files.
- The October 2026 draft Foundational Institutional Framework informs the vision, mission, operating methods and thematic priorities. The 3 December 2026 constitution and incorporation details supersede the draft's registration status. Confirm public wording and board listings with EDEN before wider release.
- Generated scenes illustrate themes. Six draft readings and four project concepts are marked as examples. Replace or approve these before launch. No sample activity is counted as a result.
- Draft forms use local React state and optional text downloads. No server, analytics, email, payment processing, membership accounts or personal data store is connected.

## Further phases

Connect approved editorial content and contact channels. Add a managed data source, authentication, user permissions and editorial review before introducing member login or administration. Provider integration, transaction verification, acknowledgement emails and data protection checks precede live collections. Keep demo entries separate from verified institutional activity.

## Validation

Check the static build and local asset links. Exercise keyboard navigation, the carousel, mobile menu, search, Knowledge Hub filters, the printable reader, project details and draft-only forms. Verify one-off and monthly naira calculations without charging a payment method.

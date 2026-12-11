# Personal portfolio

A compact, editorial portfolio inspired by [Samiran De’s portfolio](https://sam.larp.af/), with an original landscape illustration, original interface studies, dark/light themes, project filtering, accessible dialogs, and an optional musical toolkit.

The current version deliberately uses placeholders requested by the owner. Project previews are illustrative concepts. It contains no invented testimonials, usage statistics, or contribution history.

## Develop and preview

Requires Node.js 22 or newer. Run `npm ci`, then `npm run dev`. For a production preview, run `npm run build`, then `npm run preview` and open http://127.0.0.1:4173. The static output is generated in `out/`.

## Personalize

Edit `src/data/site.ts` for the name, role, about text, contact/social links, project descriptions, and toolkit. Blank contact details show an honest coming-soon dialog. Add an email to enable mailto and copy-email actions. Replace the concept previews in `src/components/Portfolio.tsx` with your real screenshots when ready. Metadata lives in `src/app/layout.tsx`; indexing is deliberately disabled while content is provisional.

## Structure

- `src/components/Portfolio.tsx`: portfolio and browser interactions
- `src/components/BrandIcons.tsx`: shared social icons
- `src/data/site.ts`: editable placeholder content
- `src/app/portfolio.css`: responsive styles and theme tokens
- `public/valley.webp`: optimized original banner
- `scripts/preview.mjs`: local static preview server
- `.openai/hosting.json`: private Sites deployment identity

## Validation

Run `npm run check` and `npm run build`. CI performs both. Browser QA covers project/toolkit filters, dialogs and Escape, navigation, persistent themes, sound opt-in, and mobile overflow. The old contact relay was removed because this version is statically hosted and has no final contact details.

## Git workflow

Preserve the existing main history. Work on `codex/` branches, group changes into meaningful commits, and open draft pull requests. Use actual commit timestamps. Never force-push main or manufacture activity. Keep generated outputs, dependency folders, and credentials out of Git.

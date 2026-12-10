# Letter by Tanaya — nine-scene design skeleton

One React + TypeScript + Vite application, four recipient records, shared components and a public custom domain. Based on the supplied repository snapshot and LetterByTanaya Technical Specification v1.0. No personal stories or photographs have been invented. Every recipient currently has `preview: true`.

## Preview locally (Calvin)

Use Node 24 and npm. In the project root:

```sh
npm ci
npm run lint
npm run build
npm run dev
```

Open the Local URL shown in the terminal, then append `/#/savia`, `/#/jazza`, `/#/short` or `/#/tanna`. Usually `http://localhost:5173/#/savia`. An empty or unknown hash shows the neutral cover, never another recipient's letter.

## Bring this into the existing GitHub repository

1. Extract this archive **outside** the existing cloned `letterbytanaya` folder. Do not delete or replace its `.git` directory. Check `git status` in your original clone and save any work first. Fetch/pull the latest main; if it has changed since the supplied snapshot, review differences before copying.
2. In your existing clone run `git switch -c experience-skeleton`.
3. Copy the extracted project's files into the existing clone, replacing matching project files. Include hidden files such as `.github/workflows/deploy.yml` and `.gitignore`. Do not copy an unrelated `.git` directory. Obsolete starter files `src/App.css`, `src/assets/hero.png`, `src/assets/react.svg`, `src/assets/vite.svg`, `public/icons.svg` can be removed if unchanged; the new app does not import them. Recover any original Savia letter from Git history before publishing real content.
4. Run `npm ci`, `npm run lint`, `npm run build` and `npm run dev`. Review the four routes and the changes. Run `git add -A`, `git commit -m "Build nine-scene bridesmaid experience"`, `git push -u origin experience-skeleton`. Open a pull request, review and merge into main only when ready to publish the skeleton.
5. In GitHub repository Settings → Pages, set Source to **GitHub Actions**. Ensure custom domain is **delulupolice.com** (the CNAME file alone does not configure GitHub Pages); verify domain ownership, DNS and HTTPS. Do not change working DNS records without checking. Run the provided workflow manually on main if necessary. Wait for a green build/deploy in Actions.
6. Scan each printed QR using an actual mobile camera and verify the recipient name on the envelope. Test the four URLs over HTTPS on mobile Safari and Chrome. The current cards encode:

- https://delulupolice.com/#/savia
- https://delulupolice.com/#/jazza
- https://delulupolice.com/#/short
- https://delulupolice.com/#/tanna

Deployment intentionally has not been performed by ChatGPT. The purchased domain is unchanged. If the custom domain does not resolve, confirm Pages domain and Porkbun DNS against current GitHub instructions. The current Vite base `/` targets the custom domain; it will not load correctly at a project subpath without a base change.

## Tanaya's content workflow

Edit only `src/data/savia.ts`, `jazza.ts`, `short.ts`, `tanna.ts`. Store each person's media in `public/media/<slug>/`. A record's `letter` array is one string per paragraph, verbatim; `signature` is separate. `memories` can contain photographs, scanned keepsakes and voice notes. Each has unique `id`, `title`, optional `date`, `caption`, optional `image`, `alt`, `audio`, `transcript`. Paths are relative to `public/` (e.g. `media/tanna/photo-01.webp`). `reminders` contains one string per sticky note. `audio` optionally points to licensed music, `proposal` and `thankYou` can be personalised. Example structure (replace placeholders with actual approved content):

```ts
letter: ['[first paragraph]', '[second paragraph]'],
memories: [{ id: 'memory-01', title: '[title]', date: '[date]', caption: '[caption]', image: 'media/tanna/photo-01.webp', alt: '[description]' }],
reminders: ['[approved reminder]'],
audio: 'media/tanna/music.mp3',
```

Never add media paths until the files exist. Leave `preview: true` until all content for that person is approved. On the work laptop (only where employer policy permits), edit, commit and push without Node; the workflow builds on GitHub. Calvin can preview locally first.

## Technical notes

Scenes 1–9 are implemented as shared components, with 2/3 sharing the envelope and 5/6 sharing the letter. The reducer controls progression. Motion is CSS-based, includes reduced-motion support, and does not require external animation dependencies. Original bow artwork is used in the envelope liner. Georgia is used as a system serif fallback; no font files or external assets required. Preview placeholders are explicitly marked. Music is optional and off by default; voice notes pause background music. No real RSVP is transmitted or persisted. No backend or authentication. Hash routes are personalisation, not security: every bundled letter/media is publicly retrievable. `noindex` is not privacy protection. Obtain consent before publishing personal content; choose authenticated hosting if confidentiality is required.

See `TESTING.md` for actual verification and the remaining release gate.

# digiimglobal website (Next.js)

Next.js + React + Tailwind CSS port of the digiimglobal marketing site. Visual design, animations, and content match the original static site (`dg.css` + original page scripts).

## Stack

- **Next.js** (App Router)
- **React**
- **Tailwind CSS** (available; site design still driven by `src/styles/dg.css` so nothing visual changes)
- Original interactive scripts in `public/js/`

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Contact (edit in `public/js/config.js`)

- WhatsApp: **+91 73680 71057**
- Email: **digiimglobal@gmail.com**

## Content

Page HTML (nav, main, footer) lives in `src/content/pages/*.json`, generated from the original static HTML. Shared CSS: `src/styles/dg.css`. Assets: `public/img`, `public/fonts`.

Legacy static source is kept in `_legacy/` for reference.

# NEMESIS Daily

A mobile-first static teaching game for Haffye about Summit Design & Engineering. NEMESIS hosts 32 daily levels built only from the portfolio flow-map source: 146 summitde.com projects, 15 departments, 13 project types, and 8 client industries.

No accounts, ads, or chat. Progress, score, and streaks stay in the browser's `localStorage`.

## What the game teaches

- What each department does, and the department leads named in the source
- Project types and client industries, including the published pitches
- Real projects and the departments listed on them
- Cross-sell facts: 40% of the portfolio uses 3+ departments; Private Developers, Commercial & Retail are cited at 61%; Land Development at 83%; Credit Union & Bank branches at 100%

Each calendar day unlocks one level in America/New_York. Today's level opens automatically. Earlier unlocked levels stay replayable. Future levels stay locked, and the map shows when the next one unlocks at midnight Eastern Time.

## Run locally

From this folder:

```bash
python3 -m http.server 8080
```

Then open [http://localhost:8080](http://localhost:8080).

Any static file server works. The game does not need a build step.

## Deploy as a static site

Upload the contents of this folder to any static host: GitHub Pages, Netlify, S3, nginx, or a plain web directory.

For GitHub Pages, `.github/workflows/pages.yml` publishes this folder with `actions/configure-pages@v5`, `actions/upload-pages-artifact@v3`, and `actions/deploy-pages@v4`. A project site is served from a subpath such as `/haffye-summit-game/`. Asset, script, and style links are relative, so that subpath works with the default `config.js` setting `basePath: "./"`.

### Production base path

The GitHub Pages project site is served from `/Haffye-s-Game-/`. `config.js` sets that folder as `basePath`, and `index.html` points asset links at the same folder when the page is opened there. Local runs from the folder root still use relative paths.

If the host requires a different base path, set it in `config.js`:

```js
window.SUMMIT_CONFIG = {
  basePath: "/Haffye-s-Game-/",
  campaignStart: "auto",
  playerName: "Haffye",
  timezone: "America/New_York",
  storageKey: "summit-haffye-nemesis-v1"
};
```

Use `"./"` for relative hosting, `"/"` for a domain root, or `"/your/folder/"` for a subdirectory. If a host still resolves assets from the domain root, also set the matching tag in `index.html`:

```html
<base href="/your/folder/">
```

### Campaign start

- `"auto"` (default): Day 1 is the Eastern Time date of the first visit on that browser. This is the right setting for a shareable link.
- `"YYYY-MM-DD"`: pins Day 1 to that Eastern Time date.

## Controls

- Quizzes: tap an answer, read NEMESIS's explanation, then continue
- Mazes: on-screen pad, swipe on the board, or arrow keys / WASD
- Wrong maze tokens and gates cost points and show the correct fact
- The exit opens only after the required answers are collected and every gate is solved

## Data notes

Department, project-type, and client facts come from the Portfolio Flow Map. Project classifications follow the flow-map tuples in `projects_compact.json`. `classified_146.json` differs on four projects; those four follow the flow map. Personal phone numbers and email addresses are not included.

# AGENTS.md

Portfolio SPA: Create React App 5 (`react-scripts`) with React 19 and plain JavaScript. No backend, no TypeScript, no monorepo. `README.md` is stock CRA boilerplate; `package.json` is the source of truth for scripts.

## Commands

- `npm ci` — install dependencies (`node_modules/` is not committed). Expect many deprecation warnings from CRA's old dependency tree; they are not blockers.
- `npm start` — dev server at http://localhost:3000.
- `npm run build` — production bundle in `build/`, using the GitHub Pages `homepage` base path.
- `npm test -- --watchAll=false` — run tests once; default `npm test` is interactive watch mode.
- In worktrees whose absolute path contains a dot-directory (e.g. `.../.local/share/opencode/...`), CRA's absolute `testMatch` finds no tests. Force discovery with `npm test -- --watchAll=false --testMatch "**/*.test.js"`; for one file use `--testMatch "**/App.test.js"`.
- `npm run deploy` — runs `predeploy` (`build`) then pushes `build/` to the `gh-pages` branch. This publishes the live site; only run when explicitly asked.

There is no separate lint or typecheck script. ESLint (`react-app`) runs inside `react-scripts` during `start`/`build`; there is no CI or pre-commit hook, so verify changes locally.

## Known pitfalls

- **Tests:** `src/App.test.js` is stale CRA boilerplate looking for a "learn react" link. It fails because the app no longer renders one. Do not treat that failure as a regression; update/remove the test if you touch it.
- **Project cards:** content lives in `src/data/projects.js`; array order is carousel/card order. `Projects.jsx` renders the home carousel and `ProjectsPage.jsx` (`#/projects`) renders the expandable list, both from that same array. Images go in `public/images/` with the exact filename and case (GitHub Pages is case-sensitive); `.JPG` and `.svg` both work. Store the path with a leading slash and no `/images` prefix (e.g. `image: "/file.JPG"`) because components build `src={\`${process.env.PUBLIC_URL}/images${project.image}\`}`. Empty `repo`/`demo` is intentional: the home card opens the "Currently this link is not available" popup and the detail page shows "Demo not available".
- **Component props:** `Button` uses `classNameBtn` and `btnFunction`, not `className`/`onClick`. `Rectangle` takes `title`, `body`, `img`, `altImg`, `link`, and `skills` (array; the legacy `skill1..5` props still work as a fallback). Navbar toggles the theme by setting `data-theme` on `<html>`; it is not persisted across reloads.
- **Styling:** global CSS (no CSS modules) in `src/stylesheets/`, imported by the component that uses it. Colors come from CSS variables in `basics.css`; add new colors to both `:root` (dark) and `[data-theme="light"]`. `.container` forces `min-height: 100vh` on every section.
- **Hardcoded content:** contact info lives in `Contact.jsx`, experience data in `src/data/experience.js`, and the Google Analytics tag in `public/index.html`. There is no CMS, API, env config, or contact form.
- **Deploy:** repo `https://github.com/adrianzir/portfolio2025`, live site `https://adrianzir.github.io/portfolio2025/`. `npm run deploy` publishes `build/` to the generated `gh-pages` branch; do not edit that branch by hand. `build/` and `node_modules/` are gitignored; never commit them.

## Structure

- `src/index.js` → `App.js` → `Navbar`, `Landing`, `Experience`, `Projects`, `Contact`, `Footer`.
- `App.js` uses `src/hooks/useHashRoute.js` for hash routing: `#/` is the one-page home, `#/projects` is the standalone `ProjectsPage`. No router dependency.
- `src/data/projects.js` and `src/data/experience.js` hold the content rendered by both the home sections and the projects page.
- `src/components/Rectangle.jsx` is the reusable home project card (image, expandable description, skills, link or "not available" popup).
- `src/components/ProjectsPage.jsx` is the expandable project detail page; `src/components/Experience.jsx` is the timeline.
- `src/components/Button.jsx` is a thin button wrapper, used for Contact's scroll-to-top control.
- Navbar anchors are `#about`, `#projects`, `#contact`; matching `id`s live in `Landing`, `Projects`, and `Contact`.

# Israel Gouveia · Portfolio

Black, brutalist single-page portfolio, bilingual (EN/PT). No framework, no build step, no dependencies:
native ES modules and plain CSS.

## Run locally

Needs [Node.js](https://nodejs.org) 20 or newer. There is nothing to install.

```powershell
node scripts/serve.mjs
```

Then open http://localhost:8000. Pass another port if 8000 is busy: `node scripts/serve.mjs 3000`.
Opening `index.html` directly does not work, because browsers block ES modules on `file://`.

## Test

```powershell
node --test
```

## Edit the content

| What | Where |
|---|---|
| Name, role, links, email (optional) | `js/data/profile.js` |
| Products | `js/data/work.js` |
| Architecture map (pieces and where each was used) | `js/data/architecture.js` |
| Open-source projects | `js/data/projects.js` |
| Experience timeline | `js/data/experience.js` |
| Terminal and stack | `js/data/fragments.js` |
| Accent colour and fonts | `css/base.css` |
| Photo | `assets/portrait.jpg` |

## Deploy

GitHub Pages, from the root of `main` in the `israelgrs.github.io` repository.

## Credits

Layout inspired by [Pcfilho's portfolio](https://github.com/Pcfilho/Pcfilho.github.io). The code here is written from scratch.

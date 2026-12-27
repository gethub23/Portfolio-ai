# Ahmed Abdullah, portfolio

Two connected static sites, each in English and Arabic, with no dependencies.

| Site | For | English | Arabic |
| --- | --- | --- | --- |
| Company portfolio | Employers | https://gethub23.github.io/Portfolio-ai/ | https://gethub23.github.io/Portfolio-ai/ar/ |
| Solutions | Clients | https://gethub23.github.io/Portfolio-ai/solutions/ | https://gethub23.github.io/Portfolio-ai/solutions/ar/ |

## Change something

| To change | Edit |
| --- | --- |
| Company portfolio text | `src/company/en.mjs` and `src/company/ar.mjs` |
| Solutions text | `src/solutions/en.mjs` and `src/solutions/ar.mjs` |
| Projects | `src/projects.mjs` |
| Email, phone, links | `src/site.mjs` |
| Page structure | `src/company/template.mjs`, `src/solutions/template.mjs`, `src/work.mjs` |
| Colours and shared styles | `css/base.css` |
| Styles for one site | `css/company.css`, `css/solutions.css` |
| The game | `play/index.html`, `js/code-wars.js`, `css/play.css` |

## Add or change a project

Projects live once, in `src/projects.mjs`, and both sites read them from there. Images go in `assets/work/`:

- `<id>.webp`: the website, 1440 pixels wide
- `<id>-app.webp`: the app, 520 by 1080
- `<id>-mark.webp`: the small picture inside the story sentence, 300 by 182

Remove customer details before saving a screenshot. When a project is released, delete its `building: true` line and add its links.

## Build

Rebuild and commit the result:

```sh
node build.mjs
```

`index.html`, `ar/` and `solutions/` are generated, so edits made there are lost. The build stops if two languages no longer have the same structure.

Pushing to `main` deploys to GitHub Pages.

## Update the CV

Both CVs come from `src/cv.html`. Edit it, open it in Chrome and print it to `Ahmed_Abdullah_CV.pdf`, then open `src/cv.html?focus=backend` and print it to `Ahmed_Abdullah_CV_Backend.pdf` (A4, background graphics on, headers and footers off). Projects are written there separately, so update them together with `src/projects.mjs`.

## Motion

The splash and the page animations are in the last part of `css/base.css`; the scroll reveals are in `js/site.js`. The splash shows once per visit. Visitors who ask their system for reduced motion see none of it.

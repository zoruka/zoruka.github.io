# Felipe Mendes — Portfolio

A retro portfolio built with React, TypeScript, SCSS modules, and Vinext.
The static export is deployed to GitHub Pages through the existing workflow.

## Local development

```sh
yarn install
yarn dev
```

## Validation

```sh
yarn typecheck
yarn build
yarn exec playwright install chromium
yarn test:e2e
```

To use an installed Chrome browser, run `PLAYWRIGHT_CHANNEL=chrome yarn test:e2e`.
The tests start a preview of `dist/client` on port 4173. Build before testing after source changes.

## Content and navigation

Edit employment details and project entries in `src/config/portfolio.ts`.

- `/` starts at the profile with About selected.
- `/about` and `/projects` start at the profile, then scroll to the corresponding folder.
- Scrolling to the top restores the profile and retains the current path and selected tab.
- The first downward scroll opens the selected folder fully. An upward scroll past the folder start returns to the profile.
- Tabs scroll with the folder instead of staying over the content.
- Selecting a tab opens its path and scrolls to its content.
- Reduced-motion preferences disable scrolling and border animations.

Fonts are served locally from `public/fonts` and preloaded before rendering. Font licenses are included in that directory.

The desktop and mobile layouts follow the [Paper designs](https://app.paper.design/file/01M8Y3K4XJJXZG6AAXMT18NDFM/p-2-0).

## Production preview

```sh
yarn build
yarn preview
```

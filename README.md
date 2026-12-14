# ChillNepal Privacy Policy Center

Official Privacy Policy portal for all **16** ChillNepal Android & iOS applications published under `Illuuminati-Org` (`com.illuuminati.*`).

## Routes

- `/` — Interactive milky-white directory of all 16 applications where each policy opens inside an accessible modal `<dialog>`.
- `/<slug>/privacy` — Standalone, crawler-friendly privacy policy routes (prerendered at build time into `dist/<slug>/privacy/index.html`):
  - `/adventurenepal/privacy` (`com.illuuminati.adventurenepal`)
  - `/basainepal/privacy` (`com.illuuminati.basainepal`)
  - `/chillnepalcafes/privacy` (`com.illuuminati.chillnepalcafes`)
  - `/glaciersnepal/privacy` (`com.illuuminati.glaciersnepal`)
  - `/heritagenepal/privacy` (`com.illuuminati.heritagenepal`)
  - `/lakefy/privacy` (`com.illuuminati.lakefy`)
  - `/monasteriesnepal/privacy` (`com.illuuminati.monasteriesnepal`)
  - `/mountify/privacy` (`com.illuuminati.mountify`)
  - `/museumsnepal/privacy` (`com.illuuminati.museumsnepal`)
  - `/nationalparksnepal/privacy` (`com.illuuminati.nationalparksnepal`)
  - `/riverly/privacy` (`com.illuuminati.riverly`)
  - `/swad/privacy` (`com.illuuminati.swad`)
  - `/temply/privacy` (`com.illuuminati.temply`)
  - `/trekkingnepal/privacy` (`com.illuuminati.trekkingnepal`)
  - `/waterfallsnepal/privacy` (`com.illuuminati.waterfallsnepal`)
  - `/yatranepal/privacy` (`com.illuuminati.yatranepal`)

## Development & Build

```bash
npm install
npm run dev
npm run lint
npm run build
```

For GitHub Pages builds at a subpath, set `VITE_BASE_PATH` (configured automatically in `.github/workflows/deploy.yml` via `actions/configure-pages`):

```bash
VITE_BASE_PATH=/chill-nepal-sub-apps-privacy/ npm run build
```

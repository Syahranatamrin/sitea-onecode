# sitea One Code

One QR or NFC tag on a table opens one menu page. This app is the public menu, starting with the Sitea Tamalate outlet at `/sitea-tamalate`.

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000/sitea-tamalate](http://localhost:3000/sitea-tamalate).

## Checks

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

## Data and logo

`data/example-menu.ts` is **CONTOH / example data**, not the real menu. The page shows a "Data contoh" badge while `source` is `"example"`. Read menus through `getOutletMenu()` in `data/menu.ts` so a database can replace that function later.

`public/brand/sitea-logo.png` is a placeholder. Replace that file and keep the path.

Outlets use a slug in the URL. An unknown slug returns 404.

Loyalty, cashier validation, the admin dashboard, and the Google Maps review button are not in this app yet.

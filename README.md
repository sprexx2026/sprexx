# SPREXX Manufacturing website (React + Vite)

## Run locally
    npm install
    npm run dev        # http://localhost:5173
    npm run build      # production files go to dist/

## Before launch: replace placeholders
- `src/data.js`: phone, WhatsApp number, email, address, GSTIN, and the spec table values
- Add photos of your own parts in `public/images/` and show them on the product pages
- `src/pages/About.jsx`, `Capabilities.jsx`, `Quality.jsx`: add real machines, instruments and certifications (only ones you hold)

## Hosting with Google
The built site is static, so upload the contents of `dist/`:
- Firebase Hosting (Google Cloud): `firebase init hosting`, choose `dist` as the public folder and answer YES to "single-page app" so routes like /products/headed-drill-bushes work on refresh.
- Or a Google Cloud Storage bucket set up as a website, with index.html as both the main and the 404 page.
Google Sites cannot host a React build directly.

## SEO pages included
/, /about, /products, /products/headed-drill-bushes, /products/press-fit-drill-bushes,
/products/renewable-slip-bushes, /products/liners, /products/knurled-and-serrated-bushes,
/products/custom-jig-bushes, /capabilities, /quality, /contact

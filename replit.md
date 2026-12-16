# Home Verse Estates

## Overview

Home Verse Estates is a static React and TypeScript website for browsing property listings in Kenya and learning about the company's services. Property records and homepage statistics are bundled with the frontend. Contact and property inquiry forms submit directly from the browser to Web3Forms.

## Development

- Run the local preview with `npm run dev`.
- Build the static site with `npm run build`; Vite writes the site to `dist/`.
- Run TypeScript checks with `npm run check`.
- GitHub Actions publishes `dist/` to GitHub Pages on pushes to `main`.

## Frontend

- React 18, TypeScript, Vite, and Wouter.
- Radix UI components and Tailwind CSS.
- Property listings, detail records, filters, and statistics are maintained in `client/src/data/properties.ts`.
- Forms use the Web3Forms API from the browser. Replace `YOUR_WEB3FORMS_ACCESS_KEY` in `client/src/lib/web3forms.ts` with the public Web3Forms access key before enabling form submissions. This key is public in a static site and must not be a server-side secret.

## Hosting

The build is static and does not require Express, a database, SMTP credentials, or a running application server. Set the custom domain and DNS records in the GitHub Pages repository settings. The Pages workflow creates a `404.html` copy of the app entry point so Wouter routes can load directly.

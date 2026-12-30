# ShopNest — React E-Commerce Demo

A beginner-friendly, responsive e-commerce frontend built with React, Vite and custom CSS. It demonstrates Supabase email/password authentication through Supabase Auth, Fake Store API product integration, local catalogue data, product discovery, cart and wishlist persistence, and a simulated checkout/order history.

## Features
- Responsive home page, category browsing, search, filters and sorting.
- 50+ curated local demo products merged with Fake Store API products when available.
- Product detail pages, ratings, stock indicators and sample reviews.
- Supabase sign-up, sign-in, sign-out, persisted JWT session, protected account/checkout routes, profile and password recovery.
- Cart and wishlist saved in LocalStorage; quantity controls and totals.
- Checkout form validation and simulated order confirmation. No payment is taken and no real order is sent.
- Account page with profile and local demonstration order history.
- Loading, empty and error states.

## Requirements
Node.js 18.18+ (or a current LTS release) and npm.

## Install and run
```bash
npm install
cp .env.example .env
npm run dev
```
On Windows PowerShell, use `Copy-Item .env.example .env`. Open the local URL printed by Vite (normally http://localhost:5173).

## Supabase setup
1. Create a project at https://supabase.com/.
2. In Project Settings → API, copy the Project URL and the anon/public key (never use a service-role key in browser code).
3. Put them in `.env` as `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
4. In Authentication → URL Configuration, add your local Vite URL (for example `http://localhost:5173`) to the allowed redirect URLs.
5. For a quick demo, configure email confirmation according to your testing needs. If confirmation is enabled, verify the email before signing in.
6. Restart `npm run dev` after editing `.env`.

When Supabase credentials are absent, the app clearly switches to **demo authentication**. Demo mode is for local learning only and is not secure production authentication. Demo sign-in accepts any valid email and a password of at least 6 characters; sign-up creates a local demo session. Configure Supabase to use real hosted authentication.

## API notes
- Product data is requested from `https://fakestoreapi.com/products` through Axios. The local catalogue is always included, so the app remains useful if the external API is unavailable.
- Supabase Auth uses the official `@supabase/supabase-js` client, which communicates with Supabase Auth REST endpoints and manages access/refresh tokens.
- Checkout, payment, inventory and order history are demonstrations stored locally. Fake Store API does not process orders or payments.

## Folder structure
```text
ecommerce-project/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── context/
│   ├── data/
│   ├── hooks/
│   ├── pages/
│   ├── services/
│   ├── utils/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── .gitignore
├── index.html
├── package.json
└── README.md
```

## Demo data
The local dataset contains 56 products, 8 categories, 5 demo profile records, 15 sample orders, 30 review records, 10 wishlist seed items and 10 cart seed items. Seed cart/wishlist data is available from the demo-data module; a fresh browser starts with an empty cart and wishlist to avoid surprising users.

## Learning notes
Explore `src/context/ShopContext.jsx` for shared state, `src/hooks/` for custom hooks, `src/services/` for API/auth calls, and `src/pages/` for route-level screens. Components use props, hooks, conditional rendering, keyed lists, refs and event handlers.

## Windows setup (PowerShell)

1. Extract the ZIP into a folder such as `C:\Users\YourName\Downloads\ShopNest`.
2. In VS Code, choose **File → Open Folder** and open the extracted folder that directly contains `package.json`.
3. In the VS Code terminal, run:

   ```powershell
   npm install
   npm run dev
   ```

4. Open the local URL printed by Vite (normally `http://localhost:5173/`). Keep the terminal running while using the site.

If PowerShell says `npm.ps1 cannot be loaded`, use Command Prompt in VS Code instead, or run `npm.cmd install` and `npm.cmd run dev` in PowerShell.

If the page is blank, this version includes an on-screen React error boundary. It displays the render error instead of leaving only a white page. Also check Chrome DevTools → Console for module-loading or syntax errors.

## Demo limitations

The checkout is a local demonstration and does not collect payments or create real fulfilment requests. Supabase authentication is optional; without credentials, the app uses its demo sign-in mode. The product catalogue starts with bundled local sample products and attempts to add products from Fake Store API when the service is reachable.

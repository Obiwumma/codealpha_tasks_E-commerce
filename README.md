# LOCKERROOM.

A football jersey store. Browse kits, pick a size, save favourites and pay securely with Stripe.

Built with **Next.js 16** (frontend) and **Express + PostgreSQL + Drizzle** (backend).

## Features

**Shopping**
- Homepage with featured kits, collections and a stadium-style hero
- Shop page with search, price filters, an in-stock filter and sorting
- Product pages with size picker (S–XXL), quantity selector, stock indicator and "You might also like"
- Wishlist: tap the heart on any kit to save it (stored in the browser)

**Cart & checkout**
- Bag with separate lines per size and +/– quantity controls that can't exceed stock
- Secure Stripe Checkout; the server takes prices from the database, never from the browser
- Stock is checked before payment and reduced after a successful order

**Accounts**
- Register and sign in (JWT)
- Account page with order history, order status and total spent

**Design**
- Dark "night match" theme: pitch green, chalk lines, bold kit-number typography
- Light animations (scroll fade-ins, floodlights, scrolling ticker, "GOAL!" success screen), switched off for users who turn off motion on their device
- Works on mobile, with a slide-out menu
- Custom 404, error and loading pages

## Project structure

```
Backend/              Express API (products, auth, orders, Stripe checkout + webhook)
ecommerce-frontend/   Next.js storefront
```

## Running locally

You need Node.js, a PostgreSQL database and a Stripe account (test mode is fine).

### 1. Backend

```bash
cd Backend
npm install
cp .env.example .env    # then fill in your values
npx drizzle-kit push    # create the tables
npx tsx src/db/seed.ts  # optional: add sample products
npm run dev             # API on http://localhost:3000
```

| Variable | What it's for |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string |
| `JWT_SECRET` | Secret used to sign login tokens |
| `STRIPE_SECRET_KEY` | Stripe secret key |
| `STRIPE_WEBHOOK_SECRET` | Signing secret for the Stripe webhook |
| `CLIENT_URL` | Storefront URL Stripe sends customers back to (e.g. `http://localhost:3001`) |
| `PORT` | API port (default `3000`) |

To receive orders locally, forward Stripe webhooks to the API:

```bash
stripe listen --forward-to localhost:3000/api/webhook
```

### 2. Frontend

```bash
cd ecommerce-frontend
npm install
cp .env.example .env.local   # set NEXT_PUBLIC_API_URL=http://localhost:3000
npx next dev -p 3001         # store on http://localhost:3001
```

`NEXT_PUBLIC_API_URL` points the store at the API. If it isn't set, the hosted API is used.

## API

| Method | Route | Description |
| --- | --- | --- |
| GET | `/api/products` | All products |
| GET | `/api/products/:id` | One product |
| POST | `/api/auth/register` | Create an account |
| POST | `/api/auth/login` | Sign in, returns a JWT |
| GET | `/api/orders/me` | Signed-in user's orders (needs `Authorization: Bearer <token>`) |
| POST | `/api/checkout` | Create a Stripe Checkout session |
| POST | `/api/webhook` | Stripe webhook: saves the order and its items, reduces stock |

## Deployment

- **Frontend:** Vercel. Set `NEXT_PUBLIC_API_URL` to your API URL.
- **Backend:** Render (or similar). Set the variables above, with `CLIENT_URL` set to your Vercel URL.
- In the Stripe dashboard, add a webhook pointing to `https://<your-api>/api/webhook` for the `checkout.session.completed` event.

To try a payment in test mode, use the card `4242 4242 4242 4242` with any future date and any CVC.

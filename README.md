# TradeGuard Landing Page

Next.js landing page for [TradeGuard](https://github.com/codedbybencorp/tradeguard) with Stripe Checkout integration.

## Stack

- Next.js 16 (App Router)
- Tailwind CSS
- Stripe Checkout

## Setup

```bash
npm install
```

Create `.env.local`:

```env
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PRICE_MONTHLY=price_...
STRIPE_PRICE_LIFETIME=price_...
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Run

```bash
npm run dev
```

## Deploy

### Vercel (recommended)

```bash
vercel --prod
```

### Environment Variables on Vercel

Set these in Vercel dashboard → Project Settings → Environment Variables:

- `STRIPE_SECRET_KEY`
- `STRIPE_PRICE_MONTHLY`
- `STRIPE_PRICE_LIFETIME`
- `NEXT_PUBLIC_APP_URL` (your production URL)

## License

MIT

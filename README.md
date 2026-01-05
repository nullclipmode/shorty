# Shorty

**Short links, big results.**

A modern link shortener SaaS with click analytics, QR codes, and UTM tracking.

![Shorty](https://shorty.vercel.app/og-image.png)

## Features

- **Link Shortening**: Create short, memorable links instantly
- **Click Analytics**: Track clicks, referrers, and geographic data
- **QR Codes**: Generate QR codes for any link
- **UTM Builder**: Add campaign tracking parameters
- **Custom Back-halves**: Create branded short links (Pro)
- **No Ads**: Pro users get ad-free experience

## Tech Stack

- [Next.js 14](https://nextjs.org/) - React framework with App Router
- [Supabase](https://supabase.com/) - Database and authentication
- [Stripe](https://stripe.com/) - Payment processing
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [Vercel](https://vercel.com/) - Hosting

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Supabase account
- Stripe account

### Installation

1. Clone the repository:
```bash
git clone https://github.com/nullclipmode/shorty.git
cd shorty
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

Fill in your Supabase and Stripe credentials.

4. Run the database migrations in Supabase SQL editor using the file at `supabase/migrations/00001_initial_schema.sql`

5. Start the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Environment Variables

See `.env.example` for all required variables:

- `NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Supabase anonymous key
- `SUPABASE_SERVICE_ROLE_KEY` - Supabase service role key
- `STRIPE_SECRET_KEY` - Stripe secret key
- `STRIPE_WEBHOOK_SECRET` - Stripe webhook signing secret
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` - Stripe publishable key

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Stripe Webhook

After deployment, configure the Stripe webhook:
1. Go to Stripe Dashboard > Developers > Webhooks
2. Add endpoint: `https://your-domain.vercel.app/api/billing/webhook`
3. Select events: `checkout.session.completed`, `customer.subscription.updated`, `customer.subscription.deleted`
4. Copy the signing secret to `STRIPE_WEBHOOK_SECRET`

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── (auth)/             # Auth pages (signup, login)
│   ├── (marketing)/        # Public pages (pricing, legal)
│   ├── dashboard/          # Dashboard
│   ├── links/[id]/         # Link detail
│   ├── r/[code]/           # Redirect handler
│   ├── checkout/           # Checkout page
│   └── api/                # API routes
├── components/
│   ├── ui/                 # Shared components
│   ├── landing/            # Landing page sections
│   ├── dashboard/          # Dashboard components
│   └── auth/               # Auth forms
├── lib/                    # Utilities
└── types/                  # TypeScript types
```

## License

MIT

---

Built with [Claude Code](https://claude.com/claude-code)

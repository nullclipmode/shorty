# Shorty - Project Configuration

## Project Overview
Shorty is a link shortener SaaS built with Next.js 14, Supabase, and Stripe.

## Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Database**: Supabase (PostgreSQL)
- **Auth**: Supabase Auth (Google OAuth + Email/Password)
- **Payments**: Stripe Subscriptions
- **Hosting**: Vercel
- **Styling**: Tailwind CSS v4

## Key Directories
```
src/
├── app/           # Next.js App Router pages and API routes
├── components/    # React components organized by feature
│   ├── ui/        # Shared UI components (Button, Input, Modal, etc.)
│   ├── landing/   # Landing page sections
│   ├── dashboard/ # Dashboard components
│   └── auth/      # Authentication forms
├── lib/           # Utilities, Supabase client, analytics
├── types/         # TypeScript type definitions
└── hooks/         # Custom React hooks
```

## Design Tokens
Colors defined in `src/app/globals.css`:
- Primary background: `#1A1A2E`
- Accent: `#EE6C4D` (Bitly orange)
- All components use CSS variables

## Database Schema
Located in `supabase/migrations/00001_initial_schema.sql`
- users, links, clicks, subscriptions tables
- Row Level Security enabled
- Triggers for click counting and timestamps

## API Routes
- `/api/auth/callback` - OAuth callback
- `/api/links` - CRUD for links
- `/api/og` - Open Graph scraper
- `/api/billing/*` - Stripe checkout and webhooks

## Environment Variables Required
See `.env.example` for full list:
- Supabase: URL, Anon Key, Service Role Key
- Stripe: Secret Key, Webhook Secret, Price IDs
- AdSense: Client ID, Slot IDs
- Mixpanel, Sentry

## Commands
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run lint     # Run ESLint
npm run typecheck # Run TypeScript checks
```

## Key Decisions
1. Free tier: 10 links, ads on redirect (3s interstitial)
2. Pro tier: $5/mo or $50/yr, unlimited links, no ads
3. Short codes: 6 alphanumeric characters, collision-checked
4. Link deletion: Allowed (frees quota for free users)
5. Account deletion: Links return 404 (not orphaned)

## Testing Stripe
Use test mode keys. Test cards:
- Success: 4242 4242 4242 4242
- Decline: 4000 0000 0000 0002

## Deployment
Deploy to Vercel:
1. Connect GitHub repo
2. Add environment variables
3. Deploy

## Related Files
- SPEC.md - Full product specification
- README.md - Setup instructions

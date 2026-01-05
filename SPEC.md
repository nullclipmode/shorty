# SPEC.md — Shorty

## Overview

**App Name:** Shorty
**Domain:** shorty.vercel.app
**Type:** Link shortener SaaS
**Target Users:** Marketers sharing links on social media
**Purpose:** Test build to validate App Factory system

---

## Tech Stack

| Component | Technology |
|-----------|------------|
| Framework | Next.js 14 (App Router) |
| Database | Supabase (PostgreSQL) |
| Auth | Supabase Auth (Google + Email/Password) |
| Hosting | Vercel |
| Payments | Stripe (subscriptions) |
| Ads | Google AdSense |
| Analytics | Mixpanel |
| Error Tracking | Sentry |

---

## Color Palette (Bitly-Inspired)

Extract from NEW_COLOURS_TO_USE.png:

| Token | Hex | Usage |
|-------|-----|-------|
| `--bg-primary` | #1A1A2E | Main background |
| `--bg-secondary` | #16213E | Cards, modals |
| `--bg-tertiary` | #0F0F1A | Inputs, darker areas |
| `--accent-primary` | #EE6C4D | Primary buttons, highlights |
| `--accent-secondary` | #F38D68 | Hover states, secondary accent |
| `--text-primary` | #FFFFFF | Headings, primary text |
| `--text-secondary` | #A0A0B0 | Muted text, placeholders |
| `--text-tertiary` | #6B6B7B | Disabled text |
| `--border` | #2A2A3E | Borders, dividers |
| `--success` | #4ADE80 | Success states |
| `--warning` | #FBBF24 | Warning badges |
| `--error` | #EF4444 | Error states |

---

## Typography

| Element | Font | Weight | Size |
|---------|------|--------|------|
| Logo | Inter | 700 | 24px |
| H1 | Inter | 600 | 32px |
| H2 | Inter | 600 | 24px |
| H3 | Inter | 500 | 18px |
| Body | Inter | 400 | 14px |
| Small | Inter | 400 | 12px |
| Button | Inter | 500 | 14px |

---

## Monetization

### Free Tier
- 10 links maximum
- Basic click count
- Ads shown on redirect (3-second interstitial)
- Ads shown on dashboard (banner)

### Pro Tier — $5/month
- Unlimited links
- No ads anywhere
- Detailed analytics (clicks over time, referrers)
- Custom back-halves (shorty.vercel.app/my-brand)
- QR code downloads
- UTM builder

---

## Screens

### 0. Landing Page (Public Homepage)

**Route:** `/`

**Layout:** Full marketing page, scrolling sections, dark theme

---

#### Section 1: Hero

**Layout:** Two columns — left text, right visual

**Left column:**
- Headline: "Short links, big results"
- Subheadline: "Turn long URLs into powerful marketing tools. Track every click, optimize every campaign, grow your reach."
- Primary CTA button (orange): "Get started free"
- Secondary CTA button (outlined): "See pricing"
- Trust text: "Free forever. No credit card required."

**Right column:**
- Animated/static visual showing link shortening in action
- Example: Long URL transforming into short link with click counter

---

#### Section 2: Social Proof Logos

**Layout:** Single row of grayscale logos

**Copy:**
- "Trusted by 10,000+ marketers and growing"

**Logos (placeholder):**
- 6-8 company logos in grayscale
- (Will use generic placeholder logos for test build)

---

#### Section 3: Try It Now

**Layout:** Centered card with input

**Copy:**
- Heading: "Try our free link shortener"
- Input placeholder: "Paste your long URL here"
- Button: "Shorten it"
- Below input, three trust points:
  - "No signup required"
  - "Instant short link"
  - "Free forever"

---

#### Section 4: Built For Teams

**Layout:** Heading + 6-card grid (2 rows x 3 columns)

**Copy:**
- Heading: "Built for teams that share links"
- Subheading: "From solo creators to marketing departments, Shorty scales with you."

**Cards:**

**Card 1: Marketing Teams**
- Icon: Megaphone
- Title: "Marketing teams"
- Description: "Track campaign performance across every channel."
- Metrics: "Avg. 40% more click-through"

**Card 2: Creators**
- Icon: Sparkle/Star
- Title: "Creators"
- Description: "Clean links for bios, posts, and collabs."
- Metrics: "Used by 50K+ creators"

**Card 3: Agencies**
- Icon: Building
- Title: "Agencies"
- Description: "Manage client campaigns with branded links."
- Metrics: "Report-ready analytics"

**Card 4: Sales Teams**
- Icon: Handshake
- Title: "Sales teams"
- Description: "Know when prospects click your proposals."
- Metrics: "Real-time notifications"

**Card 5: E-commerce**
- Icon: Shopping cart
- Title: "E-commerce"
- Description: "Track product links across social and ads."
- Metrics: "Full UTM support"

**Card 6: Developers**
- Icon: Code brackets
- Title: "Developers"
- Description: "Programmatic link management coming soon."
- Metrics: "API on roadmap"

---

#### Section 5: Why Shorty

**Layout:** Heading + 3-column feature grid

**Copy:**
- Heading: "Why teams choose Shorty"

**Feature 1:**
- Icon: Link
- Title: "Simple link management"
- Description: "Create, organize, and track all your links in one dashboard. No clutter, no complexity."

**Feature 2:**
- Icon: Users
- Title: "Built for collaboration"
- Description: "Share links across your team. Everyone stays aligned on campaign performance."

**Feature 3:**
- Icon: Globe
- Title: "Works everywhere"
- Description: "Your short links work on every platform — social, email, SMS, print, anywhere."

**Below features:**

**Feature 4 (full width):**
- Icon: Zap
- Title: "Lightning-fast redirects"
- Description: "Global edge network ensures your links load instantly, anywhere in the world. No lag, no lost clicks."

---

#### Section 6: Security Badges

**Layout:** Centered row of compliance badges

**Copy:**
- Heading: "Enterprise-grade security"

**Badges:**
- SSL Secured
- GDPR Compliant
- SOC 2 (or "Bank-level encryption")
- 99.9% Uptime

---

#### Section 7: Features Deep Dive

**Layout:** Heading + tabbed content area

**Copy:**
- Heading: "Everything you need for link management"
- Subheading: "Powerful features, zero complexity."

**Tabs:**
- Create
- Track
- Optimize
- Share

**Tab: Create**
- "Shorten any URL in seconds"
- "Add custom back-halves (Pro)"
- "Generate QR codes automatically"
- "Bulk import from CSV"
- Visual: Screenshot of create modal

**Tab: Track**
- "See every click in real-time"
- "Track referrers and sources"
- "Geographic click data (Pro)"
- "Export reports anytime"
- Visual: Screenshot of analytics

**Tab: Optimize**
- "A/B test destinations"
- "UTM builder included"
- "Best time to share insights (Pro)"
- "Performance benchmarks"
- Visual: Screenshot of UTM builder

**Tab: Share**
- "One-click copy to clipboard"
- "Direct share to social platforms"
- "Embed QR codes anywhere"
- "Email link reports to clients"
- Visual: Screenshot of share options

---

#### Section 8: Stats

**Layout:** Large stat + supporting stats

**Primary stat:**
- Number: "1 million+"
- Label: "links shortened"

**Supporting stats (row of 3):**
- "50M+" — "clicks tracked"
- "10K+" — "happy users"
- "99.9%" — "uptime"

---

#### Section 9: Testimonial

**Layout:** Centered quote card

**Copy:**
- Quote: "Shorty replaced three tools for us. We track all our campaign links in one place, and the analytics actually make sense. Best decision we made this year."
- Author: "Sarah Chen"
- Role: "Head of Marketing, TechCorp"
- Company logo (placeholder)

---

#### Section 10: FAQ

**Layout:** Heading + accordion list

**Copy:**
- Heading: "Frequently asked questions"

**Questions:**

**Q: Is Shorty really free?**
A: Yes! Create up to 10 links completely free, forever. No credit card required. Upgrade to Pro for unlimited links and advanced features.

**Q: How fast are the redirects?**
A: Instant. We use a global edge network so your links load in milliseconds, anywhere in the world.

**Q: Can I use my own domain?**
A: Custom domains are on our roadmap. For now, all links use shorty.vercel.app.

**Q: What happens to my links if I cancel Pro?**
A: Your links stay active forever. You just can't create new ones past the free limit.

**Q: Is my data secure?**
A: Absolutely. We use bank-level encryption, never sell your data, and are fully GDPR compliant.

---

#### Section 11: Final CTA

**Layout:** Centered card with gradient background

**Copy:**
- Heading: "Ready to shorten smarter?"
- Subheading: "Join 10,000+ marketers who trust Shorty with their links."
- Primary button (orange): "Get started free"
- Secondary button (text link): "View pricing"

---

#### Section 12: Footer

**Layout:** Multi-column footer

**Columns:**

**Column 1: Shorty**
- Logo
- Tagline: "Short links, big results."

**Column 2: Product**
- Features
- Pricing
- API (coming soon)

**Column 3: Company**
- About (link to simple about page or remove)
- Blog (coming soon)
- Contact

**Column 4: Legal**
- Privacy Policy
- Terms of Service

**Bottom row:**
- Copyright: "© 2026 Shorty. All rights reserved."
- Social icons: Twitter/X, LinkedIn

---

### 1. Sign Up Page

**Route:** `/signup`

**Layout:** Centered card on dark background

**Copy:**
- Heading: "Create your account"
- Subheading: "Shorten links. Track clicks. Grow faster."
- Google button: "Continue with Google"
- Divider: "Or continue with email"
- Fields:
  - Name (placeholder: "Your name")
  - Email (placeholder: "you@company.com")
  - Password (placeholder: "Min 8 characters")
- Password hint: "At least 8 characters with one uppercase, one number"
- Submit button: "Create account"
- Terms text: "By signing up, you agree to our Terms and Privacy Policy"
- Footer link: "Already have an account? Log in"

**Design notes:**
- Dark background (#1A1A2E)
- White card with dark styling matching dashboard
- Orange accent on button
- Rounded inputs with subtle border

---

### 2. Login Page

**Route:** `/login`

**Layout:** Same as signup, fewer fields

**Copy:**
- Heading: "Welcome back"
- Subheading: "Log in to manage your links"
- Google button: "Continue with Google"
- Divider: "Or continue with email"
- Fields:
  - Email
  - Password
- Forgot password link: "Forgot password?"
- Submit button: "Log in"
- Footer link: "Don't have an account? Sign up"

---

### 3. Dashboard — Empty State

**Route:** `/dashboard`

**Layout:** 
- Top upgrade banner (free users only)
- Navigation bar
- Empty state centered

**Navigation (horizontal, matches Rebrandly):**
- Logo: "Shorty" (left)
- Links (active, highlighted)
- Pricing
- Usage indicator (right)
- Upgrade button (right, orange)

**Sub-nav row:**
- "0 total clicks" badge
- List/Grid view toggles
- Sort dropdown: "Latest"
- Filter icon
- Favorites icon
- "New link" button (right, white)

**Empty state (centered):**
- Heading: "Welcome to Shorty! 🎉"
- Subheading: "You haven't created any links yet. They will appear here."
- Card with dark background:
  - "Create your first short link"
  - Input: "Paste a long URL"
  - Link icon button
  - QR code icon button

**Below empty state (vertical list):**
- "Link a custom domain" (Pro badge) — *disabled, coming soon*
- "Help"

**Upgrade banner (top, full width):**
- "🚀 Go Pro — unlimited links, no ads, full analytics."
- "Upgrade" link

**Ad banner (bottom or sidebar):**
- Google AdSense placement
- Label: "Advertisement"

---

### 4. Dashboard — With Links

**Route:** `/dashboard`

**Layout:** Same nav, table view

**Table columns:**
- Short link (with favicon, title below)
- Clicks received
- Creation date

**Row example:**
- "shorty.vercel.app/abc123"
- "My Campaign"
- "clicks 5"
- "2 minutes ago"

**Interactions:**
- Click row → goes to link detail
- Hover → subtle highlight
- Copy icon on hover

---

### 5. Create Link Modal

**Trigger:** Click "New link" button

**Layout:** Modal overlay, dark card

**Copy:**
- Header icon: Globe
- Heading: "Shorten a link"

**Fields:**
- Destination URL
  - Placeholder: "Paste your long URL"
  - Clear button (X)
  - Share icon
- Domain selector (disabled for free): "shorty.vercel.app"
- Back-half input
  - Placeholder: "custom-name (Pro)"
  - "Randomize" dropdown button

**Info table:**
- "Short link" → "shorty.vercel.app/abc123"
- "Title" → (auto-fetched from URL, editable)
- "Character count" → "23" (green check if good)

**Toggles:**
- "Copy to clipboard" (on by default)

**Right panel — Link Preview:**
- Preview card showing OG image, title, description
- Pulled from destination URL

**Footer:**
- "Create link" button (white/light)

**Free tier limit warning:**
- Show "3 of 10 links used" badge
- When at 10: disable create, show upgrade prompt

---

### 6. Create Link Modal — Filled State

Same as above but with:
- URL filled in
- Preview populated with OG data
- Generated short code shown
- Title extracted

---

### 7. Link Detail Page

**Route:** `/links/[id]`

**Layout:**
- Back arrow + short link + copy/lock/star icons
- Original URL below
- Creation date + title (right aligned)

**Left column — Settings:**

**UTM Builder (collapsible):**
- Heading with expand/collapse
- Explainer: "UTM tags help you track where clicks come from. See which campaigns perform best."
- Fields (2-column grid):
  - Source (placeholder: "e.g. twitter, newsletter")
  - Medium (placeholder: "e.g. social, email")
  - Campaign (placeholder: "e.g. summer-sale")
  - Term (placeholder: "e.g. paid keywords")
  - Content (placeholder: "e.g. header-link")
- "Save UTM" button

**Additional sections (collapsed by default):**
- Traffic routing (Pro badge, collapsed)
- Deep links (Pro badge, collapsed)
- Retargeting (Pro badge, collapsed)

**Right column — Preview & QR:**

**Link Preview card:**
- OG image
- Title
- Description
- Edit icon

**QR Code card:**
- Generated QR code
- Download icon
- Edit/customize icon
- "QR Code" label

**Best time to share:** *[CUT FROM MVP]*

**Share with section:**
- Email, LinkedIn, Facebook, X buttons
- HubSpot, Hootsuite (Pro badges)

---

### 8. Pricing Page

**Route:** `/pricing`

**Layout:**
- Heading centered
- Toggle: Monthly / Yearly ("Save 18%" badge)
- 2-column pricing cards

**Copy:**
- Heading: "Simple, transparent pricing"
- Subheading: "Pick a plan that works for you. Upgrade or cancel anytime."

**Free Card:**
- "Free"
- "$0/mo"
- "Get started"
- Features:
  - ✓ 10 short links
  - ✓ Basic click tracking
  - ✓ QR codes (with watermark)
  - ✗ Custom back-halves
  - ✗ UTM builder
  - ✗ Advanced analytics
  - "Includes ads"

**Pro Card (highlighted, "Popular" badge):**
- "Pro"
- "$5/mo" (or "$50/year — save 18%")
- "Start free trial"
- Features:
  - ✓ Unlimited short links
  - ✓ Full click analytics
  - ✓ QR codes (no watermark)
  - ✓ Custom back-halves
  - ✓ UTM builder
  - ✓ Referrer tracking
  - ✓ Click-over-time charts
  - "No ads"

**FAQ section below (collapsible):**
- "Can I cancel anytime?" → Yes, cancel anytime from your account.
- "What happens to my links if I downgrade?" → Links stay active, you just can't create new ones past the free limit.
- "Do you offer refunds?" → Yes, within 7 days of purchase.
- "Is my data secure?" → Yes, we use encryption and never sell your data.

---

### 9. Checkout Page

**Route:** `/checkout`

**Layout:** Two columns

**Left column — Contact Information:**
- Section header (orange bar): "Contact Information"
- Fields:
  - Organization name
  - Country/region dropdown
  - Address (optional)
  - Tax code (optional)
- Terms checkbox: "I agree to the Terms of Service and Privacy Policy"
- "Subscribe" button (disabled until checkbox checked)

**Right column — Order Summary:**
- Toggle: "Pay monthly" / "Pay annually" (default)
- "Save 18%" badge on annual
- Plan name: "Pro plan"
- Price: "$50.00" (or "$5.00" monthly)
- Billing cycle: "Yearly" (or "Monthly")
- "View plan benefits" link
- Divider
- "I have a coupon" link (expandable input)
- Divider
- "Due today": "$50.00"
- Renewal notice: "Your plan will automatically renew on [date]"

---

### 10. Redirect Interstitial (Free Users)

**Route:** `/r/[code]` (before redirecting)

**Layout:** Full screen, centered

**Copy:**
- "Taking you to your destination..."
- Progress bar (3 seconds)
- "Powered by Shorty"
- Ad placement (large rectangle)

**Behavior:**
- Show for 3 seconds
- Auto-redirect to destination
- Track click in database
- Only shown for links created by free users

**Pro users:** Instant redirect, no interstitial

---

### 11. 404 / Invalid Link Page

**Route:** `/r/[invalid-code]`

**Copy:**
- Heading: "Link not found"
- Subheading: "This short link doesn't exist or has been deleted."
- "Go to Shorty" button

---

## Database Schema (Supabase)

### users
```sql
id UUID PRIMARY KEY DEFAULT uuid_generate_v4()
email TEXT UNIQUE NOT NULL
name TEXT
avatar_url TEXT
plan TEXT DEFAULT 'free' CHECK (plan IN ('free', 'pro'))
stripe_customer_id TEXT
stripe_subscription_id TEXT
created_at TIMESTAMP DEFAULT NOW()
updated_at TIMESTAMP DEFAULT NOW()
```

### links
```sql
id UUID PRIMARY KEY DEFAULT uuid_generate_v4()
user_id UUID REFERENCES users(id) ON DELETE CASCADE
short_code TEXT UNIQUE NOT NULL
destination_url TEXT NOT NULL
title TEXT
description TEXT
og_image TEXT
custom_back_half TEXT
utm_source TEXT
utm_medium TEXT
utm_campaign TEXT
utm_term TEXT
utm_content TEXT
clicks INTEGER DEFAULT 0
created_at TIMESTAMP DEFAULT NOW()
updated_at TIMESTAMP DEFAULT NOW()
```

### clicks
```sql
id UUID PRIMARY KEY DEFAULT uuid_generate_v4()
link_id UUID REFERENCES links(id) ON DELETE CASCADE
clicked_at TIMESTAMP DEFAULT NOW()
referrer TEXT
user_agent TEXT
ip_country TEXT
ip_city TEXT
```

### subscriptions
```sql
id UUID PRIMARY KEY DEFAULT uuid_generate_v4()
user_id UUID REFERENCES users(id) ON DELETE CASCADE
stripe_subscription_id TEXT UNIQUE
status TEXT CHECK (status IN ('active', 'canceled', 'past_due', 'trialing'))
current_period_start TIMESTAMP
current_period_end TIMESTAMP
created_at TIMESTAMP DEFAULT NOW()
```

---

## API Routes

### Auth
- `POST /api/auth/signup` — Email signup
- `POST /api/auth/login` — Email login
- `POST /api/auth/google` — Google OAuth
- `POST /api/auth/logout` — Logout
- `POST /api/auth/forgot-password` — Password reset

### Links
- `GET /api/links` — List user's links
- `POST /api/links` — Create new link
- `GET /api/links/[id]` — Get link details
- `PATCH /api/links/[id]` — Update link (UTM, title)
- `DELETE /api/links/[id]` — Delete link

### Redirect
- `GET /r/[code]` — Redirect handler (tracks click, shows interstitial or redirects)

### Billing
- `POST /api/billing/create-checkout` — Create Stripe checkout session
- `POST /api/billing/webhook` — Stripe webhook handler
- `POST /api/billing/cancel` — Cancel subscription
- `GET /api/billing/status` — Get subscription status

### Analytics (Pro only)
- `GET /api/analytics/[linkId]` — Click data for a link
- `GET /api/analytics/overview` — Total clicks, top links

---

## User Flows

### Flow 1: Sign Up
1. User lands on `/signup`
2. Clicks "Continue with Google" or fills email form
3. Supabase creates user
4. Redirect to `/dashboard` (empty state)

### Flow 2: Create First Link
1. User on dashboard (empty state)
2. Pastes URL into input or clicks "New link"
3. Modal opens, URL auto-fetches OG data
4. User clicks "Create link"
5. Link created, modal closes
6. Dashboard shows link in table
7. "Copied to clipboard" toast appears

### Flow 3: View Link Analytics (Pro)
1. User clicks link row
2. Goes to `/links/[id]`
3. Sees UTM builder, QR code, preview
4. Can edit UTM params, download QR

### Flow 4: Upgrade to Pro
1. User hits 10 link limit OR clicks "Upgrade"
2. Goes to `/pricing`
3. Clicks "Start free trial" on Pro
4. Goes to `/checkout`
5. Fills billing info
6. Stripe processes payment
7. Webhook updates user plan to 'pro'
8. Redirect to dashboard, upgrade banner gone

### Flow 5: Click a Short Link (Free User)
1. Someone clicks `shorty.vercel.app/abc123`
2. Server checks link owner's plan
3. Owner is free → show 3-second interstitial with ad
4. After 3 seconds → redirect to destination
5. Click recorded in database

### Flow 5b: Click a Short Link (Pro User)
1. Someone clicks `shorty.vercel.app/xyz789`
2. Server checks link owner's plan
3. Owner is pro → instant redirect
4. Click recorded in database

---

## Components

### Shared
- `Logo` — Shorty wordmark
- `Button` — Primary (orange), Secondary (outlined), Ghost
- `Input` — Dark styled, with optional icon
- `Modal` — Dark overlay, centered card
- `Toast` — Success/error notifications
- `Badge` — Pro, clicks count, plan indicator
- `Toggle` — Switch component
- `Dropdown` — Select menus
- `Table` — Links list
- `Card` — Content containers

### Layout
- `Navbar` — Top navigation
- `UpgradeBanner` — Sticky top banner for free users
- `AdBanner` — Google AdSense container
- `Footer` — Minimal footer (legal links)

### Pages
- `SignupForm`
- `LoginForm`
- `DashboardEmptyState`
- `LinksTable`
- `CreateLinkModal`
- `LinkDetail`
- `UTMBuilder`
- `QRCodeCard`
- `LinkPreviewCard`
- `PricingCards`
- `CheckoutForm`
- `RedirectInterstitial`

### Landing Page Components
- `HeroSection` — Headline, CTAs, visual
- `SocialProofLogos` — Trusted by logos row
- `TryItNow` — URL input for instant shortening
- `BuiltForTeams` — 6-card grid of user types
- `WhyShorty` — 3-4 feature columns
- `SecurityBadges` — Compliance badges row
- `FeaturesDeepDive` — Tabbed feature showcase
- `StatsSection` — Big numbers display
- `TestimonialCard` — Quote with author
- `FAQAccordion` — Expandable Q&A
- `FinalCTA` — Bottom conversion section
- `LandingFooter` — Multi-column footer

---

## Third-Party Integrations

### Stripe
- Product: "Shorty Pro"
- Price: $5/month OR $50/year
- Webhook events: `checkout.session.completed`, `customer.subscription.updated`, `customer.subscription.deleted`

### Google AdSense
- Banner ad on dashboard (free users)
- Interstitial ad on redirect (free users)
- Ad unit IDs: Configure in environment variables

### Supabase
- Auth: Google OAuth + Email/Password
- Database: PostgreSQL
- Row Level Security: Users can only access their own links

### Open Graph Scraper
- Fetch OG data from destination URLs
- Library: `open-graph-scraper` npm package
- Fallback: Use URL domain as title if no OG data

---

## Security

### Implemented automatically:
- Input validation on all forms
- SQL injection prevention (Supabase handles)
- XSS protection (React handles)
- CSRF protection (Next.js handles)
- Rate limiting on link creation (10/minute)
- Rate limiting on redirects (100/minute per IP)
- Secure password hashing (Supabase handles)
- HTTPS only (Vercel handles)
- Environment variables for secrets

---

## Performance

### Implemented automatically:
- Static generation where possible
- Edge functions for redirects (fast globally)
- Image optimization (Next.js Image)
- Code splitting (Next.js handles)
- Database indexes on `short_code`, `user_id`

---

## Legal Pages

### Privacy Policy (`/privacy`)
- What data we collect
- How we use it
- Third-party services (Stripe, Google)
- User rights
- Contact info

### Terms of Service (`/terms`)
- Acceptable use
- Account termination
- Liability limitations
- Dispute resolution

---

## Environment Variables

```
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# Stripe
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=

# Google AdSense
NEXT_PUBLIC_ADSENSE_CLIENT_ID=
NEXT_PUBLIC_ADSENSE_SLOT_BANNER=
NEXT_PUBLIC_ADSENSE_SLOT_INTERSTITIAL=

# Analytics
NEXT_PUBLIC_MIXPANEL_TOKEN=
SENTRY_DSN=

# App
NEXT_PUBLIC_APP_URL=https://shorty.vercel.app
```

---

## Definition of Done

The app is complete when:

1. [ ] Landing page complete (all 12 sections)
2. [ ] User can sign up with Google or email
3. [ ] User can log in
4. [ ] User can create a short link
5. [ ] Short link redirects to destination
6. [ ] Clicks are tracked
7. [ ] Dashboard shows all user's links
8. [ ] Free users see ads (banner + interstitial)
9. [ ] Free users limited to 10 links
10. [ ] User can upgrade to Pro via Stripe
11. [ ] Pro users have no ads, unlimited links
12. [ ] Pro users see analytics
13. [ ] Pro users can set custom back-halves
14. [ ] QR codes generate for each link
15. [ ] UTM builder works
16. [ ] Design matches screenshots (dark theme, Bitly orange)
17. [ ] Deployed to Vercel
18. [ ] All pages responsive
19. [ ] Error tracking active (Sentry)
20. [ ] Analytics tracking active (Mixpanel)
21. [ ] Legal pages present

---

## Clarifications (Added During Review)

- **Link deletion**: Users can delete their links (frees up quota for free users)
- **Account deletion**: When user deletes account, their links return 404 (not orphaned)
- **OG fetch fallback**: If OG scraping fails, use URL domain as title with generic icon
- **Short codes**: 6 alphanumeric characters, collision-checked
- **Landing page**: All 12 sections as specified
- **Best time to share**: Cut from MVP

---

## Out of Scope (Do Not Build)

- Workspaces / Teams
- Teammates / Collaboration
- Integrations marketplace
- Link Gallery
- Reports page
- Custom domains
- Traffic routing
- Deep links
- Retargeting scripts
- Password-protected links
- Bulk import
- API access
- Mobile app

---

## Build Order

1. Supabase setup (database, auth)
2. Next.js project scaffold
3. Landing page (public homepage — all 12 sections)
4. Auth pages (signup, login)
5. Dashboard layout + empty state
6. Create link modal
7. Links table
8. Redirect handler
9. Click tracking
10. Link detail page
11. QR code generation
12. Pricing page
13. Stripe integration
14. Checkout page
15. Plan gating (free limits)
16. Ad integration
17. Interstitial redirect
18. UTM builder
19. Analytics (Pro)
20. Polish + responsive
21. Legal pages
22. Deploy

---

## Notes for Claude Code

- Clone Rebrandly layouts EXACTLY — spacing, proportions, component placement
- Swap colors to Bitly palette (orange accent, dark backgrounds)
- All copy is ORIGINAL — do not copy Rebrandly text
- Dark theme throughout (including auth pages)
- Test Stripe in test mode before production
- Use Supabase Edge Functions for fast redirects
- Implement proper loading states
- Add toast notifications for actions
- Mobile responsive is required
- Run security-reviewer agent before deploy
- Run test-runner agent after each major feature

---

*SPEC Created: January 5, 2026*
*App: Shorty*
*Author: Claude (Planning) → Claude Code (Building)*

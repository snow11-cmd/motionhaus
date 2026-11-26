# AbdoLabs setup — accounts, favorites and Stripe

This guide connects the code that is already in the app. Nothing here is
required to browse the library or open the live previews. Source files and ZIPs
are not distributed; the library is a signed, display-only showcase.

## 1. Supabase project

1. Create a project at [supabase.com](https://supabase.com).
2. Open **SQL Editor**, paste `supabase/schema.sql` and run it.
3. Open **Authentication → Providers** and make sure **Email** is enabled.
4. Open **Authentication → URL Configuration**:
   - Site URL: `http://localhost:3000` for local development.
   - Redirect URLs: add `http://localhost:3000/auth/callback`.
   - Add the production callback too: `https://your-domain.com/auth/callback`.
5. Copy the project URL and the publishable key from **Project Settings → API**
   into `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
SUPABASE_SERVICE_ROLE_KEY=sb_secret_...
```

The service-role key is used only by the Stripe webhook. Keep it server-side.

The sign-in flow uses Supabase magic links, so no password setup is needed. The
default Supabase email sender is rate-limited and meant for testing; connect a
custom SMTP provider before inviting real users.

## 2. Stripe test mode

1. In the Stripe Dashboard, switch to **Test mode**.
2. Create two recurring products/prices:
   - **Studio membership** (uses `STRIPE_PRO_PRICE_ID`).
   - **Studio Team** (uses `STRIPE_STUDIO_PRICE_ID`).

   Set the amounts privately in Stripe. The website does not publish rates; they
   are shared on request.

3. Copy both price IDs into `.env.local`:

```bash
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PRO_PRICE_ID=price_...
STRIPE_STUDIO_PRICE_ID=price_...
```

4. Install the Stripe CLI and forward webhooks locally:

```bash
stripe login
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

Copy the `whsec_...` value printed by the CLI into `STRIPE_WEBHOOK_SECRET` and
restart the dev server.

5. In production, add a webhook endpoint pointing to:

```text
https://your-domain.com/api/stripe/webhook
```

Subscribe to:

- `checkout.session.completed`
- `customer.subscription.created`
- `customer.subscription.updated`
- `customer.subscription.deleted`
- `invoice.payment_failed`

Copy that endpoint's signing secret into the Vercel environment as
`STRIPE_WEBHOOK_SECRET`.

## 3. Environment variables

Copy `.env.example` to `.env.local` and fill in the values. Do not commit
`.env.local`.

| Variable                               | Where it is used                                     |
| -------------------------------------- | ---------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`                 | Stripe success/cancel URLs and canonical site origin |
| `NEXT_PUBLIC_SUPABASE_URL`             | Browser and server Supabase clients                  |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Browser and server Supabase clients                  |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY`        | Legacy fallback for the publishable key              |
| `SUPABASE_SERVICE_ROLE_KEY`            | Stripe webhook writes only                           |
| `STRIPE_SECRET_KEY`                    | Checkout, billing portal and webhook verification    |
| `STRIPE_WEBHOOK_SECRET`                | Webhook signature verification                       |
| `STRIPE_PRO_PRICE_ID`                  | Studio membership checkout price                     |
| `STRIPE_STUDIO_PRICE_ID`               | Studio Team checkout price                           |

## 4. Local test checklist

1. Start the app with `npm run dev`.
2. Visit `/login`, enter an email and open the magic link from the inbox.
3. Save a direction with the heart on `/templates` or a detail page.
4. Open `/favorites` and confirm the saved card is there.
5. Open `/pricing`, choose **Start Studio** and pay with a Stripe test card
   (`4242 4242 4242 4242`, any future expiry, any CVC).
6. Confirm the webhook updates `/account` to an active Studio plan.
7. Open **Manage billing** and confirm the Stripe customer portal opens.
8. Sign out and confirm `/account` and `/favorites` redirect to `/login`.

## 5. Vercel deployment

1. Push the repository to GitHub.
2. Import it in Vercel. The framework preset should be **Next.js**.
3. Add every variable from `.env.example` to **Project Settings → Environment
   Variables**. Use the production site URL and live or test Stripe keys as
   appropriate.
4. Add the production `/auth/callback` URL to Supabase redirect URLs.
5. Add the production `/api/stripe/webhook` endpoint in Stripe and set its
   signing secret in Vercel.
6. Deploy, then repeat the checklist above against the deployed URL.

## Security notes

- RLS is enabled on `profiles`, `favorites` and `subscriptions`.
- Users can only read and mutate their own favorites.
- Subscription rows are written by the Stripe webhook using the service role;
  the browser never receives that key.
- The webhook verifies the Stripe signature before changing any state.
- Stripe checkout and portal routes require a signed-in Supabase user.

## Showcase credits and ownership

The seven live showcases adapt documented design bases:

- Six builds adapt HTML5 UP designs under CC BY 3.0.
- Mercer adapts the Start Bootstrap Shop Homepage under MIT.
- The copy, theme CSS, SVG artwork, motion layer and signature are original
  AbdoLabs work shown for reference only.

The upstream licenses cover the design bases only. The AbdoLabs layer is not
licensed for reuse, and no source package or ZIP is distributed. `/licenses`
publishes the build-by-build credit and ownership record. Studio and Studio Team
memberships unlock notes, early previews and priority scheduling; they do not
grant a license to reuse the showcase builds.

## Current product boundary

The catalog and live previews stay open without an account. The Studio and Studio
Team plans establish the account/subscription plumbing for members-only notes and
early previews. Commission requests currently use
`mailto:abdouosmani1dz@gmail.com`; replace it with the studio intake form when that
flow is ready. Source downloads are intentionally absent from the product.

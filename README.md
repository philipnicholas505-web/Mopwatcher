# MopMatcher premium website redesign

This package contains two separate, responsive static websites:

- `provider/` — provider-facing MopMatchers website intended for `mopmatchers.com`
- `customer/` — customer-facing MopMatch website intended for `mopmatch.com`

Each folder is independently deployable on Vercel. Import the relevant folder as the project's Root Directory, or create separate GitHub repositories and upload that folder's contents to each repository root.

## Deploy provider site
1. Upload the contents of `provider/` to the root of the provider GitHub repository.
2. Import that repository into Vercel.
3. Framework preset: Other; Build command: blank; Output directory: blank.
4. Add `mopmatchers.com` to the Vercel project and follow the exact DNS instructions Vercel displays in Porkbun.

## Deploy customer site
Repeat using the contents of `customer/` in a separate GitHub repository/Vercel project, then connect the customer domain you control (currently planned as `mopmatch.com`).

## Important functionality note
These are polished, responsive marketing-site previews. The forms are intentionally preview-only and do not send or store information. User accounts, provider onboarding, search/matching, bookings, calendars, payments, verification and dashboards require a shared backend and must be implemented and tested before accepting real customers or providers.

## Brand architecture
- MopMatch: customer-facing website.
- MopMatchers: provider-facing website.

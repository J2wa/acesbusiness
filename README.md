# ACES INTELLIGENCE FOR BUSINESS

**AI-powered solutions for business. Aces Intelligence Powered.**

## Pages

- [`index.html`](index.html) — Simplified landing page featuring the **ACES INTELLIGENCE | BUSINESS** lockup, clear positioning, 6 live sample demos, capabilities overview, and project inquiry form.
- [`ai-operations.html`](ai-operations.html) — **Sample 1: Lead generator, company management with AI employees** (*Aces Ops Command*)
- [`sports-booking.html`](sports-booking.html) — **Sample 2: Pickleball booking system** (*Courtline Pickleball Club*)
- [`salon-booking.html`](salon-booking.html) — **Sample 3: Salon marketing website & booking system** (*Atelier Maris Hair Studio*)
- [`retail-pos.html`](retail-pos.html) — **Sample 4: Retail shop & neighborhood café Retail POS & inventory system** (*Bayan Roast & Goods*)
- [`payroll-system.html`](payroll-system.html) — **Sample 5: Payroll System** (*Meridian Payroll Desk*)
- [`wholesale-b2b.html`](wholesale-b2b.html) — **Sample 6: Cross-border wholesale & B2B International wholesale website** (*Solis Pacific Supply*)

## Local Preview

```bash
python3 -m http.server 8080
```

## Inquiry Email

The landing page sends inquiries through the Vercel function at `/api/inquiry`. Resend delivers them to `partners@acesintelligence.xyz` and sets the visitor's email as Reply-To.

For Vercel Production, connect a Resend resource to supply `RESEND_API_KEY` and `RESEND_EMAIL_DOMAIN`. The function also supports the `connect_` prefix for these variables. If configuring Resend manually, set `RESEND_API_KEY` and `RESEND_FROM_EMAIL` (an address on a verified Resend domain). Redeploy after changing these settings. Use `vercel dev` to run the function locally. The static preview only serves the pages.

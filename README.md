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

## Inquiry delivery

Only a consented form submission calls `/api/inquiry`. Configure server-side `ACES_LEADS_WEBHOOK_URL` and `ACES_INBOUND_LEAD_SECRET` to match ACES Leads. Leads owns the CRM write and Resend notification. A missing or mismatched receipt returns HTTP 503. Retry on the same page to keep the original submission ID.

Run `node --test tests/*.test.mjs` to check consent and the receipt contract.

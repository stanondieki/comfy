# Comfy Covers – website (Next.js + TypeScript)

Premium bedding, bath linen & hospitality-supply storefront with M-Pesa checkout, quotation system and admin panel.

## Run
```bash
npm install
cp .env.example .env.local   # fill in as details arrive
npm run dev                  # http://localhost:3000
```
Admin: `/admin` (default password `comfy-admin` – set `ADMIN_PASSWORD` before going live).

## What's inside
| Area | Where |
|---|---|
| Pages: Home, Shop, Product, Hospitality & Bulk, About, Gallery/Projects, Contact, FAQs | `src/app/(site)` |
| Cart, checkout, order confirmation | `src/components/Cart.tsx`, `Checkout.tsx`, `/order/[id]` |
| M-Pesa STK push + callback (Daraja) | `src/lib/mpesa.ts`, `src/app/api/mpesa/*` |
| Quotation form (+file upload, email, WhatsApp follow-up) | `src/components/QuoteForm.tsx`, `/api/quote` |
| Admin: products, prices, stock, photos, orders, quotes, enquiries | `src/app/admin`, `src/lib/actions.ts` |
| Business details (phone, WhatsApp, Till, bank, delivery fees) | `src/lib/config.ts` |
| Product catalogue seed (sample prices) | `src/lib/catalog.ts` |

## Before going live (client inputs needed)
1. Real phone / WhatsApp / email / address / social links → `src/lib/config.ts`
2. Till No. or Paybill + Daraja credentials → `.env.local` (blank = demo mode, payments simulated)
3. Bank details, real catalogue (prices, GSM, fabric) → admin panel
4. Real photography → upload per product in admin; replace gallery illustrations
5. Email provider key (`RESEND_API_KEY`) so quote/order emails are delivered
6. **Database**: data is stored as JSON in `.data/` for easy local use. On serverless hosts this is not persistent – swap `src/lib/db.ts` for Postgres/Supabase (it is the only file that touches storage) and move uploads to S3/R2/Blob.

# Changelog
## Product detail page + fullscreen zoom
- Tapping a product card opens a full detail sheet: gallery with thumbnails/arrows/swipe, colour swatches, size picker with stock state, quantity, price details (price, discount, you save, total), add to cart / buy now, related products. Back button, Esc and `#p-<id>` deep links supported.
- Tapping the photo opens a fullscreen viewer: pinch / wheel / double-tap zoom, drag to pan, swipe or arrows between photos, swipe down or Esc to close.
- DB (additive): `products.images jsonb`, `products.colors jsonb` (`[{"n":"Rose","h":"#d98aa0","img":"https://..."}]`).
- Limitation: cart/stock/orders are still per size, not per colour. No product has extra photos or colours yet.
## 2026-12-07 — Admin panel English UI
- Admin labels (titles, buttons, tabs, table headers, statuses, short toasts) switched to English; instructions, hints and help text stay in Bangla. Customer-facing text and AI prompts unchanged.

## 2026-12-06 — Integrations v3
- Telegram alerts (edge function `alerts`, cron every minute): new order, low stock, SMS failed, morning report. Bot token via set_integration_secret; Chat ID auto-detect from admin page.
- Marketing tab: Facebook Pixel, GA4, WhatsApp and call numbers stored in `site_integrations` (public read, admin write); `track.js` applies them on the storefront and fires add_to_cart / purchase.
- Risk check: `_phone_risk`, `phone_risks` RPC, BEFORE INSERT trigger tags risky orders; badges in admin order list; Telegram order alert includes risk level.
- Health tab: `integration_health()` RPC (cron job status, queue backlog, key status).
- send-messages: daily SMS limit now counts only channel='sms'.
## 2026-12-06 — Integrations dashboard
- Integrations page redesigned: setup progress ring, stat cards, tabs (Overview/SMS/Courier/Templates/Logs/Help), SMS setup wizard, quiet hours, daily SMS limit, SMS cost estimate, parcel pipeline, template editor with live phone preview, Bangla error explanations, FAQ.

## 2026-12-05
- Auto SMS: order placed / confirmed / shipped / delivered / cancelled (+ optional abandoned-cart reminder) are queued by DB triggers
  and sent by the `send-messages` edge function (cron every minute, only when something is pending). Providers: BulkSMSBD, Greenweb.
  Master switch is OFF by default. Templates, events and keys are managed in Admin → Integrations.
- Steadfast courier: `courier` edge function. "Book courier" button on each order (books parcel, saves tracking, marks Shipped, SMS to customer);
  cron sync every 30 min updates courier status and (optionally) auto-marks Delivered, which also awards loyalty points.
- DB: msg_settings, message_queue(order_id,event,attempts), orders(consignment_id,courier_status,courier_synced_at),
  set_integration_secret / integration_status RPCs (keys live in app_private_config, never readable from the browser).
- Old pending 'whatsapp' test messages were marked 'skipped' so they are never sent.
## 2026-12-04
- Checkout: replaced the native payment dropdown with selectable payment cards
  (bKash, Nagad, Visa/Mastercard marked "Soon", Cash on Delivery). Same form field name and
  values, so place_order / Supabase needed no change.
- Real logos (bKash, Nagad, Visa+Mastercard) and a Cash on Delivery icon supplied by the owner as pay-*.png in the repo root; order: bKash, Nagad, Visa/Mastercard, Cash on Delivery.
- Fix: order button stuck on "Placing your order..." (auth listener deadlock in supabase-js); added 25s timeout and scroll-to-message.
- Tested: mobile 390, tablet 820, desktop 1366 in headless Chrome; selection value
  verified; disabled Card cannot be selected; no JS errors. Real order placement NOT tested (needs live Supabase login).
- Payments: bKash manual flow (Send Money to merchant number, TrxID + sender number). DB: payment_status/payment_trx_id/payment_sender columns, place_order validates payment method, rejects reused TrxID. Nagad and Visa/Mastercard shown as "Soon".
- Admin: payment status badge, TrxID, Mark paid / Reject, live new-order alert with sound.
- Tracking page (account/): new 5-step timeline with custom icons, payment chip, courier copy button.
- Coupons: place_order now applies mk_coupons server-side (discount, free shipping, used_count); invalid coupon returns BAD_COUPON.

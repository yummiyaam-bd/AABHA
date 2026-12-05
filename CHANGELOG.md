# Changelog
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

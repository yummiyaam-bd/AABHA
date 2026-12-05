# AABHA frontend upgrade — কোথায় কী বসাবেন

## ১. নতুন ৩টি ফাইল যোগ করুন (GitHub repo-এর root-এ বা আপনার admin/ folder-এ)

| ফাইল | কোথায় রাখবেন |
|---|---|
| `live-admin.js` | `admin/` folder |
| `img-compress.js` | `admin/` folder (এবং account page যেখানে ছবি আছে সেখানে লাগলে root-এ) |
| `avatar-upload.js` | account page যে folder-এ আছে সেখানে |

## ২. Admin page-গুলোতে script যোগ করুন

সব admin page-এ (dashboard, orders, stock, products ইত্যাদি), `admin.js`-এর ঠিক পরে এই লাইনটি যোগ করুন:

```html
<script src="live-admin.js"></script>
```

উদাহরণ:
```html
<script src="admin.js"></script>
<script src="live-admin.js"></script>
```

এরপর কোনো নতুন order বা কম স্টক হলে ওপরে toast দেখাবে আর bell-এর সংখ্যা বাড়বে।

## ৩. Product image upload-এ কমপ্রেস যোগ করুন

Product বা banner upload করার পেজে `img-compress.js` যোগ করুন, তারপর আগের `upload(...)` কলে ফাইলের বদলে কমপ্রেস করা blob দিন:

```html
<script src="img-compress.js"></script>
```

```js
const blob = await compressImage(file, { maxSide: 1600, quality: 0.8 });
await sb.storage.from('product-images').upload(path, blob, { contentType: 'image/webp', upsert: true });
```

## ৪. Account page-এ profile ছবি

`account/index.html`-এ এই দুটি লাইন যোগ করুন (যেখানে profile দেখায় সেখানে):

```html
<img id="avatarImg" alt="" style="width:96px;height:96px;border-radius:50%;object-fit:cover">
<input type="file" id="avatarInput" accept="image/*">
```

এবং `</body>`-এর আগে:

```html
<script src="img-compress.js"></script>
<script src="avatar-upload.js"></script>
```

> `avatar-upload.js` `window.sb` ব্যবহার করে। Account page-এ যদি supabase client অন্য নামে থাকে (যেমন `const sb = ...`), তাহলে সেটা `window.sb = sb;` হিসেবে একবার যোগ করে দিন।

## ৫. Duplicate order-এর বাংলা বার্তা (`supabase-connect.js`)

`supabase-connect.js`-এ order error-এর বার্তা যে function থেকে আসে (সাধারণত `orderErrorMessage` বা এই ধরনের নাম), তার **প্রথম লাইনে** এটি যোগ করুন:

```js
if (/DUPLICATE_ORDER/.test(String(msg))) return 'এই ফোন নম্বর থেকে এইমাত্র অর্ডার হয়েছে। ১ মিনিট পরে আবার চেষ্টা করুন।';
```

`msg` এর জায়গায় যে ভেরিয়েবলে error-এর text থাকে সেটির নাম বসাবেন (যেমন `err.message`)।

## ৬. Supabase Dashboard-এ যা নিজে বদলাতে হবে (কোডে হয় না)

**Authentication → Providers → Email**
- ✅ Confirm email চালু রাখুন (Email verification-এর জন্য)।

**Authentication → Email Templates**
- "Reset password" ও "Confirm signup" template বাংলায় সম্পাদনা করুন।

**Authentication → Settings**
- JWT expiry: সেশন কতক্ষণ থাকবে (ডিফল্ট ৩৬০০ সেকেন্ড)। দোকানের জন্য ৮ ঘণ্টা (28800) ভালো।
- Refresh token rotation: চালু রাখুন।

## ৭. Test checklist

1. Admin page খুলে নতুন একটি test order দিন (অন্য ফোন নম্বরে) → ওপরে toast আসে কিনা।
2. একই ফোন থেকে ১ মিনিটের মধ্যে দ্বিতীয় order দিলে বাংলা বার্তা আসে কিনা।
3. Account page-এ ছবি আপলোড করুন → ছবি দেখায় কিনা, আর refresh-এর পরও থাকে কিনা।
4. Product-এ বড় ছবি (৫ MB+) আপলোড করলে ছোট হয়ে যায় কিনা।
5. Browser console (F12) খুলে কোনো লাল error আছে কিনা দেখুন; থাকলে screenshot পাঠান।

## যদি কিছু কাজ না করে

- Console-এর error-এর screenshot বা লেখাটি আমাকে পাঠান — আমি ঠিক করে দেব।
- GitHub-এ push করতে না পারলে ফাইল গুলো ZIP করে দিন, আমি পুরো project-এ বসিয়ে নতুন ZIP বানিয়ে দেব।

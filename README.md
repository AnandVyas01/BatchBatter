# BatchBatter – Shopify Theme

Custom Shopify theme for BatchBatter dosa batter e-commerce store.

---

## 📁 Folder Structure

```
batchbatter/
├── assets/          → theme.css, theme.js
├── config/          → Theme settings schema & data
├── layout/          → theme.liquid (master HTML wrapper)
├── locales/         → Language strings
├── sections/        → All page sections (Liquid)
│   ├── header.liquid
│   ├── hero.liquid
│   ├── trust-bar.liquid
│   ├── how-it-works.liquid
│   ├── order-section.liquid
│   ├── order-tracking.liquid
│   ├── featured-blog.liquid
│   ├── footer.liquid
│   ├── cart-drawer.liquid
│   ├── page-bulk-order.liquid
│   └── page-track-order.liquid
├── templates/       → Page template JSONs
│   ├── index.json              → Homepage
│   ├── page.bulk-order.liquid  → Bulk orders page
│   └── page.track-order.liquid → Track order page
└── .github/
    └── workflows/deploy.yml    → Auto-deploy to Shopify
```

---

## 🚀 Setup Instructions

### 1. Connect GitHub to Shopify

1. In Shopify Admin → **Online Store → Themes**
2. Click **Add theme → Connect from GitHub**
3. Select this repo and the `main` branch

### 2. Set GitHub Secrets (for auto-deploy)

Go to your GitHub repo → **Settings → Secrets → Actions** and add:

| Secret Name | Value |
|---|---|
| `SHOPIFY_STORE_URL` | `your-store.myshopify.com` |
| `SHOPIFY_THEME_TOKEN` | Your Shopify Theme Access Token |
| `SHOPIFY_THEME_ID` | Your theme ID (from Shopify admin URL) |

### 3. Get Shopify Theme Access Token

1. Shopify Admin → **Apps → Develop apps**
2. Create app → Add **Theme** permission
3. Generate access token → copy it

### 4. Create Required Pages in Shopify

Go to **Online Store → Pages** and create:

- `bulk-order` → Assign template: `page.bulk-order`
- `track-order` → Assign template: `page.track-order`
- `about` → Standard page
- `faq` → Standard page

### 5. Create Blog

Go to **Online Store → Blog Posts → Manage Blogs** and create a blog called **"News"** (handle: `news`)

### 6. Set Up Payment Gateway

1. Shopify Admin → **Settings → Payments**
2. Add your chosen payment provider (PayU / Cashfree / Paytm etc.)
3. Enter API credentials provided by client

### 7. Update WhatsApp Number

In **Customize theme → Order Section → Bulk Order Card**, update the WhatsApp number.

---

## 📝 Customising Content

All text content is editable without code via:
**Shopify Admin → Online Store → Themes → Customize**

Every section has settings you can change:
- Hero headline, badge, button text
- Product name, sizes, prices
- Trust bar items
- How-it-works steps
- Bulk order features
- Blog posts
- Footer links and social media

---

## 🔗 Delivery Tracking

Update the tracking URL in:
**Theme settings → Delivery → Delivery Partner Tracking Base URL**

Replace with your Porter / Dunzo / Shadowfax tracking URL.

---

## 🛠️ Local Development

```bash
# Install Shopify CLI
npm install -g @shopify/cli @shopify/theme

# Preview locally
shopify theme dev --store your-store.myshopify.com

# Push changes
shopify theme push
```

---

Built with ❤️ for BatchBatter

# Deploying OXO Packaging Store to Hostinger Business Web Hosting

This Next.js 16 + Managed MySQL platform is engineered for **Hostinger Business Web Hosting** (zero native C++ dependencies, auto-bootstrap MySQL tables & full 58-category / 32-product catalog on first run, and redeploy-safe MySQL media storage).

## Quick Hostinger Setup

1. In Hostinger hPanel, go to **Websites → Add website → I need a new site → Web app → Connect with GitHub** and select **`mysaadahmed-cyber/oxo-packaging-store`** (`main`).
2. Confirm build settings (auto-detected):
   - **Framework**: Next.js | **Node**: `22.x`
   - **Build command**: `npm run build` | **Output**: `.next`
3. Add a Managed MySQL database (**Databases → Add database**) and set these environment variables:
   - `DB_HOST`, `DB_PORT=3306`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`
   - `SESSION_SECRET` (40–64 random characters)
   - `SITE_URL` (your Hostinger temporary or custom domain URL)
   - `ADMIN_INITIAL_EMAIL` and `ADMIN_INITIAL_PASSWORD`
4. Click **Deploy**, then sign in at `/admin/login` and customize your Brand Name, Logo, Phone, WhatsApp, Domain, and products anytime under **Admin → Brand & Settings**.

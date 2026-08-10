# Willow & Sage — Salon OS v2

An **offline-first** Progressive Web App for salon management. Built for stylists and salon owners who need billing, appointments, client management, inventory, and staff tracking — all running on their device, no cloud required.

## ✨ Features

**Core Modules**
- **Billing** — Create invoices with services, calculate tax & discounts
- **Appointments** — Calendar view, book and track client appointments
- **Customers** — CRM with visit history, spending, preferences
- **Services** — Manage service menu with pricing and categories
- **Inventory** — Track products, stock levels, and reorder alerts
- **Staff** — Commission tracking and sales attribution
- **Marketing** — WhatsApp campaign composer for client retention
- **Reports** — Revenue trends, payment breakdown, analytics

**Offline-First**
- ✓ All data lives on your device (localStorage)
- ✓ Works without internet — check appointments, view history anytime
- ✓ No sign-up, no accounts, no subscriptions
- ✓ Data sync to cloud can be added later

**PWA (Progressive Web App)**
- ✓ Install on home screen like a native app
- ✓ Works on any device: phone, tablet, desktop
- ✓ App shell model for fast loading
- ✓ Service worker for offline functionality and caching

## 🚀 Deploy in 2 Minutes

### Deploy to Vercel (Recommended - Free)

1. Go to [vercel.com](https://vercel.com)
2. Click **"New Project"**
3. Import this GitHub repo
4. Click **Deploy**

Your app will be live at `your-project.vercel.app` with automatic HTTPS.

### Deploy to Netlify (Free)

1. Go to [netlify.com](https://netlify.com)
2. Click **"New site from Git"**
3. Connect your GitHub repo
4. Deploy

### Deploy to GitHub Pages (Free)

1. Go to repo **Settings → Pages**
2. Select `main` branch as source
3. Your app is live at `https://akshay371998.github.io/salon-os-willow-and-sage`

## 📱 Install & Use Locally

1. Clone the repo
   ```bash
   git clone https://github.com/akshay371998/salon-os-willow-and-sage.git
   cd salon-os-willow-and-sage
   ```

2. Serve locally
   ```bash
   python -m http.server 8000
   # Visit http://localhost:8000
   ```

3. Install as PWA
   - Open the app in Chrome/Edge/Safari
   - Look for "Install" prompt (top-right menu)
   - Tap → app appears on home screen

## 📁 Files

- `index.html` — Complete app (single file, all-in-one)
- `sw.js` — Service worker (offline support, caching)
- `manifest.webmanifest` — PWA config (icons, metadata, display)
- `README.md` — This file

## 🎨 Customize

**Colors & Branding:**
Edit the CSS variables in `index.html`:
```css
:root {
  --ink: #17231d;
  --cream: #f7f4ee;
  --gold: #b89b62;
  --green: #617965;
  /* ... more */
}
```

**Default Services:**
Edit the `seed` object in the JavaScript section.

**Icons:**
Add `icon-192.png`, `icon-512.png`, and maskable versions to the repo root.

## 💾 Data Storage

All data is stored in browser **localStorage** under key `willow_sage_v2`.

**Backup:** Click "Export" button to download JSON backup.

**Restore:** Manually paste into browser console or import feature (coming soon).

## 🔄 Future Enhancements

- Cloud sync (Firebase/Supabase)
- Push notifications for appointments
- PDF receipt printing
- Multi-device sync
- Payment gateway integration
- WhatsApp Business API integration

## 📄 License

MIT — Use freely for your salon.

---

Built with ❤️ for salon owners who want to focus on clients, not spreadsheets.

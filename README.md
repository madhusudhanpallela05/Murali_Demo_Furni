# Murali Furniture Mall — Anakapalle Showroom Website

A luxury furniture showroom web application built for **Murali Furniture Mall** (Anakapalle, Andhra Pradesh, India) using React, Vite, Tailwind CSS v4, Motion, React Router, and Google Maps Platform.

## Features

- **Showroom Showcase**: Full-width cinematic hero slider, 10 category collections, 4 curated room inspirations, special offers banner, showroom gallery with lightbox, and customer reviews carousel.
- **32-Item Demo Catalog (`src/data/products.json`)**: Searchable, filterable by category, room, price range, material, and finish, with grid/list views and tabular Indian Rupee (`₹`) pricing.
- **Product Details & Enquiry Tools**: Zoomable product gallery with finish preview & dimension blueprint thumbnails, interactive color swatches, wishlist (`localStorage`), side-by-side comparison (up to 3 items), recently viewed items, and auto-formatted WhatsApp enquiry messages.
- **Google Maps Platform Integration**: Live interactive `<Map>` with `<AdvancedMarker>` & `<InfoWindow>`, directions link, and live Places API (New) lookup for Murali Furniture Mall photos, ratings, hours, and reviews.
- **Bilingual Support**: English and Telugu (`EN / తెలుగు`) switcher.
- **Demo Admin Dashboard (`/admin`)**: Browser-local (`localStorage`) catalog, pricing, category, contact configuration, and banner editor for demonstration purposes.

## Configuration

1. **Business Details**: Edit `src/config/businessConfig.ts` to set the showroom's official phone number, WhatsApp number, full street address, showroom hours, and Google Business Profile URL (or test temporarily in `/admin`).
2. **Product Data**: Edit `src/data/products.json` to update product names, materials, dimensions, and sample prices.
3. **Environment Variables**: Copy `.env.example` to `.env` and set `VITE_GOOGLE_MAPS_API_KEY`.

## Local Installation

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Production Build & Vercel Deployment

```bash
npm run build
```

This repository includes `vercel.json` for client-side React Router SPA rewrites. Import the repository into Vercel, add `VITE_GOOGLE_MAPS_API_KEY` in Vercel Project Settings → Environment Variables, and deploy with Vite's default build command (`npm run build`) and output directory (`dist`).

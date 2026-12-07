# Art With Teju

A complete, frontend-only website for **Art With Teju** - a handcrafted resin art brand. Built with React (Vite), plain CSS, and React Router. No backend required.

## What's included

- **Brand-accurate UI**: soft pastel palette (`#6CD0E4` to `#CBC3F4`), Apple-like frosted glass accents, responsive layout, and subtle animations.
- **Brand assets (used as provided)**: logo files in `public/`, and the provided `Preloader.jsx` + `Preloader.css` in `src/components/`.
- **Product catalog**: jewelry, wooden resin frames (Lightning / Non-Lightning) with size selection, and custom name items. Data lives in `src/data/products.js`.
- **WhatsApp "Request Price"** on every product card and product detail page. The message includes the product name, selected size (when applicable), and a shareable product link.
- **Shareable product pages**: `/product/:slug` (React Router).
- **Google review link**: "Leave a Google Review" buttons open your direct review URL (`REVIEW_LINK`) in a new tab.
- **Accessible & responsive**: semantic structure, labels, keyboard-friendly controls, focus states, alt text, mobile-first layout.

## Run locally

```bash
npm install
npm run dev
```

Then open the URL shown in the terminal (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

## Where to change things

### 1) WhatsApp number, review link, site URL, socials
Edit **`src/config.js`**:

```js
export const config = {
  WHATSAPP_NUMBER: "916377701041", // country code + number, no +
  REVIEW_LINK: "https://maps.app.goo.gl/b8fQTZWGh3ZVhUh89",
  SITE_URL: "https://artwithteju.vercel.app",
  INSTAGRAM_URL: "https://www.instagram.com/resinart.art.with.teju/",
  INSTAGRAM_HANDLE: "@resinart.art.with.teju",
  YOUTUBE_URL: "https://www.youtube.com/@tejasvitak-18",
  YOUTUBE_HANDLE: "@tejasvitak-18",
  BRAND_NAME: "Art With Teju",
  BRAND_TAGLINE: "Handcrafted resin art & preserved memories",
  CONTACT_EMAIL: "hello@artwithteju.example.com",
};
```

- `WHATSAPP_NUMBER`: use country code + number, **no `+` and no spaces**.
- `REVIEW_LINK`: your direct Google review link.
- `SITE_URL`: your real deployed domain (used in WhatsApp product messages).

### 2) Products (names, categories, descriptions, images, sizes)
Edit **`src/data/products.js`**.

Each product supports:

```js
{
  id: "unique-id",
  slug: "url-friendly-slug",
  name: "Product Name",
  category: "jewelry" | "frames" | "custom",
  description: "Short description",
  image: "/images/your-photo.jpg", // put image in public/images/
  images: ["/images/your-photo.jpg"],
  sizes: ["9 X 12", ...],   // optional: shows a size dropdown
  defaultSize: "12 X 18",   // optional
  badge: "Custom Size Available", // optional
  customizable: true        // optional
}
```

**Product images:** put your images in `public/images/` and reference them like `image: "/images/earrings.jpg"`. If `image` is empty, a clean branded placeholder is shown automatically.

### 3) Brand assets
The following files are used by the site:
- `public/logo.png` / `public/logo.svg` - full logo (navbar + footer)
- `public/logo-icon.svg` and icon PNGs - favicon/app icons
- `src/components/Preloader.jsx` + `src/components/Preloader.css` - preloader shown on first load
- `src/config/brand.js` - brand/preloader config used by the provided preloader

## Project structure

```text
public/
  images/        (product/hero photos)
  videos/        (showcase video)
  logo*, favicon/icon assets
src/
  components/    UI components
  data/          products.js
  lib/           reviewStore.js (legacy local-storage helper, not used by default UI)
  pages/         HomePage.jsx, ProductPage.jsx
  App.jsx
  config.js
  config/brand.js
  index.css
  main.jsx
```

## Notes

- The WhatsApp button opens `https://wa.me/<number>?text=...` in a new tab with the product name, selected size/variant, and the product page link.
- Frame products are grouped (Lightning / Non-Lightning) with a size dropdown; the selected size is included in the WhatsApp message.
- "18 X 24" was listed twice in the source list and is treated as a single size entry.
- Domain configured: `https://artwithteju.vercel.app`.


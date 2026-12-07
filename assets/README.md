# Art With Teju: brand + preloader pack

Folder layout (copy these folders into your React/Vite project, merge with existing ones)

public/
  logo.png            horizontal logo (navbar / footer)
  logo-icon.png       icon only
  logo-icon-512.png / -192.png / -64.png
  wordmark.png        "Art With Teju" text only (used by the preloader)
  favicon.ico
src/
  config/brand.js     ALL names + image paths + preloader settings in one place
  components/Preloader.jsx
  components/Preloader.css

Setup
1. Copy public/ and src/ into your project.
2. In App.jsx:
     import Preloader from "./components/Preloader";
     import BRAND from "./config/brand";
     ... put <Preloader /> at the top of your returned JSX
     ... Navbar:  <img src={BRAND.logo} alt={BRAND.name} height="44" />
3. Paste the lines from index.html.snippet.txt into the <head> of index.html.

How to replace things
- New logo/icon/favicon: overwrite the file in public/ with the SAME file name.
- New text or different file name: edit src/config/brand.js.
- Loader time: preloaderMinMs in brand.js. Turn it off: preloaderEnabled: false.
- Loader look (colors, speed): src/components/Preloader.css.
- Wordmark: any transparent PNG named wordmark.png works.

Tip: if you downloaded earlier versions, delete the old logo.svg / logo-icon.svg / old Preloader files first.

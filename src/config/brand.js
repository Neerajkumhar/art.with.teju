// Art With Teju: change brand text and image paths here.
// To replace an image, just overwrite the file in /public with the same name
// (or point the path below to your new file). Nothing else needs to change.
const BRAND = {
  name: "Art With Teju",
  tagline: "Handcrafted resin art",

  // images (files live in /public)
  logo: "/logo.png",            // horizontal logo (navbar, footer)
  logoIcon: "/logo-icon.png",   // icon only (preloader, profile picture)
  wordmark: "/wordmark.png",    // "Art With Teju" text only (preloader)
  favicon: "/favicon.ico",

  // preloader
  preloaderMinMs: 2600,         // minimum time the loader stays visible
  preloaderEnabled: true,       // set false to turn the preloader off
};

export default BRAND;

import { useEffect, useState } from "react";
import BRAND from "../config/brand";
import "./Preloader.css";

/**
 * Art With Teju preloader.
 * Add <Preloader /> at the very top of App.jsx.
 * All images and text come from src/config/brand.js, so replacing the
 * files in /public or editing that config updates the loader automatically.
 *
 * Optional props (override the config): logoIcon, wordmark, tagline, minDuration
 */
export default function Preloader({
  logoIcon = BRAND.logoIcon,
  wordmark = BRAND.wordmark,
  tagline = BRAND.tagline,
  minDuration = BRAND.preloaderMinMs,
}) {
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(!BRAND.preloaderEnabled);

  useEffect(() => {
    if (gone) return;
    const start = performance.now();
    let timer;
    const finish = () => {
      const wait = Math.max(0, minDuration - (performance.now() - start));
      timer = setTimeout(() => {
        setLeaving(true);
        setTimeout(() => setGone(true), 700);
      }, wait);
    };
    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("load", finish);
    };
  }, [minDuration, gone]);

  useEffect(() => {
    document.body.style.overflow = gone ? "" : "hidden";
    return () => (document.body.style.overflow = "");
  }, [gone]);

  if (gone) return null;

  return (
    <div
      className={`awt-preloader ${leaving ? "awt-leave" : ""}`}
      role="status"
      aria-label={`Loading ${BRAND.name}`}
    >
      <div className="awt-card">
        <div className="awt-logo" style={{ "--logo": `url(${logoIcon})` }}>
          <div className="awt-glow" />
          <img className="awt-icon" src={logoIcon} alt="" />
          <div className="awt-shine" />
        </div>

        <img className="awt-name" src={wordmark} alt={BRAND.name} />
        <p className="awt-tag">{tagline}</p>
        <div className="awt-bar"><span /></div>
      </div>
    </div>
  );
}

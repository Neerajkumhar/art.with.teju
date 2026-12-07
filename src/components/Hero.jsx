import { config } from "../config.js";
import "./Hero.css";

export default function Hero() {
  const goTo = (e, id) => {
    e.preventDefault();
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.pushState(null, "", "/" + id);
    }
  };

  return (
    <section className="hero section" id="home" aria-label="Introduction">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="section-kicker hero-kicker">Handcrafted with love</p>
          <h1 className="hero-title">
            Preserving moments,
            <span className="hero-title-accent"> beautifully in resin.</span>
          </h1>
          <p className="hero-lead">
            {config.BRAND_NAME} creates one-of-a-kind resin art, preservation frames,
            jewelry, and custom name pieces &mdash; handmade to hold the memories you never
            want to forget.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="/#products" onClick={(e) => goTo(e, "#products")}>
              View Products
            </a>
            <a className="btn btn-outline" href={config.REVIEW_LINK} target="_blank" rel="noopener noreferrer">
              Leave a Google Review
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-frame">
            <img
              src="/images/hero.jpeg"
              alt="Handcrafted resin art by Art With Teju"
              className="hero-photo"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
}


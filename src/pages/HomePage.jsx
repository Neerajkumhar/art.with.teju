import { useEffect } from "react";
import Hero from "../components/Hero.jsx";
import ProductGrid from "../components/ProductGrid.jsx";
import ReviewsSection from "../components/ReviewsSection.jsx";
import About, { Contact } from "../components/AboutContact.jsx";

function useReveal() {
  useEffect(() => {
    const show = (el) => el.classList.add("visible");

    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(".reveal").forEach(show);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            show(entry.target);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    const observeAll = () => {
      document.querySelectorAll(".reveal:not(.visible)").forEach((el) => io.observe(el));
    };

    observeAll();
    // catch elements added later (e.g. category filter changes)
    const mo = new MutationObserver(() => observeAll());
    mo.observe(document.body, { childList: true, subtree: true });

    // make above-the-fold items visible on first paint
    requestAnimationFrame(() => {
      document.querySelectorAll(".reveal:not(.visible)").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) show(el);
      });
    });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
}

export default function HomePage() {
  useReveal();

  return (
    <>
      <Hero />
      <div className="section-divider container" aria-hidden="true"><span /></div>
      <ProductGrid />
      <div className="section-divider container" aria-hidden="true"><span /></div>
      <ReviewsSection />
      <div className="section-divider container" aria-hidden="true"><span /></div>
      <About />
      <Contact />
    </>
  );
}

import { useState, useMemo } from "react";
import { products, categories } from "../data/products.js";
import ProductCard from "./ProductCard.jsx";
import "./ProductGrid.css";

export default function ProductGrid() {
  const [active, setActive] = useState("all");
  const [sizes, setSizes] = useState(() => {
    const init = {};
    for (const p of products) {
      if (p.sizes && p.sizes.length) init[p.id] = p.defaultSize || p.sizes[0];
    }
    return init;
  });

  const filtered = useMemo(() => {
    if (active === "all") return products;
    return products.filter((p) => p.category === active);
  }, [active]);

  const onSizeChange = (id, value) => setSizes((s) => ({ ...s, [id]: value }));

  return (
    <section className="section products-section" id="products" aria-labelledby="products-title">
      <div className="container">
        <div className="section-head reveal">
          <span className="section-kicker">Our Collection</span>
          <h2 className="section-title" id="products-title">
            Handcrafted pieces, <span className="accent">made for you</span>
          </h2>
          <p className="section-lead">
            From preserved memory frames to personalized jewelry, every piece is handmade with care.
            Choose your favorite and request a price on WhatsApp.
          </p>
        </div>

        <div className="filter-bar reveal" role="tablist" aria-label="Product categories">
          {categories.map((c) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={active === c.id}
              aria-controls="product-grid"
              id={`tab-${c.id}`}
              className={`filter-tab ${active === c.id ? "active" : ""}`}
              onClick={() => setActive(c.id)}
            >
              {c.label}
              <span className="filter-count">
                {c.id === "all" ? products.length : products.filter((p) => p.category === c.id).length}
              </span>
            </button>
          ))}
        </div>

        <div className="product-grid" id="product-grid" role="tabpanel" aria-labelledby={`tab-${active}`}>
          {filtered.map((p) => (
            <div className="reveal" key={p.id}>
              <ProductCard
                product={p}
                selectedSize={sizes[p.id]}
                onSizeChange={onSizeChange}
              />
            </div>
          ))}
        </div>

        <p className="products-footnote reveal">
          <span className="footnote-dot" aria-hidden="true" />
          Don&apos;t see what you have in mind? We love custom orders &mdash;{" "}
          <a className="inline-link" href="/#contact" onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({behavior:'smooth'}); }}>get in touch</a>.
        </p>
      </div>
    </section>
  );
}

import { useParams, Link, useSearchParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { getProductBySlug, products } from "../data/products.js";
import { config } from "../config.js";
import { ProductPlaceholder } from "../components/ProductCard.jsx";
import "./ProductPage.css";

export default function ProductPage() {
  const { slug } = useParams();
  const [searchParams] = useSearchParams();
  const product = getProductBySlug(slug);
  const [size, setSize] = useState("");
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setActiveImage(0);
  }, [slug]);

  useEffect(() => {
    if (!product) return;
    const fromUrl = searchParams.get("size");
    if (product.sizes) {
      const match = fromUrl && product.sizes.includes(fromUrl) ? fromUrl : (product.defaultSize || product.sizes[0]);
      setSize(match);
    }
  }, [product, searchParams]);

  if (!product) {
    return (
      <section className="section product-page">
        <div className="container product-not-found">
          <p className="section-kicker">Not found</p>
          <h1 className="section-title">This product doesn&apos;t exist</h1>
          <p className="section-lead" style={{ marginBottom: 24 }}>The link may be old, or the product name changed.</p>
          <Link to="/#products" className="btn btn-primary">Browse all products</Link>
        </div>
      </section>
    );
  }

  const sizePart = size ? ` (Size: ${size})` : "";
  const productUrl = `${config.SITE_URL.replace(/\/$/, "")}/product/${product.slug}${size ? `?size=${encodeURIComponent(size)}` : ""}`;
  const message = `Hello Art With Teju! I'd like to know the price of: ${product.name}${sizePart}. Product link: ${productUrl}`;
  const waLink = `https://wa.me/${config.WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  const gallery = Array.isArray(product.images) && product.images.length ? product.images : (product.image ? [product.image] : []);
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3);

  return (
    <section className="section product-page">
      <div className="container">
        <a className="back-link" href="/#products" onClick={(e) => { e.preventDefault(); window.location.href = "/#products"; }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>
          Back to products
        </a>

        <div className="product-detail">
          <div className="product-detail-media-wrap">
            <div className="product-detail-media">
              {gallery.length ? (
                <img src={gallery[activeImage] || gallery[0]} alt={product.name} />
              ) : (
                <ProductPlaceholder name={product.name} category={product.category} />
              )}
              {product.badge && <span className="product-badge">{product.badge}</span>}
            </div>
            {gallery.length > 1 && (
              <div className="product-thumbs" aria-label="Product photos">
                {gallery.map((src, i) => (
                  <button
                    key={src + i}
                    type="button"
                    className={`product-thumb ${i === activeImage ? "active" : ""}`}
                    onClick={() => setActiveImage(i)}
                    aria-label={`Show photo ${i + 1}`}
                    aria-pressed={i === activeImage}
                  >
                    <img src={src} alt="" loading="lazy" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="product-detail-body">
            <p className="section-kicker">{categoryLabel(product.category)}</p>
            <h1 className="product-detail-title">{product.name}</h1>
            <p className="product-detail-desc">{product.description}</p>

            <div className="product-detail-points">
              <div className="detail-point">
                <span className="detail-point-icon" aria-hidden="true"><HandIcon /></span>
                <span>Handcrafted with care</span>
              </div>
              <div className="detail-point">
                <span className="detail-point-icon" aria-hidden="true"><ChatIcon /></span>
                <span>Price shared on WhatsApp</span>
              </div>
              {(product.customizable || product.sizes) && (
                <div className="detail-point">
                  <span className="detail-point-icon" aria-hidden="true"><SparkleIcon /></span>
                  <span>{product.sizes ? "Choose your size, custom sizes available" : "Customizable to your preference"}</span>
                </div>
              )}
            </div>

            {product.sizes && product.sizes.length > 0 && (
              <div className="field product-detail-size">
                <label htmlFor="detail-size">Select size (inches)</label>
                <select id="detail-size" className="input" value={size} onChange={(e) => setSize(e.target.value)}>
                  {product.sizes.map((s) => (
                    <option key={s} value={s}>{s} inches</option>
                  ))}
                </select>
                <p className="field-note">Custom sizes are also available. Mention your size on WhatsApp.</p>
              </div>
            )}

            <div className="product-detail-actions">
              <a className="btn btn-primary" href={waLink} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon />
                Request Price on WhatsApp
              </a>
              <button
                type="button"
                className="btn btn-outline"
                onClick={async () => {
                  const shareUrl = window.location.href;
                  if (navigator.share) {
                    try { await navigator.share({ title: product.name, text: `Check out ${product.name} by Art With Teju`, url: shareUrl }); } catch {}
                  } else if (navigator.clipboard) {
                    await navigator.clipboard.writeText(shareUrl);
                    alert("Product link copied!");
                  }
                }}
              >
                <ShareIcon />
                Share
              </button>
            </div>

            <p className="detail-note">
              You&apos;ll be taken to WhatsApp with the product name{product.sizes ? ", selected size," : ""} and link pre-filled.
            </p>
          </div>
        </div>

        {related.length > 0 && (
          <div className="related-block">
            <h2 className="related-title">More from this collection</h2>
            <div className="related-grid">
              {related.map((p) => (
                <Link key={p.id} to={`/product/${p.slug}`} className="related-card">
                  <div className="related-media">
                    {p.image ? <img src={p.image} alt={p.name} loading="lazy" /> : <ProductPlaceholder name={p.name} category={p.category} />}
                  </div>
                  <div className="related-body">
                    <p className="related-name">{p.name}</p>
                    <span className="related-link">View <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" style={{verticalAlign:'-2px'}}><path d="M5 12h14M12 5l7 7-7 7"/></svg></span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function categoryLabel(cat) {
  const map = { jewelry: "Jewelry", frames: "Resin Frame", custom: "Custom & Name Item" };
  return map[cat] || "Handcrafted";
}
function WhatsAppIcon() {
  return (<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>);
}
function ShareIcon() {
  return (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.59 13.51 6.83 3.98M15.41 6.51 8.59 10.49"/></svg>);
}
function HandIcon() {
  return (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>);
}
function ChatIcon() {
  return (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>);
}
function SparkleIcon() {
  return (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m12 3 1.9 5.8H20l-5 3.6 1.9 5.9-4.9-3.7-4.9 3.7 1.9-5.9-5-3.6h6.1z"/></svg>);
}



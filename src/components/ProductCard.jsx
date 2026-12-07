import "./ProductCard.css";
import { Link } from "react-router-dom";
import { config } from "../config.js";

function buildWhatsAppLink(product, selectedSize) {
  const sizePart = selectedSize ? ` (Size: ${selectedSize})` : "";
  const productUrl = `${config.SITE_URL.replace(/\/$/, "")}/product/${product.slug}${selectedSize ? `?size=${encodeURIComponent(selectedSize)}` : ""}`;
  const message = `Hello Art With Teju! I'd like to know the price of: ${product.name}${sizePart}. Product link: ${productUrl}`;
  return `https://wa.me/${config.WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function ProductPlaceholder({ name, category }) {
  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
  const palette = {
    jewelry: ["#dff3f8", "#d8e4fb", "#efe6fa"],
    frames: ["#e6f1fb", "#dcecf8", "#efeafd"],
    custom: ["#efeafd", "#e3eafc", "#dff3f8"],
  };
  const [a, b, c] = palette[category] || palette.custom;
  return (
    <div className="product-placeholder" style={{ background: `linear-gradient(135deg, ${a}, ${b} 50%, ${c})` }}>
      <div className="placeholder-inner">
        <span className="placeholder-icon" aria-hidden="true">
          {category === "jewelry" ? <GemIcon /> : category === "frames" ? <FrameIcon /> : <StarIcon />}
        </span>
        <span className="placeholder-initials">{initials}</span>
        <span className="placeholder-brand">Art With Teju</span>
      </div>
    </div>
  );
}

export default function ProductCard({ product, selectedSize, onSizeChange }) {
  const waLink = buildWhatsAppLink(product, selectedSize);
  const showSize = Array.isArray(product.sizes) && product.sizes.length > 0;

  return (
    <article className="product-card glass" id={`product-${product.slug}`}>
      <Link className="product-media" to={`/product/${product.slug}`} aria-label={`View ${product.name}`}>
        {product.image ? (
          <img src={product.image} alt={product.name} loading="lazy" decoding="async" />
        ) : (
          <ProductPlaceholder name={product.name} category={product.category} />
        )}
        {product.badge && <span className="product-badge">{product.badge}</span>}
        {product.customizable && <span className="product-badge badge-soft">Customizable</span>}
      </Link>

      <div className="product-body">
        <p className="product-category">{categoryLabel(product.category)}</p>
        <h3 className="product-name">
          <Link to={`/product/${product.slug}`}>{product.name}</Link>
        </h3>
        <p className="product-desc">{product.description}</p>

        {showSize && (
          <div className="product-size">
            <label className="size-label" htmlFor={`size-${product.id}`}>Select size (inches)</label>
            <div className="select-wrap">
              <select
                id={`size-${product.id}`}
                className="input size-select"
                value={selectedSize || product.defaultSize || product.sizes[0]}
                onChange={(e) => onSizeChange(product.id, e.target.value)}
              >
                {product.sizes.map((s) => (
                  <option key={s} value={s}>{s} inches</option>
                ))}
              </select>
            </div>
          </div>
        )}

        <div className="product-actions">
          <a className="btn btn-primary btn-sm btn-block" href={waLink} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon />
            Request Price
          </a>
          <p className="product-note">
            <LockIcon /> Opens WhatsApp with product details
          </p>
        </div>
      </div>
    </article>
  );
}

function categoryLabel(cat) {
  const map = { jewelry: "Jewelry", frames: "Resin Frame", custom: "Custom & Name Item" };
  return map[cat] || "Handcrafted";
}

function WhatsAppIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}
function LockIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{verticalAlign:'-1px', marginRight:4}}>
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}
function GemIcon() {
  return (<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 3h12l4 6-10 13L2 9Z"/><path d="M11 3 8 9l4 13 4-13-3-6"/><path d="M2 9h20"/></svg>);
}
function FrameIcon() {
  return (<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>);
}
function StarIcon() {
  return (<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3 1.9 5.8H20l-5 3.6 1.9 5.9-4.9-3.7-4.9 3.7 1.9-5.9-5-3.6h6.1z"/></svg>);
}

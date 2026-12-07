import { useMemo, useState } from "react";
import StarRating from "./StarRating.jsx";
import Lightbox from "./Lightbox.jsx";
import { getAverageRating, getRatingBreakdown } from "../lib/reviewStore.js";
import "./ReviewList.css";

function formatDate(iso) {
  try {
    return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  } catch {
    return "";
  }
}

export default function ReviewList({ reviews }) {
  const [sort, setSort] = useState("newest");
  const [lightbox, setLightbox] = useState({ images: [], index: -1 });

  const avg = useMemo(() => getAverageRating(reviews), [reviews]);
  const breakdown = useMemo(() => getRatingBreakdown(reviews), [reviews]);
  const total = reviews.length || 1;

  const sorted = useMemo(() => {
    const list = [...reviews];
    if (sort === "highest") list.sort((a, b) => b.rating - a.rating || new Date(b.date) - new Date(a.date));
    else if (sort === "lowest") list.sort((a, b) => a.rating - b.rating || new Date(b.date) - new Date(a.date));
    else list.sort((a, b) => new Date(b.date) - new Date(a.date));
    return list;
  }, [reviews, sort]);

  const openLightbox = (images, index) => setLightbox({ images, index });
  const closeLightbox = () => setLightbox({ images: [], index: -1 });
  const prev = () => setLightbox((l) => ({ ...l, index: (l.index - 1 + l.images.length) % l.images.length }));
  const next = () => setLightbox((l) => ({ ...l, index: (l.index + 1) % l.images.length }));

  return (
    <div className="review-list-wrap">
      <div className="review-summary glass reveal">
        <div className="summary-score">
          <p className="score-number">{avg ? avg.toFixed(1) : "0.0"}</p>
          <StarRating value={Math.round(avg)} readOnly size="md" label="Average rating" />
          <p className="score-count">Based on {reviews.length} review{reviews.length === 1 ? "" : "s"}</p>
        </div>
        <div className="summary-bars" aria-label="Rating breakdown">
          {[5, 4, 3, 2, 1].map((star) => {
            const count = breakdown[star] || 0;
            const pct = Math.round((count / total) * 100);
            return (
              <div className="bar-row" key={star}>
                <span className="bar-label">{star} star</span>
                <div className="bar-track" aria-hidden="true">
                  <div className="bar-fill" style={{ width: `${pct}%` }} />
                </div>
                <span className="bar-count">{count}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="review-toolbar reveal">
        <p className="review-count">{sorted.length} review{sorted.length === 1 ? "" : "s"}</p>
        <div className="sort-wrap">
          <label htmlFor="review-sort" className="sort-label">Sort by</label>
          <select id="review-sort" className="input sort-select" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="newest">Newest</option>
            <option value="highest">Highest rated</option>
            <option value="lowest">Lowest rated</option>
          </select>
        </div>
      </div>

      {sorted.length === 0 ? (
        <div className="review-empty glass reveal">
          <p className="empty-title">No reviews yet</p>
          <p className="empty-text">Be the first to share your experience with Art With Teju.</p>
        </div>
      ) : (
        <div className="review-grid">
          {sorted.map((r) => (
            <article className="review-card glass reveal" key={r.id}>
              <div className="review-card-top">
                <div className="review-avatar" aria-hidden="true">
                  {(r.name || "A").trim().charAt(0).toUpperCase()}
                </div>
                <div className="review-meta">
                  <p className="review-name">{r.name}</p>
                  <div className="review-meta-row">
                    <StarRating value={r.rating} readOnly size="sm" label={`${r.name}'s rating`} />
                    <span className="review-date">{formatDate(r.date)}</span>
                  </div>
                </div>
              </div>
              {r.product && <p className="review-product">For: {r.product}</p>}
              <p className="review-text">{r.text}</p>
              {Array.isArray(r.photos) && r.photos.length > 0 && (
                <div className="review-photos" aria-label="Review photos">
                  {r.photos.map((src, i) => (
                    <button
                      key={i}
                      type="button"
                      className="review-photo-btn"
                      onClick={() => openLightbox(r.photos, i)}
                      aria-label={`Open photo ${i + 1} from ${r.name}'s review`}
                    >
                      <img src={src} alt={`Photo ${i + 1} from ${r.name}'s review`} loading="lazy" />
                    </button>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      )}

      <Lightbox
        images={lightbox.images}
        index={lightbox.index}
        onClose={closeLightbox}
        onPrev={prev}
        onNext={next}
      />
    </div>
  );
}


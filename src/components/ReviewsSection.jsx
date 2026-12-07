import { config } from "../config.js";
import "./ReviewsSection.css";

export default function ReviewsSection() {
  return (
    <section className="section reviews-section" id="reviews" aria-labelledby="reviews-title">
      <div className="container">
        <div className="reviews-head reveal">
          <div>
            <span className="section-kicker">Reviews</span>
            <h2 className="section-title" id="reviews-title">
              Loved by people who <span className="accent">love handmade</span>
            </h2>
            <p className="section-lead">
              See what customers say about Art With Teju, or leave your experience on Google.
            </p>
          </div>
          <div className="reviews-head-actions">
            <a className="btn btn-primary" href={config.REVIEW_LINK} target="_blank" rel="noopener noreferrer">
              <GoogleStarIcon />
              Leave a Google Review
            </a>
          </div>
        </div>

        <div className="google-review-card reveal">
          <div className="google-review-icon" aria-hidden="true">
            <GoogleStarSolid />
          </div>
          <div className="google-review-body">
            <p className="google-review-title">Your feedback means a lot</p>
            <p className="google-review-text">
              If you loved your order, a Google review helps our small handmade business reach more people.
            </p>
          </div>
          <a className="btn btn-outline" href={config.REVIEW_LINK} target="_blank" rel="noopener noreferrer">
            Open Google Reviews
          </a>
        </div>
      </div>
    </section>
  );
}

function GoogleStarIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}
function GoogleStarSolid() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

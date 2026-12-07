import "./StarRating.css";

export default function StarRating({ value = 0, onChange, max = 5, size = "md", readOnly = false, label = "Rating" }) {
  const stars = Array.from({ length: max }, (_, i) => i + 1);

  const handleKey = (e, star) => {
    if (readOnly) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onChange(star);
    } else if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      e.preventDefault();
      onChange(Math.min(max, (value || 0) + 1));
    } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      e.preventDefault();
      onChange(Math.max(1, (value || 1) - 1));
    }
  };

  return (
    <div
      className={`star-rating star-${size} ${readOnly ? "readonly" : "interactive"}`}
      role={readOnly ? "img" : "radiogroup"}
      aria-label={readOnly ? `${label}: ${value} out of ${max}` : label}
    >
      {stars.map((star) => {
        const filled = star <= value;
        return readOnly ? (
          <span key={star} className={`star ${filled ? "filled" : ""}`} aria-hidden="true">
            <StarSvg filled={filled} />
          </span>
        ) : (
          <button
            key={star}
            type="button"
            role="radio"
            aria-checked={value === star}
            aria-label={`${star} star${star > 1 ? "s" : ""}`}
            className={`star-btn ${star <= value ? "filled" : ""}`}
            onClick={() => onChange(star)}
            onKeyDown={(e) => handleKey(e, star)}
            tabIndex={value === star || (value === 0 && star === 1) ? 0 : -1}
          >
            <StarSvg filled={star <= value} />
          </button>
        );
      })}
    </div>
  );
}

function StarSvg({ filled }) {
  return (
    <svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true" focusable="false">
      <polygon
        points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

import { useEffect } from "react";
import "./Lightbox.css";

export default function Lightbox({ images, index, onClose, onPrev, onNext }) {
  useEffect(() => {
    if (index < 0) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, onClose, onPrev, onNext]);

  if (index < 0 || !images || !images.length) return null;
  const src = images[index];

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo preview" onClick={onClose}>
      <div className="lightbox-chrome" onClick={(e) => e.stopPropagation()}>
        <button className="lightbox-close" type="button" onClick={onClose} aria-label="Close photo">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </button>
        {images.length > 1 && (
          <>
            <button className="lightbox-nav prev" type="button" onClick={onPrev} aria-label="Previous photo">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m15 18-6-6 6-6"/></svg>
            </button>
            <button className="lightbox-nav next" type="button" onClick={onNext} aria-label="Next photo">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m9 18 6-6-6-6"/></svg>
            </button>
          </>
        )}
        <figure className="lightbox-figure">
          <img src={src} alt={`Review photo ${index + 1} of ${images.length}`} className="lightbox-img" />
          {images.length > 1 && (
            <figcaption className="lightbox-caption">{index + 1} / {images.length}</figcaption>
          )}
        </figure>
      </div>
    </div>
  );
}

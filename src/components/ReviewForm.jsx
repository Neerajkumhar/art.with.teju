import { useState, useRef, useId } from "react";
import StarRating from "./StarRating.jsx";
import { products } from "../data/products.js";
import { addReview, filesToDataUrls } from "../lib/reviewStore.js";
import "./ReviewForm.css";

const MAX_PHOTOS = 4;
const MAX_SIZE_MB = 3;
const MAX_SIZE = MAX_SIZE_MB * 1024 * 1024;

const initial = { name: "", rating: 0, text: "", product: "" };

export default function ReviewForm({ onSubmitted, onCancel, compact = false }) {
  const [form, setForm] = useState(initial);
  const [photos, setPhotos] = useState([]); // { file, url }
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const fileRef = useRef(null);
  const formId = useId();

  const setField = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: "" }));
  };

  const handlePhotos = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    const next = [...photos];
    const errs = [];
    for (const file of files) {
      if (next.length >= MAX_PHOTOS) {
        errs.push(`You can upload up to ${MAX_PHOTOS} photos.`);
        break;
      }
      if (!file.type.startsWith("image/")) {
        errs.push(`"${file.name}" is not an image file.`);
        continue;
      }
      if (file.size > MAX_SIZE) {
        errs.push(`"${file.name}" is larger than ${MAX_SIZE_MB} MB.`);
        continue;
      }
      next.push({ file, url: URL.createObjectURL(file) });
    }
    setPhotos(next);
    setErrors((er) => ({ ...er, photos: errs.join(" ") }));
    // reset input so same file can be re-added after remove
    e.target.value = "";
  };

  const removePhoto = (idx) => {
    setPhotos((prev) => {
      const copy = [...prev];
      const [removed] = copy.splice(idx, 1);
      if (removed) URL.revokeObjectURL(removed.url);
      return copy;
    });
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Please enter your name.";
    else if (form.name.trim().length < 2) e.name = "Name is a bit too short.";
    if (!form.rating || form.rating < 1) e.rating = "Please select a star rating.";
    if (!form.text.trim()) e.text = "Please write a short review.";
    else if (form.text.trim().length < 10) e.text = "Please write at least 10 characters.";
    return e;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setSuccess(false);
    const eMap = validate();
    if (Object.keys(eMap).length) {
      setErrors((prev) => ({ ...prev, ...eMap }));
      return;
    }
    setSubmitting(true);
    try {
      const dataUrls = await filesToDataUrls(photos.map((p) => p.file));
      const entry = addReview({ ...form, photos: dataUrls });
      // cleanup object URLs
      photos.forEach((p) => URL.revokeObjectURL(p.url));
      setPhotos([]);
      setForm(initial);
      setErrors({});
      setSuccess(true);
      if (fileRef.current) fileRef.current.value = "";
      if (onSubmitted) onSubmitted(entry);
    } catch (err) {
      setErrors((prev) => ({ ...prev, form: "Something went wrong saving your review. Please try again." }));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className={`review-form ${compact ? "compact" : ""}`} onSubmit={onSubmit} noValidate>
      <div className="review-form-head">
        <div>
          <p className="section-kicker">Share your experience</p>
          <h3 className="review-form-title">Write a review</h3>
          <p className="review-form-sub">Your feedback helps Art With Teju grow and helps others choose with confidence.</p>
        </div>
        {onCancel && (
          <button type="button" className="icon-btn close-form-btn" onClick={onCancel} aria-label="Close review form">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        )}
      </div>

      {success && (
        <div className="form-success" role="status" aria-live="polite">
          <span className="success-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg>
          </span>
          <div>
            <p className="success-title">Thank you for your review!</p>
            <p className="success-text">Your review has been saved and is now visible below.</p>
          </div>
        </div>
      )}
      {errors.form && <p className="field-error form-error-banner" role="alert">{errors.form}</p>}

      <div className="field">
        <label htmlFor={`${formId}-name`}>Your name <span className="req">*</span></label>
        <input
          id={`${formId}-name`}
          className={`input ${errors.name ? "error" : ""}`}
          type="text"
          name="name"
          autoComplete="name"
          placeholder="e.g. Priya S."
          value={form.name}
          onChange={(e) => setField("name", e.target.value)}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? `${formId}-name-err` : undefined}
          maxLength={60}
          required
        />
        {errors.name && <span className="field-error" id={`${formId}-name-err`} role="alert">{errors.name}</span>}
      </div>

      <div className="field">
        <span className="label" id={`${formId}-rating-label`}>Your rating <span className="req">*</span></span>
        <div className="rating-picker" aria-labelledby={`${formId}-rating-label`}>
          <StarRating value={form.rating} onChange={(v) => setField("rating", v)} size="lg" label="Your rating" />
          <span className="rating-hint">
            {form.rating ? ["", "Poor", "Fair", "Good", "Lovely", "Amazing!"][form.rating] : "Select a rating"}
          </span>
        </div>
        {errors.rating && <span className="field-error" role="alert">{errors.rating}</span>}
      </div>

      <div className="field">
        <label htmlFor={`${formId}-product`}>Product (optional)</label>
        <select
          id={`${formId}-product`}
          className="input"
          value={form.product}
          onChange={(e) => setField("product", e.target.value)}
        >
          <option value="">Select a product (optional)</option>
          {products.map((p) => (
            <option key={p.id} value={p.name}>{p.name}</option>
          ))}
        </select>
      </div>

      <div className="field">
        <div className="label-row">
          <label htmlFor={`${formId}-text`}>Your review <span className="req">*</span></label>
          <span className={`char-count ${form.text.length > 0 && form.text.length < 10 ? "low" : ""}`}>
            {form.text.length} / 600
          </span>
        </div>
        <textarea
          id={`${formId}-text`}
          className={`input ${errors.text ? "error" : ""}`}
          name="review"
          placeholder="Tell us about your order, the quality, and how it made you feel..."
          value={form.text}
          onChange={(e) => setField("text", e.target.value.slice(0, 600))}
          aria-invalid={!!errors.text}
          aria-describedby={errors.text ? `${formId}-text-err` : undefined}
          minLength={10}
          maxLength={600}
          required
        />
        {errors.text && <span className="field-error" id={`${formId}-text-err`} role="alert">{errors.text}</span>}
      </div>

      <div className="field">
        <div className="label-row">
          <label htmlFor={`${formId}-photos`}>Add photos (optional)</label>
          <span className="hint">Up to {MAX_PHOTOS} images, {MAX_SIZE_MB} MB each</span>
        </div>
        <div className="photo-upload">
          <input
            ref={fileRef}
            id={`${formId}-photos`}
            className="photo-input"
            type="file"
            accept="image/*"
            multiple
            onChange={handlePhotos}
            aria-describedby={`${formId}-photos-hint`}
          />
          <label htmlFor={`${formId}-photos`} className="photo-picker-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>
            </svg>
            <span>Choose photos</span>
          </label>
          <span id={`${formId}-photos-hint`} className="photo-picker-hint">JPG, PNG or WEBP</span>
        </div>
        {errors.photos && <span className="field-error" role="alert">{errors.photos}</span>}

        {photos.length > 0 && (
          <div className="photo-previews" aria-label="Selected photo previews">
            {photos.map((p, i) => (
              <div className="photo-thumb" key={p.url}>
                <img src={p.url} alt={`Selected photo ${i + 1}`} />
                <button
                  type="button"
                  className="photo-remove"
                  onClick={() => removePhoto(i)}
                  aria-label={`Remove photo ${i + 1}`}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? "Saving..." : "Submit Review"}
        </button>
        <p className="form-note">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" style={{verticalAlign:'-2px', marginRight:6}} aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>
          Saved locally on this device (demo). Connect a backend later via <code>src/lib/reviewStore.js</code>.
        </p>
      </div>
    </form>
  );
}

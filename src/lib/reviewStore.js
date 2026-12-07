const STORAGE_KEY = "awt_reviews_v1";

// seed reviews shown on first visit (photos use local image paths)
const SEED = [
  {
    id: "seed-1",
    name: "Priya S.",
    rating: 5,
    text: "The flower frame I ordered is absolutely gorgeous. The finish is so clean and it makes our photo look special. Teju was very patient with every detail.",
    product: "Wooden Resin Frame (Lightning)",
    photos: ["/images/flower-frame.jpeg"],
    date: "2026-04-12T10:30:00.000Z",
  },
  {
    id: "seed-2",
    name: "Ananya R.",
    rating: 5,
    text: "Got the flower bangles as a gift and they are stunning. Lightweight, glossy, and exactly what I wanted.",
    product: "Resin Bangles with Flowers",
    photos: ["/images/flower-bangles-2.jpeg"],
    date: "2026-05-03T14:15:00.000Z",
  },
  {
    id: "seed-3",
    name: "Meera K.",
    rating: 4,
    text: "Beautiful name plate for our home. The colors are soft and the finish feels premium. Delivery took a bit, but totally worth it.",
    product: "Name Plates",
    photos: ["/images/logo-frame.jpeg"],
    date: "2026-05-20T09:00:00.000Z",
  },
  {
    id: "seed-4",
    name: "Divya T.",
    rating: 5,
    text: "Ordered custom name bangles for my sister's birthday. She loved them. The packaging was lovely too.",
    product: "Resin Bangles With Customize Name",
    photos: ["/images/customer-reviews-bangles.jpeg"],
    date: "2026-06-01T16:45:00.000Z",
  },
];

function read() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED));
      return [...SEED];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [...SEED];
  } catch {
    return [...SEED];
  }
}

function write(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

export function getReviews() {
  return read().sort((a, b) => new Date(b.date) - new Date(a.date));
}

export function addReview(review) {
  const list = read();
  const entry = {
    id: `r-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name: review.name.trim(),
    rating: Number(review.rating),
    text: review.text.trim(),
    product: review.product || "",
    photos: Array.isArray(review.photos) ? review.photos : [],
    date: new Date().toISOString(),
  };
  list.unshift(entry);
  write(list);
  return entry;
}

export function getAverageRating(reviews) {
  if (!reviews.length) return 0;
  const sum = reviews.reduce((s, r) => s + (Number(r.rating) || 0), 0);
  return sum / reviews.length;
}

export function getRatingBreakdown(reviews) {
  const counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  for (const r of reviews) {
    const k = Math.round(Number(r.rating) || 0);
    if (counts[k] !== undefined) counts[k] += 1;
  }
  return counts;
}

// Convert File objects to base64 data URLs (for localStorage persistence).
export function filesToDataUrls(files) {
  const readers = Array.from(files).map(
    (file) =>
      new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(new Error("Failed to read image"));
        reader.readAsDataURL(file);
      })
  );
  return Promise.all(readers);
}

export function usd(n) {
  return "$" + n.toLocaleString("en-US");
}

export function img(seed, w, h) {
  return "https://picsum.photos/seed/" + seed + "/" + w + "/" + h;
}

export function bookingReference() {
  return "MRD-" + Math.random().toString(36).slice(2, 8).toUpperCase();
}

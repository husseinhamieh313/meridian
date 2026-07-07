export const CATEGORIES_DEST = ["All", "Beach", "Mountain", "Cultural", "Nature"];

export const DESTINATIONS = [
  { id: 1, code: "SNT", name: "Santorini", country: "Greece", category: "Beach",
    seed: "meridian-santorini", rating: 4.9, fromPrice: 890,
    blurb: "Whitewashed villages perched above a sunken volcanic caldera." },
  { id: 2, code: "DPS", name: "Bali", country: "Indonesia", category: "Beach",
    seed: "meridian-bali", rating: 4.8, fromPrice: 760,
    blurb: "Rice terraces, temple ceremonies and reef-lined coastline." },
  { id: 3, code: "ZRH", name: "Swiss Alps", country: "Switzerland", category: "Mountain",
    seed: "meridian-alps", rating: 4.9, fromPrice: 1450,
    blurb: "Glacier ridgelines, alpine villages and via ferrata routes." },
  { id: 4, code: "KYO", name: "Kyoto", country: "Japan", category: "Cultural",
    seed: "meridian-kyoto", rating: 4.9, fromPrice: 1290,
    blurb: "A thousand years of temples, gardens and tea-house ritual." },
  { id: 5, code: "RAK", name: "Marrakech", country: "Morocco", category: "Cultural",
    seed: "meridian-marrakech", rating: 4.7, fromPrice: 680,
    blurb: "Medina souks, riad courtyards and the edge of the Sahara." },
  { id: 6, code: "CUZ", name: "Sacred Valley", country: "Peru", category: "Mountain",
    seed: "meridian-peru", rating: 4.9, fromPrice: 1190,
    blurb: "Inca terraces, cloud forest and the trail to Machu Picchu." },
  { id: 7, code: "MLE", name: "Maldives", country: "Maldives", category: "Beach",
    seed: "meridian-maldives", rating: 5.0, fromPrice: 2100,
    blurb: "Overwater villas suspended above a quiet turquoise lagoon." },
  { id: 8, code: "KEF", name: "Iceland", country: "Iceland", category: "Nature",
    seed: "meridian-iceland", rating: 4.8, fromPrice: 1340,
    blurb: "Glacier lagoons, basalt coastline and the aurora overhead." },
];

export function destById(id) {
  return DESTINATIONS.find((d) => d.id === Number(id));
}

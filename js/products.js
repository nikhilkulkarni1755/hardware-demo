// The product catalog. Prices are in cents.
const PRODUCTS = [
  { id: "claw-hammer", name: "Claw hammer, 16 oz", category: "Hand tools", price: 1899, featured: true },
  { id: "screwdriver-set", name: "Screwdriver set, 10 piece", category: "Hand tools", price: 2499 },
  { id: "tape-measure", name: "Tape measure, 25 ft", category: "Hand tools", price: 1299, featured: true },
  { id: "cordless-drill", name: "Cordless drill, 18V", category: "Power tools", price: 9900, featured: true },
  { id: "circular-saw", name: "Circular saw, 7-1/4 in", category: "Power tools", price: 12900 },
  { id: "orbital-sander", name: "Orbital sander, 5 in", category: "Power tools", price: 5900 },
  { id: "deck-screws", name: "Deck screws, 1 lb box", category: "Fasteners", price: 999 },
  { id: "wall-anchors", name: "Wall anchors, 50 pack", category: "Fasteners", price: 749 },
  { id: "interior-paint", name: "Interior paint, 1 gal", category: "Paint", price: 3499 },
  { id: "brush-set", name: "Paint brush set, 5 piece", category: "Paint", price: 1499 },
  { id: "fertilizer", name: "Fertilizer", category: "Garden", price: 798 },
];

function formatPrice(cents) {
  return "$" + (cents / 100).toFixed(2);
}

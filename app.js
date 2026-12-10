// Shared helpers used by index.html and product.html
const PLACEHOLDER = "data:image/svg+xml;utf8," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600"><rect width="600" height="600" fill="#e4ebe9"/><text x="300" y="310" font-family="sans-serif" font-size="28" fill="#5b7572" text-anchor="middle">Photo coming soon</text></svg>');

async function loadData() {
  const res = await fetch("products.json", { cache: "no-store" });
  if (!res.ok) throw new Error("Could not load products.json");
  return res.json();
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function money(shop, n) { return shop.currency + Number(n).toLocaleString("en-IN"); }

function fixBrokenImages(root) {
  root.querySelectorAll("img").forEach(img => {
    img.addEventListener("error", () => { img.onerror = null; img.src = PLACEHOLDER; });
  });
}

// Shows the logo (if set in products.json) next to the shop name
function renderBrand(shop, el) {
  el.innerHTML = (shop.logo ? `<img class="logo" src="${esc(shop.logo)}" alt="">` : "") + `<span>${esc(shop.name)}</span>`;
  const img = el.querySelector("img");
  if (img) img.onerror = () => img.remove();
}

const products = [
  {
    name: "MacBook Pro 14” M3",
    brand: "Apple",
    category: "Creator",
    tag: "Creator pick",
    specs: ["Apple M3 Pro", "18GB RAM", "512GB SSD"],
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1100&q=85",
  },
  {
    name: "Dell XPS 15 OLED",
    brand: "Dell",
    category: "Creator",
    tag: "Premium",
    specs: ["Intel Core i7", "16GB RAM", "1TB SSD"],
    image:
      "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=1100&q=85",
  },
  {
    name: "HP Spectre x360",
    brand: "HP",
    category: "2-in-1",
    tag: "Flexible",
    specs: ["Intel Core Ultra 7", "16GB RAM", "1TB SSD"],
    image:
      "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=1100&q=85",
  },
  {
    name: "Lenovo ThinkPad X1",
    brand: "Lenovo",
    category: "Business",
    tag: "Business",
    specs: ["Intel Core i7", "16GB RAM", "512GB SSD"],
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1100&q=85",
  },
  {
    name: "ASUS ROG Zephyrus",
    brand: "ASUS",
    category: "Gaming",
    tag: "Performance",
    specs: ["Ryzen 9", "RTX 4070", "1TB SSD"],
    image:
      "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=1100&q=85",
  },
  {
    name: "MacBook Air 15” M3",
    brand: "Apple",
    category: "Everyday",
    tag: "Lightweight",
    specs: ["Apple M3", "16GB RAM", "512GB SSD"],
    image:
      "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=1100&q=85",
  },
  {
    name: "Dell Latitude 5420",
    brand: "Dell",
    category: "Student",
    tag: "Great value",
    specs: ["Intel Core i5", "8GB RAM", "256GB SSD"],
    image:
      "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=1100&q=85",
  },
  {
    name: "Acer Nitro 5",
    brand: "Acer",
    category: "Gaming",
    tag: "Gaming",
    specs: ["Intel Core i7", "16GB RAM", "Dedicated GPU"],
    image:
      "https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=1100&q=85",
  },
];

const whatsappLink = (product) => {
  const message = `Hello John, I’m interested in the ${product.name} (${product.specs.join(", ")}). Please send the current price, condition, and availability.`;
  return `https://wa.me/2348154723475?text=${encodeURIComponent(message)}`;
};

const productCard = (product) => `
  <article class="product" data-category="${product.category}">
    <div class="product-image">
      <span class="tag">${product.tag}</span>
      <img src="${product.image}" alt="${product.name}" loading="lazy">
    </div>
    <div class="product-body">
      <small>${product.brand} · ${product.category}</small>
      <h3>${product.name}</h3>
      <div class="specs">${product.specs.map((spec) => `<span>${spec}</span>`).join("")}</div>
      <div class="price-row">
        <div><small>AVAILABILITY</small><b>Request current quote</b></div>
        <a aria-label="Ask about ${product.name}" href="${whatsappLink(product)}" target="_blank" rel="noopener">↗</a>
      </div>
    </div>
  </article>
`;

const featuredProducts = document.querySelector("#featuredProducts");
if (featuredProducts) {
  featuredProducts.innerHTML = products.slice(0, 4).map(productCard).join("");
}

const catalogProducts = document.querySelector("#catalogProducts");
const catalogCount = document.querySelector("#catalogCount");
const emptyState = document.querySelector("#emptyState");
const productSearch = document.querySelector("#productSearch");
const filterButtons = document.querySelectorAll("[data-filter]");
let activeFilter = "All";

const renderCatalog = () => {
  if (!catalogProducts) return;
  const query = productSearch.value.trim().toLowerCase();
  const filtered = products.filter((product) => {
    const searchable = [
      product.name,
      product.brand,
      product.category,
      ...product.specs,
    ]
      .join(" ")
      .toLowerCase();
    return (
      (activeFilter === "All" || product.category === activeFilter) &&
      (!query || searchable.includes(query))
    );
  });

  catalogProducts.innerHTML = filtered.map(productCard).join("");
  catalogCount.textContent = `${filtered.length} ${filtered.length === 1 ? "option" : "options"} found`;
  emptyState.hidden = filtered.length !== 0;
};

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    renderCatalog();
  });
});

productSearch?.addEventListener("input", renderCatalog);
renderCatalog();

const menuButton = document.querySelector("#menuButton");
const navLinks = document.querySelector("#navLinks");
menuButton?.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  menuButton.textContent = navLinks.classList.contains("open") ? "×" : "☰";
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.textContent = "☰";
  });
});

const photo = id => `https://images.unsplash.com/photo-${id}?w=600&q=75`;

const phones = [
  { id: 1, name: "iPhone 16 Pro", brand: "Apple", price: 999, tag: "new", year: 2024, pop: 12, specs: "6.3\" · 48 MP · 128 GB", img: "1727093493838-5a5f2da03b65" },
  { id: 2, name: "Galaxy S25 Ultra", brand: "Samsung", price: 1199, tag: "new", year: 2025, pop: 11, specs: "6.9\" · 200 MP · 256 GB", img: "1738830251513-a7bfef4b53c6" },
  { id: 3, name: "Pixel 9 Pro XL", brand: "Google", price: 949, old: 1099, tag: "sale", year: 2024, pop: 9, specs: "6.8\" · 50 MP · 128 GB", img: "1724322535079-11b08f7f5c88" },
  { id: 4, name: "iPhone 15 Pro", brand: "Apple", price: 849, old: 949, tag: "sale", year: 2023, pop: 10, specs: "6.1\" · 48 MP · 128 GB", img: "1773414422103-7aa2623de1fa" },
  { id: 5, name: "iPhone 16", brand: "Apple", price: 799, tag: "new", year: 2024, pop: 8, specs: "6.1\" · 48 MP · 128 GB", img: "1781120199763-b54062c1270d" },
  { id: 6, name: "Poco F8 Pro", brand: "Xiaomi", price: 549, tag: "new", year: 2025, pop: 7, specs: "6.6\" · 50 MP · 256 GB", img: "1764155072109-186c56ce3891" },
  { id: 7, name: "Pixel 9 Pro", brand: "Google", price: 899, year: 2024, pop: 6, specs: "6.3\" · 50 MP · 128 GB", img: "1746819677103-617903811de4" },
  { id: 8, name: "Pixel 9 Pro Rose", brand: "Google", price: 899, year: 2024, pop: 5, specs: "6.3\" · 50 MP · 256 GB", img: "1749953680449-1cc7c85c7946" },
  { id: 9, name: "iPhone 13 Pro Max", brand: "Apple", price: 589, tag: "used", year: 2021, pop: 4, specs: "6.7\" · 12 MP · 256 GB", img: "1650522196021-72f4e0c62846" },
  { id: 10, name: "Pixel 8", brand: "Google", price: 449, old: 549, tag: "sale", year: 2023, pop: 3, specs: "6.2\" · 50 MP · 128 GB", img: "1711027466888-4b09fb9e994f" },
  { id: 11, name: "Pixel 6", brand: "Google", price: 249, tag: "used", year: 2021, pop: 2, specs: "6.4\" · 50 MP · 128 GB", img: "1655435051615-9825c36c8d73" },
  { id: 12, name: "iPhone 7 Plus", brand: "Apple", price: 139, tag: "used", year: 2016, pop: 1, specs: "5.5\" · 12 MP · 32 GB", img: "1519326882834-04c334752f58" }
];

const tagNames = { new: "New", sale: "Sale", used: "Refurbished" };

const $ = id => document.getElementById(id);
const money = n => "$" + n.toLocaleString("en-US");

let cart = JSON.parse(localStorage.getItem("novaCart")) || [];
let liked = JSON.parse(localStorage.getItem("novaLiked")) || [];
let filter = { brand: "all", sort: "popular", word: "" };
let featured = { color: "Natural", extra: 0, months: 1 };
let trade = { value: 420, rate: 0.8 };

const save = () => {
  localStorage.setItem("novaCart", JSON.stringify(cart));
  localStorage.setItem("novaLiked", JSON.stringify(liked));
};

function renderPhones() {
  let list = phones.filter(p =>
    (filter.brand === "all" || p.brand === filter.brand) &&
    p.name.toLowerCase().includes(filter.word)
  );
  if (filter.sort === "popular") list.sort((a, b) => b.pop - a.pop);
  if (filter.sort === "low") list.sort((a, b) => a.price - b.price);
  if (filter.sort === "high") list.sort((a, b) => b.price - a.price);
  if (filter.sort === "new") list.sort((a, b) => b.year - a.year);

  $("phoneGrid").innerHTML = list.map((p, i) => `
    <article class="phone" style="animation-delay:${i * 0.05}s">
      <div class="phone-img">
        <img src="${photo(p.img)}" alt="${p.name}" loading="lazy">
        ${p.tag ? `<span class="tag ${p.tag}">${tagNames[p.tag]}</span>` : ""}
        <button class="like ${liked.includes(p.id) ? "on" : ""}" data-like="${p.id}" aria-label="Like">
          <svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg>
        </button>
      </div>
      <div class="phone-body">
        <small>${p.brand}</small>
        <h3>${p.name}</h3>
        <p class="specs">${p.specs}</p>
        <div class="phone-foot">
          <div class="price"><b>${money(p.price)}</b>${p.old ? `<s>${money(p.old)}</s>` : ""}</div>
          <button class="add-btn" data-add="${p.id}"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>Add</button>
        </div>
      </div>
    </article>`).join("");
  $("emptyState").hidden = list.length > 0;
  $("likedCount").textContent = liked.length;
}

function renderCart() {
  const count = cart.reduce((s, i) => s + i.qty, 0);
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  $("cartCount").textContent = count;
  $("cartTotal").textContent = money(total);
  $("freeFill").style.width = Math.min(total / 500 * 100, 100) + "%";
  $("freeText").textContent = total >= 500 ? "You get a free case" : `Add ${money(500 - total)} more for a free case`;

  $("cartList").innerHTML = cart.length ? cart.map((item, i) => `
    <li>
      <img src="${photo(item.img)}" alt="${item.name}">
      <div class="info">${item.name}<span>${item.note} · ${money(item.price)}</span></div>
      <div class="qty"><button data-qty="${i}" data-step="-1">−</button>${item.qty}<button data-qty="${i}" data-step="1">+</button></div>
    </li>`).join("") : `<li class="cart-empty">Your cart is empty.</li>`;
}

function addToCart(item) {
  const same = cart.find(c => c.name === item.name && c.note === item.note);
  same ? same.qty++ : cart.push({ ...item, qty: 1 });
  save();
  renderCart();
  $("cartOpen").classList.remove("bump");
  void $("cartOpen").offsetWidth;
  $("cartOpen").classList.add("bump");
  showToast(`${item.name} added to cart`);
}

function renderFeatured() {
  const price = 999 + featured.extra;
  const el = $("featuredPrice");
  el.textContent = featured.months === 1 ? money(price) : money(Math.ceil(price / featured.months)) + "/mo";
  $("monthly").textContent = featured.months === 1 ? "one payment" : `${featured.months} months · 0% · total ${money(price)}`;
  el.classList.remove("flash");
  void el.offsetWidth;
  el.classList.add("flash");
}

function renderTrade() {
  $("tradeValue").textContent = money(Math.round(trade.value * trade.rate));
}

function pick(groupId, btn) {
  $(groupId).querySelectorAll("button").forEach(b => b.classList.toggle("active", b === btn));
}

function toggleCart(open) {
  $("drawer").classList.toggle("open", open);
  $("overlay").classList.toggle("show", open);
}

function showAlert(title, text, warn) {
  $("alertTitle").textContent = title;
  $("alertText").textContent = text;
  $("alert").classList.toggle("warn", !!warn);
  $("alert").classList.add("show");
}

let toastTimer;
function showToast(text) {
  $("toast").textContent = text;
  $("toast").classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("toast").classList.remove("show"), 2200);
}

function splitLetters(el, delay) {
  el.innerHTML = [...el.textContent].map((l, i) => {
    const tilt = (i % 2 ? 1 : -1) * (4 + (i % 3) * 3);
    return `<span style="--r:${tilt}deg;transition-delay:${delay + i * 0.07}s">${l === " " ? "&nbsp;" : l}</span>`;
  }).join("");
}

function countUp(el) {
  const target = Number(el.dataset.count);
  const decimals = Number(el.dataset.decimal || 0);
  const start = performance.now();
  const step = now => {
    const p = Math.min((now - start) / 1500, 1);
    const v = target * (1 - Math.pow(1 - p, 3));
    el.textContent = decimals ? v.toFixed(decimals) : Math.round(v).toLocaleString("en-US");
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

document.addEventListener("click", e => {
  const btn = e.target.closest("button");
  const box = e.target.closest(".select");
  document.querySelectorAll(".select.open").forEach(s => s !== box && s.classList.remove("open"));
  if (!btn) return;

  if (btn.classList.contains("select-btn")) return box.classList.toggle("open");
  if (box && box.classList.contains("open")) {
    box.classList.remove("open");
    box.querySelector(".select-btn span").textContent = btn.textContent;
  }

  if (btn.dataset.sort) {
    filter.sort = btn.dataset.sort;
    renderPhones();
  }

  if (btn.dataset.model) {
    trade.value = Number(btn.dataset.model);
    renderTrade();
  }

  if (btn.dataset.add) {
    const p = phones.find(x => x.id === Number(btn.dataset.add));
    addToCart({ name: p.name, img: p.img, price: p.price, note: p.specs.split(" · ")[2] });
  }

  if (btn.dataset.like) {
    const id = Number(btn.dataset.like);
    liked = liked.includes(id) ? liked.filter(x => x !== id) : [...liked, id];
    btn.classList.toggle("on");
    $("likedCount").textContent = liked.length;
    save();
  }

  if (btn.dataset.qty) {
    const item = cart[Number(btn.dataset.qty)];
    item.qty += Number(btn.dataset.step);
    if (item.qty < 1) cart.splice(Number(btn.dataset.qty), 1);
    save();
    renderCart();
  }
});

$("chips").addEventListener("click", e => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  pick("chips", chip);
  filter.brand = chip.dataset.brand;
  renderPhones();
});

$("searchInput").addEventListener("input", e => {
  filter.word = e.target.value.trim().toLowerCase();
  renderPhones();
});

$("colors").addEventListener("click", e => {
  const btn = e.target.closest("button");
  if (!btn) return;
  pick("colors", btn);
  featured.color = btn.dataset.color;
  $("colorName").textContent = featured.color;
});

$("storage").addEventListener("click", e => {
  const btn = e.target.closest("button");
  if (!btn) return;
  pick("storage", btn);
  featured.extra = Number(btn.dataset.extra);
  renderFeatured();
});

$("months").addEventListener("click", e => {
  const btn = e.target.closest("button");
  if (!btn) return;
  pick("months", btn);
  featured.months = Number(btn.dataset.months);
  renderFeatured();
});

$("featuredAdd").addEventListener("click", () => {
  const size = $("storage").querySelector(".active").textContent;
  addToCart({ name: "iPhone 16 Pro", img: "1727093493838-5a5f2da03b65", price: 999 + featured.extra, note: `${featured.color} · ${size}` });
});

$("condition").addEventListener("click", e => {
  const btn = e.target.closest("button");
  if (!btn) return;
  pick("condition", btn);
  trade.rate = Number(btn.dataset.rate);
  renderTrade();
});

$("tradeBtn").addEventListener("click", () => {
  const model = $("modelBox").querySelector(".select-btn span").textContent;
  showAlert("Check booked", `Bring your ${model} to our store. We will check it in 10 minutes and give you up to ${$("tradeValue").textContent}.`);
});

$("likedBtn").addEventListener("click", () => {
  if (!liked.length) return showAlert("Nothing liked yet", "Tap the heart on a phone to save it here.", true);
  const names = phones.filter(p => liked.includes(p.id)).map(p => p.name).join(", ");
  showAlert("Your liked phones", names);
});

$("checkout").addEventListener("click", () => {
  if (!cart.length) return showAlert("Cart is empty", "Add a phone first.", true);
  const total = $("cartTotal").textContent;
  cart = [];
  save();
  renderCart();
  toggleCart(false);
  showAlert("Order placed", `Thank you! We will call you in 5 minutes to confirm your order of ${total}.`);
});

$("newsForm").addEventListener("submit", e => {
  e.preventDefault();
  const email = $("newsEmail").value.trim();
  if (!/^\S+@\S+\.\S+$/.test(email)) return showAlert("Wrong email", "Please write a correct email address.", true);
  showAlert("You are in", "New arrivals and deals will come to your inbox every Monday.");
  e.target.reset();
});

$("cartOpen").addEventListener("click", () => toggleCart(true));
$("cartClose").addEventListener("click", () => toggleCart(false));
$("overlay").addEventListener("click", () => toggleCart(false));
$("alertOk").addEventListener("click", () => $("alert").classList.remove("show"));

document.querySelectorAll(".nav a").forEach(a => a.addEventListener("click", () => $("navToggle").checked = false));

window.addEventListener("scroll", () => $("header").classList.toggle("scrolled", scrollY > innerHeight * 0.8));

const observer = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add("visible");
    en.target.querySelectorAll("[data-count]").forEach(countUp);
    observer.unobserve(en.target);
  });
}, { threshold: 0.2 });

splitLetters($("heroWord"), 0.2);
splitLetters($("lineOne"), 0);
splitLetters($("lineTwo"), 0.3);
document.querySelectorAll(".reveal, .reveal-pop, .brutal-line").forEach(el => observer.observe(el));

renderPhones();
renderCart();
renderFeatured();
renderTrade();

let loaded = 0;
const loadTimer = setInterval(() => {
  loaded = Math.min(loaded + Math.ceil(Math.random() * 12), 100);
  $("loadCount").textContent = loaded;
  $("loadBar").style.width = loaded + "%";
  if (loaded === 100) {
    clearInterval(loadTimer);
    setTimeout(() => document.body.classList.replace("is-loading", "is-ready"), 300);
  }
}, 90);

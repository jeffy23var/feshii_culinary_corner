/* =========================================================
   Feshii Culinary Corner — menu, cart & WhatsApp ordering
   ---------------------------------------------------------
   EDIT HERE: shop details, products, sizes and prices.
   Leave price as null to show "Price on WhatsApp".
   Example price: price: { "½ kg": 450, "1 kg": 850 }
   ========================================================= */

const SHOP = {
  name: "Feshii Culinary Corner",
  tagline: "Homemade cakes, cookies & chocolates",
  whatsapp: "919752490044",            // country code + number, digits only
  phoneDisplay: "+91 97524 90044",
  address: "Kalpakriti Parisar, Ashish Nagar West, Awadh Puri, BMC Ward No. 61, Pragati Nagar, Risali, Durg, Chhattisgarh 490006",
  currency: "₹",
};
SHOP.mapsUrl = "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent("Kalpakriti Parisar, Ashish Nagar West, Risali, Durg, Chhattisgarh 490006");

const CAKE = ["½ kg", "1 kg", "1½ kg", "2 kg"];
const LOAF = ["1 loaf", "2 loaves"];
const BOX  = ["Box of 6", "Box of 12", "Box of 24"];

const PRODUCTS = [
  // ---- Christmas specials
  { id: "classic-plum", name: "Classic Christmas Plum Cake", cat: "Christmas Specials", img: "classic-christmas-plum-cake.jpg", sizes: CAKE, price: null, badge: "Bestseller",
    desc: "Dark, moist and spiced, packed with soaked dry fruits. The cake that smells like Christmas morning." },
  { id: "pistachio-plum", name: "Pistachio Plum Cake", cat: "Christmas Specials", img: "pistachio-plum-cake.jpg", sizes: CAKE, price: null,
    desc: "A tall, rich plum cake crowned with pistachios and tied with festive string. Lovely for gifting." },
  { id: "fruit-nut", name: "Fruit & Nut Cake", cat: "Christmas Specials", img: "fruit-and-nut-cake.jpg", sizes: CAKE, price: null,
    desc: "Buttery round cake loaded with raisins and chopped nuts, baked golden." },
  { id: "almond-tutti", name: "Almond Tutti-Frutti Loaf", cat: "Christmas Specials", img: "almond-tutti-frutti-loaf.jpg", sizes: LOAF, price: null,
    desc: "Soft loaf studded with tutti-frutti and topped with toasted almond flakes." },
  { id: "walnut-raisin", name: "Walnut Raisin Cake", cat: "Christmas Specials", img: "walnut-raisin-cake.jpg", sizes: CAKE, price: null,
    desc: "Wholesome, nutty and not too sweet — chopped walnuts all the way through." },

  // ---- Celebration cakes
  { id: "black-forest", name: "Black Forest Cake", cat: "Celebration Cakes", img: "black-forest-cake.jpg", sizes: CAKE, price: null, badge: "Most loved",
    desc: "Chocolate sponge, whipped cream, chocolate shavings and bright cherries." },
  { id: "choc-truffle", name: "Chocolate Truffle Cake", cat: "Celebration Cakes", img: "chocolate-truffle-cake.jpg", sizes: CAKE, price: null,
    desc: "Smooth chocolate ganache finished with cream rosettes and golden pearls." },
  { id: "basketweave", name: "Chocolate Basketweave Cake", cat: "Celebration Cakes", img: "chocolate-basketweave-cake.jpg", sizes: CAKE, price: null,
    desc: "Hand-piped basketweave chocolate frosting with pearl and gold details." },
  { id: "cookie-celebration", name: "Chocolate Cookie Cake", cat: "Celebration Cakes", img: "chocolate-cookie-celebration-cake.jpg", sizes: CAKE, price: null,
    desc: "Chocolate frosted cake ringed with chocolate cookies and sprinkles." },
  { id: "cherry-vanilla", name: "Cherry Vanilla Pastry", cat: "Celebration Cakes", img: "cherry-vanilla-pastry.jpg", sizes: ["Pack of 2", "Pack of 4", "Pack of 6"], price: null,
    desc: "Light vanilla layers with pink cream and a cherry on top." },
  { id: "strawberry-squares", name: "Strawberry Cream Squares", cat: "Celebration Cakes", img: "strawberry-cream-squares.jpg", sizes: ["Tray of 12", "Tray of 20"], price: null,
    desc: "Soft sponge squares with glossy strawberry topping and a swirl of cream." },

  // ---- Tea cakes & loaves
  { id: "orange-tea", name: "Orange Tea Cake", cat: "Tea Cakes & Loaves", img: "orange-tea-cake.jpg", sizes: CAKE, price: null,
    desc: "Zesty, fluffy tea cake topped with real orange slices." },
  { id: "cashew-loaf", name: "Cashew Tea Loaf", cat: "Tea Cakes & Loaves", img: "cashew-tea-loaf.jpg", sizes: LOAF, price: null,
    desc: "Golden butter loaf with whole cashews on top. Perfect with evening chai." },
  { id: "cashew-butter", name: "Cashew Butter Loaf", cat: "Tea Cakes & Loaves", img: "cashew-butter-loaf.jpg", sizes: LOAF, price: null,
    desc: "Baked in a paper mould — easy to gift, easier to finish." },
  { id: "banana-bread", name: "Choco-Chip Banana Bread", cat: "Tea Cakes & Loaves", img: "choco-chip-banana-bread.jpg", sizes: LOAF, price: null,
    desc: "Ripe bananas, chocolate chips and a soft crumb. Sliced fresh." },
  { id: "date-walnut", name: "Date & Walnut Loaf", cat: "Tea Cakes & Loaves", img: "date-walnut-loaf.jpg", sizes: LOAF, price: null,
    desc: "Deep, caramelly date loaf with walnuts and a hint of spice." },
  { id: "choc-pistachio-tin", name: "Chocolate Pistachio Tin Cake", cat: "Tea Cakes & Loaves", img: "chocolate-pistachio-tin-cake.jpg", sizes: ["Small tin", "Large tin"], price: null,
    desc: "Fudgy chocolate cake baked in a tin, sprinkled with pistachio." },

  // ---- Chocolates
  { id: "swirl-choc", name: "Swirl Chocolate Squares", cat: "Homemade Chocolates", img: "swirl-chocolate-squares.jpg", sizes: BOX, price: null,
    desc: "Glossy milk chocolate squares with a hand-swirled top." },
  { id: "foil-choc", name: "Festive Foil Chocolates", cat: "Homemade Chocolates", img: "festive-foil-chocolates.jpg", sizes: BOX, price: null, badge: "Gift pick",
    desc: "Assorted filled chocolates wrapped in shiny foil — a ready-made Christmas gift." },
  { id: "dark-bites", name: "Dark Chocolate Bites", cat: "Homemade Chocolates", img: "dark-chocolate-bites.jpg", sizes: BOX, price: null,
    desc: "Rich dark chocolate squares for the grown-ups (and the brave)." },
];

/* ---------------------------------------------------------
   Nothing below needs editing.
   --------------------------------------------------------- */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const waLink = (text) => `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(text)}`;
  const priceOf = (p, size) => (p.price && p.price[size] != null ? p.price[size] : null);
  const money = (n) => SHOP.currency + Number(n).toLocaleString("en-IN");

  const WA_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18"><path fill="currentColor" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91A9.86 9.86 0 0 0 12.04 2Zm5.8 14.03c-.24.68-1.42 1.3-1.95 1.34-.5.05-.97.23-3.27-.68-2.77-1.09-4.52-3.93-4.66-4.11-.13-.18-1.1-1.47-1.1-2.81 0-1.33.7-1.99.95-2.26.24-.27.53-.34.71-.34h.51c.16 0 .38-.06.6.46.24.55.79 1.89.86 2.03.07.14.11.3.02.48-.09.18-.14.3-.27.46-.14.16-.29.36-.41.48-.14.14-.28.29-.12.56.16.27.71 1.17 1.52 1.9 1.05.93 1.93 1.22 2.2 1.36.27.14.43.11.59-.07.16-.18.68-.79.86-1.07.18-.27.36-.23.6-.14.25.09 1.57.74 1.84.88.27.14.45.2.52.32.07.11.07.66-.17 1.34Z"/></svg>';

  // ----- storage (safe)
  const store = {
    get() { try { return JSON.parse(localStorage.getItem("feshii-cart") || "[]"); } catch (e) { return []; } },
    set(v) { try { localStorage.setItem("feshii-cart", JSON.stringify(v)); } catch (e) {} },
  };
  let cart = store.get();

  // ----- fill shop details anywhere on the page
  function fillDetails() {
    $$("[data-shop]").forEach((el) => {
      const k = el.dataset.shop;
      if (k === "phone") el.textContent = SHOP.phoneDisplay;
      else if (k === "address") el.textContent = SHOP.address;
      else if (k === "name") el.textContent = SHOP.name;
      else if (k === "year") el.textContent = new Date().getFullYear();
    });
    $$("[data-wa]").forEach((el) => {
      el.href = waLink(el.dataset.wa || `Hello ${SHOP.name}! I'd like to place an order.`);
      el.target = "_blank"; el.rel = "noopener";
    });
    $$("[data-maps]").forEach((el) => { el.href = SHOP.mapsUrl; el.target = "_blank"; el.rel = "noopener"; });
    $$("[data-tel]").forEach((el) => { el.href = "tel:+" + SHOP.whatsapp; });
  }

  // ----- menu
  function renderMenu() {
    const grid = $("#menu-grid");
    if (!grid) return;
    const imgBase = grid.dataset.img || "images/";
    const cats = [...new Set(PRODUCTS.map((p) => p.cat))];
    const filters = $("#menu-filters");
    if (filters) {
      filters.innerHTML = ["All", ...cats].map((c, i) =>
        `<button type="button" class="filter${i === 0 ? " is-active" : ""}" data-filter="${esc(c)}">${esc(c)}</button>`).join("");
      filters.addEventListener("click", (e) => {
        const b = e.target.closest(".filter"); if (!b) return;
        $$(".filter", filters).forEach((x) => x.classList.toggle("is-active", x === b));
        const f = b.dataset.filter;
        $$(".card", grid).forEach((c) => { c.hidden = !(f === "All" || c.dataset.cat === f); });
      });
    }
    grid.innerHTML = PRODUCTS.map((p, i) => {
      const first = p.sizes[0];
      const pr = priceOf(p, first);
      return `
      <article class="card" data-cat="${esc(p.cat)}" data-id="${p.id}" data-n="${i + 1}" style="--i:${i}">
        <div class="card-media">
          <img src="${imgBase}${p.img}" alt="${esc(p.name)}" loading="lazy" width="900" height="900">
          ${p.badge ? `<span class="card-badge">${esc(p.badge)}</span>` : ""}
        </div>
        <div class="card-body">
          <span class="card-cat">${esc(p.cat)}</span>
          <h3 class="card-title">${esc(p.name)}</h3>
          <p class="card-desc">${esc(p.desc)}</p>
          <div class="card-price" data-price>${pr != null ? money(pr) : "Price on WhatsApp"}</div>
          <div class="card-actions">
            <label class="sr-only" for="size-${p.id}">Size</label>
            <select id="size-${p.id}" class="card-size">${p.sizes.map((s) => `<option>${esc(s)}</option>`).join("")}</select>
            <button type="button" class="btn-add">Add to order</button>
          </div>
          <a class="card-ask" href="${waLink(`Hi! I'd like to know more about the ${p.name}.`)}" target="_blank" rel="noopener">${WA_SVG}<span>Ask about this</span></a>
        </div>
      </article>`;
    }).join("");

    grid.addEventListener("change", (e) => {
      if (!e.target.matches(".card-size")) return;
      const card = e.target.closest(".card");
      const p = PRODUCTS.find((x) => x.id === card.dataset.id);
      const pr = priceOf(p, e.target.value);
      $("[data-price]", card).textContent = pr != null ? money(pr) : "Price on WhatsApp";
    });
    grid.addEventListener("click", (e) => {
      const b = e.target.closest(".btn-add"); if (!b) return;
      const card = b.closest(".card");
      add(card.dataset.id, $(".card-size", card).value);
      b.classList.add("is-added"); b.textContent = "Added ✓";
      setTimeout(() => { b.classList.remove("is-added"); b.textContent = "Add to order"; }, 1400);
    });
  }

  // ----- cart
  function add(id, size) {
    const line = cart.find((l) => l.id === id && l.size === size);
    if (line) line.qty++; else cart.push({ id, size, qty: 1 });
    save(); const p = PRODUCTS.find((x) => x.id === id);
    toast(`${p.name} (${size}) added`);
  }
  function save() { store.set(cart); renderCart(); }

  function buildDrawer() {
    const d = document.createElement("div");
    d.innerHTML = `
    <button type="button" class="cart-fab" aria-label="Open your order">
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M7 4h-2l-1 2h2l3.6 7.59-1.35 2.44A2 2 0 0 0 10 19h10v-2H10l1.1-2h7.45a2 2 0 0 0 1.75-1.03L23 8H6.21l-.94-2H7V4Zm3 16a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z"/></svg>
      <span class="cart-fab-label">Your order</span><span class="cart-count">0</span>
    </button>
    <div class="drawer-backdrop" hidden></div>
    <aside class="drawer" aria-label="Your order" aria-hidden="true">
      <header class="drawer-head">
        <h2>Your order</h2>
        <button type="button" class="drawer-close" aria-label="Close">×</button>
      </header>
      <div class="drawer-scroll">
        <ul class="cart-lines"></ul>
        <p class="cart-empty">Your basket is empty — pick something sweet from the menu.</p>
        <div class="cart-total" hidden></div>
        <form class="order-form" novalidate>
          <h3>Delivery details</h3>
          <label>Your name<input name="name" required autocomplete="name" placeholder="e.g. Priya Sharma"></label>
          <label>Needed on<input name="date" type="date" required></label>
          <fieldset class="seg">
            <legend>How would you like it?</legend>
            <label><input type="radio" name="mode" value="Pickup" checked><span>I'll pick up</span></label>
            <label><input type="radio" name="mode" value="Home delivery"><span>Home delivery</span></label>
          </fieldset>
          <label class="addr-field" hidden>Delivery address<textarea name="address" rows="2" placeholder="House no., street, area"></textarea></label>
          <label><span>Message on cake <small>(optional)</small></span><input name="cakeMsg" placeholder="Merry Christmas, Rohan!"></label>
          <label><span>Notes <small>(optional)</small></span><textarea name="notes" rows="2" placeholder="Less sugar, eggless, time to collect…"></textarea></label>
          <p class="form-error" role="alert" hidden></p>
          <button type="submit" class="btn-wa">${WA_SVG}<span>Send order on WhatsApp</span></button>
          <p class="form-hint">This opens WhatsApp with your order typed out. We'll confirm price, availability and timing in chat.</p>
        </form>
      </div>
    </aside>
    <div class="toast" role="status" aria-live="polite"></div>`;
    document.body.append(...d.children);

    const drawer = $(".drawer"), back = $(".drawer-backdrop");
    const open = () => { drawer.classList.add("is-open"); drawer.setAttribute("aria-hidden", "false"); back.hidden = false; document.body.classList.add("no-scroll"); };
    const close = () => { drawer.classList.remove("is-open"); drawer.setAttribute("aria-hidden", "true"); back.hidden = true; document.body.classList.remove("no-scroll"); };
    $(".cart-fab").addEventListener("click", open);
    $$("[data-open-cart]").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); open(); }));
    $(".drawer-close").addEventListener("click", close);
    back.addEventListener("click", close);
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });

    $(".cart-lines").addEventListener("click", (e) => {
      const b = e.target.closest("button[data-act]"); if (!b) return;
      const i = +b.closest("li").dataset.i;
      if (b.dataset.act === "inc") cart[i].qty++;
      if (b.dataset.act === "dec") cart[i].qty--;
      if (b.dataset.act === "del" || cart[i].qty < 1) cart.splice(i, 1);
      save();
    });

    const form = $(".order-form");
    const dateIn = form.elements.date;
    const t = new Date(); t.setMinutes(t.getMinutes() - t.getTimezoneOffset());
    dateIn.min = t.toISOString().slice(0, 10);
    form.addEventListener("change", () => { $(".addr-field").hidden = form.elements.mode.value !== "Home delivery"; });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const f = Object.fromEntries(new FormData(form).entries());
      const err = $(".form-error");
      const problem = !cart.length ? "Add at least one item to your order."
        : !f.name.trim() ? "Please tell us your name."
        : !f.date ? "Please choose the date you need it."
        : f.mode === "Home delivery" && !f.address.trim() ? "Please add your delivery address." : "";
      if (problem) { err.textContent = problem; err.hidden = false; return; }
      err.hidden = true;
      const url = waLink(orderText(f));
      let link = $(".wa-fallback", form);
      if (!link) { link = document.createElement("a"); link.className = "wa-fallback"; link.target = "_blank"; link.rel = "noopener"; form.appendChild(link); }
      link.href = url; link.textContent = "WhatsApp didn't open? Tap here to send your order";
      try { window.open(url, "_blank", "noopener"); } catch (e) {}
    });
  }

  function orderText(f) {
    const nice = new Date(f.date + "T00:00").toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
    let total = 0, allPriced = true;
    const lines = cart.map((l, i) => {
      const p = PRODUCTS.find((x) => x.id === l.id); const pr = priceOf(p, l.size);
      if (pr == null) allPriced = false; else total += pr * l.qty;
      return `${i + 1}. ${p.name} — ${l.size} × ${l.qty}${pr != null ? ` (${money(pr * l.qty)})` : ""}`;
    });
    return [
      `🎄 *New order — ${SHOP.name}*`, "",
      ...lines, "",
      allPriced ? `*Total:* ${money(total)}` : (total ? `*Subtotal (priced items):* ${money(total)}` : ""),
      `*Name:* ${f.name.trim()}`,
      `*Needed on:* ${nice}`,
      `*Mode:* ${f.mode}`,
      f.mode === "Home delivery" ? `*Address:* ${f.address.trim()}` : "",
      f.cakeMsg && f.cakeMsg.trim() ? `*Message on cake:* ${f.cakeMsg.trim()}` : "",
      f.notes && f.notes.trim() ? `*Notes:* ${f.notes.trim()}` : "",
      "", "Please confirm availability and price. Thank you!",
    ].filter((x, i, a) => x !== "" || (a[i - 1] !== "" && i > 0)).join("\n");
  }

  function renderCart() {
    const ul = $(".cart-lines"); if (!ul) return;
    const n = cart.reduce((s, l) => s + l.qty, 0);
    $(".cart-count").textContent = n;
    $(".cart-fab").classList.toggle("has-items", n > 0);
    $(".cart-empty").hidden = n > 0;
    ul.innerHTML = cart.map((l, i) => {
      const p = PRODUCTS.find((x) => x.id === l.id); if (!p) return "";
      const pr = priceOf(p, l.size);
      const imgBase = ($("#menu-grid") && $("#menu-grid").dataset.img) || "images/";
      return `<li data-i="${i}">
        <img src="${imgBase}${p.img}" alt="" width="56" height="56">
        <div class="line-info"><strong>${esc(p.name)}</strong><span>${esc(l.size)}${pr != null ? " · " + money(pr * l.qty) : ""}</span></div>
        <div class="qty"><button type="button" data-act="dec" aria-label="Less">−</button><span>${l.qty}</span><button type="button" data-act="inc" aria-label="More">+</button></div>
        <button type="button" class="line-del" data-act="del" aria-label="Remove">×</button>
      </li>`;
    }).join("");
    let total = 0, any = false;
    cart.forEach((l) => { const p = PRODUCTS.find((x) => x.id === l.id); const pr = p && priceOf(p, l.size); if (pr != null) { total += pr * l.qty; any = true; } });
    const tEl = $(".cart-total"); tEl.hidden = !any; tEl.textContent = any ? `Estimated total: ${money(total)}` : "";
  }

  let toastTimer;
  function toast(msg) {
    const t = $(".toast"); t.textContent = msg; t.classList.add("is-on");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("is-on"), 1800);
  }

  // ----- gentle snowfall (body data-snow="true")
  function snow() {
    if (document.body.dataset.snow !== "true") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = document.createElement("canvas"); c.className = "snow"; c.setAttribute("aria-hidden", "true");
    document.body.appendChild(c);
    const ctx = c.getContext("2d"); let w, h, flakes;
    const color = getComputedStyle(document.body).getPropertyValue("--snow").trim() || "rgba(255,255,255,.85)";
    const resize = () => { w = c.width = innerWidth; h = c.height = innerHeight;
      flakes = Array.from({ length: Math.min(90, Math.floor(w / 14)) }, () => ({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 2.2 + .6, s: Math.random() * .6 + .25, d: Math.random() * 6.28 })); };
    resize(); addEventListener("resize", resize);
    (function tick() { ctx.clearRect(0, 0, w, h); ctx.fillStyle = color;
      for (const f of flakes) { f.y += f.s; f.d += .01; f.x += Math.sin(f.d) * .35;
        if (f.y > h) { f.y = -4; f.x = Math.random() * w; }
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.28); ctx.fill(); }
      requestAnimationFrame(tick); })();
  }


  // ----- Christmas decorations (switched on with <body data-*> attributes)
  function bauble(color, len, id) {
    return `<svg class="bauble" viewBox="0 0 60 ${len + 64}" aria-hidden="true">
      <defs><radialGradient id="bg${id}" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".18" stop-color="${color}"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>
      <radialGradient id="bc${id}" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="${color}"/><stop offset="1" stop-color="${color}"/></radialGradient></defs>
      <line x1="30" y1="0" x2="30" y2="${len}" stroke="#c9a24a" stroke-width="1.5"/>
      <rect x="23" y="${len - 2}" width="14" height="10" rx="2" fill="#d8b25a" stroke="#9c7a2c"/>
      <circle cx="30" cy="${len + 34}" r="26" fill="url(#bc${id})"/><circle cx="30" cy="${len + 34}" r="26" fill="url(#bg${id})"/>
      <path d="M8 ${len + 30} Q30 ${len + 40} 52 ${len + 30}" stroke="#fff" stroke-opacity=".55" stroke-width="2.5" fill="none" stroke-dasharray="2 5" stroke-linecap="round"/>
    </svg>`;
  }
  function decor() {
    const d = document.body.dataset;
    if (d.banner) {
      const b = document.createElement("div"); b.className = "xmas-banner";
      b.innerHTML = `🎄 Christmas orders are open! Please order 2–3 days ahead · <a href="${waLink("Hi! I'd like to place a Christmas order.")}" target="_blank" rel="noopener">WhatsApp ${SHOP.phoneDisplay}</a>`;
      document.body.prepend(b);
    }
    if (d.lights === "true") {
      const h = document.querySelector("header.topbar");
      if (h) { const l = document.createElement("div"); l.className = "xmas-lights"; l.setAttribute("aria-hidden", "true"); l.innerHTML = "<i></i>".repeat(30); h.appendChild(l); }
    }
    if (d.ornaments === "true") {
      const hero = document.querySelector(".hero");
      if (hero) {
        const w = document.createElement("div"); w.className = "baubles"; w.setAttribute("aria-hidden", "true");
        const spots = (d.ornamentSpots || "6,88,94").split(",").map(Number);
        const cols = ["#d62839", "#e3b23c", "#1f8a4c"]; const lens = [70, 120, 40];
        w.innerHTML = spots.map((x, i) => bauble(cols[i % 3], lens[i % 3], i)).join("");
        Array.from(w.children).forEach((el, i) => { el.style.left = spots[i] + "%"; if (i === 1) el.classList.add("hide-sm"); });
        hero.prepend(w);
      }
    }
    if (d.holly !== "false") document.body.classList.add("xmas-cards");
    if (d.drift) { const t = document.querySelector(d.drift); if (t) { t.style.position = t.style.position || "relative"; const dr = document.createElement("div"); dr.className = "snow-drift"; dr.setAttribute("aria-hidden", "true"); t.appendChild(dr); } }
  }

  // ----- reveal on scroll
  function reveal() {
    const els = $$(".reveal"); if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("is-in")); return; }
    const io = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } }), { threshold: .12 });
    els.forEach((e) => io.observe(e));
  }

  // ----- mobile nav
  function nav() {
    const t = $(".nav-toggle"), n = $(".nav-links"); if (!t || !n) return;
    t.addEventListener("click", () => { const o = n.classList.toggle("is-open"); t.setAttribute("aria-expanded", o); });
    $$("a", n).forEach((a) => a.addEventListener("click", () => n.classList.remove("is-open")));
  }

  document.addEventListener("DOMContentLoaded", () => {
    decor(); renderMenu(); buildDrawer(); renderCart(); fillDetails(); snow(); reveal(); nav();
  });
})();

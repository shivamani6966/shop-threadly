// Builds the header, footer and each page. <body data-page="shop"> picks which function runs.
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const param = (k) => new URLSearchParams(location.search).get(k);
const item = (id) => PRODUCTS.find((p) => p.id === id);
const pic = (n) => `images/${n}.jpg`;
const money = (n) => "₹" + Math.round(n).toLocaleString("en-IN");
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// Saved in the browser. "threadly." prefix: all my GitHub Pages sites share one storage.
const load = (k, d) => { try { return JSON.parse(localStorage.getItem("threadly." + k)) ?? d; } catch { return d; } };
const save = (k, v) => localStorage.setItem("threadly." + k, JSON.stringify(v));

const TYPES = [...new Set(PRODUCTS.map((p) => p.type))];
const NAV = [["index","Home"],["shop","Shop"],["collections","Collections"],["offers","Offers"],["lookbook","Lookbook"],["size-guide","Size guide"],["blog","Journal"],["about","About"],["contact","Contact"]];
const PHOTOS = [...PRODUCTS.map((p) => p.id), "store_0", "store_1", "store_2", "store_3"];

function layout(page) {
  document.body.insertAdjacentHTML("afterbegin", `
  <header class="top">
    <a class="logo" href="index.html">Threadly</a>
    <nav id="links">${NAV.map(([h, t]) => `<a href="${h}.html"${h === page ? ' class="on"' : ""}>${t}</a>`).join("")}</nav>
    <div class="tools"><a class="hide" href="wishlist.html">Wishlist</a><a href="bag.html">Bag <sup id="count"></sup></a>
      <button id="burger" aria-label="Open menu" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button></div>
  </header>`);
  document.body.insertAdjacentHTML("beforeend", `
  <footer>
    <div><h3>Threadly</h3><p>Everyday clothing, warm colours. A demo store.</p></div>
    <div><h4>Shop</h4>${TYPES.slice(0, 4).map((t) => `<a href="shop.html?type=${t}">${t}</a>`).join("")}</div>
    <div><h4>Help</h4><a href="size-guide.html">Size guide</a><a href="faq.html">FAQ</a><a href="orders.html">My orders</a><a href="contact.html">Contact</a></div>
    <div><h4>More</h4><a href="about.html">About</a><a href="reviews.html">Reviews</a><a href="blog.html">Journal</a></div>
    <small>Demo content. Photos: Unsplash.</small>
  </footer>
  <div class="bottom"><a href="index.html">Home</a><a href="shop.html">Shop</a><a href="collections.html">Looks</a><a href="wishlist.html">Saved</a><a href="bag.html">Bag</a></div>`);
  $("#burger").onclick = () => $("#burger").setAttribute("aria-expanded", $("#links").classList.toggle("open"));
  badge();
}
const badge = () => ($("#count").textContent = load("bag", []).reduce((n, x) => n + x.qty, 0) || "");

function like(id, button) {
  const list = load("wish", []), on = !list.includes(id);
  save("wish", on ? [...list, id] : list.filter((x) => x !== id));
  button.textContent = on ? "Saved" : "Save";
}
function addToBag(id, size, button) {
  const bag = load("bag", []), row = bag.find((x) => x.id === id && x.size === size);
  if (row) row.qty = Math.min(row.qty + 1, 10);
  else bag.push({ id, size, qty: 1 });
  save("bag", bag); badge();
  button.textContent = "Added to bag";
}

/* ---------- building blocks ---------- */
const tile = (href, img, tag, title, text, extra = "") => `<a class="card" href="${href}"><img src="${pic(img)}" alt="${title}" loading="lazy"><div><span class="tag">${tag}</span><h3>${title}</h3><p>${text}</p>${extra ? `<strong>${extra}</strong>` : ""}</div></a>`;
const productCard = (p) => tile(`product.html?id=${p.id}`, p.id, p.type, p.name, `${p.who} · rated ${p.rating}`, money(p.price));
const collectionCard = (c) => tile(`collection.html?id=${c.id}`, c.img, `${c.items.length} pieces`, c.name, c.text);
const postCard = (p) => tile(`post.html?id=${p.id}`, p.img, "Journal", p.title, p.text[0]);
const offerCard = (o) => `<a class="offer" href="offer.html?code=${o.code}"><b>${o.off}% off</b><span>${o.code}</span><p>${o.text}</p></a>`;
const review = ([n, w, s, t]) => `<blockquote><b>Rated ${s} / 5</b><p>"${t}"</p><cite>${esc(n)} · ${esc(w)}</cite></blockquote>`;
const grid = (html) => `<div class="grid">${html}</div>`;
const head = (title, href) => `<div class="head"><h2>${title}</h2>${href ? `<a href="${href}">See all</a>` : ""}</div>`;
const ticks = (list) => `<ul class="ticks">${list.map((p) => `<li>${p}</li>`).join("")}</ul>`;
const banner = (title, sub, img) => `<section class="banner" style="background-image:url('${pic(img)}')"><div><h1>${title}</h1><p>${sub}</p></div></section>`;
const show = (html) => ($("#app").innerHTML = html);
const listPage = (title, sub, img, html) => show(`${banner(title, sub, img)}<main>${html}</main>`);
const missing = () => listPage("Nothing here", "We could not find that page.", "store_3", `<a class="btn" href="index.html">Back home</a>`);
const empty = (text) => `<p>${text}</p><a class="btn" href="shop.html">Go to the shop</a>`;

// Bag totals, shared by the bag and checkout pages.
function totals() {
  const rows = load("bag", []).filter((x) => item(x.id));
  const sub = rows.reduce((n, x) => n + item(x.id).price * x.qty, 0);
  const offer = OFFERS.find((o) => o.code === load("code", "") && sub >= o.min);
  const cut = offer ? (sub * offer.off) / 100 : 0;
  const ship = !rows.length || sub - cut >= 1999 ? 0 : 99;
  return { rows, sub, offer, cut, ship, pay: sub - cut + ship };
}
const summary = (t) => `<p class="line"><span>Items</span><span>${money(t.sub)}</span></p>${t.offer ? `<p class="line"><span>${t.offer.code}</span><span>- ${money(t.cut)}</span></p>` : ""}<p class="line"><span>Delivery</span><span>${t.ship ? money(t.ship) : "Free"}</span></p><p class="line big"><span>Total</span><span>${money(t.pay)}</span></p>`;

/* ---------- pages ---------- */
const PAGES = {
  index() {
    show(`<section class="hero"><div>
        <span class="tag">New season (demo)</span>
        <h1>Warm colours,<br><em>easy</em> outfits</h1>
        <p>Shirts, dresses, jackets, denim, shoes and bags in one calm little store.</p>
        <p class="actions"><a class="btn" href="shop.html">Shop all</a><a class="btn light" href="lookbook.html">See the lookbook</a></p>
      </div><img src="${pic("store_2")}" alt="Shopper in a maroon coat"></section>
    <main>
      <div class="types">${TYPES.map((t) => `<a href="shop.html?type=${t}"><img src="${pic(PRODUCTS.find((p) => p.type === t).id)}" alt=""><span>${t}</span></a>`).join("")}</div>
      ${head("Top rated", "shop.html")}${grid([...PRODUCTS].sort((a, b) => b.rating - a.rating).slice(0, 8).map(productCard).join(""))}
      ${head("Collections", "collections.html")}${grid(COLLECTIONS.map(collectionCard).join(""))}
      ${head("Offers", "offers.html")}<div class="offers">${OFFERS.map(offerCard).join("")}</div>
      ${head("Under ₹1,500", "shop.html?sort=low")}${grid(PRODUCTS.filter((p) => p.price < 1500).map(productCard).join(""))}
      ${head("Customers say", "reviews.html")}${grid(REVIEWS.map(review).join(""))}
      ${head("From the journal", "blog.html")}${grid(POSTS.map(postCard).join(""))}
    </main>`);
  },
  shop() {
    listPage("Shop", "Search, filter and sort.", "store_0", `<input id="q" type="search" placeholder="Search clothes" aria-label="Search">
      <div class="chips">${["", ...TYPES].map((t) => `<button data-type="${t}">${t || "All"}</button>`).join("")}</div>
      <div class="controls"><select id="who" aria-label="For"><option value="">Everyone</option><option>Men</option><option>Women</option></select>
      <select id="sort" aria-label="Sort"><option value="rating">Top rated</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select><span id="total"></span></div><div id="list"></div>`);
    let type = TYPES.includes(param("type")) ? param("type") : "";
    if (param("sort") === "low") $("#sort").value = "low";
    const draw = () => {
      const q = $("#q").value.trim().toLowerCase(), who = $("#who").value, s = $("#sort").value;
      const list = PRODUCTS.filter((p) => (!type || p.type === type) && (!who || p.who === who || p.who === "Unisex") && p.name.toLowerCase().includes(q))
        .sort((a, b) => s === "low" ? a.price - b.price : s === "high" ? b.price - a.price : b.rating - a.rating);
      $$(".chips button").forEach((b) => b.classList.toggle("on", b.dataset.type === type));
      $("#total").textContent = `${list.length} items`;
      $("#list").innerHTML = list.length ? grid(list.map(productCard).join("")) : "<p>Nothing matches.</p>";
    };
    $$(".chips button").forEach((b) => (b.onclick = () => { type = b.dataset.type; draw(); }));
    $("#q").oninput = $("#who").onchange = $("#sort").onchange = draw;
    draw();
  },
  product() {
    const p = item(param("id"));
    if (!p) return missing();
    document.title = p.name + " | Threadly";
    const sizes = p.type === "Bags" ? ["One size"] : p.type === "Shoes" ? ["6", "7", "8", "9", "10"] : ["S", "M", "L", "XL"];
    show(`<main><p class="crumb"><a href="shop.html">Shop</a> / <a href="shop.html?type=${p.type}">${p.type}</a> / ${p.name}</p>
      <div class="split"><a href="photo.html?n=${PHOTOS.indexOf(p.id)}"><img class="round tall" src="${pic(p.id)}" alt="${p.name}"></a>
      <section><span class="tag">${p.who}</span><h1>${p.name}</h1><p class="price">${money(p.price)}</p><p>Rated ${p.rating} / 5 in this demo.</p>
        <h3>Size</h3><div class="chips" id="sizes">${sizes.map((s, i) => `<button class="${i === Math.min(1, sizes.length - 1) ? "on" : ""}">${s}</button>`).join("")}</div>
        <p class="actions"><button class="btn" id="add">Add to bag</button><button class="btn light" onclick="like('${p.id}', this)">${load("wish", []).includes(p.id) ? "Saved" : "Save"}</button><a class="btn brown" href="bag.html">View bag</a></p>
        ${ticks(ABOUT[p.type])}<a class="more" href="size-guide.html">Open the size guide</a></section></div>
      ${head("You may also like", "shop.html")}${grid(PRODUCTS.filter((x) => x.type === p.type && x !== p).map(productCard).join(""))}</main>`);
    $$("#sizes button").forEach((b) => (b.onclick = () => { $$("#sizes button").forEach((x) => x.classList.toggle("on", x === b)); $("#add").textContent = "Add to bag"; }));
    $("#add").onclick = () => addToBag(p.id, $("#sizes .on").textContent, $("#add"));
  },
  collections() { listPage("Collections", "Outfits put together for you.", "store_3", grid(COLLECTIONS.map(collectionCard).join(""))); },
  collection() {
    const c = COLLECTIONS.find((x) => x.id === param("id"));
    if (!c) return missing();
    const list = c.items.map(item);
    listPage(c.name, c.text, c.img, `<p class="lead">All ${list.length} pieces: <b>${money(list.reduce((n, p) => n + p.price, 0))}</b></p>${grid(list.map(productCard).join(""))}`);
  },
  offers() { listPage("Offers", "Demo codes for your bag.", "store_2", `<div class="offers">${OFFERS.map(offerCard).join("")}</div>`); },
  offer() {
    const o = OFFERS.find((x) => x.code === param("code"));
    if (!o) return missing();
    listPage(`${o.off}% off`, o.text, "store_1", `<div class="center"><p class="code">${o.code}</p><p>${o.min ? `Bag total from ${money(o.min)}.` : "No minimum."}</p><button class="btn" id="use">Use this code</button></div>`);
    $("#use").onclick = () => { save("code", o.code); location.href = "bag.html"; };
  },
  bag() {
    const t = totals();
    listPage("Your bag", "Delivery is free from ₹1,999.", "store_0", t.rows.length
      ? `<div class="split"><ul class="lines">${t.rows.map((x, i) => `<li><img src="${pic(x.id)}" alt=""><div><a href="product.html?id=${x.id}"><b>${item(x.id).name}</b></a><span>Size ${esc(x.size)} · ${money(item(x.id).price)}</span>
          <span class="qty"><button data-i="${i}" data-d="-1" aria-label="Less">−</button>${+x.qty}<button data-i="${i}" data-d="1" aria-label="More">+</button><button data-i="${i}" data-d="0">Remove</button></span></div></li>`).join("")}</ul>
        <div class="box"><form id="promo" class="search"><input id="code" placeholder="Offer code" aria-label="Offer code" value="${esc(load("code", ""))}"><button class="btn">Apply</button></form>
          <p class="meta">${load("code", "") ? (t.offer ? "Code applied." : "That code does not apply to this bag.") : ""}</p>${summary(t)}<a class="btn" href="checkout.html">Checkout</a></div></div>`
      : empty("Your bag is empty."));
    $$("[data-d]").forEach((b) => (b.onclick = () => {
      const rows = totals().rows, x = rows[b.dataset.i];
      x.qty = +b.dataset.d ? Math.min(x.qty + +b.dataset.d, 10) : 0;
      save("bag", rows.filter((r) => r.qty > 0)); badge(); PAGES.bag();
    }));
    if ($("#promo")) $("#promo").onsubmit = (e) => { e.preventDefault(); save("code", $("#code").value.trim().toUpperCase()); PAGES.bag(); };
  },
  checkout() {
    const t = totals();
    if (!t.rows.length) return listPage("Checkout", "Demo only.", "store_1", empty("Your bag is empty."));
    listPage("Checkout", "Demo only: no payment, nothing is sent.", "store_1", `<div class="split"><form class="box" id="f">
      <label>Name<input id="who" required></label><label>Phone (10 digits)<input type="tel" pattern="[0-9]{10}" required></label>
      <label>Address<textarea rows="3" required></textarea></label><label>Pincode (6 digits)<input inputmode="numeric" pattern="[0-9]{6}" required></label>
      <button class="btn">Place demo order</button></form><div class="box">${summary(t)}</div></div>`);
    $("#f").onsubmit = (e) => {
      e.preventDefault();
      const now = totals();
      save("orders", [{ who: $("#who").value, date: new Date().toLocaleDateString("en-IN"), pay: Math.round(now.pay), items: now.rows.map((x) => `${item(x.id).name} (${x.size}) x${x.qty}`).join(", ") }, ...load("orders", [])]);
      save("bag", []); save("code", "");
      location.href = "orders.html";
    };
  },
  orders() {
    const list = load("orders", []);
    listPage("My orders", "Demo orders in this browser.", "store_3", list.length
      ? `<ul class="lines">${list.map((o) => `<li><div><b>${esc(o.who)} · ${esc(o.date)}</b><span>${esc(o.items)}</span></div><strong>${money(+o.pay)}</strong></li>`).join("")}</ul><button class="btn light" id="clear">Clear all</button>`
      : empty("No orders yet."));
    if ($("#clear")) $("#clear").onclick = () => { save("orders", []); PAGES.orders(); };
  },
  wishlist() {
    const list = load("wish", []).map(item).filter(Boolean);
    listPage("Wishlist", "Pieces you saved.", "store_0", list.length ? grid(list.map(productCard).join("")) : empty("Nothing saved yet."));
  },
  lookbook() { listPage("Lookbook", "Tap a photo.", "dress_2", `<div class="gallery">${PHOTOS.map((p, i) => `<a href="photo.html?n=${i}"><img src="${pic(p)}" alt="Look ${i + 1}" loading="lazy"></a>`).join("")}</div>`); },
  photo() {
    const all = PHOTOS.length, n = Math.min(Math.max(parseInt(param("n")) || 0, 0), all - 1);
    const p = item(PHOTOS[n]);
    show(`<main class="center"><img class="round full" src="${pic(PHOTOS[n])}" alt="Look ${n + 1}">${p ? `<h2>${p.name}</h2><a class="btn" href="product.html?id=${p.id}">View item</a>` : ""}<p class="pager"><a href="photo.html?n=${(n + all - 1) % all}">Previous</a><a href="lookbook.html">All photos</a><a href="photo.html?n=${(n + 1) % all}">Next</a></p></main>`);
  },
  "size-guide"() {
    const table = (cols, rows) => `<div class="table"><table><tr>${cols.map((c) => `<th>${c}</th>`).join("")}</tr>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</table></div>`;
    listPage("Size guide", "Sample measurements in inches.", "jeans_2", `<div class="read">${head("Tops and dresses")}${table(["Size","Chest","Waist"], [["S",36,30],["M",38,32],["L",40,34],["XL",42,36]])}${head("Shoes")}${table(["India size","Foot length"], [[6,"9.6"],[7,"10"],[8,"10.3"],[9,"10.6"],[10,"11"]])}</div>`);
  },
  blog() { listPage("Journal", "Short style notes.", "store_0", grid(POSTS.map(postCard).join(""))); },
  post() {
    const p = POSTS.find((x) => x.id === param("id"));
    if (!p) return missing();
    listPage(p.title, "Journal", p.img, `<div class="read">${p.text.map((t) => `<p>${t}</p>`).join("")}</div>${head("Read next", "blog.html")}${grid(POSTS.filter((x) => x !== p).map(postCard).join(""))}`);
  },
  reviews() { listPage("Reviews", "Sample customer notes.", "tee_2", grid(REVIEWS.map(review).join(""))); },
  about() { listPage("About Threadly", "A demo clothing store.", "store_3", `<div class="split"><img class="round" src="${pic("store_1")}" alt="Inside a clothing store"><section><h2>What we care about</h2>${ticks(["Clothes you can wear often", "Clear prices", "Honest size guidance", "Calm, easy shopping"])}<a class="btn" href="shop.html">Start shopping</a></section></div>`); },
  faq() { listPage("FAQ", "Quick answers.", "store_1", `<div class="read">${FAQS.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div>`); },
  contact() {
    listPage("Contact", "Demo form: nothing is sent.", "store_2", `<form class="box narrow" id="f"><input placeholder="Name" aria-label="Name" required><input type="email" placeholder="Email" aria-label="Email" required><textarea rows="4" placeholder="How can we help?" aria-label="Message" required></textarea><button class="btn">Send</button></form>`);
    $("#f").onsubmit = (e) => { e.preventDefault(); e.target.innerHTML = "<h2>Thank you</h2><p>This is a demo, so nothing was sent.</p>"; };
  },
  404: missing,
};

layout(document.body.dataset.page);
PAGES[document.body.dataset.page]();

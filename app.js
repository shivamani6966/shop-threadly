// All the content of the site is in this list. Add a line here to add an item.
const ITEMS = [
  {"id": 1, "name": "Classic White Tee", "type": "Tops", "tag": "₹599", "img": "1", "about": "Soft cotton tee that goes with anything.", "price": 599},
  {"id": 2, "name": "Denim Jacket", "type": "Jackets", "tag": "₹2,299", "img": "2", "about": "A sturdy layer for cool evenings.", "price": 2299},
  {"id": 3, "name": "Everyday Sneakers", "type": "Shoes", "tag": "₹1,899", "img": "3", "about": "Light, cushioned and easy to clean.", "price": 1899},
  {"id": 4, "name": "Running Shoes", "type": "Shoes", "tag": "₹2,499", "img": "4", "about": "Springy sole for daily runs.", "price": 2499},
  {"id": 5, "name": "Leather Backpack", "type": "Accessories", "tag": "₹1,499", "img": "5", "about": "Room for a laptop and a day out.", "price": 1499},
  {"id": 6, "name": "Sunglasses", "type": "Accessories", "tag": "₹799", "img": "6", "about": "UV protection with a classic frame.", "price": 799},
];

const $ = (selector) => document.querySelector(selector);

// Saved ids stay in the browser, even after closing the page.
let saved = JSON.parse(localStorage.getItem("bag") || "[]");

function toggleSave(id) {
  saved = saved.includes(id) ? saved.filter((x) => x !== id) : [...saved, id];
  localStorage.setItem("bag", JSON.stringify(saved));
  draw();
}

const card = (item) => `
  <a class="card" href="detail.html?id=${item.id}">
    <img src="images/${item.img}.jpg" alt="${item.name}" loading="lazy">
    <div><h3>${item.name}</h3><p>${item.type} · ${item.tag}</p></div>
  </a>`;

// search box + category buttons on the list page
let activeType = "All";

function pickType(type) {
  activeType = type;
  draw();
}

function draw() {
  if ($("#featured")) $("#featured").innerHTML = ITEMS.slice(0, 3).map(card).join("");

  if ($("#all")) {
    const word = $("#search").value.toLowerCase();
    const found = ITEMS.filter((i) => (activeType === "All" || i.type === activeType) && i.name.toLowerCase().includes(word));
    $("#all").innerHTML = found.map(card).join("") || "<p>Nothing found.</p>";
    const types = ["All", ...new Set(ITEMS.map((i) => i.type))];
    $("#types").innerHTML = types.map((t) => `<button class="${t === activeType ? "on" : ""}" onclick="pickType('${t}')">${t}</button>`).join("");
  }

  // detail page: the id comes from the address, e.g. detail.html?id=2
  if ($("#detail")) {
    const id = Number(new URLSearchParams(location.search).get("id"));
    const item = ITEMS.find((i) => i.id === id) || ITEMS[0];
    $("#detail").innerHTML = `
      <img src="images/${item.img}.jpg" alt="${item.name}">
      <section>
        <h2>${item.name}</h2>
        <p>${item.type} · ${item.tag}</p>
        <p>${item.about}</p><br>
        <button class="btn" onclick="toggleSave(${item.id})">${saved.includes(item.id) ? "✓ In bag" : "Add to bag"}</button>
      </section>`;
  }

  if ($("#saved")) {
    const mine = ITEMS.filter((i) => saved.includes(i.id));
    $("#saved").innerHTML = mine.length
      ? mine.map((i) => `<li><span>${i.name} · ${i.tag}</span><button class="btn" onclick="toggleSave(${i.id})">Remove</button></li>`).join("")
      : "<p>Nothing here yet.</p>";
    $("#total").textContent = `Total: ₹${mine.reduce((sum, i) => sum + i.price, 0).toLocaleString("en-IN")}`;
  }
}

draw();

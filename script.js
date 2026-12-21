// Edit your products here. colors: black, pink
const CURRENCY = "$";
const products = [
  {name:"The Ruhvi Signature Tote",note:"Blush pink and onyx black",price:420,cat:"Totes",colors:["Pink","Black"],img:"tote",tag:"Best seller"},
  {name:"The Monogram Crossbody",note:"Midnight onyx",price:320,cat:"Crossbody",colors:["Black"],img:"crossbody"},
  {name:"The Riva Top-Handle Satchel",note:"Desert rose and blush",price:390,cat:"Satchels",colors:["Pink"],img:"satchel",tag:"New season"},
  {name:"The Petite Evening Clutch",note:"Blush pink with onyx details",price:260,cat:"Clutches",colors:["Pink"],img:"clutch"},
  {name:"The Urban Shoulder Bag",note:"Onyx black",price:360,cat:"Shoulder",colors:["Black"],img:"shoulder"},
  {name:"The Metropolitan Work Tote",note:"Two-tone onyx and blush",price:450,cat:"Totes",colors:["Black","Pink"],img:"work-tote",tag:"Limited edition"}
];
const $ = id => document.getElementById(id);
const load = k => { try { return JSON.parse(localStorage.getItem(k)) || []; } catch { return []; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
let bag = load("ruhvi-bag").filter(i => products[i]);
let saved = load("ruhvi-saved");
let savedOnly = false;

function render() {
  const q = $("search").value.trim().toLowerCase();
  const list = products.map((p, i) => ({...p, i})).filter(p =>
    ($("cat").value === "All" || p.cat === $("cat").value) &&
    ($("color").value === "All" || p.colors.includes($("color").value)) &&
    p.price <= +$("price").value &&
    (p.name + " " + p.cat).toLowerCase().includes(q) &&
    (!savedOnly || saved.includes(p.i)));
  const dir = +$("sort").value;
  if (dir) list.sort((a, b) => (a.price - b.price) * dir);
  $("count").textContent = list.length + (list.length === 1 ? " item" : " items");
  $("grid").innerHTML = list.map(p => `<article>
    <img class="photo" src="assets/${p.img}.jpg" alt="${p.name}" loading="lazy">
    ${p.tag ? `<span class="tag">${p.tag}</span>` : ""}
    <button class="heart" data-save="${p.i}" aria-pressed="${saved.includes(p.i)}" aria-label="Save ${p.name}">♥</button>
    <div class="row"><div><h3>${p.name}</h3><p>${p.note}</p><b>${CURRENCY}${p.price}</b></div>
    <button data-add="${p.i}">Quick add</button></div></article>`).join("") ||
    "<p>No bags match. Change a filter or clear your search.</p>";
}

function renderBag() {
  $("open").textContent = `Bag (${bag.length})`;
  $("wish").textContent = `Saved (${saved.length})`;
  $("items").innerHTML = bag.map((i, n) => `<li><span>${products[i].name}<br>${CURRENCY}${products[i].price}</span><button data-remove="${n}">Remove</button></li>`).join("") || "<li>Your bag is empty.</li>";
  $("total").textContent = "Total: " + CURRENCY + bag.reduce((s, i) => s + products[i].price, 0);
}

document.addEventListener("click", e => {
  const d = e.target.dataset;
  if (d.add) { bag.push(+d.add); e.target.textContent = "Added"; }
  if (d.remove) bag.splice(+d.remove, 1);
  if (d.save) { const i = +d.save; saved = saved.includes(i) ? saved.filter(x => x !== i) : [...saved, i]; }
  if (d.cat) { $("cat").value = d.cat; $("nav").classList.remove("open"); $("menu").setAttribute("aria-expanded", false); render(); }
  if (d.add || d.remove || d.save) { save("ruhvi-bag", bag); save("ruhvi-saved", saved); renderBag(); }
  if (d.save) render();
});
["search","cat","color","price","sort"].forEach(id => $(id).addEventListener("input", render));
$("menu").onclick = () => $("menu").setAttribute("aria-expanded", $("nav").classList.toggle("open"));
$("wish").onclick = () => { savedOnly = !savedOnly; $("wish").style.borderColor = savedOnly ? "var(--rose)" : ""; render(); };
$("open").onclick = () => $("cart").showModal();
$("close").onclick = () => $("cart").close();
$("join").onsubmit = e => { e.preventDefault(); $("joined").textContent = "Signup isn't open yet. Please check back soon."; };
render(); renderBag();

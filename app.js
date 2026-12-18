"use strict";
/* Brave Wellness and Excellency Center Meal Menu. Dedicated QR menu demo.
   Sample meals and prices only. Replace with real menu content, contact
   details and licensed or client photos before launch. */

const MENU_URL = "https://mc-solo.github.io/gym-website-demo-b/#/menu";

const IMG_FALLBACK = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%2314532d'/%3E%3Cstop offset='1' stop-color='%23a3e635'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='600' fill='url(%23g)'/%3E%3Ctext x='400' y='310' font-family='Arial' font-size='42' font-weight='900' fill='white' text-anchor='middle'%3EBRAVE WELLNESS DEMO%3C/text%3E%3C/svg%3E";

const SAMPLE_MEALS = [
  {id:1,name:"Grilled Chicken Protein Bowl",category:"High Protein",goals:["High Protein","Muscle Gain"],price:450,calories:620,protein:48,carbs:52,fat:18,tags:["Bestseller"],available:true,featured:true,img:"https://cdn.foodishtalk.com/images/featured_image_row_5_8fa1d818-57.jpg",desc:"Grilled chicken, quinoa and roasted vegetables.",ingredients:"Chicken breast, quinoa, broccoli, peppers, cherry tomato, herbs.",allergens:"None listed in sample. Confirm before launch."},
  {id:2,name:"Chicken Quinoa Power Bowl",category:"High Protein",goals:["High Protein","Muscle Gain"],price:480,calories:650,protein:52,carbs:55,fat:20,tags:["Featured"],available:true,featured:true,img:"https://homecookmealsrecipes.com/wp-content/uploads/2025/07/healthy-protein-bowl-feature.png",desc:"Chicken, avocado, quinoa and roasted vegetables.",ingredients:"Chicken breast, quinoa, avocado, tomato, peppers.",allergens:"None listed in sample. Confirm before launch."},
  {id:3,name:"Chicken Avocado Macro Bowl",category:"Muscle Gain",goals:["High Protein","Muscle Gain"],price:470,calories:590,protein:45,carbs:44,fat:22,tags:[],available:true,featured:false,img:"https://nscagentstorage.blob.core.windows.net/recipe-images/article-451.jpg",desc:"Char-grilled chicken with avocado and quinoa.",ingredients:"Chicken, quinoa, avocado, carrot, cucumber, tomato.",allergens:"None listed in sample. Confirm before launch."},
  {id:4,name:"Salmon Grain Bowl",category:"High Protein",goals:["High Protein"],price:650,calories:640,protein:42,carbs:48,fat:26,tags:["Premium"],available:true,featured:true,img:"https://knowseafood.com/wp-content/uploads/2026/03/how-to-make-a-delicious-salmon-grain-bowl.png.webp",desc:"Grilled salmon with grains and greens.",ingredients:"Salmon, grains, greens, vegetables, lemon dressing.",allergens:"Fish. Sample data, confirm before launch."},
  {id:5,name:"Lean Beef Broccoli Bowl",category:"Muscle Gain",goals:["Muscle Gain","High Protein"],price:520,calories:680,protein:50,carbs:58,fat:24,tags:[],available:true,featured:false,img:"https://fitkitcheneats.com/wp-content/uploads/2026/01/recipe-image-final-dish-tasty-top-view-overhead-shot-of-low-c-1-1.jpg",desc:"Lean beef, broccoli and rice for hard training days.",ingredients:"Lean beef, broccoli, rice, garlic, soy style sauce.",allergens:"Soy may be present. Sample data, confirm before launch."},
  {id:6,name:"Chickpea Green Salad",category:"Weight Loss",goals:["Weight Loss","Vegetarian"],price:350,calories:420,protein:18,carbs:46,fat:16,tags:["Vegetarian"],available:true,featured:false,img:"https://www.greenspringsbistro.com/wp-content/uploads/2025/09/a-vibrant-salad-topped-with-roasted-chickpeas-avo.png",desc:"Roasted chickpeas, avocado and fresh greens.",ingredients:"Chickpeas, avocado, greens, cucumber, tomato.",allergens:"None listed in sample. Confirm before launch."},
  {id:7,name:"Avocado Egg Toast",category:"Breakfast",goals:["Weight Loss"],price:320,calories:410,protein:19,carbs:34,fat:21,tags:[],available:true,featured:false,img:"https://www.helthrecipe.com/wp-content/uploads/2025/02/Avocado-Toast-with-Egg-0.jpeg",desc:"Eggs and avocado on whole grain toast.",ingredients:"Egg, avocado, whole grain bread, seeds.",allergens:"Egg and gluten. Sample data, confirm before launch."},
  {id:8,name:"Berry Oat Bowl",category:"Breakfast",goals:["Weight Loss","Vegetarian"],price:300,calories:390,protein:14,carbs:58,fat:11,tags:["Vegetarian"],available:true,featured:false,img:"https://forkandpan.com/wp-content/uploads/2025/12/OATMEAL_WITH_BERRIES-4.webp",desc:"Oats with berries and seeds.",ingredients:"Oats, berries, milk or yogurt, seeds, honey.",allergens:"Milk may be present. Sample data, confirm before launch."},
  {id:9,name:"Greek Yogurt Parfait",category:"Snacks",goals:["High Protein","Vegetarian"],price:280,calories:340,protein:22,carbs:36,fat:10,tags:["Vegetarian"],available:true,featured:false,img:"https://www.inloverecipes.com/wp-content/uploads/2025/12/Greek-Yogurt-Parfait-ingredients.webp",desc:"Greek yogurt, granola and fruit.",ingredients:"Greek yogurt, granola, berries, honey.",allergens:"Milk and gluten may be present. Sample data, confirm before launch."},
  {id:10,name:"Green Protein Smoothie",category:"Shakes",goals:["High Protein","Weight Loss"],price:250,calories:310,protein:28,carbs:30,fat:7,tags:["New"],available:true,featured:true,img:"https://thetelway.com/wp-content/uploads/2026/04/tmpea05rdbz.jpg",desc:"Green smoothie with protein for after training.",ingredients:"Banana, greens, protein powder, milk or water.",allergens:"Milk may be present. Sample data, confirm before launch."},
  {id:11,name:"Chocolate Protein Shake",category:"Shakes",goals:["High Protein","Muscle Gain"],price:270,calories:330,protein:32,carbs:28,fat:8,tags:["Bestseller"],available:false,featured:false,img:"https://creamyplates.com/wp-content/uploads/2025/12/Healthy_Chocolate_Protein_Smoothie-1.webp",desc:"Chocolate protein shake, thick and cold.",ingredients:"Protein powder, cocoa, banana, milk.",allergens:"Milk. Sample data, confirm before launch."},
  {id:12,name:"Berry Protein Smoothie",category:"Shakes",goals:["Weight Loss","High Protein"],price:260,calories:300,protein:26,carbs:34,fat:6,tags:[],available:true,featured:false,img:"https://monmouthhealthandwellness.com/wp-content/uploads/2024/04/1041267616_original.jpg",desc:"Berry smoothie with protein and yogurt.",ingredients:"Berries, yogurt, protein powder, banana.",allergens:"Milk. Sample data, confirm before launch."}
];

/* Demo state */
const store = {
  load(key, fallback){ try{ const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }catch(e){ return fallback; } },
  save(key, value){ try{ localStorage.setItem(key, JSON.stringify(value)); }catch(e){} }
};
let meals = store.load("apexDemoMealsV1", null);
if(!Array.isArray(meals) || !meals.length){ meals = JSON.parse(JSON.stringify(SAMPLE_MEALS)); }
let categories = store.load("apexDemoCategoriesV1", null);
if(!Array.isArray(categories) || !categories.length){
  categories = [...new Set(SAMPLE_MEALS.map(m => m.category))].map(name => ({name, visible:true}));
}
let settings = store.load("apexDemoSettingsV1", {phone:"Sample phone to be added",telegram:"Sample Telegram to be added",whatsapp:"Sample WhatsApp to be added",hours:"Open daily 5:00 AM to 10:00 PM",banner:"Today meals are ready at reception. Sample banner.",bannerOn:true});
function persist(){ store.save("apexDemoMealsV1", meals); store.save("apexDemoCategoriesV1", categories); store.save("apexDemoSettingsV1", settings); }

const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const etb = n => Number(n).toLocaleString("en-US") + " ETB";
const icon = (name, cls="") => `<i data-lucide="${name}" class="icon ${cls}" aria-hidden="true"></i>`;
function refreshIcons(){ if(window.lucide) window.lucide.createIcons(); }
function toast(msg){
  const t = document.createElement("div"); t.className = "toast";
  t.innerHTML = icon("check-circle-2") + "<span></span>";
  t.querySelector("span").textContent = msg;
  $("#toastRoot").appendChild(t); refreshIcons(); setTimeout(() => t.remove(), 3400);
}

/* Theme */
function setTheme(t){
  document.documentElement.dataset.theme = t;
  store.save("apexDemoTheme", t);
  $$("[data-theme-btn]").forEach(b => b.classList.toggle("on", b.dataset.themeBtn === t));
}
$$("[data-theme-btn]").forEach(b => b.addEventListener("click", () => {
  setTheme(b.dataset.themeBtn);
  toast(b.dataset.themeBtn === "a" ? "Design Set A: Volt Dark Performance" : "Design Set B: Clean Fresh Wellness");
}));
setTheme("b");

/* Mobile nav */
const burger = $("#burger"), mainNav = $("#mainNav");
burger.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});
mainNav.addEventListener("click", e => { if(e.target.tagName === "A") mainNav.classList.remove("open"); });

/* Shared pieces */
function mealCard(m){
  return `<article class="card meal-card ${m.available ? "" : "soldout"}">
    <div class="img-wrap">
      <img class="cover" src="${esc(m.img)}" alt="${esc(m.name)}" loading="lazy" onerror="this.onerror=null;this.src=IMG_FALLBACK">
      <span class="img-badge badge ${m.available ? "badge-ok" : "badge-out"}">${m.available ? "Available" : "Sold Out"}</span>
      <span class="img-price">${etb(m.price)}</span>
    </div>
    <div class="card-body">
      <h3>${esc(m.name)}</h3>
      <p class="muted" style="margin:0">${esc(m.desc)}</p>
      <div class="meal-price-row"><span class="price">${etb(m.price)}</span><span class="macros"><span><b>${m.calories}</b> kcal</span><span><b>${m.protein}g</b> protein</span></span></div>
      <div class="meta-row">${(m.tags||[]).map(t => `<span class="badge badge-tag">${esc(t)}</span>`).join("")}</div>
      <div class="spacer"></div>
      <button class="btn ${m.available ? "btn-primary" : "btn-soft"} btn-block" data-meal="${m.id}">${icon("utensils")} ${m.available ? "View and Order" : "View Details"}</button>
    </div>
  </article>`;
}

function sectionHead(eyebrow, title, lead, link){
  return `<div class="section-head"><div><div class="eyebrow">${eyebrow}</div><h2>${title}</h2>${lead ? `<p class="lead">${lead}</p>` : ""}</div>${link || ""}</div>`;
}
function pageHero(eyebrow, title, lead){
  return `<section class="page-hero"><div class="wrap"><div class="eyebrow">${eyebrow}</div><h1 style="font-size:clamp(2.2rem,5vw,3.6rem)">${title}</h1><p class="lead">${lead}</p></div></section>`;
}

const menuState = {q:"",cat:"All",goal:"All goals",availableOnly:false,sort:"featured"};
function filteredMeals(){
  let list = meals.filter(m => {
    const catVisible = categories.find(c => c.name === m.category);
    if(catVisible && !catVisible.visible) return false;
    if(menuState.cat !== "All" && m.category !== menuState.cat) return false;
    if(menuState.goal !== "All goals" && !(m.goals||[]).includes(menuState.goal)) return false;
    if(menuState.availableOnly && !m.available) return false;
    if(menuState.q && !(m.name + " " + m.desc + " " + m.category).toLowerCase().includes(menuState.q.toLowerCase())) return false;
    return true;
  });
  const sorters = {
    featured:(a,b) => (b.featured - a.featured) || (b.available - a.available),
    price:(a,b) => a.price - b.price,
    protein:(a,b) => b.protein - a.protein,
    calories:(a,b) => a.calories - b.calories
  };
  return list.sort(sorters[menuState.sort] || sorters.featured);
}
function viewMenu(){
  const cats = ["All", ...categories.filter(c => c.visible).map(c => c.name)];
  const goals = ["All goals","High Protein","Weight Loss","Muscle Gain","Vegetarian"];
  return `
  <section class="page-hero menu-hero"><div class="wrap">
    <div class="eyebrow">Brave Wellness and Excellency Center Meal Menu</div>
    <h1>Meal Menu</h1>
    <p class="lead">Fresh meals with ETB prices, calories and protein. Sample menu, updated from the admin demo.</p>
    <div class="how-row">
      <span class="how-step">${icon("qr-code")} Scan</span>
      <span class="how-step">${icon("utensils")} Choose your meal</span>
      <span class="how-step">${icon("message-circle")} Order or ask</span>
    </div>
    ${settings.bannerOn ? `<div class="banner">${esc(settings.banner)}</div>` : ""}
  </div></section>
  <div class="menu-sticky"><div class="wrap">
    <div class="menu-tools">
      <input type="search" id="menuSearch" placeholder="Search chicken, shake, salad..." value="${esc(menuState.q)}" aria-label="Search meals">
      <select id="menuSort" aria-label="Sort meals">
        <option value="featured" ${menuState.sort==="featured"?"selected":""}>Featured</option>
        <option value="price" ${menuState.sort==="price"?"selected":""}>Price: Low First</option>
        <option value="protein" ${menuState.sort==="protein"?"selected":""}>Most Protein</option>
        <option value="calories" ${menuState.sort==="calories"?"selected":""}>Fewest Calories</option>
      </select>
      <label class="switch"><input type="checkbox" id="menuAvailable" ${menuState.availableOnly?"checked":""}> Available only</label>
    </div>
    <div class="chip-row" id="catChips">${cats.map(c => `<button class="chip ${c===menuState.cat?"on":""}" data-cat="${esc(c)}">${esc(c)}</button>`).join("")}</div>
    <div class="chip-row" id="goalChips">${goals.map(g => `<button class="chip ${g===menuState.goal?"on":""}" data-goal="${esc(g)}">${esc(g)}</button>`).join("")}</div>
  </div></div>
  <section class="section" style="padding-top:28px"><div class="wrap">
    <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap">
      <p class="muted" id="menuCount" style="margin:0"></p>
      <button class="btn btn-soft btn-sm" id="shareMenu" type="button">${icon("link")} Copy Link</button>
    </div>
    <div class="grid grid-3" id="menuGrid"></div>
    <div id="menuEmpty"></div>
    <div class="contact-strip">
      <div><h3 style="margin-bottom:4px">Order or ask</h3>
      <p class="muted" style="margin:0">Demo contact buttons. Real phone, Telegram and WhatsApp are added before launch.</p></div>
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <button class="btn btn-primary" type="button" data-demo-contact>${icon("phone")} Call</button>
        <button class="btn btn-ghost" type="button" data-demo-contact>${icon("message-circle")} Message</button>
      </div>
    </div>
  </div></section>`;
}
function renderMenuGrid(){
  const grid = $("#menuGrid"); if(!grid) return;
  const list = filteredMeals();
  grid.innerHTML = list.map(mealCard).join("");
  $("#menuCount").textContent = list.length + " meal" + (list.length === 1 ? "" : "s") + " shown.";
  $("#menuEmpty").innerHTML = list.length ? "" :
    `<div class="empty-state"><h3>Nothing matches</h3><p>Try another search, category or goal. Sold out items stay visible so you know what returns tomorrow.</p></div>`;
  bindMealButtons(grid);
  refreshIcons();
}
function bindMenu(){
  const search = $("#menuSearch");
  search.addEventListener("input", () => { menuState.q = search.value; renderMenuGrid(); });
  $("#menuSort").addEventListener("change", e => { menuState.sort = e.target.value; renderMenuGrid(); });
  $("#menuAvailable").addEventListener("change", e => { menuState.availableOnly = e.target.checked; renderMenuGrid(); });
  $$("#catChips .chip").forEach(ch => ch.addEventListener("click", () => {
    menuState.cat = ch.dataset.cat;
    $$("#catChips .chip").forEach(c => c.classList.toggle("on", c === ch));
    renderMenuGrid();
  }));
  $$("#goalChips .chip").forEach(ch => ch.addEventListener("click", () => {
    menuState.goal = ch.dataset.goal;
    $$("#goalChips .chip").forEach(c => c.classList.toggle("on", c === ch));
    renderMenuGrid();
  }));
  $("#shareMenu").addEventListener("click", async () => {
    try{ await navigator.clipboard.writeText(MENU_URL); toast("Menu link copied: " + MENU_URL); }
    catch(e){ toast("Menu link: " + MENU_URL); }
  });
  renderMenuGrid();
}

function openMeal(id){
  const m = meals.find(x => x.id === Number(id)); if(!m) return;
  const msg = "Hello, I want to order: " + m.name + " (" + etb(m.price) + "). Is it available?";
  $("#modalRoot").innerHTML = `
  <div class="modal-backdrop" id="modalBackdrop">
    <div class="modal-sheet" role="dialog" aria-modal="true" aria-label="${esc(m.name)} details">
      <button class="modal-close" id="modalClose" aria-label="Close">${icon("x")}</button>
      <img class="hero-img" src="${esc(m.img)}" alt="${esc(m.name)}" onerror="this.onerror=null;this.src=IMG_FALLBACK">
      <div class="modal-body">
        <span class="badge ${m.available ? "badge-ok" : "badge-out"}">${m.available ? "Available" : "Sold Out"}</span>
        <span class="badge badge-sample">Sample meal</span>
        <h2 style="margin-top:12px">${esc(m.name)}</h2>
        <p class="muted">${esc(m.desc)}</p>
        <div class="price">${etb(m.price)}</div>
        <div class="macros" style="margin:14px 0">
          <span><b>${m.calories}</b> kcal</span><span><b>${m.protein}g</b> protein</span>
          <span><b>${m.carbs}g</b> carbs</span><span><b>${m.fat}g</b> fat</span>
        </div>
        <p><b>Ingredients:</b> <span class="muted">${esc(m.ingredients)}</span></p>
        <p><b>Allergens:</b> <span class="muted">${esc(m.allergens)}</span></p>
        <div style="display:grid;gap:10px;margin-top:20px">
          ${m.available
            ? `<button class="btn btn-primary btn-block" id="orderDemo" type="button">${icon("message-circle")} Order or Ask (Demo)</button>`
            : `<button class="btn btn-soft btn-block" type="button" disabled>${icon("circle-slash")} Sold Out Today</button>`}
          <button class="btn btn-ghost btn-block" id="modalClose2">${icon("arrow-left")} Back to Menu</button>
        </div>
        <div id="orderBox"></div>
        <p class="muted" style="font-size:.88rem;margin-top:14px">Demo order button. In the final version this opens Telegram or WhatsApp with the item name and price already written.</p>
      </div>
    </div>
  </div>`;
  const close = () => { $("#modalRoot").innerHTML = ""; };
  const orderBtn = $("#orderDemo");
  if(orderBtn) orderBtn.addEventListener("click", () => {
    $("#orderBox").innerHTML = `<div class="order-box"><p>${esc(msg)}</p>
      <button class="btn btn-soft btn-sm" id="copyOrder" type="button">${icon("copy")} Copy Order Message</button></div>`;
    refreshIcons();
    $("#copyOrder").addEventListener("click", async () => {
      try{ await navigator.clipboard.writeText(msg); toast("Order message copied."); }
      catch(e){ toast(msg); }
    });
  });
  $("#modalClose").addEventListener("click", close);
  $("#modalClose2").addEventListener("click", close);
  $("#modalBackdrop").addEventListener("click", e => { if(e.target.id === "modalBackdrop") close(); });
  refreshIcons();
}
function bindMealButtons(root=document){
  $$("[data-meal]", root).forEach(b => b.addEventListener("click", () => openMeal(b.dataset.meal)));
}

function viewQrPoster(){
  return `<section class="poster-wrap">
    <div class="poster">
      <div class="eyebrow">Brave Wellness and Excellency Center Meal Menu</div>
      <h1 style="font-size:2.6rem">Scan for<br>Meal Menu</h1>
      <p class="muted">Healthy meals with images, ETB prices, calories and protein.</p>
      <div class="qr-box"><img src="qr-menu.svg" alt="QR code linking to the demo meal menu"></div>
      <p class="poster-url">${MENU_URL}</p>
      <p class="muted">Point your phone camera at the code. No app needed.</p>
      <div class="no-print" style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:20px">
        <a class="btn btn-primary" href="qr-menu.svg" download="brave-wellness-menu-qr.svg">${icon("download")} Download QR SVG</a>
        <button class="btn btn-ghost" onclick="window.print()">${icon("printer")} Print Poster</button>
        <a class="btn btn-soft" href="#/menu">${icon("utensils")} Open Menu</a>
      </div>
    </div>
  </section>`;
}


function adminShell(active, title, body){
  const links = [
    ["dashboard","#/admin","Dashboard","layout-dashboard"],["items","#/admin/items","Menu Items","utensils"],
    ["add","#/admin/add","Add Item","plus-circle"],["categories","#/admin/categories","Categories","folder"],
    ["qr","#/admin/qr","QR Code","qr-code"],["settings","#/admin/settings","Settings","settings"],
    ["login","#/admin/login","Login Screen","lock"]
  ];
  return `<div class="wrap"><div class="admin-shell">
    <aside class="admin-side">
      <div class="eyebrow" style="padding:4px 13px">Admin Demo</div>
      ${links.map(l => `<a href="${l[1]}" class="${l[0]===active?"on":""}">${icon(l[3])} ${l[2]}</a>`).join("")}
      <a href="#/menu">Preview Menu ${icon("arrow-up-right")}</a>
      <a href="#/qr-poster">QR Poster ${icon("arrow-up-right")}</a>
    </aside>
    <div>
      <div class="eyebrow">Demo state only, saved in this browser</div>
      <h1 style="font-size:clamp(2rem,4vw,3rem)">${title}</h1>
      ${body}
    </div>
  </div></div>`;
}
function viewAdminDashboard(){
  const available = meals.filter(m => m.available).length;
  const sold = meals.length - available;
  return adminShell("dashboard","Dashboard",`
    <div class="stat-grid">
      <div class="stat-card"><b>${meals.length}</b><span class="muted">Total items</span></div>
      <div class="stat-card"><b>${available}</b><span class="muted">Available</span></div>
      <div class="stat-card"><b>${sold}</b><span class="muted">Sold out</span></div>
      <div class="stat-card"><b>${categories.length}</b><span class="muted">Categories</span></div>
    </div>
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:26px">
      <a class="btn btn-primary" href="#/admin/add">Add Item</a>
      <a class="btn btn-ghost" href="#/admin/items">Mark Sold Out</a>
      <a class="btn btn-soft" href="#/menu">Preview Menu</a>
      <a class="btn btn-soft" href="qr-menu.svg" download="brave-wellness-menu-qr.svg">Download QR</a>
    </div>
    <h2 style="margin-bottom:16px">Featured on menu</h2>
    <div class="grid grid-3">${meals.filter(m => m.featured).slice(0,3).map(mealCard).join("")}</div>
    <p class="muted" style="margin-top:22px">Reason this dashboard exists: staff urgent job is usually mark food sold out or change a price. Quick actions put that job first.</p>
  `);
}
function viewAdminItems(){
  return adminShell("items","Menu Items",`
    <div class="filters-bar">
      <input type="search" id="adminSearch" placeholder="Search items..." aria-label="Search admin items" style="flex:1;min-width:180px">
      <select id="adminFilter" aria-label="Filter availability">
        <option value="all">All items</option><option value="available">Available</option><option value="soldout">Sold out</option>
      </select>
      <a class="btn btn-primary" href="#/admin/add">Add Item</a>
    </div>
    <div id="adminItemList"></div>
    <p class="muted">Toggles update the public QR menu immediately in this demo. Try it, then open Preview Menu.</p>
  `);
}
function renderAdminItems(){
  const list = $("#adminItemList"); if(!list) return;
  const q = ($("#adminSearch")?.value || "").toLowerCase();
  const f = $("#adminFilter")?.value || "all";
  const rows = meals.filter(m =>
    (!q || m.name.toLowerCase().includes(q)) &&
    (f === "all" || (f === "available") === m.available));
  list.innerHTML = rows.length ? rows.map(m => `
    <div class="admin-item">
      <img src="${esc(m.img)}" alt="" onerror="this.onerror=null;this.src=IMG_FALLBACK">
      <div class="grow"><b>${esc(m.name)}</b><br><span class="muted">${esc(m.category)} · ${etb(m.price)} · ${m.calories} kcal · ${m.protein}g protein</span></div>
      <button class="toggle-btn ${m.available ? "on" : "off"}" data-toggle-available="${m.id}">${m.available ? "Available" : "Sold Out"}</button>
      <button class="toggle-btn ${m.featured ? "on" : ""}" data-toggle-featured="${m.id}">${m.featured ? "Featured" : "Not Featured"}</button>
      <a class="btn btn-ghost btn-sm" href="#/admin/edit/${m.id}">Edit</a>
      <button class="btn btn-ghost btn-sm" data-delete-meal="${m.id}">Delete</button>
    </div>`).join("")
    : '<div class="empty-state">No items match. Clear the search or add a new item.</div>';
  $$("[data-toggle-available]", list).forEach(b => b.addEventListener("click", () => {
    const m = meals.find(x => x.id === Number(b.dataset.toggleAvailable));
    m.available = !m.available; persist(); renderAdminItems();
    toast(m.name + " is now " + (m.available ? "Available" : "Sold Out") + " on the QR menu.");
  }));
  $$("[data-toggle-featured]", list).forEach(b => b.addEventListener("click", () => {
    const m = meals.find(x => x.id === Number(b.dataset.toggleFeatured));
    m.featured = !m.featured; persist(); renderAdminItems();
    toast(m.name + (m.featured ? " is now Featured." : " removed from Featured."));
  }));
  $$("[data-delete-meal]", list).forEach(b => b.addEventListener("click", () => {
    const m = meals.find(x => x.id === Number(b.dataset.deleteMeal));
    if(confirm("Delete " + m.name + " from the demo menu?")){
      meals = meals.filter(x => x.id !== m.id); persist(); renderAdminItems();
      toast(m.name + " deleted from demo menu.");
    }
  }));
  refreshIcons();
}
function mealForm(m){
  const isEdit = Boolean(m);
  m = m || {name:"",category:categories[0]?.name || "High Protein",price:400,calories:500,protein:35,carbs:40,fat:15,desc:"",ingredients:"",allergens:"",img:meals[0]?.img || IMG_FALLBACK,available:true,featured:false,tags:[],goals:["High Protein"]};
  return adminShell(isEdit ? "items" : "add", isEdit ? "Edit Item" : "Add Item", `
    <form id="mealForm" class="card" style="padding:26px;max-width:760px">
      <label class="field"><span>Meal name *</span><input name="name" required value="${esc(m.name)}" placeholder="Grilled Chicken Bowl"></label>
      <div class="grid grid-2">
        <label class="field"><span>Category *</span>
          <select name="category">${categories.map(c => `<option ${c.name===m.category?"selected":""}>${esc(c.name)}</option>`).join("")}</select></label>
        <label class="field"><span>Price in ETB *</span><input name="price" type="number" min="1" required value="${m.price}"></label>
        <label class="field"><span>Calories</span><input name="calories" type="number" min="0" value="${m.calories}"></label>
        <label class="field"><span>Protein in grams</span><input name="protein" type="number" min="0" value="${m.protein}"></label>
        <label class="field"><span>Carbs in grams</span><input name="carbs" type="number" min="0" value="${m.carbs}"></label>
        <label class="field"><span>Fat in grams</span><input name="fat" type="number" min="0" value="${m.fat}"></label>
      </div>
      <label class="field"><span>Short description</span><input name="desc" value="${esc(m.desc)}" placeholder="One clear line for the menu card"></label>
      <label class="field"><span>Image URL (demo)</span><input name="img" value="${esc(m.img)}">
        <small class="muted">Final version uses upload with automatic resize and compression.</small></label>
      <img src="${esc(m.img)}" alt="Meal image preview" style="width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:14px;margin-bottom:16px" onerror="this.onerror=null;this.src=IMG_FALLBACK">
      <label class="field"><span>Ingredients</span><textarea name="ingredients" rows="2">${esc(m.ingredients)}</textarea></label>
      <label class="field"><span>Allergens</span><textarea name="allergens" rows="2">${esc(m.allergens)}</textarea></label>
      <label class="field"><span>Goal tags, comma separated</span><input name="goals" value="${esc((m.goals||[]).join(", "))}" placeholder="High Protein, Muscle Gain"></label>
      <div style="display:flex;gap:22px;flex-wrap:wrap;margin:8px 0 20px">
        <label class="switch"><input type="checkbox" name="available" ${m.available?"checked":""}> Available</label>
        <label class="switch"><input type="checkbox" name="featured" ${m.featured?"checked":""}> Featured</label>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <button class="btn btn-primary" type="submit">${isEdit ? "Save Changes" : "Add to Menu"}</button>
        <a class="btn btn-ghost" href="#/menu">Preview Menu</a>
        <a class="btn btn-soft" href="#/admin/items">Back to Items</a>
      </div>
    </form>`);
}
function bindMealForm(editId){
  const form = $("#mealForm"); if(!form) return;
  form.addEventListener("submit", e => {
    e.preventDefault();
    const d = new FormData(form);
    const data = {
      name:String(d.get("name")).trim(), category:String(d.get("category")),
      price:Number(d.get("price")), calories:Number(d.get("calories")) || 0,
      protein:Number(d.get("protein")) || 0, carbs:Number(d.get("carbs")) || 0, fat:Number(d.get("fat")) || 0,
      desc:String(d.get("desc")).trim(), img:String(d.get("img")).trim() || IMG_FALLBACK,
      ingredients:String(d.get("ingredients")).trim(), allergens:String(d.get("allergens")).trim(),
      goals:String(d.get("goals")).split(",").map(s => s.trim()).filter(Boolean),
      tags:["New"], available:d.get("available") === "on", featured:d.get("featured") === "on"
    };
    if(editId){
      const m = meals.find(x => x.id === Number(editId));
      Object.assign(m, data); toast(data.name + " updated on the QR menu.");
    }else{
      meals.unshift({id:Date.now(), ...data});
      toast(data.name + " added to the QR menu.");
    }
    persist();
    location.hash = "#/admin/items";
  });
}
function viewAdminCategories(){
  return adminShell("categories","Categories",`
    <form id="catForm" class="filters-bar">
      <input type="text" id="newCat" placeholder="New category name" required style="flex:1;min-width:200px">
      <button class="btn btn-primary" type="submit">Add Category</button>
    </form>
    <div id="catList"></div>
    <p class="muted">Hidden categories disappear from the public menu chips. Categories with items should be emptied before deleting in the final version.</p>
  `);
}
function renderCategories(){
  const list = $("#catList"); if(!list) return;
  list.innerHTML = categories.map((c,i) => `
    <div class="admin-item">
      <div class="grow"><b>${esc(c.name)}</b><br><span class="muted">${meals.filter(m => m.category === c.name).length} items</span></div>
      <button class="toggle-btn ${c.visible ? "on" : "off"}" data-cat-visible="${i}">${c.visible ? "Visible" : "Hidden"}</button>
      <button class="btn btn-ghost btn-sm" data-cat-up="${i}" ${i===0?"disabled":""}>Move Up</button>
      <button class="btn btn-ghost btn-sm" data-cat-delete="${i}">Delete</button>
    </div>`).join("");
  $$("[data-cat-visible]", list).forEach(b => b.addEventListener("click", () => {
    const c = categories[Number(b.dataset.catVisible)];
    c.visible = !c.visible; persist(); renderCategories();
    toast(c.name + " is now " + (c.visible ? "visible" : "hidden") + " on the menu.");
  }));
  $$("[data-cat-up]", list).forEach(b => b.addEventListener("click", () => {
    const i = Number(b.dataset.catUp);
    [categories[i-1], categories[i]] = [categories[i], categories[i-1]];
    persist(); renderCategories();
  }));
  $$("[data-cat-delete]", list).forEach(b => b.addEventListener("click", () => {
    const c = categories[Number(b.dataset.catDelete)];
    if(meals.some(m => m.category === c.name)){ toast("Move or delete items in " + c.name + " first."); return; }
    if(confirm("Delete category " + c.name + "?")){
      categories.splice(Number(b.dataset.catDelete),1); persist(); renderCategories();
    }
  }));
  refreshIcons();
}
function viewAdminQr(){
  return adminShell("qr","QR Code",`
    <div class="grid grid-2" style="align-items:start">
      <div class="card" style="padding:28px;text-align:center">
        <div class="qr-box"><img src="qr-menu.svg" alt="QR code linking to the demo meal menu"></div>
        <p class="poster-url" style="margin-top:16px">${MENU_URL}</p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:16px">
          <a class="btn btn-primary" href="qr-menu.svg" download="brave-wellness-menu-qr.svg">${icon("download")} Download QR SVG</a>
          <a class="btn btn-ghost" href="#/qr-poster">Printable Poster</a>
        </div>
      </div>
      <div class="card" style="padding:28px">
        <h3>How staff use it</h3>
        <p class="muted">Print the poster for reception and small cards for tables. The QR points to one permanent menu URL, so price and meal changes never need reprinting.</p>
        <p class="muted"><b>Warning:</b> do not change the menu URL after printing. If the domain changes, print a new QR.</p>
        <p class="muted">Final version adds high resolution print files and the real menu domain.</p>
        <a class="btn btn-soft" href="#/menu">Open Live Menu</a>
      </div>
    </div>
  `);
}
function viewAdminSettings(){
  return adminShell("settings","Settings",`
    <form id="settingsForm" class="card" style="padding:26px;max-width:720px">
      <label class="field"><span>Phone</span><input name="phone" value="${esc(settings.phone)}"></label>
      <label class="field"><span>Telegram</span><input name="telegram" value="${esc(settings.telegram)}"></label>
      <label class="field"><span>WhatsApp</span><input name="whatsapp" value="${esc(settings.whatsapp)}"></label>
      <label class="field"><span>Opening hours</span><input name="hours" value="${esc(settings.hours)}"></label>
      <label class="field"><span>Menu announcement banner</span><input name="banner" value="${esc(settings.banner)}"></label>
      <label class="switch" style="margin-bottom:20px"><input type="checkbox" name="bannerOn" ${settings.bannerOn?"checked":""}> Show banner on QR menu</label>
      <div style="display:flex;gap:10px;flex-wrap:wrap">
        <button class="btn btn-primary" type="submit">Save Settings</button>
        <button class="btn btn-ghost" type="button" id="resetDemo">Reset Demo Data</button>
      </div>
      <p class="muted" style="margin-top:14px">Demo settings save in this browser only. Final version saves on the server with admin login.</p>
    </form>
  `);
}
function viewAdminLogin(){
  return `<section class="section"><div class="wrap">
    <div class="card form-card">
      <div class="eyebrow">Admin Demo</div>
      <h2>Admin Login</h2>
      <p class="muted">Demo login screen. No password is checked here. The final version uses secure server login with one admin account.</p>
      <form id="loginForm">
        <label class="field"><span>Email</span><input type="email" required placeholder="admin@example.com" autocomplete="username"></label>
        <label class="field"><span>Password</span><input type="password" required placeholder="Password" autocomplete="current-password"></label>
        <button class="btn btn-primary btn-block" type="submit">Enter Admin Demo</button>
      </form>
    </div>
  </div></section>`;
}

/* Router, dedicated QR menu only */
function parseHash(){
  const raw = location.hash.replace(/^#/, "") || "/";
  const [path, query] = raw.split("?");
  return {path: path || "/", params:new URLSearchParams(query || "")};
}
function render(){
  const {path} = parseHash();
  const app = $("#app");
  $("#modalRoot").innerHTML = "";
  let html, after = null;
  if(path === "/" || path === "" || path === "/menu"){ html = viewMenu(); after = () => {
    bindMenu();
    $$("[data-demo-contact]").forEach(btn => btn.addEventListener("click", () =>
      toast("Demo button. Real phone, Telegram and WhatsApp are added before launch.")));
  }; }
  else if(path === "/qr-poster") html = viewQrPoster();
  else if(path === "/admin") html = viewAdminDashboard();
  else if(path === "/admin/items"){ html = viewAdminItems(); after = () => {
    renderAdminItems();
    $("#adminSearch").addEventListener("input", renderAdminItems);
    $("#adminFilter").addEventListener("change", renderAdminItems);
  }; }
  else if(path === "/admin/add"){ html = mealForm(null); after = () => bindMealForm(null); }
  else if(path.startsWith("/admin/edit/")){
    const id = path.split("/").pop();
    const meal = meals.find(m => m.id === Number(id));
    html = meal ? mealForm(meal) : adminShell("items","Item Not Found",'<div class="empty-state">That demo item no longer exists. <a href="#/admin/items"><b>Back to items</b></a></div>');
    after = () => bindMealForm(id);
  }
  else if(path === "/admin/categories"){ html = viewAdminCategories(); after = () => {
    renderCategories();
    $("#catForm").addEventListener("submit", e => {
      e.preventDefault();
      const name = $("#newCat").value.trim();
      if(!name) return;
      if(categories.some(c => c.name.toLowerCase() === name.toLowerCase())){ toast("Category already exists."); return; }
      categories.push({name, visible:true}); persist(); renderCategories();
      $("#newCat").value = ""; toast(name + " category added.");
    });
  }; }
  else if(path === "/admin/qr") html = viewAdminQr();
  else if(path === "/admin/settings"){ html = viewAdminSettings(); after = () => {
    $("#settingsForm").addEventListener("submit", e => {
      e.preventDefault();
      const d = new FormData(e.target);
      settings = {phone:d.get("phone"),telegram:d.get("telegram"),whatsapp:d.get("whatsapp"),
        hours:d.get("hours"),banner:d.get("banner"),bannerOn:d.get("bannerOn") === "on"};
      persist(); toast("Demo settings saved. Open the QR menu to see the banner.");
    });
    $("#resetDemo").addEventListener("click", () => {
      if(confirm("Reset all demo meals, categories and settings?")){
        localStorage.removeItem("apexDemoMealsV1");
        localStorage.removeItem("apexDemoCategoriesV1");
        localStorage.removeItem("apexDemoSettingsV1");
        location.reload();
      }
    });
  }; }
  else if(path === "/admin/login"){ html = viewAdminLogin(); after = () =>
    $("#loginForm").addEventListener("submit", e => { e.preventDefault(); location.hash = "#/admin"; toast("Welcome to the admin demo."); }); }
  else html = `<section class="section"><div class="wrap"><div class="empty-state">
      <h1>404</h1><p>That page does not exist in this QR menu demo.</p>
      <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
        <a class="btn btn-primary" href="#/menu">${icon("utensils")} Meal Menu</a>
        <a class="btn btn-ghost" href="#/qr-poster">${icon("qr-code")} QR Poster</a>
        <a class="btn btn-soft" href="#/admin">${icon("settings")} Admin Demo</a>
      </div></div></div></section>`;

  app.innerHTML = html;
  bindMealButtons(app);
  if(after) after();
  $$(".main-nav a").forEach(a => a.classList.toggle("active",
    a.getAttribute("href") === "#" + path || (path === "/" && a.getAttribute("href") === "#/menu")));
  refreshIcons();
  window.scrollTo({top:0});
}
window.addEventListener("hashchange", render);
render();

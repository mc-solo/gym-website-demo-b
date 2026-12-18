"use strict";
/* Brave Wellness and Excellency Center demo. Static demo with hash routing and demo state.
   Sample content only. Replace brand, prices, trainers, meals and contact
   details with real gym content before launch. */

const MENU_URL = "https://mc-solo.github.io/gym-website-demo-b/#/menu";

const IMG = {
  hero: "https://antra-web.github.io/Gym-Coach/images/facility-wide.jpg",
  floor: "https://olympicgym-rrkorxrs.manus.space/manus-storage/olympic-floor_043b54c4.jpg",
  dark: "https://www.become.amsterdam/images/hero-bg.png"
};

const IMG_FALLBACK = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%2314532d'/%3E%3Cstop offset='1' stop-color='%23a3e635'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='600' fill='url(%23g)'/%3E%3Ctext x='400' y='310' font-family='Arial' font-size='42' font-weight='900' fill='white' text-anchor='middle'%3EAPEX FITNESS DEMO%3C/text%3E%3C/svg%3E";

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

const PROGRAMS = [
  {name:"Strength Training",goal:"Strength",who:"Beginners to advanced lifters",intensity:"Medium to High",duration:"60 min",days:"Mon, Wed, Fri",img:IMG.floor,desc:"Barbell and dumbbell coaching with progressive plans."},
  {name:"Fat Loss Circuit",goal:"Weight Loss",who:"Anyone who wants to burn and sweat",intensity:"High",duration:"45 min",days:"Tue, Thu, Sat",img:IMG.hero,desc:"Fast circuits mixing cardio, bodyweight and light weights."},
  {name:"Muscle Building",goal:"Strength",who:"Members chasing size and strength",intensity:"High",duration:"75 min",days:"Mon to Sat",img:IMG.dark,desc:"Structured hypertrophy training with coach checks."},
  {name:"Cardio Conditioning",goal:"Cardio",who:"All fitness levels",intensity:"Medium",duration:"40 min",days:"Daily",img:IMG.floor,desc:"Bike, rower, treadmill and sled work at your pace."},
  {name:"Mobility and Stretch",goal:"Mobility",who:"Desk workers and lifters",intensity:"Low",duration:"40 min",days:"Wed, Sun",img:IMG.hero,desc:"Hips, shoulders, spine and breathing work."},
  {name:"Personal Training",goal:"Personal Training",who:"Fast results with one coach",intensity:"Custom",duration:"60 min",days:"By appointment",img:IMG.dark,desc:"One to one coaching, nutrition guidance and accountability."}
];

const TRAINERS = [
  {name:"Sample Coach One",role:"Strength Coach",spec:"Strength",img:"https://internationalhealth24.com/wp-content/uploads/2023/07/fitness-trainer-1-1.jpg",line:"Sample bio. Loves heavy squats and simple plans.",cert:"Certification to be added"},
  {name:"Sample Coach Two",role:"Fat Loss Coach",spec:"Weight Loss",img:"https://res.halfphoto.com/o/1765768811962687/woman_training_in_gym_setting.jpg",line:"Sample bio. Makes hard sessions feel friendly.",cert:"Certification to be added"},
  {name:"Sample Coach Three",role:"Muscle Building Coach",spec:"Muscle Gain",img:"https://www.ggfitness.hr/data/public/2021-02/kova2533.jpg",line:"Sample bio. Tracks every set, every week.",cert:"Certification to be added"},
  {name:"Sample Coach Four",role:"Conditioning Coach",spec:"Cardio",img:"https://assets.cdn.filesafe.space/kTM3JM4iRPx32TGnG6oD/media/67b676235f4d69de3005d966.jpeg",line:"Sample bio. Short sessions, big engine.",cert:"Certification to be added"}
];

const PLANS = [
  {name:"Starter",price:2500,best:false,features:["Gym floor access","1 group class per week","Locker access","Sample plan, confirm price"]},
  {name:"Pro",price:4000,best:true,features:["Gym floor access","Unlimited group classes","1 fitness assessment","Meal prep member discount","Sample plan, confirm price"]},
  {name:"Elite PT",price:9000,best:false,features:["Everything in Pro","8 personal training sessions","Custom meal guidance","Priority coach support","Sample plan, confirm price"]}
];

const DAYS = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];
const SCHEDULE = {
  Monday:[["6:00 AM","Strength Training","Sample Coach One"],["12:15 PM","Fat Loss Circuit","Sample Coach Two"],["5:30 PM","Muscle Building","Sample Coach Three"],["7:00 PM","Mobility and Stretch","Sample Coach Four"]],
  Tuesday:[["6:00 AM","Cardio Conditioning","Sample Coach Four"],["12:15 PM","Strength Training","Sample Coach One"],["5:30 PM","Fat Loss Circuit","Sample Coach Two"],["7:00 PM","Muscle Building","Sample Coach Three"]],
  Wednesday:[["6:00 AM","Muscle Building","Sample Coach Three"],["12:15 PM","Mobility and Stretch","Sample Coach Four"],["5:30 PM","Strength Training","Sample Coach One"],["7:00 PM","Fat Loss Circuit","Sample Coach Two"]],
  Thursday:[["6:00 AM","Fat Loss Circuit","Sample Coach Two"],["12:15 PM","Cardio Conditioning","Sample Coach Four"],["5:30 PM","Muscle Building","Sample Coach Three"],["7:00 PM","Strength Training","Sample Coach One"]],
  Friday:[["6:00 AM","Strength Training","Sample Coach One"],["12:15 PM","Muscle Building","Sample Coach Three"],["5:30 PM","Cardio Conditioning","Sample Coach Four"],["7:00 PM","Fat Loss Circuit","Sample Coach Two"]],
  Saturday:[["8:00 AM","Fat Loss Circuit","Sample Coach Two"],["10:00 AM","Strength Training","Sample Coach One"],["4:00 PM","Mobility and Stretch","Sample Coach Four"]],
  Sunday:[["9:00 AM","Mobility and Stretch","Sample Coach Four"],["11:00 AM","Cardio Conditioning","Sample Coach Four"],["4:00 PM","Open Gym Coaching","Sample Coach One"]]
};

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
function toast(msg){
  const t = document.createElement("div"); t.className = "toast"; t.textContent = msg;
  $("#toastRoot").appendChild(t); setTimeout(() => t.remove(), 3400);
}
function todayName(){ return DAYS[(new Date().getDay() + 6) % 7]; }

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
      <div class="macros"><span><b>${m.calories}</b> kcal</span><span><b>${m.protein}g</b> protein</span></div>
      <div class="meta-row">${(m.tags||[]).map(t => `<span class="badge badge-tag">${esc(t)}</span>`).join("")}<span class="badge badge-sample">Sample</span></div>
      <div class="spacer"></div>
      <button class="btn ${m.available ? "btn-primary" : "btn-soft"} btn-block" data-meal="${m.id}">${m.available ? "View and Order" : "View Details"}</button>
    </div>
  </article>`;
}
function planCard(p){
  return `<article class="card plan-card ${p.best ? "best" : ""}">
    ${p.best ? '<span class="best-tag">BEST VALUE</span>' : ""}
    <h3>${esc(p.name)}</h3>
    <div class="price">${etb(p.price)} <small>/ month sample</small></div>
    <ul>${p.features.map(f => `<li>${esc(f)}</li>`).join("")}</ul>
    <div class="spacer" style="flex:1"></div>
    <a class="btn ${p.best ? "btn-primary" : "btn-ghost"} btn-block" href="#/join?plan=${encodeURIComponent(p.name)}">Join ${esc(p.name)}</a>
  </article>`;
}
function sectionHead(eyebrow, title, lead, link){
  return `<div class="section-head"><div><div class="eyebrow">${eyebrow}</div><h2>${title}</h2>${lead ? `<p class="lead">${lead}</p>` : ""}</div>${link || ""}</div>`;
}
function pageHero(eyebrow, title, lead){
  return `<section class="page-hero"><div class="wrap"><div class="eyebrow">${eyebrow}</div><h1 style="font-size:clamp(2.2rem,5vw,3.6rem)">${title}</h1><p class="lead">${lead}</p></div></section>`;
}

/* Views */
function viewHome(){
  const featured = meals.filter(m => m.featured).slice(0,3);
  const today = SCHEDULE[todayName()] || [];
  return `
  <section class="hero">
    <img class="hero-bg" src="${IMG.hero}" alt="" onerror="this.remove()">
    <div class="hero-inner"><div class="wrap">
      <div class="eyebrow" style="color:#d9f99d">Sample gym in Addis Ababa</div>
      <h1>Train hard.<br>Eat <span class="hl">smart.</span><br>Stay consistent.</h1>
      <p>Programs, coaches, clear membership prices and healthy meal prep you can open with one QR scan. Demo content for Brave Wellness and Excellency Center, ready to replace with real prices, trainers and meals.</p>
      <div class="hero-ctas">
        <a class="btn btn-primary" href="#/join">Book a Trial</a>
        <a class="btn btn-ghost" href="#/menu">View Meal Menu</a>
      </div>
      <div class="hero-stats">
        <div class="hero-stat"><b>From ${etb(PLANS[0].price)}</b><span>per month, sample price</span></div>
        <div class="hero-stat"><b>${today.length} classes today</b><span>${todayName()} schedule</span></div>
        <div class="hero-stat"><b>QR Menu</b><span>food, price, protein in seconds</span></div>
      </div>
    </div></div>
  </section>

  <section class="section"><div class="wrap">
    ${sectionHead("Start with your goal","What are you training for?","Tap a goal. We route you to the right program and meals.")}
    <div class="grid grid-4">
      ${[["🔥","Lose Weight","Fat Loss Circuit plus low calorie meals.","#/programs?goal=Weight%20Loss"],
         ["💪","Build Muscle","Strength coaching plus high protein meals.","#/programs?goal=Strength"],
         ["⚡","Get Fit","Conditioning classes for every level.","#/programs?goal=Cardio"],
         ["🎯","Train With a Coach","One to one personal training.","#/trainers"]]
        .map(g => `<a class="card goal-card" href="${g[3]}"><div class="goal-icon">${g[0]}</div><h3>${g[1]}</h3><p class="muted">${g[2]}</p><b>Explore →</b></a>`).join("")}
    </div>
  </div></section>

  <section class="section section-alt"><div class="wrap">
    ${sectionHead("Programs","Popular programs","Sample programs. Real class names and coaches replace these at launch.",'<a class="btn btn-ghost btn-sm" href="#/programs">All Programs</a>')}
    <div class="grid grid-3">${PROGRAMS.slice(0,3).map(programCard).join("")}</div>
  </div></section>

  <section class="section"><div class="wrap">
    ${sectionHead("Today at the gym", todayName() + " schedule", "Sample timetable. Join buttons open a prefilled message in the final version.", '<a class="btn btn-ghost btn-sm" href="#/schedule">Full Schedule</a>')}
    ${today.map(schedRow).join("")}
  </div></section>

  <section class="section section-alt"><div class="wrap">
    ${sectionHead("Meal prep","Featured meals today","Photo, price, calories and protein on every dish. Scan the QR in the gym or open the menu here.",'<a class="btn btn-primary btn-sm" href="#/menu">Open QR Menu</a>')}
    <div class="grid grid-3">${featured.map(mealCard).join("")}</div>
  </div></section>

  <section class="section"><div class="wrap">
    ${sectionHead("Membership","Clear prices, no surprises","Sample prices in ETB. The real gym confirms plans, fees and terms before launch.",'<a class="btn btn-ghost btn-sm" href="#/membership">Compare Plans</a>')}
    <div class="grid grid-3" style="margin-top:18px">${PLANS.map(planCard).join("")}</div>
  </div></section>

  <section class="section section-alt"><div class="wrap">
    ${sectionHead("Coaches","Meet the trainers","Sample coach profiles. Real photos, names and certifications replace these.",'<a class="btn btn-ghost btn-sm" href="#/trainers">All Trainers</a>')}
    <div class="grid grid-4">${TRAINERS.map(trainerCard).join("")}</div>
  </div></section>

  <section class="section"><div class="wrap">
    <div class="card" style="padding:36px;display:grid;gap:14px">
      <div class="eyebrow">Visit us</div>
      <h2>First visit is easy.</h2>
      <p class="lead">Sample location in Addis Ababa. ${esc(settings.hours)}. Bring workout shoes and a towel. Staff confirm your trial by phone or message.</p>
      <div style="display:flex;gap:12px;flex-wrap:wrap">
        <a class="btn btn-primary" href="#/join">Book a Trial</a>
        <a class="btn btn-ghost" href="#/contact">Location and Contact</a>
        <a class="btn btn-soft" href="#/qr-poster">See QR Poster</a>
      </div>
    </div>
  </div></section>`;
}

function programCard(p){
  return `<article class="card">
    <img class="cover" src="${p.img}" alt="${esc(p.name)} sample photo" loading="lazy" onerror="this.onerror=null;this.src=IMG_FALLBACK">
    <div class="card-body">
      <span class="badge badge-tag">${esc(p.goal)}</span>
      <h3 style="margin-top:10px">${esc(p.name)}</h3>
      <p class="muted">${esc(p.desc)}</p>
      <div class="meta-row"><span class="badge badge-tag">${esc(p.intensity)}</span><span class="badge badge-tag">${esc(p.duration)}</span><span class="badge badge-tag">${esc(p.days)}</span></div>
      <p class="muted" style="font-size:.92rem">For: ${esc(p.who)}</p>
      <a class="btn btn-primary btn-block" href="#/join?program=${encodeURIComponent(p.name)}">Join This Program</a>
    </div>
  </article>`;
}
function viewPrograms(params){
  const goals = ["All","Strength","Weight Loss","Cardio","Mobility","Personal Training"];
  const active = params.get("goal") || "All";
  const list = PROGRAMS.filter(p => active === "All" || p.goal === active);
  return `${pageHero("Programs","Train with a plan","Filter by goal. Every program shows who it is for, intensity, duration and days, so beginners choose with confidence.")}
  <section class="section" style="padding-top:26px"><div class="wrap">
    <div class="chip-row">${goals.map(g => `<a class="chip ${g===active?"on":""}" href="#/programs${g==="All"?"":"?goal="+encodeURIComponent(g)}">${g}</a>`).join("")}</div>
    <div class="grid grid-3">${list.map(programCard).join("")}</div>
  </div></section>`;
}

function schedRow(row){
  const [time, name, coach] = row;
  return `<div class="sched-row">
    <div class="sched-time">${esc(time)}</div>
    <div class="sched-main"><b>${esc(name)}</b><span class="muted">with ${esc(coach)} · sample class</span></div>
    <a class="btn btn-soft btn-sm" href="#/join?program=${encodeURIComponent(name)}">Join Class</a>
  </div>`;
}
function viewSchedule(params){
  const day = DAYS.includes(params.get("day")) ? params.get("day") : todayName();
  const prog = params.get("program") || "All";
  const coach = params.get("coach") || "All";
  const progNames = ["All", ...new Set(Object.values(SCHEDULE).flat().map(r => r[1]))];
  const coachNames = ["All", ...new Set(Object.values(SCHEDULE).flat().map(r => r[2]))];
  let rows = SCHEDULE[day].filter(r => (prog==="All"||r[1]===prog) && (coach==="All"||r[2]===coach));
  return `${pageHero("Schedule","Can it fit your week?","Day tabs with today first, plus program and trainer filters. Sample timetable.")}
  <section class="section" style="padding-top:26px"><div class="wrap">
    <div class="day-tabs">${DAYS.map(d => `<a class="chip ${d===day?"on":""}" href="#/schedule?day=${d}">${d.slice(0,3)}${d===todayName()?" · Today":""}</a>`).join("")}</div>
    <div class="filters-bar">
      <select id="schedProgram" aria-label="Filter by program">${progNames.map(p => `<option ${p===prog?"selected":""}>${esc(p)}</option>`).join("")}</select>
      <select id="schedCoach" aria-label="Filter by trainer">${coachNames.map(c => `<option ${c===coach?"selected":""}>${esc(c)}</option>`).join("")}</select>
    </div>
    <h2 style="margin:14px 0 18px">${day}</h2>
    ${rows.length ? rows.map(schedRow).join("") : '<div class="empty-state">No classes match those filters on ' + day + '. Try another day or filter.</div>'}
  </div></section>`;
}

function trainerCard(t){
  return `<article class="card">
    <img class="cover cover-tall" src="${t.img}" alt="${esc(t.name)} sample photo" loading="lazy" onerror="this.onerror=null;this.src=IMG_FALLBACK">
    <div class="card-body">
      <span class="badge badge-tag">${esc(t.spec)}</span>
      <h3 style="margin-top:10px">${esc(t.name)}</h3>
      <p style="font-weight:700;margin:0">${esc(t.role)}</p>
      <p class="muted">${esc(t.line)}</p>
      <p class="muted" style="font-size:.9rem">${esc(t.cert)}</p>
      <a class="btn btn-soft btn-block" href="#/join?program=${encodeURIComponent("Personal Training with " + t.name)}">Train With Me</a>
    </div>
  </article>`;
}
function viewTrainers(params){
  const specs = ["All", ...new Set(TRAINERS.map(t => t.spec))];
  const active = params.get("spec") || "All";
  const list = TRAINERS.filter(t => active === "All" || t.spec === active);
  return `${pageHero("Trainers","People join people","Sample coach profiles. Real faces, specialties and certifications build trust at launch.")}
  <section class="section" style="padding-top:26px"><div class="wrap">
    <div class="chip-row">${specs.map(s => `<a class="chip ${s===active?"on":""}" href="#/trainers${s==="All"?"":"?spec="+encodeURIComponent(s)}">${s}</a>`).join("")}</div>
    <div class="grid grid-4">${list.map(trainerCard).join("")}</div>
  </div></section>`;
}

function viewMembership(){
  return `${pageHero("Membership","Clear prices in ETB","Three sample plans, best value highlighted. Real prices, joining fees and freeze terms are confirmed by the gym before launch.")}
  <section class="section" style="padding-top:36px"><div class="wrap">
    <div class="grid grid-3">${PLANS.map(planCard).join("")}</div>
    <h2 style="margin:52px 0 18px">Compare plans</h2>
    <div style="overflow-x:auto"><table class="compare">
      <tr><th>Feature</th><th>Starter</th><th>Pro</th><th>Elite PT</th></tr>
      <tr><td>Gym floor access</td><td>Yes</td><td>Yes</td><td>Yes</td></tr>
      <tr><td>Group classes</td><td>1 per week</td><td>Unlimited</td><td>Unlimited</td></tr>
      <tr><td>Fitness assessment</td><td>No</td><td>Yes</td><td>Yes</td></tr>
      <tr><td>Personal training</td><td>No</td><td>No</td><td>8 sessions</td></tr>
      <tr><td>Meal prep discount</td><td>No</td><td>Yes</td><td>Yes</td></tr>
    </table></div>
    <h2 style="margin:52px 0 18px">Membership questions</h2>
    ${faqItems([
      ["Can I try before joining?","In the final version the gym confirms the trial offer here. The demo Join page shows how a trial request works."],
      ["How do I pay?","Payment methods are confirmed by the gym at launch. No online payment is included in phase 1."],
      ["Can I freeze my membership?","Freeze and cancellation terms are written here once the gym provides them, so there are no surprises at reception."]
    ])}
  </div></section>`;
}
function faqItems(items){
  return items.map(([q,a]) => `<details class="faq"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("");
}

function viewMealPrep(){
  const featured = meals.filter(m => m.featured).slice(0,3);
  return `${pageHero("Meal Prep","Healthy food, ready at the gym","Meal prep for members: high protein, weight loss and muscle gain options with price, calories and protein on every dish. Sample menu.")}
  <section class="section" style="padding-top:26px"><div class="wrap">
    <div class="grid grid-3">
      ${[["1","Scan","Scan the QR code at reception or on the table."],
         ["2","Choose","Filter by goal and compare price, calories and protein."],
         ["3","Order or Pick Up","Send the prefilled message or ask at reception."]]
        .map(s => `<div class="card goal-card"><div class="goal-icon">${s[0]}</div><h3>${s[1]}</h3><p class="muted">${s[2]}</p></div>`).join("")}
    </div>
    <div style="display:flex;gap:12px;flex-wrap:wrap;margin:30px 0">
      <a class="btn btn-primary" href="#/menu">Open QR Menu</a>
      <a class="btn btn-ghost" href="#/qr-poster">See Printable QR Poster</a>
    </div>
    ${sectionHead("Featured","Popular this week","Featured dishes are controlled from the admin panel.")}
    <div class="grid grid-3">${featured.map(mealCard).join("")}</div>
  </div></section>`;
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
  <section class="page-hero" style="padding-bottom:0"><div class="wrap">
    <div class="eyebrow">QR Menu · Brave Wellness and Excellency Center</div>
    <h1 style="font-size:clamp(2.1rem,5vw,3.4rem)">Meal Menu</h1>
    <p class="lead">Available food with images, ETB prices, calories and protein. Sample menu, updated live from the admin demo.</p>
    ${settings.bannerOn ? `<div class="banner">${esc(settings.banner)}</div>` : ""}
  </div></section>
  <div class="menu-sticky"><div class="wrap">
    <div class="menu-tools">
      <input type="search" id="menuSearch" placeholder="Search chicken, shake, salad..." value="${esc(menuState.q)}" aria-label="Search meals">
      <select id="menuSort" aria-label="Sort meals">
        <option value="featured" ${menuState.sort==="featured"?"selected":""}>Sort: Featured</option>
        <option value="price" ${menuState.sort==="price"?"selected":""}>Price: Low to High</option>
        <option value="protein" ${menuState.sort==="protein"?"selected":""}>Highest Protein</option>
        <option value="calories" ${menuState.sort==="calories"?"selected":""}>Lowest Calories</option>
      </select>
      <label class="switch"><input type="checkbox" id="menuAvailable" ${menuState.availableOnly?"checked":""}> Available only</label>
      <button class="btn btn-soft btn-sm" id="shareMenu" type="button">Copy Menu Link</button>
    </div>
    <div class="chip-row" id="catChips">${cats.map(c => `<button class="chip ${c===menuState.cat?"on":""}" data-cat="${esc(c)}">${esc(c)}</button>`).join("")}</div>
    <div class="chip-row" id="goalChips">${goals.map(g => `<button class="chip ${g===menuState.goal?"on":""}" data-goal="${esc(g)}">${esc(g)}</button>`).join("")}</div>
  </div></div>
  <section class="section" style="padding-top:28px"><div class="wrap">
    <p class="muted" id="menuCount"></p>
    <div class="grid grid-3" id="menuGrid"></div>
    <div id="menuEmpty"></div>
  </div></section>`;
}
function renderMenuGrid(){
  const grid = $("#menuGrid"); if(!grid) return;
  const list = filteredMeals();
  grid.innerHTML = list.map(mealCard).join("");
  $("#menuCount").textContent = list.length + " meal" + (list.length === 1 ? "" : "s") + " shown. Sample prices in ETB.";
  $("#menuEmpty").innerHTML = list.length ? "" :
    `<div class="empty-state"><h3>Nothing matches</h3><p>Try another search, category or goal. Sold out items stay visible so you know what returns tomorrow.</p></div>`;
  bindMealButtons(grid);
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
  const msg = encodeURIComponent("Hello, I want to order: " + m.name + " (" + etb(m.price) + "). Is it available?");
  $("#modalRoot").innerHTML = `
  <div class="modal-backdrop" id="modalBackdrop">
    <div class="modal-sheet" role="dialog" aria-modal="true" aria-label="${esc(m.name)} details">
      <button class="modal-close" id="modalClose" aria-label="Close">✕</button>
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
          <a class="btn btn-primary btn-block ${m.available ? "" : "disabled"}" ${m.available ? `href="#/contact?order=${msg}"` : 'aria-disabled="true"'}>${m.available ? "Order or Ask (Demo)" : "Sold Out Today"}</a>
          <button class="btn btn-ghost btn-block" id="modalClose2">Back to Menu</button>
        </div>
        <p class="muted" style="font-size:.88rem;margin-top:14px">Demo order button. In the final version this opens Telegram or WhatsApp with the item name and price already written.</p>
      </div>
    </div>
  </div>`;
  const close = () => { $("#modalRoot").innerHTML = ""; };
  $("#modalClose").addEventListener("click", close);
  $("#modalClose2").addEventListener("click", close);
  $("#modalBackdrop").addEventListener("click", e => { if(e.target.id === "modalBackdrop") close(); });
}
function bindMealButtons(root=document){
  $$("[data-meal]", root).forEach(b => b.addEventListener("click", () => openMeal(b.dataset.meal)));
}

function viewAbout(params){
  const tabs = ["All","Gym Floor","Classes","Trainers","Meal Prep"];
  const active = params.get("tab") || "All";
  const photos = [
    {tab:"Gym Floor",img:IMG.hero,label:"Gym floor, sample photo"},
    {tab:"Gym Floor",img:IMG.floor,label:"Training floor, sample photo"},
    {tab:"Classes",img:IMG.dark,label:"Class area, sample photo"},
    {tab:"Trainers",img:TRAINERS[0].img,label:"Coach portrait, sample photo"},
    {tab:"Trainers",img:TRAINERS[1].img,label:"Coach training, sample photo"},
    {tab:"Meal Prep",img:meals[0].img,label:"Meal prep bowl, sample photo"},
    {tab:"Meal Prep",img:meals[9].img,label:"Protein smoothie, sample photo"}
  ].filter(p => active === "All" || p.tab === active);
  return `${pageHero("About","A gym that feels serious and welcoming","Sample story and gallery. Real facility photos, equipment list and member stories replace this at launch, with permission.")}
  <section class="section" style="padding-top:26px"><div class="wrap">
    <div class="grid grid-2" style="align-items:center;margin-bottom:44px">
      <img src="${IMG.floor}" alt="Gym floor sample photo onerror="this.onerror=null;this.src=IMG_FALLBACK"> style="border-radius:var(--card-radius);aspect-ratio:4/3;object-fit:cover;width:100%">
      <div>
        <div class="eyebrow">Our approach</div>
        <h2>Coaching, clear prices, real food.</h2>
        <p class="muted">The demo story: members get a program that fits their goal, a schedule they can actually follow, and meal prep that matches their training. The real gym story, founding year and equipment list go here.</p>
        <a class="btn btn-primary" href="#/join">Start With a Trial</a>
      </div>
    </div>
    <div class="chip-row">${tabs.map(t => `<a class="chip ${t===active?"on":""}" href="#/about${t==="All"?"":"?tab="+encodeURIComponent(t)}">${t}</a>`).join("")}</div>
    <div class="grid grid-3">${photos.map(p => `
      <figure class="card" style="margin:0"><img class="cover" src="${p.img}" alt="${esc(p.label)}" loading="lazy" onerror="this.onerror=null;this.src=IMG_FALLBACK">
      <figcaption class="card-body muted">${esc(p.label)}</figcaption></figure>`).join("")}
    </div>
  </div></section>`;
}

function viewContact(params){
  const order = params.get("order");
  return `${pageHero("Visit and Contact","Find us, message us","Sample location and contact details. Real address, map, phone, Telegram and WhatsApp are added before launch.")}
  <section class="section" style="padding-top:26px"><div class="wrap">
    ${order ? `<div class="banner">Demo order message ready: ${esc(decodeURIComponent(order))}<br><span class="muted">In the final version this text opens in Telegram or WhatsApp to the gym number.</span></div>` : ""}
    <div class="grid grid-2">
      <div class="card" style="padding:28px">
        <h3>Visit</h3>
        <p class="muted">Sample location, Addis Ababa.<br>Landmark and map link to be added.<br>${esc(settings.hours)}</p>
        <div style="display:grid;gap:10px">
          <a class="btn btn-primary" href="#/join">Book a Trial Visit</a>
          <a class="btn btn-ghost" href="#/schedule">See Class Schedule</a>
        </div>
      </div>
      <div class="card" style="padding:28px">
        <h3>Message</h3>
        <p class="muted">Phone: ${esc(settings.phone)}<br>Telegram: ${esc(settings.telegram)}<br>WhatsApp: ${esc(settings.whatsapp)}</p>
        <p class="muted">Demo buttons only. No real number is used in this demo.</p>
        <div style="display:grid;gap:10px">
          <button class="btn btn-soft" data-demo-contact>Call (Demo)</button>
          <button class="btn btn-soft" data-demo-contact>Telegram (Demo)</button>
          <button class="btn btn-soft" data-demo-contact>WhatsApp (Demo)</button>
        </div>
      </div>
    </div>
  </div></section>`;
}

function viewJoin(params){
  const plan = params.get("plan") || "";
  const program = params.get("program") || "";
  return `${pageHero("Join or Trial","Start with one visit","Short form only: name, phone, goal and preferred time. Demo form, nothing is sent or stored on a server.")}
  <section class="section" style="padding-top:26px"><div class="wrap">
    <div class="card form-card" id="joinCard">
      <form id="joinForm">
        <label class="field"><span>Your name</span><input type="text" name="name" required placeholder="Full name" autocomplete="name"></label>
        <label class="field"><span>Phone number</span><input type="tel" name="phone" required placeholder="09xx xxx xxx" autocomplete="tel"></label>
        <label class="field"><span>Your goal</span>
          <select name="goal" required>
            <option value="">Choose a goal</option>
            <option>Lose Weight</option><option>Build Muscle</option><option>Get Fit</option><option>Personal Training</option>
          </select></label>
        <label class="field"><span>Plan or program</span><input type="text" name="interest" value="${esc(plan || program)}" placeholder="Trial, Pro plan, Strength Training..."></label>
        <label class="field"><span>Preferred time</span>
          <select name="time" required>
            <option value="">Choose a time</option>
            <option>Morning</option><option>Midday</option><option>Evening</option>
          </select></label>
        <button class="btn btn-primary btn-block" type="submit">Request Trial (Demo)</button>
        <p class="muted" style="font-size:.9rem;margin-top:12px">Demo only. In the final version staff receive this request and call or message to confirm.</p>
      </form>
    </div>
  </div></section>`;
}
function bindJoin(){
  const form = $("#joinForm"); if(!form) return;
  form.addEventListener("submit", e => {
    e.preventDefault();
    const data = new FormData(form);
    $("#joinCard").innerHTML = `<div class="success-box">
      <div class="big-check">✓</div>
      <h2>Request received, ${esc(data.get("name"))}.</h2>
      <p class="muted">Demo success state. Goal: ${esc(data.get("goal"))}. Preferred time: ${esc(data.get("time"))}.<br>
      In the final version, gym staff call or message ${esc(data.get("phone"))} to confirm the trial.</p>
      <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:18px">
        <a class="btn btn-primary" href="#/menu">View Meal Menu</a>
        <a class="btn btn-ghost" href="#/schedule">See Schedule</a>
      </div>
    </div>`;
    toast("Demo trial request submitted.");
  });
}

function viewFaq(){
  return `${pageHero("FAQ","Questions, answered","Sample answers. The gym confirms trial, payment, freeze and meal pickup rules before launch.")}
  <section class="section" style="padding-top:26px"><div class="wrap">
    <h2 style="margin-bottom:16px">Membership</h2>
    ${faqItems([
      ["Can I try before joining?","The trial offer is confirmed by the gym. The Join page shows the short request flow."],
      ["How do I pay?","Payment methods are confirmed at launch. Online payment is phase 2."],
      ["Can I freeze my plan?","Freeze and cancellation terms are published here once the gym provides them."]
    ])}
    <h2 style="margin:36px 0 16px">Classes and Meal Prep</h2>
    ${faqItems([
      ["What should I bring to my first class?","Workout shoes, a towel and water. Arrive a few minutes early for your first visit."],
      ["How does the QR menu work?","Scan the QR code in the gym, filter by goal, check price, calories and protein, then order or ask at reception."],
      ["What if a meal is sold out?","Sold out meals stay visible with a Sold Out badge, so you know what returns when it is prepared again."],
      ["Can prices change?","Yes. Admin updates the menu and the same printed QR code keeps working. No reprinting."]
    ])}
  </div></section>`;
}

function viewPrivacy(){
  return `${pageHero("Privacy","Your details stay simple","Sample privacy text for the demo. Final wording is confirmed with the gym before launch.")}
  <section class="section" style="padding-top:26px"><div class="wrap" style="max-width:820px">
    <p class="muted">The join form asks for name, phone, goal and preferred time so gym staff can confirm a trial or membership enquiry. Details are not sold. You can ask the gym to remove your details at any time.</p>
    <p class="muted">Messages sent through Telegram or WhatsApp follow those platforms rules. This demo stores menu and design choices only in your browser local storage.</p>
  </div></section>`;
}

function viewQrPoster(){
  return `<section class="poster-wrap">
    <div class="poster">
      <div class="eyebrow">Brave Wellness and Excellency Center</div>
      <h1 style="font-size:2.6rem">Scan for<br>Meal Menu</h1>
      <p class="muted">Healthy meals with images, ETB prices, calories and protein.</p>
      <div class="qr-box"><img src="qr-menu.svg" alt="QR code linking to the demo meal menu"></div>
      <p class="poster-url">${MENU_URL}</p>
      <p class="muted">Point your phone camera at the code. No app needed.</p>
      <div class="no-print" style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:20px">
        <a class="btn btn-primary" href="qr-menu.svg" download="apex-fitness-demo-menu-qr.svg">Download QR SVG</a>
        <button class="btn btn-ghost" onclick="window.print()">Print Poster</button>
        <a class="btn btn-soft" href="#/menu">Open Menu</a>
      </div>
    </div>
  </section>`;
}

/* Admin demo */
function adminShell(active, title, body){
  const links = [
    ["dashboard","#/admin","Dashboard"],["items","#/admin/items","Menu Items"],
    ["add","#/admin/add","Add Item"],["categories","#/admin/categories","Categories"],
    ["qr","#/admin/qr","QR Code"],["settings","#/admin/settings","Settings"],
    ["login","#/admin/login","Login Screen"]
  ];
  return `<div class="wrap"><div class="admin-shell">
    <aside class="admin-side">
      <div class="eyebrow" style="padding:4px 13px">Admin Demo</div>
      ${links.map(l => `<a href="${l[1]}" class="${l[0]===active?"on":""}">${l[2]}</a>`).join("")}
      <a href="#/menu">Preview Menu ↗</a>
      <a href="#/qr-poster">QR Poster ↗</a>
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
      <a class="btn btn-soft" href="qr-menu.svg" download="apex-fitness-demo-menu-qr.svg">Download QR</a>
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
}
function mealForm(m){
  const isEdit = Boolean(m);
  m = m || {name:"",category:categories[0]?.name || "High Protein",price:400,calories:500,protein:35,carbs:40,fat:15,desc:"",ingredients:"",allergens:"",img:meals[0]?.img || IMG.floor,available:true,featured:false,tags:[],goals:["High Protein"]};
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
      desc:String(d.get("desc")).trim(), img:String(d.get("img")).trim() || IMG.floor,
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
}
function viewAdminQr(){
  return adminShell("qr","QR Code",`
    <div class="grid grid-2" style="align-items:start">
      <div class="card" style="padding:28px;text-align:center">
        <div class="qr-box"><img src="qr-menu.svg" alt="QR code linking to the demo meal menu"></div>
        <p class="poster-url" style="margin-top:16px">${MENU_URL}</p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:16px">
          <a class="btn btn-primary" href="qr-menu.svg" download="apex-fitness-demo-menu-qr.svg">Download QR SVG</a>
          <a class="btn btn-ghost" href="#/qr-poster">Printable Poster</a>
        </div>
      </div>
      <div class="card" style="padding:28px">
        <h3>How staff use it</h3>
        <p class="muted">Print the poster for reception and small cards for tables. The QR points to one permanent menu URL, so price and meal changes never need reprinting.</p>
        <p class="muted"><b>Warning:</b> do not change the menu URL after printing. If the domain changes, print a new QR.</p>
        <p class="muted">Final version adds high resolution print files and the real gym domain.</p>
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

/* Router */
function parseHash(){
  const raw = location.hash.replace(/^#/, "") || "/";
  const [path, query] = raw.split("?");
  return {path: path || "/", params:new URLSearchParams(query || "")};
}
function render(){
  const {path, params} = parseHash();
  const app = $("#app");
  $("#modalRoot").innerHTML = "";
  let html, after = null;
  if(path === "/" || path === "") html = viewHome();
  else if(path === "/programs") html = viewPrograms(params);
  else if(path === "/schedule"){ html = viewSchedule(params); after = () => {
    const go = () => {
      const p = $("#schedProgram").value, c = $("#schedCoach").value;
      location.hash = "#/schedule?day=" + encodeURIComponent(params.get("day") || todayName()) +
        "&program=" + encodeURIComponent(p) + "&coach=" + encodeURIComponent(c);
    };
    $("#schedProgram").addEventListener("change", go);
    $("#schedCoach").addEventListener("change", go);
  }; }
  else if(path === "/trainers") html = viewTrainers(params);
  else if(path === "/membership") html = viewMembership();
  else if(path === "/meal-prep") html = viewMealPrep();
  else if(path === "/menu"){ html = viewMenu(); after = bindMenu; }
  else if(path === "/about") html = viewAbout(params);
  else if(path === "/contact"){ html = viewContact(params); after = () =>
    $$("[data-demo-contact]").forEach(b => b.addEventListener("click", () =>
      toast("Demo button. Real phone, Telegram and WhatsApp are added before launch."))); }
  else if(path === "/join"){ html = viewJoin(params); after = bindJoin; }
  else if(path === "/faq") html = viewFaq();
  else if(path === "/privacy") html = viewPrivacy();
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
      <h1>404</h1><p>That page does not exist in the demo.</p>
      <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
        <a class="btn btn-primary" href="#/">Home</a>
        <a class="btn btn-ghost" href="#/membership">Membership</a>
        <a class="btn btn-soft" href="#/menu">QR Menu</a>
      </div></div></div></section>`;

  app.innerHTML = html;
  bindMealButtons(app);
  if(after) after();
  $$(".main-nav a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + path));
  window.scrollTo({top:0});
}
window.addEventListener("hashchange", render);
render();

// script.js — CONFIG + remplissage auto + lightbox + copier email
const CONFIG = {
  // Texte
  name: "Helena Casulli",
  subtitle: "Étudiante en architecture d’intérieur — ESAM Design (Paris 17e)",
  stage_dates: "En 2e année d’architecture d’intérieur à l’ESAM Design (Paris 17e) Je recherche stage (2 mois) — Juin à Septembre 2026",

  // Liens / assets
  profile_image: "assets/img/profile.jpg",
  portfolio_url: "https://helenacasulli.my.canva.site/portfolio",
  cv_url: "assets/docs/cv.pdf",

  // Contact
  email: "helena.casulli@icloud.com",
  phone: "+33 7 68 97 05 65", // mets "" si tu veux cacher
  location: "Paris / Île-de-France",
  availability: "Disponible à partir de juin 2026",
  school: "ESAM Design — Paris 17e",

  // À propos
  about_text:
    "En 2e année d’architecture d’intérieur à l’ESAM Design (Paris 17e), je conçois des espaces " +
    "fonctionnels et sensibles, en partant des contraintes réelles (circulation, lumière, usage). " +
    "Je travaille avec des intentions claires, puis j’affine par le détail : proportions, matières, " +
    "mobilier et ambiance. Je cherche un stage de 2 mois entre juin et septembre 2026 pour " +
    "progresser au contact d’une équipe et contribuer sur des projets concrets (plans, rendus, moodboards).",

  skills: [
    "Conception : zoning, circulation, intentions, moodboards, palettes matières",
    "Outils : AutoCAD , SketchUp, Sweet Home 3D, Canva",
    "Intérêts : rénovation, optimisation de petits espaces, scénographie et lumière"
  ],

  highlights: [
    "Rigoureuse et passionée",
    "Sens du détail : matières, proportions, cohérence d’ensemble",
    "Fichiers organisés, communication claire, délais respectés"
  ],

  // 6 projets (renomme les fichiers exactement comme ici)
  projects: [
    { src: "assets/img/project-01.jpg", title: "conception 3D", description: "Projet fin d'année : création d'un logement de 15m2 en architecture parasite inspirée de Piet Mondrian ." },
    { src: "assets/img/project-02.jpg", title: "conception 3D", description: "Projet fin d'année : création d'un logement de 15m2 en architecture parasite inspirée de Joris Laarman." },
    { src: "assets/img/project-03.jpg", title: "conception 3D", description: "Projet fin d'année : création d'un logement de 15m2 en architecture parasite inspirée de Joris Laarman." },
    { src: "assets/img/project-04.jpg", title: "Plan projet Duo", description: "Projet fin d'année : création d'un logement en colocation de 25m2." },
    { src: "assets/img/project-05.jpg", title: "Plan coupe 1", description: "Plan logement de 15m2 en architecture parasite inspirée de Joris Laarman." },
    { src: "assets/img/project-06.jpg", title: "Plan coupe 2", description: "Plan logement de 15m2 en architecture parasite inspirée de Joris Laarman." }
  ]
};

const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));

function escapeHTML(str){
  return String(str).replace(/[&<>"']/g, m => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"
  }[m]));
}

function applyBindings(){
  // text
  $$("[data-bind]").forEach(el=>{
    const k = el.getAttribute("data-bind");
    if (k in CONFIG) el.textContent = CONFIG[k];
  });

  // attributes
  $$("[data-bind-attr]").forEach(el=>{
    el.getAttribute("data-bind-attr").split(",").forEach(rule=>{
      const [attr, key] = rule.split(":").map(x=>x.trim());
      if (!attr || !key) return;

      if (key === "mailto") return el.setAttribute(attr, `mailto:${CONFIG.email}`);
      if (key === "tel") return el.setAttribute(attr, `tel:${(CONFIG.phone||"").replace(/\s/g,"")}`);
      if (key in CONFIG) el.setAttribute(attr, CONFIG[key]);
    });
  });

  // lists
  $$("[data-bind-list='skills']").forEach(ul=>{
    ul.innerHTML = CONFIG.skills.map(s=>`<li>${escapeHTML(s)}</li>`).join("");
  });
  $$("[data-bind-list='highlights']").forEach(ul=>{
    ul.innerHTML = CONFIG.highlights.map(s=>`<li>${escapeHTML(s)}</li>`).join("");
  });

  // phone optional
  const phoneRow = $("#phoneRow");
  if (!CONFIG.phone || !CONFIG.phone.trim()) phoneRow?.remove();

  $("#year").textContent = new Date().getFullYear();
}

/* Projects + lightbox */
let currentIndex = 0;
let lastFocus = null;

function renderProjects(){
  const grid = $("#projectsGrid");
  if (!grid) return;

  grid.innerHTML = CONFIG.projects.map((p,i)=>`
    <article class="project" tabindex="0" role="button" aria-label="Ouvrir : ${escapeHTML(p.title)}" data-index="${i}">
      <img class="project__img" src="${escapeHTML(p.src)}" alt="${escapeHTML(p.title)}" loading="lazy" decoding="async" />
      <div class="project__body">
        <h3 class="project__t">${escapeHTML(p.title)}</h3>
        <p class="project__d">${escapeHTML(p.description)}</p>
      </div>
    </article>
  `).join("");

  grid.addEventListener("click", (e)=>{
    const card = e.target.closest(".project");
    if (!card) return;
    openLightbox(Number(card.dataset.index), card);
  });

  grid.addEventListener("keydown", (e)=>{
    const card = e.target.closest(".project");
    if (!card) return;
    if (e.key === "Enter" || e.key === " "){
      e.preventDefault();
      openLightbox(Number(card.dataset.index), card);
    }
  });
}

function clamp(i){
  const n = CONFIG.projects.length;
  if (i < 0) return n-1;
  if (i >= n) return 0;
  return i;
}

function updateLightbox(){
  const p = CONFIG.projects[currentIndex];
  $("#lightboxImg").src = p.src;
  $("#lightboxImg").alt = p.title;
  $("#lightboxTitle").textContent = p.title;
  $("#lightboxDesc").textContent = p.description;
  $("#countLabel").textContent = `${currentIndex+1} / ${CONFIG.projects.length}`;
}

function openLightbox(index, focusedEl){
  const modal = $("#lightbox");
  if (!modal) return;

  lastFocus = focusedEl || document.activeElement;
  currentIndex = clamp(index);
  updateLightbox();

  modal.setAttribute("aria-hidden","false");
  document.body.style.overflow = "hidden";
  $(".modal__close")?.focus();
}

function closeLightbox(){
  const modal = $("#lightbox");
  modal.setAttribute("aria-hidden","true");
  document.body.style.overflow = "";
  lastFocus?.focus?.();
}

function next(){ currentIndex = clamp(currentIndex+1); updateLightbox(); }
function prev(){ currentIndex = clamp(currentIndex-1); updateLightbox(); }

function initLightbox(){
  const modal = $("#lightbox");
  if (!modal) return;

  $$("[data-close-modal]").forEach(el=>el.addEventListener("click", closeLightbox));
  $("#nextBtn")?.addEventListener("click", next);
  $("#prevBtn")?.addEventListener("click", prev);

  document.addEventListener("keydown", (e)=>{
    if (modal.getAttribute("aria-hidden") !== "false") return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") next();
    if (e.key === "ArrowLeft") prev();
  });

  // swipe
  let sx=null, sy=null;
  const th=40;
  modal.addEventListener("touchstart",(e)=>{
    const t=e.touches[0]; sx=t.clientX; sy=t.clientY;
  },{passive:true});
  modal.addEventListener("touchend",(e)=>{
    if (sx===null) return;
    const t=e.changedTouches[0];
    const dx=t.clientX-sx, dy=t.clientY-sy;
    if (Math.abs(dx)>Math.abs(dy) && Math.abs(dx)>th){
      dx<0 ? next() : prev();
    }
    sx=sy=null;
  },{passive:true});

  // focus trap minimal
  modal.addEventListener("keydown",(e)=>{
    if (e.key!=="Tab") return;
    const f = $$('button,[href],[tabindex]:not([tabindex="-1"])', modal).filter(x=>!x.disabled);
    if (!f.length) return;
    const first=f[0], last=f[f.length-1];
    if (e.shiftKey && document.activeElement===first){ e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement===last){ e.preventDefault(); first.focus(); }
  });
}

/* Contact */
function toast(msg){
  const t=$("#toast");
  if (!t) return;
  t.textContent = msg;
  clearTimeout(toast._t);
  toast._t = setTimeout(()=> t.textContent="", 2200);
}

async function copyEmail(){
  try{
    await navigator.clipboard.writeText(CONFIG.email);
    toast("Email copié.");
  }catch{
    const tmp=document.createElement("textarea");
    tmp.value=CONFIG.email;
    document.body.appendChild(tmp);
    tmp.select();
    document.execCommand("copy");
    tmp.remove();
    toast("Email copié.");
  }
}

function initContact(){
  $("#copyEmail")?.addEventListener("click", copyEmail);

  const phoneRow = $("#phoneRow");
  const btn = $("#togglePhone");
  if (phoneRow && btn){
    let visible=true;
    btn.addEventListener("click", ()=>{
      visible=!visible;
      phoneRow.querySelector(".row__v").style.display = visible ? "" : "none";
      btn.textContent = visible ? "Masquer" : "Afficher";
    });
  }
}

document.addEventListener("DOMContentLoaded", ()=>{
  applyBindings();
  renderProjects();
  initLightbox();
  initContact();
});

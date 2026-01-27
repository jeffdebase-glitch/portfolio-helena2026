/* --- CONFIGURATION --- */
const CONFIG = {
    name: "Helena Casulli",
    email: "ton.email@gmail.com", 
    linkedin: "https://linkedin.com/in/ton-profil",
    
    // C'est ICI qu'il y avait l'erreur. 
    // Avant c'était "aboutText", maintenant c'est "about_text" pour correspondre au HTML.
    about_text: "Étudiante en 2e année à l'ESAM Design, je développe une approche sensible de l'espace. Passionnée par les matières brutes et la lumière, je cherche à créer des lieux qui ont une âme. Mon objectif pour ce stage est d'apprendre les réalités du terrain et d'apporter mon aide sur les phases de conception (plans, 3D, moodboards).",
    
    // ICI aussi : "stage_desc" (et non stage_dates)
    stage_desc: "Recherche stage (2 mois) — Juin à Septembre 2026",

    skills: [
        "AutoCAD / SketchUp",
        "Suite Adobe (Indesign/Photoshop)",
        "Maquettes & Croquis main",
        "Twinmotion (Rendu 3D)",
        "Anglais courant"
    ],

    projects: [
        {
            title: "Appartement Haussmannien",
            desc: "Rénovation complète T3 - Paris",
            tags: "#Rénovation #Habitat",
            img: "./assets/projets/p01.jpg" 
        },
        {
            title: "Pop-up Store",
            desc: "Scénographie marque cosmétique",
            tags: "#Retail #Scéno",
            img: "./assets/projets/p02.jpg"
        },
        {
            title: "Maison de Campagne",
            desc: "Extension et réaménagement RDC",
            tags: "#Architecture #Bois",
            img: "./assets/projets/p03.jpg"
        }
    ]
};

/* --- LOGIQUE (NE PAS TOUCHER) --- */
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Remplir les textes
    document.querySelectorAll('[data-bind]').forEach(el => {
        const key = el.getAttribute('data-bind');
        if (CONFIG[key]) el.textContent = CONFIG[key];
    });

    document.querySelectorAll('[data-bind-attr]').forEach(el => {
        const [attr, key] = el.getAttribute('data-bind-attr').split(':');
        if (key === 'mailto') el.setAttribute(attr, 'mailto:' + CONFIG.email);
        else if (key === 'linkedin') el.setAttribute(attr, CONFIG.linkedin);
        else if (CONFIG[key]) el.setAttribute(attr, CONFIG[key]);
    });

    // 2. Remplir la liste Compétences
    const skillsList = document.querySelector('[data-bind-list="skills"]');
    if(skillsList) {
        CONFIG.skills.forEach(skill => {
            const li = document.createElement('li');
            li.textContent = "• " + skill;
            li.style.marginBottom = "0.5rem";
            skillsList.appendChild(li);
        });
    }

    // 3. Générer la Grille de Projets
    const grid = document.getElementById('projectsGrid');
    if(grid) {
        CONFIG.projects.forEach((proj) => {
            const card = document.createElement('div');
            card.className = 'work-item';
            card.innerHTML = `
                <img src="${proj.img}" class="work-img" alt="${proj.title}" loading="lazy">
                <div class="work-overlay">
                    <div class="work-title">${proj.title}</div>
                    <div class="work-tags">${proj.tags}</div>
                </div>
            `;
            card.addEventListener('click', () => openLightbox(proj));
            grid.appendChild(card);
        });
    }

    // 4. Système de Lightbox
    const modal = document.getElementById('lightbox');
    const modalImg = document.getElementById('lightboxImg');
    const modalTitle = document.getElementById('lightboxTitle');
    const modalDesc = document.getElementById('lightboxDesc');
    const closeModal = document.querySelectorAll('[data-close-modal]');

    function openLightbox(proj) {
        if(modal) {
            modalImg.src = proj.img;
            modalTitle.textContent = proj.title;
            modalDesc.textContent = proj.desc;
            modal.setAttribute('aria-hidden', 'false');
        }
    }

    if(closeModal) {
        closeModal.forEach(btn => btn.addEventListener('click', () => {
            modal.setAttribute('aria-hidden', 'true');
        }));
    }
});

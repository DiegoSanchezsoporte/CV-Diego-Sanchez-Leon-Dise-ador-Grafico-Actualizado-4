/* =========
   EDIT ME QUICK SETUP:
   - Replace placeholders (name, location, links)
   - Replace /assets/img/* images
   - Update portfolio items array below
   ========= */

const i18n = {
    es: {
        "theme.photo": "Foto",
        "theme.avatar": "Avatar",
        "theme.corporate": "Corporativo",
        "cta.download": "Descargar CV",
        "cta.portfolio": "Ver portafolio",
        "cta.contact": "Contactar",
        "cta.copyAts": "Copiar CV ATS",
        "cta.seePlans": "Ver planes",
        "cta.quote": "Cotizar",
        "cta.book": "Agendar",
        "hero.pill": "Disponible para proyectos y ofertas",
        "hero.role": "Diseñador/a Gráfico/a & UI/UX Designer | Branding • Social Media • Motion (AI)",
        "hero.sub": "Diseño piezas que convierten: identidad de marca, campañas para redes, interfaces UI/UX en Figma y motion/video con IA.",
        "hero.mediaBadge": "Portfolio • CV • ATS",
        "meta.locationLabel": "Ubicación",
        "meta.modeLabel": "Modalidad",
        "meta.modeValue": "Remoto / Híbrido",
        "meta.expLabel": "Experiencia",
        "about.title": "Sobre mí",
        "about.lead": "Combino diseño y estrategia: estética + claridad + conversión. Trabajo con procesos iterativos y entregables listos para producción.",
        "about.focusTitle": "Enfoque",
        "about.focusText": "Branding consistente, contenido que vende y experiencias UI/UX fáciles de usar. Motion/Video con IA para acelerar producción y tests creativos.",
        "about.processTitle": "Proceso",
        "about.processText": "Brief → investigación → concepto → diseño → iteración → handoff. Documentación clara para equipos y clientes.",
        "about.toolsTitle": "Herramientas",
        "about.toolsText": "Figma (Auto Layout, componentes, prototipos), Adobe (Ps/Ai/Id), Canva, After Effects/Premiere (opcional), IA generativa para mockups, copy y motion.",
        "skills.title": "Habilidades",
        "skills.lead": "Pensadas para ATS: keywords claras, sin adornos innecesarios.",
        "skills.hard": "Hard skills",
        "skills.soft": "Soft skills",
        "skills.soft1": "Comunicación con stakeholders",
        "skills.soft2": "Gestión de tiempos",
        "skills.soft3": "Pensamiento crítico",
        "skills.soft4": "Trabajo remoto",
        "skills.soft5": "Iteración con feedback",
        "services.title": "Servicios",
        "services.lead": "Paquetes diseñados para resultados: claridad, consistencia y conversión.",
        "services.brandingTitle": "Branding & Identidad",
        "services.branding1": "Logo + sistema visual",
        "services.branding2": "Manual de marca",
        "services.branding3": "Papelería y mockups",
        "services.socialTitle": "Diseño para RRSS",
        "services.social1": "Posts, stories, covers",
        "services.social2": "Ads y banners",
        "services.social3": "Plantillas editables",
        "services.uiuxTitle": "UI/UX",
        "services.uiux1": "Wireframes & prototipos en Figma",
        "services.uiux2": "UI kit / Design system",
        "services.uiux3": "Handoff para desarrollo",
        "services.printTitle": "Editorial & Impresión",
        "services.print1": "Flyers, catálogos, brochures",
        "services.print2": "Packaging básico",
        "services.print3": "PDFs listos para imprenta",
        "services.motionTitle": "Motion/Video + IA",
        "services.motion1": "Logo animation / intro",
        "services.motion2": "Reels y videos cortos",
        "services.motion3": "Assets generados con IA (mockups/variantes)",
        "services.fastTitle": "Entrega rápida",
        "services.fastText": "Trabajo por sprints: 48–72h para primeras propuestas (según alcance). Ideal para campañas y urgencias.",
        "portfolio.title": "Portafolio",
        "portfolio.lead": "Casos de ejemplo (EDIT ME): reemplaza textos e imágenes cuando crees tus links reales.",
        "portfolio.filterAll": "Todos",
        "portfolio.filterBranding": "Branding",
        "portfolio.filterSocial": "RRSS",
        "portfolio.filterUIUX": "UI/UX",
        "portfolio.filterMotion": "Motion/AI",
        "exp.title": "Experiencia",
        "exp.lead": "Estructura ATS-friendly: cargo, empresa, fechas, logros medibles.",
        "exp.item1": "Diseño de identidad y piezas RRSS, mejorando consistencia visual (placeholder).",
        "exp.item2": "Prototipos UI/UX en Figma para landing/pages (placeholder).",
        "exp.item3": "Entrega por sprints y handoff ordenado para equipos (placeholder).",
        "exp.item4": "Rediseño de flujo de conversión y pantallas clave (placeholder).",
        "exp.item5": "Sistema de componentes básico y guías de estilo (placeholder).",
        "edu.title": "Educación & Certificaciones",
        "edu.lead": "EDIT ME: agrega tu institución y cursos reales.",
        "pricing.title": "Planes",
        "pricing.lead": "Diseñados para clientes y fácil lectura para reclutadores (qué haces + cómo entregas).",
        "pricing.from": "Desde",
        "pricing.popular": "Más elegido",
        "pricing.s1": "12–20 piezas (posts/stories)",
        "pricing.s2": "2 formatos de ads",
        "pricing.s3": "1 plantilla editable",
        "pricing.p1": "Logo + sistema visual",
        "pricing.p2": "Mini manual de marca",
        "pricing.p3": "10 assets + mockups",
        "pricing.m1": "3–5 pantallas + prototipo",
        "pricing.m2": "UI kit básico",
        "pricing.m3": "1 video corto / animación",
        "contact.title": "Contacto",
        "contact.lead": "Respondo rápido. Envíame el brief o la oferta y te devuelvo propuesta/portafolio.",
        "contact.name": "Nombre",
        "contact.email": "Email",
        "contact.type": "¿Qué necesitas?",
        "contact.pick": "Selecciona una opción",
        "contact.message": "Mensaje",
        "contact.send": "Enviar",
        "contact.quickTitle": "Contacto rápido",
        "contact.quickText": "EDIT ME: agrega tu email y WhatsApp reales.",
        "footer.note": "Portafolio y CV optimizado para reclutadores y clientes.",
        "footer.micro": "Consejo ATS: para postulaciones, usa el “ATS Export” (resume-ats.txt) en PDF/DOCX simple."
    },
    en: {
        "theme.photo": "Photo",
        "theme.avatar": "Avatar",
        "theme.corporate": "Corporate",
        "cta.download": "Download CV",
        "cta.portfolio": "View portfolio",
        "cta.contact": "Contact",
        "cta.copyAts": "Copy ATS Resume",
        "cta.seePlans": "See plans",
        "cta.quote": "Request a quote",
        "cta.book": "Book a call",
        "hero.pill": "Open to projects and roles",
        "hero.role": "Graphic Designer & UI/UX Designer | Branding • Social Media • Motion (AI)",
        "hero.sub": "I design assets that convert: brand identity, social campaigns, UI/UX in Figma, and motion/video with AI acceleration.",
        "hero.mediaBadge": "Portfolio • CV • ATS",
        "meta.locationLabel": "Location",
        "meta.modeLabel": "Work mode",
        "meta.modeValue": "Remote / Hybrid",
        "meta.expLabel": "Experience",
        "about.title": "About",
        "about.lead": "I combine design and strategy: aesthetics + clarity + conversion. Iterative process with production-ready deliverables.",
        "about.focusTitle": "Focus",
        "about.focusText": "Consistent branding, content that sells, and usable UI/UX. Motion/AI to speed up production and creative testing.",
        "about.processTitle": "Process",
        "about.processText": "Brief → research → concept → design → iterate → handoff. Clear documentation for teams and clients.",
        "about.toolsTitle": "Tools",
        "about.toolsText": "Figma (Auto Layout, components, prototyping), Adobe (Ps/Ai/Id), Canva, After Effects/Premiere (optional), generative AI for mockups, copy, and motion.",
        "skills.title": "Skills",
        "skills.lead": "ATS-friendly: clean keywords, no unnecessary clutter.",
        "skills.hard": "Hard skills",
        "skills.soft": "Soft skills",
        "skills.soft1": "Stakeholder communication",
        "skills.soft2": "Time management",
        "skills.soft3": "Critical thinking",
        "skills.soft4": "Remote collaboration",
        "skills.soft5": "Feedback-driven iteration",
        "services.title": "Services",
        "services.lead": "Packages built for outcomes: clarity, consistency, and conversion.",
        "services.brandingTitle": "Branding & Identity",
        "services.branding1": "Logo + visual system",
        "services.branding2": "Brand guidelines",
        "services.branding3": "Stationery & mockups",
        "services.socialTitle": "Social Media Design",
        "services.social1": "Posts, stories, covers",
        "services.social2": "Ads & banners",
        "services.social3": "Editable templates",
        "services.uiuxTitle": "UI/UX",
        "services.uiux1": "Wireframes & Figma prototypes",
        "services.uiux2": "UI kit / Design system",
        "services.uiux3": "Developer-ready handoff",
        "services.printTitle": "Editorial & Print",
        "services.print1": "Flyers, catalogs, brochures",
        "services.print2": "Basic packaging",
        "services.print3": "Print-ready PDFs",
        "services.motionTitle": "Motion/Video + AI",
        "services.motion1": "Logo animation / intro",
        "services.motion2": "Reels and short videos",
        "services.motion3": "AI-generated assets (mockups/variants)",
        "services.fastTitle": "Fast delivery",
        "services.fastText": "Sprint-based work: 48–72h for first proposals (scope dependent). Ideal for campaigns and urgent needs.",
        "portfolio.title": "Portfolio",
        "portfolio.lead": "Demo case studies (EDIT ME): replace text and images once you create your real links.",
        "portfolio.filterAll": "All",
        "portfolio.filterBranding": "Branding",
        "portfolio.filterSocial": "Social",
        "portfolio.filterUIUX": "UI/UX",
        "portfolio.filterMotion": "Motion/AI",
        "exp.title": "Experience",
        "exp.lead": "ATS-friendly layout: role, company, dates, measurable wins.",
        "exp.item1": "Brand identity and social assets to improve consistency (placeholder).",
        "exp.item2": "UI/UX prototypes in Figma for landing/pages (placeholder).",
        "exp.item3": "Sprint delivery and clean handoff for teams (placeholder).",
        "exp.item4": "Conversion flow redesign and key screens (placeholder).",
        "exp.item5": "Basic component system and style guidelines (placeholder).",
        "edu.title": "Education & Certifications",
        "edu.lead": "EDIT ME: add your real institution and courses.",
        "pricing.title": "Plans",
        "pricing.lead": "Built for clients and easy for recruiters to scan (what you do + how you deliver).",
        "pricing.from": "From",
        "pricing.popular": "Most popular",
        "pricing.s1": "12–20 assets (posts/stories)",
        "pricing.s2": "2 ad formats",
        "pricing.s3": "1 editable template",
        "pricing.p1": "Logo + visual system",
        "pricing.p2": "Mini brand guide",
        "pricing.p3": "10 assets + mockups",
        "pricing.m1": "3–5 screens + prototype",
        "pricing.m2": "Basic UI kit",
        "pricing.m3": "1 short video / animation",
        "contact.title": "Contact",
        "contact.lead": "Fast response. Send the brief or job post and I’ll reply with a tailored proposal/portfolio.",
        "contact.name": "Name",
        "contact.email": "Email",
        "contact.type": "What do you need?",
        "contact.pick": "Pick an option",
        "contact.message": "Message",
        "contact.send": "Send",
        "contact.quickTitle": "Quick contact",
        "contact.quickText": "EDIT ME: add your real email and WhatsApp.",
        "footer.note": "Portfolio and CV optimized for recruiters and clients.",
        "footer.micro": "ATS tip: for applications, use the ATS export (resume-ats.txt) as a simple PDF/DOCX."
    }
};

const portfolioItems = [
    {
        id: "p1",
        category: "branding",
        img: "project-01.jpg",
        title_es: "Branding — Cafetería local (Demo)",
        title_en: "Branding — Local Coffee Shop (Demo)",
        tags: ["Branding", "Logo", "Guidelines"],
        tools: "Illustrator • Figma • Mockups",
        problem_es: "La marca no era consistente y no destacaba en RRSS.",
        problem_en: "Brand lacked consistency and didn’t stand out on social.",
        solution_es: "Sistema visual, tipografía, paleta y manual corto.",
        solution_en: "Visual system, typography, palette, and a short brand guide.",
        impact_es: "EDIT ME: +XX% reconocimiento (placeholder).",
        impact_en: "EDIT ME: +XX% brand recall (placeholder)."
    },
    {
        id: "p2",
        category: "branding",
        img: "project-02.jpg",
        title_es: "Identidad — Startup SaaS (Demo)",
        title_en: "Identity — SaaS Startup (Demo)",
        tags: ["Identity", "Logo", "System"],
        tools: "Illustrator • InDesign",
        problem_es: "Necesitaban una identidad seria para ventas B2B.",
        problem_en: "Needed a credible identity for B2B sales.",
        solution_es: "Logo, sistema de marca, assets y mockups.",
        solution_en: "Logo, brand system, assets, and mockups.",
        impact_es: "EDIT ME: mejora en conversión (placeholder).",
        impact_en: "EDIT ME: improved conversion (placeholder)."
    },
    {
        id: "p3",
        category: "social",
        img: "project-03.jpg",
        title_es: "RRSS — Campaña 20 piezas (Demo)",
        title_en: "Social — 20-Asset Campaign (Demo)",
        tags: ["Social Media", "Ads", "Templates"],
        tools: "Photoshop • Canva • Figma",
        problem_es: "Contenido sin línea gráfica ni coherencia.",
        problem_en: "Inconsistent visuals across content.",
        solution_es: "Plantillas, formatos y guías para publicación.",
        solution_en: "Templates, formats, and publishing guidelines.",
        impact_es: "EDIT ME: +XX% engagement (placeholder).",
        impact_en: "EDIT ME: +XX% engagement (placeholder)."
    },
    {
        id: "p4",
        category: "social",
        img: "project-04.jpg",
        title_es: "RRSS — Ads para ecommerce (Demo)",
        title_en: "Social — Ecommerce Ads (Demo)",
        tags: ["Ads", "Banners", "Conversion"],
        tools: "Photoshop • Illustrator",
        problem_es: "Creatividades no rendían en anuncios.",
        problem_en: "Ad creatives underperformed.",
        solution_es: "Variantes A/B, jerarquía visual y copy corto.",
        solution_en: "A/B variants, visual hierarchy, and concise copy.",
        impact_es: "EDIT ME: -XX% CPA (placeholder).",
        impact_en: "EDIT ME: -XX% CPA (placeholder)."
    },
    {
        id: "p5",
        category: "uiux",
        img: "project-05.jpg",
        title_es: "UI/UX — App de reservas (Demo)",
        title_en: "UI/UX — Booking App (Demo)",
        tags: ["UI", "UX", "Figma"],
        tools: "Figma • Prototyping • Components",
        problem_es: "Flujo confuso de reserva y pago.",
        problem_en: "Confusing booking and checkout flow.",
        solution_es: "Wireframes, prototipo y pantallas clave.",
        solution_en: "Wireframes, prototype, and key screens.",
        impact_es: "EDIT ME: +XX% completion (placeholder).",
        impact_en: "EDIT ME: +XX% completion (placeholder)."
    },
    {
        id: "p6",
        category: "uiux",
        img: "project-06.jpg",
        title_es: "UI — Landing B2B (Demo)",
        title_en: "UI — B2B Landing (Demo)",
        tags: ["Landing", "UI", "Conversion"],
        tools: "Figma • Design System",
        problem_es: "Landing no comunicaba propuesta de valor.",
        problem_en: "Landing didn’t communicate value proposition.",
        solution_es: "Jerarquía, secciones y CTA claros.",
        solution_en: "Clear hierarchy, sections, and CTAs.",
        impact_es: "EDIT ME: +XX% leads (placeholder).",
        impact_en: "EDIT ME: +XX% leads (placeholder)."
    },
    {
        id: "p7",
        category: "uiux",
        img: "project-07.jpg",
        title_es: "UI Kit — Componentes (Demo)",
        title_en: "UI Kit — Components (Demo)",
        tags: ["Components", "UI Kit", "Handoff"],
        tools: "Figma • Auto Layout",
        problem_es: "No había consistencia entre pantallas.",
        problem_en: "No consistency across screens.",
        solution_es: "Componentes, tokens y reglas de uso.",
        solution_en: "Components, tokens, and usage rules.",
        impact_es: "EDIT ME: -XX% tiempo diseño (placeholder).",
        impact_en: "EDIT ME: -XX% design time (placeholder)."
    },
    {
        id: "p8",
        category: "motion",
        img: "project-08.jpg",
        title_es: "Motion — Logo animation (Demo)",
        title_en: "Motion — Logo Animation (Demo)",
        tags: ["Motion", "Brand", "Video"],
        tools: "After Effects • AI Assist",
        problem_es: "Necesitaban intro para reels y ads.",
        problem_en: "Needed an intro for reels and ads.",
        solution_es: "Animación corta y export multi-formato.",
        solution_en: "Short animation + multi-format exports.",
        impact_es: "EDIT ME: +XX% retención (placeholder).",
        impact_en: "EDIT ME: +XX% retention (placeholder)."
    },
    {
        id: "p9",
        category: "motion",
        img: "project-09.jpg",
        title_es: "Video + IA — Variantes creativas (Demo)",
        title_en: "Video + AI — Creative Variants (Demo)",
        tags: ["AI", "Video", "Iteration"],
        tools: "AI Tools • Editing",
        problem_es: "Se requerían muchas variantes rápido.",
        problem_en: "Needed many variants quickly.",
        solution_es: "Pipeline con IA para mockups/copy + edición.",
        solution_en: "AI pipeline for mockups/copy + editing.",
        impact_es: "EDIT ME: -XX% tiempo producción (placeholder).",
        impact_en: "EDIT ME: -XX% production time (placeholder)."
    }
];

// ATS export (plain text). You can replace it with your real info.
const atsText = {
    es: `NOMBRE APELLIDO (EDIT ME)
Diseñador/a Gráfico/a & UI/UX Designer | Branding • Social Media • Motion (AI)
Ubicación: EDIT ME (Ciudad, País) | Modalidad: Remoto/Híbrido | Email: EDIT ME | Tel/WhatsApp: EDIT ME | LinkedIn: EDIT ME

PROFESSIONAL SUMMARY
Diseñador/a Gráfico/a y UI/UX con enfoque en branding, campañas para redes sociales, prototipado en Figma y motion/video con apoyo de IA. Trabajo por sprints, iteración con feedback y handoff claro para equipos. Keywords: Branding, Visual Identity, Social Media Design, UI, UX, Wireframes, Prototyping, Figma, Adobe, Motion Graphics, AI Tools.

SKILLS
Branding, Logo Design, Visual Identity, Brand Guidelines, Social Media Design, Ads, Banners, Typography, Grid Systems, Color Theory, UI Design, UX, Wireframes, Prototyping, Design Systems, Handoff, Figma, Photoshop, Illustrator, InDesign, Motion Graphics, Video Editing, AI Tools, Stakeholder Communication, Remote Collaboration.

WORK EXPERIENCE
Freelance Designer — EDIT ME (2023–Present)
- Brand identity and social assets to improve consistency (placeholder).
- UI/UX prototypes in Figma for landing/pages (placeholder).
- Sprint delivery and clean handoff for teams (placeholder).

UI/UX Case Study (Demo) — EDIT ME (2022–2023)
- Conversion flow redesign and key screens (placeholder).
- Basic component system and style guidelines (placeholder).

PROJECTS
- Branding: Coffee shop identity (logo, palette, guidelines) — EDIT ME
- Social campaign: 20-asset pack + ads variants — EDIT ME
- UI/UX: Booking app prototype (3–5 key screens) — EDIT ME
- Motion/AI: Logo animation + short video variants — EDIT ME

EDUCATION
EDIT ME: Graphic Design — Institution — Year
EDIT ME: UI/UX (Figma) — Course/Certification — Year

CERTIFICATIONS
EDIT ME: Add courses/certifications here
`,
    en: `NAME SURNAME (EDIT ME)
Graphic Designer & UI/UX Designer | Branding • Social Media • Motion (AI)
Location: EDIT ME | Work mode: Remote/Hybrid | Email: EDIT ME | Phone/WhatsApp: EDIT ME | LinkedIn: EDIT ME

PROFESSIONAL SUMMARY
Graphic Designer and UI/UX Designer focused on branding, social media campaigns, Figma prototyping, and motion/video accelerated with AI. Sprint-based delivery, feedback iteration, and developer-ready handoff. Keywords: Branding, Visual Identity, Social Media Design, UI, UX, Wireframes, Prototyping, Figma, Adobe, Motion Graphics, AI Tools.

SKILLS
Branding, Logo Design, Visual Identity, Brand Guidelines, Social Media Design, Ads, Banners, Typography, Grid Systems, Color Theory, UI Design, UX, Wireframes, Prototyping, Design Systems, Handoff, Figma, Photoshop, Illustrator, InDesign, Motion Graphics, Video Editing, AI Tools, Stakeholder Communication, Remote Collaboration.

WORK EXPERIENCE
Freelance Designer — EDIT ME (2023–Present)
- Brand identity and social assets to improve consistency (placeholder).
- UI/UX prototypes in Figma for landing/pages (placeholder).
- Sprint delivery and clean handoff for teams (placeholder).

UI/UX Case Study (Demo) — EDIT ME (2022–2023)
- Conversion flow redesign and key screens (placeholder).
- Basic component system and style guidelines (placeholder).

PROJECTS
- Branding: Coffee shop identity (logo, palette, guidelines) — EDIT ME
- Social: 20-asset campaign pack + ad variants — EDIT ME
- UI/UX: Booking app prototype (3–5 key screens) — EDIT ME
- Motion/AI: Logo animation + short video variants — EDIT ME

EDUCATION
EDIT ME: Graphic Design — Institution — Year
EDIT ME: UI/UX (Figma) — Course/Certification — Year

CERTIFICATIONS
EDIT ME: Add courses/certifications here
`
};

let currentLang = "es";
let currentFilter = "all";

function setYear() {
    const y = document.getElementById("year");
    if (y) y.textContent = new Date().getFullYear();
}

function applyI18n(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        const val = i18n[lang]?.[key];
        if (val) el.textContent = val;
    });

    renderPortfolio();
}

function setLangButtons(lang) {
    document.querySelectorAll("[data-lang]").forEach(btn => {
        btn.setAttribute("aria-pressed", btn.dataset.lang === lang ? "true" : "false");
    });
}

function setTheme(theme) {
    document.body.setAttribute("data-theme", theme);

    // Update pressed states
    document.querySelectorAll("[data-theme]").forEach(btn => {
        // avoid touching body
        if (btn.tagName.toLowerCase() === "button") {
            btn.setAttribute("aria-pressed", btn.dataset.theme === theme ? "true" : "false");
        }
    });

    // Swap hero image depending on theme
    const heroImage = document.getElementById("heroImage");
    if (!heroImage) return;

    if (theme === "avatar") {
        heroImage.src = "./avatar.png";
        heroImage.alt = "Avatar (placeholder) — EDIT ME";
    } else if (theme === "corporate") {
        heroImage.src = "./project-06.jpg";
        heroImage.alt = "Imagen corporativa (placeholder) — EDIT ME";
    } else {
        heroImage.src = "./profile.jpg";
        heroImage.alt = "Foto profesional (placeholder) — EDIT ME";
    }
}

function setFilter(filter) {
    currentFilter = filter;
    document.querySelectorAll(".filter-btn").forEach(btn => {
        const active = btn.dataset.filter === filter;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
    renderPortfolio();
}

function renderPortfolio() {
    const grid = document.getElementById("portfolioGrid");
    if (!grid) return;

    const items = portfolioItems.filter(it => currentFilter === "all" ? true : it.category === currentFilter);

    grid.innerHTML = items.map(it => {
        const title = currentLang === "es" ? it.title_es : it.title_en;
        const badge = it.category.toUpperCase();
        return `
      <article class="pcard">
        <img src="${it.img}" alt="${title}" loading="lazy" />
        <div class="pbody">
          <h3 class="ptitle">${title}</h3>
          <div class="pmeta">
            <span class="pbadge">${badge}</span>
            <span class="pbadge">${it.tools}</span>
          </div>
          <div class="pactions">
            <button class="btn btn-soft" type="button" data-open="${it.id}">
              ${currentLang === "es" ? "Ver detalle" : "View details"}
            </button>
            <a class="btn btn-ghost" href="#contact">
              ${currentLang === "es" ? "Cotizar" : "Request a quote"}
            </a>
          </div>
        </div>
      </article>
    `;
    }).join("");

    // Bind open buttons
    grid.querySelectorAll("[data-open]").forEach(btn => {
        btn.addEventListener("click", () => openModal(btn.dataset.open));
    });
}

function openModal(id) {
    const modal = document.getElementById("projectModal");
    const body = document.getElementById("modalBody");
    if (!modal || !body) return;

    const it = portfolioItems.find(x => x.id === id);
    if (!it) return;

    const title = currentLang === "es" ? it.title_es : it.title_en;
    const problem = currentLang === "es" ? it.problem_es : it.problem_en;
    const solution = currentLang === "es" ? it.solution_es : it.solution_en;
    const impact = currentLang === "es" ? it.impact_es : it.impact_en;

    body.innerHTML = `
    <h3>${title}</h3>
    <img src="${it.img}" alt="${title}" />
    <p><strong>${currentLang === "es" ? "Herramientas:" : "Tools:"}</strong> ${it.tools}</p>
    <p><strong>${currentLang === "es" ? "Problema:" : "Problem:"}</strong> ${problem}</p>
    <p><strong>${currentLang === "es" ? "Solución:" : "Solution:"}</strong> ${solution}</p>
    <p><strong>${currentLang === "es" ? "Impacto:" : "Impact:"}</strong> ${impact}</p>
    <p class="muted">${currentLang === "es"
            ? "EDIT ME: reemplaza este demo por un caso real (brief, proceso, iteraciones, entregables y métricas)."
            : "EDIT ME: replace this demo with a real case (brief, process, iterations, deliverables, metrics)."
        }</p>
  `;

    modal.showModal();
}

function closeModal() {
    const modal = document.getElementById("projectModal");
    if (modal?.open) modal.close();
}

async function copyAts() {
    const text = atsText[currentLang] || atsText.es;
    try {
        await navigator.clipboard.writeText(text);
        toast(currentLang === "es" ? "CV ATS copiado ✅" : "ATS resume copied ✅");
    } catch {
        // fallback
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
        toast(currentLang === "es" ? "CV ATS copiado ✅" : "ATS resume copied ✅");
    }
}

let toastTimer = null;
function toast(msg) {
    let el = document.getElementById("toast");
    if (!el) {
        el = document.createElement("div");
        el.id = "toast";
        el.style.position = "fixed";
        el.style.left = "50%";
        el.style.bottom = "18px";
        el.style.transform = "translateX(-50%)";
        el.style.padding = "10px 12px";
        el.style.borderRadius = "999px";
        el.style.background = "rgba(0,0,0,.65)";
        el.style.color = "white";
        el.style.border = "1px solid rgba(255,255,255,.2)";
        el.style.zIndex = "9999";
        document.body.appendChild(el);
    }
    el.textContent = msg;
    el.style.opacity = "1";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.style.opacity = "0"; }, 1600);
}

function bindUI() {
    // Language
    document.querySelectorAll("[data-lang]").forEach(btn => {
        btn.addEventListener("click", () => {
            const lang = btn.dataset.lang;
            setLangButtons(lang);
            applyI18n(lang);
        });
    });

    // Theme
    document.querySelectorAll("button[data-theme]").forEach(btn => {
        btn.addEventListener("click", () => setTheme(btn.dataset.theme));
    });

    // Filters
    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.addEventListener("click", () => setFilter(btn.dataset.filter));
    });

    // ATS copy buttons
    document.getElementById("copyAtsBtn")?.addEventListener("click", copyAts);
    document.getElementById("copyAtsBtn2")?.addEventListener("click", copyAts);

    // Modal close
    document.getElementById("modalClose")?.addEventListener("click", closeModal);
    document.getElementById("projectModal")?.addEventListener("click", (e) => {
        if (e.target?.id === "projectModal") closeModal();
    });
    window.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeModal();
    });

    // Contact form
    const form = document.getElementById("contactForm");
    const note = document.getElementById("formNote");

    form?.addEventListener("submit", (e) => {
        e.preventDefault();
        const fd = new FormData(form);
        const name = (fd.get("name") || "").toString().trim();
        const email = (fd.get("email") || "").toString().trim();
        const type = (fd.get("type") || "").toString().trim();
        const message = (fd.get("message") || "").toString().trim();

        const errors = [];
        if (!name) errors.push(currentLang === "es" ? "Nombre requerido." : "Name is required.");
        if (!email || !email.includes("@")) errors.push(currentLang === "es" ? "Email válido requerido." : "Valid email required.");
        if (!type) errors.push(currentLang === "es" ? "Selecciona el tipo." : "Select the type.");
        if (!message || message.length < 12) errors.push(currentLang === "es" ? "Mensaje muy corto." : "Message is too short.");

        if (errors.length) {
            if (note) note.textContent = errors.join(" ");
            return;
        }

        // Static-site friendly: show success + optional mailto fallback
        if (note) note.textContent = currentLang === "es"
            ? "Listo ✅ Copia este mensaje y envíalo por email/LinkedIn si quieres. (EDIT ME: conecta a un formulario real)."
            : "Done ✅ You can copy this message and send it via email/LinkedIn. (EDIT ME: connect a real form endpoint).";

        toast(currentLang === "es" ? "Mensaje validado ✅" : "Message validated ✅");
        form.reset();
    });
}

(function init() {
    setYear();
    bindUI();
    setLangButtons("es");
    applyI18n("es");
    setTheme("photo");
    setFilter("all");
})();

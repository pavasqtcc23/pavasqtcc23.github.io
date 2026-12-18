/* =========================================================
   PAUL VASQUEZ TECCO — Interacción
   ========================================================= */


/* ---------------- TEXTOS EN ESPAÑOL ----------------
   El inglés está escrito en el HTML.
   Acá está la traducción de cada texto marcado con data-i18n.  */

const SPANISH = {
    "role": "compositor",
    "nav-compositions": "obras",
    "nav-about": "biografía",
    "nav-contact": "contacto",
    "h-compositions": "Obras",
    "h-about": "Biografía",
    "h-contact": "Contacto",
    "l-instr": "Instrumentación",
    "l-dur": "Duración",
    "strings": "Cuerdas",
    "scores": "Partituras disponibles a pedido.",
    "bio-1": "Paul Vasquez Tecco es un compositor radicado en Argentina cuya música se mueve entre la sala de concierto y el estudio: desde la escritura de cámara y orquestal hasta lo ambient, electrónico y experimental.",
    "bio-2": "La música estuvo en el centro de su vida desde chico. Aprendió piano por su cuenta a temprana edad y más tarde la guitarra, aprendiendo de oído, por curiosidad y escribiendo sus propias piezas. Ese camino autodidacta lo llevó hacia la música de concierto, que sigue siendo su mayor pasión.",
    "bio-3": "Hoy su obra explora el encuentro entre instrumentos acústicos, sonido electrónico y atmósfera. Su catálogo incluye piezas para quinteto de vientos, ensamble de cámara y orquesta.",
    "contact-line": "Para encargos, colaboraciones y pedidos de partituras:"
};


/* Guardar y leer preferencias (si el navegador lo permite) */
function savePref(key, value) {
    try { localStorage.setItem(key, value); } catch (e) {}
}
function readPref(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
}


/* ---------------- IDIOMA ---------------- */

const translatable = document.querySelectorAll("[data-i18n]");
translatable.forEach(el => { el.dataset.en = el.textContent.trim().replace(/\s+/g, " "); });

const langButtons = document.querySelectorAll(".lang button");

function setLanguage(lang) {
    translatable.forEach(el => {
        const key = el.dataset.i18n;
        el.textContent = (lang === "es" && SPANISH[key]) ? SPANISH[key] : el.dataset.en;
    });
    document.documentElement.lang = lang;
    langButtons.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    savePref("lang", lang);
}

langButtons.forEach(b => b.addEventListener("click", () => setLanguage(b.dataset.lang)));

/* Idioma inicial: el elegido antes o, si no, el del navegador */
const savedLang = readPref("lang");
const browserSpanish = (navigator.language || "").toLowerCase().startsWith("es");
setLanguage(savedLang || (browserSpanish ? "es" : "en"));


/* ---------------- MODO CLARO / OSCURO ---------------- */

const themeButton = document.querySelector(".theme-toggle");

themeButton.addEventListener("click", () => {
    const light = document.body.classList.toggle("light");
    savePref("theme", light ? "light" : "dark");
});


/* ---------------- MENÚ: marca la sección visible ---------------- */

const navLinks = document.querySelectorAll(".navigation a");
const sections = [...navLinks]
    .map(link => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

if ("IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            navLinks.forEach(link => {
                link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
            });
        });
    }, { rootMargin: "-40% 0px -55% 0px" });

    sections.forEach(section => navObserver.observe(section));
}


/* ---------------- APARICIÓN SUAVE AL BAJAR ---------------- */

const revealItems = document.querySelectorAll(".photo, .section");

if ("IntersectionObserver" in window) {
    revealItems.forEach(item => item.classList.add("reveal"));

    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    revealItems.forEach(item => revealObserver.observe(item));
}

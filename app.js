/**
 * СК «Династия» — Flagship Multi-Object Controller (v2)
 *
 * 1. Замените SITE_CONFIG на реальные контакты, реквизиты и файл аватарки из Instagram.
 * 2. Новые объекты завтра добавляются прямо в массив TOUR_ITEMS ниже.
 */
const SITE_CONFIG = {
  isPlaceholder: false,
  avatarUrl: "./assets/img/tilda-logo-mark.png",
  phoneDisplay: "+7 (918) 777-77-84",
  phoneHref: "tel:+79187777784",
  email: "",
  city: "Краснодар, п. Индустриальный, ул. Лазурная, 62–64",
  requisites:
    "ИП Колентеев Денис Васильевич · ИНН 236500327916 · ОГРНИП 316237500010651 · г. Краснодар, п. Индустриальный, ул. Лазурная, 62.",
  leadEndpoint: "",
};

const CASE_GALLERIES = {
  "ryab-26": [
    { src: "./assets/img/cases/ryab-facade.webp", cap: "Объект №02 · СНТ «Аэропорт», ул. Рябиновая, 26 — фасад из тёмного кирпича" },
    { src: "./assets/img/cases/ryab-gate.webp", cap: "Ул. Рябиновая, 26 — фасадный забор на кирпичных столбах и откатные ворота" },
    { src: "./assets/img/cases/ryab-terrace.webp", cap: "Ул. Рябиновая, 26 — крытая терраса во двор с витражным выходом" },
    { src: "./assets/img/cases/ryab-living.webp", cap: "Ул. Рябиновая, 26 — кухня-гостиная 22,4 м² с 3D-стеной, котлом и коллектором тёплого пола" },
    { src: "./assets/img/cases/ryab-hall.webp", cap: "Ул. Рябиновая, 26 — холл с деревянной акцентной стеной и керамогранитом" },
    { src: "./assets/img/cases/ryab-bath-1.webp", cap: "Ул. Рябиновая, 26 — готовый санузел в графитовом керамограните с ванной и окном" },
    { src: "./assets/img/cases/ryab-bath-2.webp", cap: "Ул. Рябиновая, 26 — современная межкомнатная дверь с чёрной фурнитурой" },
    { src: "./assets/img/cases/ryab-bed-1.webp", cap: "Ул. Рябиновая, 26 — готовая спальня №1 с ламинатом и светлой отделкой" },
    { src: "./assets/img/cases/ryab-bed-2.webp", cap: "Ул. Рябиновая, 26 — готовая спальня №2 с акцентными обоями" },
    { src: "./assets/img/cases/ryab-bed-3.webp", cap: "Ул. Рябиновая, 26 — готовая спальня №3 с ботаническими обоями и радиатором" },
    { src: "./assets/img/cases/ryab-neighbor.webp", cap: "Ул. Рябиновая, 26 — соседний кирпичный дом в комплексе (тёплый терракотовый кирпич)" },
    { src: "./assets/img/cases/ryab-plan.webp", cap: "Ул. Рябиновая, 26 — поэтажная планировка 11,75 × 7,41 м (~87 м²)" },
  ],
  "izhs-77": [
    { src: "./assets/img/cases/izhs77-facade.webp", cap: "Объект №03 · Дом 77 м² (Краснодар, ИЖС) — визуализация фасада" },
    { src: "./assets/img/cases/izhs77-plan.webp", cap: "Объект №03 · Дом 77 м² — 3D-планировка (кухня 18,8 м², 3 спальни, с/у 6,5 м², холл 10,7 м²)" },
  ],
  "proj-1": [
    { src: "./assets/img/cases/proj-1-a.webp", cap: "КК «Лазурный» · Проект 01 (90 м², 3,5 сотки ИЖС · г. Краснодар, ул. Лазурная, 62)" },
    { src: "./assets/img/cases/proj-1-b.webp", cap: "Проект 01 — планировка: 2 спальни по 12 м², кухня 23,3 м², холл 10,8 м², с/у 4,5 м²" },
  ],
  "proj-2": [
    { src: "./assets/img/cases/proj-2-a.webp", cap: "КК «Лазурный» · Проект 02 (90 м², 3,5 сотки ИЖС · г. Краснодар, ул. Лазурная, 62)" },
    { src: "./assets/img/cases/proj-2-b.webp", cap: "Проект 02 — планировка: 3 спальни (17,1 / 14,3 / 11,0 м²), кладовая 5 м², кухня 20,4 м², с/у 5,8 м²" },
  ],
  "proj-3": [
    { src: "./assets/img/cases/proj-3-a.webp", cap: "КК «Лазурный» · Проект 03 (90 м², 3,5 сотки ИЖС · г. Краснодар, ул. Лазурная, 62)" },
    { src: "./assets/img/cases/proj-3-b.webp", cap: "Проект 03 — планировка: 3 спальни (14,3 / 13,8 / 11,0 м²), кладовая 5 м², кухня 20,4 м², с/у 5,8 м²" },
  ],
  "dom-1": [
    { src: "./assets/img/cases/dom-1-a.webp", cap: "Дом №1 · 97 м² — г. Краснодар, п. Российский, ул. Еловая, 8 (кадастр 23:43:0124007:501 · сдан 05.07.2023)" },
    { src: "./assets/img/cases/dom-1-b.webp", cap: "Дом №1 · 97 м² (ул. Еловая, 8) — фасад и участок" },
    { src: "./assets/img/cases/dom-1-c.webp", cap: "Дом №1 · 97 м² (ул. Еловая, 8) — ракурс дома" },
    { src: "./assets/img/cases/dom-1-plan.webp", cap: "Дом №1 · 97 м² — планировка: 3 спальни (15,4 / 12,6 / 10,2 м²), кухня-гостиная 22,9 м², с/у 4,7 м²" },
  ],
  "dom-2": [
    { src: "./assets/img/cases/dom-2-a.webp", cap: "Дом №2 · 90 м² — г. Краснодар, п. Российский, ул. Рязанская, 70/1 (кадастр 23:43:0124007:67 · сдан 12.07.2023)" },
    { src: "./assets/img/cases/dom-2-b.webp", cap: "Дом №2 · 90 м² (ул. Рязанская, 70/1) — фасад и отмостка" },
    { src: "./assets/img/cases/dom-2-c.webp", cap: "Дом №2 · 90 м² (ул. Рязанская, 70/1) — ракурс дома" },
    { src: "./assets/img/cases/dom-2-d.webp", cap: "Дом №2 · 90 м² (ул. Рязанская, 70/1) — двор и подъезд" },
    { src: "./assets/img/cases/dom-2-e.webp", cap: "Дом №2 · 90 м² — планировка 1-го этажа + опциональная мансарда (2-й этаж)" },
  ],
  "dom-3": [
    { src: "./assets/img/cases/dom-3-a.webp", cap: "Дом №3 · 85 м² — г. Краснодар, п. Российский, ул. Рязанская, 70 (кадастр 23:43:0124007:492 · сдан 09.07.2023)" },
    { src: "./assets/img/cases/dom-3-b.webp", cap: "Дом №3 · 85 м² (ул. Рязанская, 70) — фасад и крыльцо" },
    { src: "./assets/img/cases/dom-3-c.webp", cap: "Дом №3 · 85 м² (ул. Рязанская, 70) — вид со двора" },
    { src: "./assets/img/cases/dom-3-d.webp", cap: "Дом №3 · 85 м² (ул. Рязанская, 70) — участок и периметр" },
    { src: "./assets/img/cases/dom-3-plan.webp", cap: "Дом №3 · 85 м² — планировка: 3 спальни (14,3 / 13,8 / 11,0 м²), кладовая 5 м², кухня 20,4 м²" },
  ],
  "dom-4": [
    { src: "./assets/img/cases/dom-4-a.webp", cap: "Дом №4 · 97 м² — г. Краснодар, п. Российский, ул. Еловая, 8 (кадастр 23:43:0124007:493 · сдан 16.07.2023)" },
    { src: "./assets/img/cases/dom-4-b.webp", cap: "Дом №4 · 97 м² (ул. Еловая, 8) — ракурс фасада и участка" },
    { src: "./assets/img/cases/dom-4-c.webp", cap: "Дом №4 · 97 м² — планировка: 3 спальни (17,1 / 14,3 / 11,0 м²), кладовая 5 м², кухня 20,4 м²" },
  ],
  "dom-5": [
    { src: "./assets/img/cases/dom-5-a.webp", cap: "Дом №5 · 77 м² — г. Краснодар, п. Российский, ул. Рязанская, в районе 76, уч. 2 (кадастр 23:43:0124007:492 · сдан 21.07.2023)" },
    { src: "./assets/img/cases/dom-5-b.webp", cap: "Дом №5 · 77 м² (ул. Рязанская, р-н 76, уч. 2) — фасад и участок" },
    { src: "./assets/img/cases/dom-5-c.webp", cap: "Дом №5 · 77 м² (ул. Рязанская, р-н 76, уч. 2) — ракурс дома" },
    { src: "./assets/img/cases/dom-5-plan.webp", cap: "Дом №5 · 77 м² — планировка: 2 спальни по 12 м², кухня 23,3 м², холл 10,8 м², с/у 4,5 м²" },
  ],
  "dom-6": [
    { src: "./assets/img/cases/dom-6-b.webp", cap: "Дом №6 · 78 м² — г. Краснодар, Калининский с/о, п. Победитель, ул. Весенняя, 2/А (кадастр 23:43:0121027:430 · сдан 23.06.2023)" },
    { src: "./assets/img/cases/dom-6-a.webp", cap: "Дом №6 · 78 м² (п. Победитель, ул. Весенняя, 2/А) — выход во двор и фасад" },
    { src: "./assets/img/cases/dom-6-c.webp", cap: "Дом №6 · 78 м² — план дома (11,4 × 8 м: 3 комнаты, кухня 17 м²) и посадка на участке с парковкой на 2 авто" },
  ],
  finish: [
    { src: "./assets/img/cases/warm-floor.webp", cap: "Укладка контуров водяного тёплого пола по армирующей сетке" },
    { src: "./assets/img/cases/finish-1.webp", cap: "Готовый санузел: плитка, инсталляция и зеркало с подсветкой" },
    { src: "./assets/img/cases/finish-2.webp", cap: "Холл после отделки: керамогранит, точечный свет и входная дверь" },
    { src: "./assets/img/cases/finish-3.webp", cap: "Готовая комната с чистовой отделкой, радиатором и розетками" },
    { src: "./assets/img/cases/ryab-living.webp", cap: "Кухня-гостиная под ключ: 3D-акцентная стена, котёл и коллектор тёплого пола (ул. Рябиновая, 26)" },
    { src: "./assets/img/cases/ryab-hall.webp", cap: "Прихожая с рельефной деревянной отделкой, керамогранитом и точечным светом" },
  ],
};

const TOUR_ITEMS = {
  "promo-build": {
    type: "video",
    portrait: false,
    src: "./assets/video/promo-build.mp4?v=3",
    poster: "./assets/video/promo-build-poster.webp?v=3",
    caption: "Промо СК «Династия» · Строительство кирпичного дома с нуля до тёплого вечера (0:17 · автозапуск при прокрутке)",
    hasAudio: false,
  },
  "house-3d": {
    type: "3d",
    caption: "Интерактивная 3D-студия СК «Династия» · 3 реальные планировки, снятие кровли и прогулка внутри комнат от первого лица",
  },
  "lazurnaya-64": {
    type: "video",
    portrait: true,
    src: "./assets/video/tour-lazurnaya64.mp4",
    poster: "./assets/video/tour-lazurnaya64-poster.webp",
    caption: "Живой обзор · Объект №01: п. Индустриальный, ул. Лазурная, 64 (0:58 · нажмите «Включить звук» для комментариев)",
    hasAudio: true,
  },
  "ryabinovaya-26": {
    type: "video",
    portrait: true,
    src: "./assets/video/tour-ryabinovaya26.mp4",
    poster: "./assets/video/tour-ryabinovaya26-poster.webp",
    caption: "Живой обзор · Объект №02: СНТ «Аэропорт», ул. Рябиновая, 26 — готовый дом с ремонтом (0:52 · нажмите «Включить звук»)",
    hasAudio: true,
  },
  "ryabinovaya-26-stage": {
    type: "video",
    portrait: true,
    src: "./assets/video/tour-ryabinovaya26-stage.mp4",
    poster: "./assets/video/tour-ryabinovaya26-stage-poster.webp",
    caption: "Этап предчистовой и ремонта · СНТ «Аэропорт», ул. Рябиновая, 26: перекрытия, разводка электрики, стяжка и штукатурка до чистовой отделки (0:33)",
    hasAudio: true,
  },
};

(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ------------------------------------------------------------------------
     1. Hydrate Configurable Contacts, Requisites & Instagram Avatar
     ------------------------------------------------------------------------ */
  function hydrateConfig() {
    document.querySelectorAll('[data-contact="avatar"]').forEach((img) => {
      if (SITE_CONFIG.avatarUrl) img.src = SITE_CONFIG.avatarUrl;
    });

    document.querySelectorAll('[data-contact="phone-link"]').forEach((el) => {
      el.textContent = SITE_CONFIG.phoneDisplay;
      if (SITE_CONFIG.phoneHref) el.setAttribute("href", SITE_CONFIG.phoneHref);
    });

    document.querySelectorAll('[data-contact="email-link"]').forEach((el) => {
      el.textContent = SITE_CONFIG.email;
      if (!SITE_CONFIG.isPlaceholder) el.setAttribute("href", "mailto:" + SITE_CONFIG.email);
    });

    document.querySelectorAll('[data-contact="city"]').forEach((el) => {
      el.textContent = SITE_CONFIG.city;
    });

    document.querySelectorAll('[data-contact="requisites"]').forEach((el) => {
      el.textContent = SITE_CONFIG.requisites;
    });

    const banner = document.getElementById("placeholderBanner");
    if (banner && !SITE_CONFIG.isPlaceholder) banner.hidden = true;

    const yearEl = document.getElementById("yearNow");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     2. Silky Nordgate-Grade Scroll-Reveal Observer (top 85% + gentle stagger)
     ------------------------------------------------------------------------ */
  function initReveals() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;
    if (prefersReducedMotion.matches || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    // Apply clear staggered cascade for vision 01->04 cards and subtle stagger for other lists
    document.querySelectorAll(".vision-grid").forEach((group) => {
      Array.from(group.querySelectorAll(":scope > .reveal")).forEach((child, idx) => {
        child.style.setProperty("--reveal-delay", `${idx * 140}ms`);
      });
    });
    document.querySelectorAll(".poi-ledger, .standards-list, .upcoming-list").forEach((group) => {
      Array.from(group.querySelectorAll(":scope > .reveal")).forEach((child, idx) => {
        child.style.setProperty("--reveal-delay", `${Math.min(idx * 75, 240)}ms`);
      });
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -14% 0px" }
    );
    items.forEach((el) => io.observe(el));

    // Settle gallery photos smoothly from scale 1.06 -> 1.0 when they enter view
    const photoItems = document.querySelectorAll(".photo-essay__item");
    if (photoItems.length) {
      const pIo = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-settled");
              pIo.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15 }
      );
      photoItems.forEach((el) => pIo.observe(el));
    }
  }

  /* ------------------------------------------------------------------------
     2.5. Nordgate Auto-Hide Header (4px hysteresis) & Discreet Floating Concierge
     ------------------------------------------------------------------------ */
  function initSmartChrome() {
    const header = document.getElementById("siteHeader");
    const concierge = document.getElementById("floatingConcierge");
    const closeBtn = document.getElementById("closeFloatingConcierge");
    const requestSec = document.getElementById("request");
    const drawer = document.getElementById("mobileDrawer");

    let prevY = window.scrollY;
    let dismissed = false;

    if (closeBtn && concierge) {
      closeBtn.addEventListener("click", () => {
        dismissed = true;
        concierge.hidden = true;
      });
    }

    function updateChrome() {
      const y = window.scrollY;
      const vh = window.innerHeight || 800;
      const delta = y - prevY;
      prevY = y;

      // Auto-hide header cleanly on downward scroll (>4px), show immediately on upward scroll
      if (header && !(drawer && drawer.classList.contains("is-open"))) {
        if (y <= 120) {
          header.classList.remove("is-hidden");
        } else if (delta > 5) {
          header.classList.add("is-hidden");
        } else if (delta < -5) {
          header.classList.remove("is-hidden");
        }
      }

      // Show discreet floating concierge only after Hero and hide completely on #request & footer
      if (concierge && !dismissed) {
        const pastHero = y > vh * 0.72;
        const nearRequest = requestSec
          ? requestSec.getBoundingClientRect().top < vh * 0.96
          : false;
        const nearBottom = y + vh >= document.documentElement.scrollHeight - 480;
        const cookieOpen = (() => {
          const cb = document.getElementById("cookieBanner");
          return cb ? !cb.hidden : false;
        })();
        concierge.classList.toggle("is-shown", pastHero && !nearRequest && !nearBottom && !cookieOpen);
      }
    }

    window.addEventListener("scroll", updateChrome, { passive: true });
    window.addEventListener("resize", updateChrome, { passive: true });
    updateChrome();
  }

  /* ------------------------------------------------------------------------
     3. 4-Stage Silky Continuous Scroll-Driven Backdrop (Zero Hard Switches)
     ------------------------------------------------------------------------ */
  const STAGES = [
    {
      title: "01. Чистый участок и фундамент",
      desc: "Выносим оси на участке, заливаем монолитный фундамент и задаём точную геометрию будущего дома и двора.",
    },
    {
      title: "02. Возведение стен и баварская кладка",
      desc: "Формируется капитальный кирпичный контур, угловое остекление и перекрытия без скрытой экономии.",
    },
    {
      title: "03. Готовый дом при дневном свете",
      desc: "Графитовая металлочерепица, подшивка свесов, фасадный забор, бетонированный двор и чистый участок.",
    },
    {
      title: "04. Тёплый вечер в своём доме",
      desc: "Свет в угловом окне кухни-гостиной и подсветка крыльца: атмосфера дома, куда хочется возвращаться.",
    },
  ];

  function initScrollBackdrop() {
    const bgDay = document.getElementById("bgDay");
    const bgFoundation = document.getElementById("bgFoundation");
    const bgWalls = document.getElementById("bgWalls");
    const bgEvening = document.getElementById("bgEvening");
    const bgVeil = document.getElementById("bgVeil");
    const heroBlueprint = document.getElementById("heroBlueprint");
    const evolution = document.getElementById("evolution");
    const requestSec = document.getElementById("request");
    const header = document.getElementById("siteHeader");
    const stageTitle = document.getElementById("stageTitle");
    const stageDesc = document.getElementById("stageDesc");
    const stageBar = document.getElementById("stageBar");
    const stageBtns = Array.from(document.querySelectorAll(".stage-btn"));

    if (!bgDay || !bgFoundation || !bgWalls || !bgEvening) return;

    let currentStageIdx = -1;
    let manualOverride = null;
    let bpScrolledOnce = false;
    let lastTs = performance.now();

    // Start with a refined 1.072 architectural lens settle on initial page load
    const smooth = {
      foundation: 0,
      walls: 0,
      evening: 0,
      veil: 0.94,
      scale: prefersReducedMotion.matches ? 1.012 : 1.072,
      ty: 0,
    };
    const target = { foundation: 0, walls: 0, evening: 0, veil: 0.94, scale: 1.012, ty: 0 };

    const clamp01 = (v) => Math.max(0, Math.min(1, v));
    const smoothstep = (e0, e1, x) => {
      const t = clamp01((x - e0) / (e1 - e0));
      return t * t * (3 - 2 * t);
    };

    function updateStageUI(idx, progressPct) {
      if (stageBar) stageBar.style.width = `${Math.round(clamp01(progressPct) * 100)}%`;
      if (idx === currentStageIdx) return;
      currentStageIdx = idx;
      const meta = STAGES[idx] || STAGES[0];
      if (stageTitle) stageTitle.textContent = meta.title;
      if (stageDesc) stageDesc.textContent = meta.desc;
      stageBtns.forEach((btn, i) => {
        const active = i === idx;
        btn.classList.toggle("is-current", active);
        btn.setAttribute("aria-pressed", String(active));
      });
    }

    function computeTargets() {
      const scrollY = window.scrollY;
      const vh = window.innerHeight || 800;

      if (manualOverride && Math.abs(scrollY - manualOverride.scrollY) > 48) {
        manualOverride = null;
      }

      // Keep header consistently light pastel linen across all sections (zero jarring contrast flips)
      if (header) {
        header.classList.remove("is-dark");
      }

      if (manualOverride) {
        target.foundation = manualOverride.foundation;
        target.walls = manualOverride.walls;
        target.evening = manualOverride.evening;
        target.veil = manualOverride.veil;
        target.scale = 1.018 + manualOverride.stageIdx * 0.01;
        target.ty = 0;
        updateStageUI(manualOverride.stageIdx, manualOverride.stageIdx / 3);
        return;
      }

      // Continuous, branch-free scroll blend weights
      let evoProgress = 0;
      let evoPresence = 0;
      if (evolution) {
        const rect = evolution.getBoundingClientRect();
        const span = Math.max(1, evolution.offsetHeight - vh * 0.72);
        evoProgress = clamp01((-rect.top + vh * 0.22) / span);
        const enterW = smoothstep(vh * 1.15, vh * 0.68, rect.top);
        const exitW = smoothstep(vh * 0.05, vh * 0.82, rect.bottom);
        evoPresence = enterW * exitW;
      }

      let reqEvening = 0;
      if (requestSec) {
        const rRect = requestSec.getBoundingClientRect();
        reqEvening = smoothstep(vh * 1.25, vh * 0.15, rRect.top);
      }

      // Base layer (#bgDay) stays solid at opacity 1 underneath (zero blank flashes!)
      // Evolution morphs smoothly: Foundation -> Walls -> Clean Day (#bgDay) -> Warm Evening
      const fWeight = evoPresence * (1 - smoothstep(0.18, 0.44, evoProgress));
      const wWeight = evoPresence * smoothstep(0.16, 0.40, evoProgress) * (1 - smoothstep(0.50, 0.74, evoProgress));
      const evoEve = evoPresence * smoothstep(0.70, 0.94, evoProgress);
      const evening = Math.max(evoEve, reqEvening);

      // Gentle veil open during #evolution and #request, soft warm integration on Hero
      const openFactor = Math.max(evoPresence, reqEvening);
      const veil = 0.94 - openFactor * 0.76;

      const docSpan = Math.max(1, document.body.scrollHeight - vh);
      const docP = clamp01(scrollY / docSpan);

      target.foundation = fWeight;
      target.walls = wWeight;
      target.evening = evening;
      target.veil = veil;
      target.scale = 1.012 + docP * 0.036;
      target.ty = -docP * 16;

      const idx = evoProgress < 0.28 ? 0 : evoProgress < 0.56 ? 1 : evoProgress < 0.82 ? 2 : 3;
      updateStageUI(idx, evoProgress);
    }

    function tick(now) {
      const dt = Math.min(48, Math.max(4, now - lastTs));
      lastTs = now;
      // Frame-rate independent silky damping (snappier when clicking stage buttons, silky on wheel scroll)
      const baseK = manualOverride ? 0.24 : 0.072;
      const k = prefersReducedMotion.matches ? 1 : 1 - Math.pow(1 - baseK, dt / 16.667);

      smooth.foundation += (target.foundation - smooth.foundation) * k;
      smooth.walls += (target.walls - smooth.walls) * k;
      smooth.evening += (target.evening - smooth.evening) * k;
      smooth.veil += (target.veil - smooth.veil) * k;
      smooth.scale += (target.scale - smooth.scale) * k;
      smooth.ty += (target.ty - smooth.ty) * k;

      const tf = prefersReducedMotion.matches
        ? "none"
        : `translate3d(0, ${smooth.ty.toFixed(2)}px, 0) scale(${smooth.scale.toFixed(4)})`;

      // Fade bgDay smoothly away when foundation or walls are active so zero roof ghosting shows in sky
      const coverAlpha = Math.max(smooth.foundation, smooth.walls, smooth.evening);
      bgDay.style.opacity = clamp01(1 - coverAlpha * 0.98).toFixed(4);
      bgFoundation.style.opacity = smooth.foundation.toFixed(4);
      bgWalls.style.opacity = smooth.walls.toFixed(4);
      bgEvening.style.opacity = smooth.evening.toFixed(4);

      bgDay.style.transform = tf;
      bgFoundation.style.transform = tf;
      bgWalls.style.transform = tf;
      bgEvening.style.transform = tf;

      if (bgVeil) bgVeil.style.opacity = smooth.veil.toFixed(4);
      if (heroBlueprint && !prefersReducedMotion.matches) {
        const bpFade = clamp01(1 - window.scrollY / ((window.innerHeight || 800) * 0.45));
        heroBlueprint.style.transform = `translate3d(0, ${(window.scrollY * 0.14).toFixed(1)}px, 0)`;
        if (window.scrollY > 8) {
          bpScrolledOnce = true;
          heroBlueprint.style.animation = "none";
        }
        if (bpScrolledOnce) {
          const restAlpha = window.innerWidth <= 960 ? 0.28 : 0.56;
          heroBlueprint.style.opacity = (restAlpha * bpFade).toFixed(3);
        }
      }
      window.requestAnimationFrame(tick);
    }

    stageBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.stage || 0);
        manualOverride = {
          scrollY: window.scrollY,
          stageIdx: idx,
          foundation: idx === 0 ? 1 : 0,
          walls: idx === 1 ? 1 : 0,
          evening: idx === 3 ? 1 : 0,
          veil: 0.18,
        };
        computeTargets();
      });
    });

    window.addEventListener("scroll", computeTargets, { passive: true });
    window.addEventListener("resize", computeTargets, { passive: true });
    computeTargets();
    window.requestAnimationFrame(tick);
  }

  /* ------------------------------------------------------------------------
     4. Живой обзор: Scroll-Autoplay Theater + Multi-Object Switcher
     ------------------------------------------------------------------------ */
  function initLiveTour() {
    const section = document.getElementById("live-tour");
    const frame = document.getElementById("theaterFrame");
    const ambientBg = document.getElementById("theaterAmbientBg");
    const video = document.getElementById("tourVideo");
    const source = document.getElementById("tourVideoSrc");
    const stage3d = document.getElementById("house3dStage");
    const placeholder = document.getElementById("theaterPlaceholder");
    const placeholderTitle = document.getElementById("placeholderTitle");
    const placeholderDesc = document.getElementById("placeholderDesc");
    const placeholderCta = document.getElementById("placeholderCta");
    const caption = document.getElementById("tourCaption");
    const controlsWrap = document.getElementById("tourControls");
    const muteBtn = document.getElementById("tourMuteBtn");
    const playBtn = document.getElementById("tourPlayBtn");
    const optionBtns = Array.from(document.querySelectorAll(".tour-option"));

    if (!section || !video || !source) return;

    let activeId = "house-3d";
    let userPausedManually = false;
    let isVisible = false;
    let house3dCtrl = null;
    let switchTimer = 0;

    function ensureHouse3D() {
      if (!house3dCtrl && stage3d && window.SKDinastiaHouse3D) {
        house3dCtrl = window.SKDinastiaHouse3D.create(stage3d);
      }
      return house3dCtrl;
    }

    function syncControlLabels() {
      if (playBtn) playBtn.textContent = video.paused ? "Воспроизвести" : "Пауза";
      const item = TOUR_ITEMS[activeId];
      if (muteBtn) {
        muteBtn.hidden = !(item && item.hasAudio);
        muteBtn.textContent = video.muted ? "Включить звук" : "Выключить звук";
      }
      if (frame) {
        frame.dataset.videoState = video.paused ? "paused" : "playing";
      }
    }

    function tryPlay() {
      if (prefersReducedMotion.matches || userPausedManually) return;
      const item = TOUR_ITEMS[activeId];
      if (!item || item.type !== "video") return;
      const p = video.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    }

    function selectTour(id, shouldAutoPlay = true) {
      const item = TOUR_ITEMS[id];
      if (!item) return;
      activeId = id;
      userPausedManually = false;

      optionBtns.forEach((btn) => {
        btn.setAttribute("aria-selected", String(btn.dataset.tourId === id));
      });

      if (caption) caption.textContent = item.caption || "";

      if (item.type === "3d") {
        video.pause();
        video.hidden = true;
        if (placeholder) placeholder.hidden = true;
        if (controlsWrap) controlsWrap.hidden = true;
        frame.classList.remove("is-portrait", "is-switching");
        frame.classList.add("is-3d");
        frame.setAttribute("data-cursor", "orbit");
        if (stage3d) stage3d.hidden = false;
        const ctrl = ensureHouse3D();
        if (ctrl) {
          ctrl.start();
          ctrl.resize();
        }
        return;
      }

      // Leaving 3D mode -> pause 3D loop immediately to save GPU
      frame.classList.remove("is-3d");
      frame.setAttribute("data-cursor", "video");
      if (stage3d) stage3d.hidden = true;
      if (house3dCtrl) house3dCtrl.stop();

      if (item.type === "video") {
        if (placeholder) placeholder.hidden = true;
        if (controlsWrap) controlsWrap.hidden = false;
        video.hidden = false;
        frame.classList.toggle("is-portrait", Boolean(item.portrait));
        if (ambientBg && item.poster) {
          ambientBg.setAttribute("src", item.poster);
        }

        const currentSrc = source.getAttribute("src");
        if (currentSrc !== item.src) {
          window.clearTimeout(switchTimer);
          frame.classList.add("is-switching");
          video.pause();
          source.setAttribute("src", item.src);
          video.setAttribute("poster", item.poster || "");
          video.muted = true; // Guarantee autoplay compliance
          video.load();
          const revealVideo = () => frame.classList.remove("is-switching");
          video.addEventListener("loadeddata", revealVideo, { once: true });
          switchTimer = window.setTimeout(revealVideo, 360);
        }
        syncControlLabels();
        if (shouldAutoPlay) {
          const p = video.play();
          if (p && typeof p.catch === "function") p.catch(() => {});
        }
      } else {
        video.pause();
        video.hidden = true;
        frame.classList.remove("is-portrait");
        if (controlsWrap) controlsWrap.hidden = true;
        if (placeholder) {
          placeholder.hidden = false;
          if (placeholderTitle) placeholderTitle.textContent = item.title;
          if (placeholderDesc) placeholderDesc.textContent = item.desc;
          if (placeholderCta && item.ctaPrefill) {
            placeholderCta.setAttribute("data-prefill", item.ctaPrefill);
          }
        }
      }
    }

    optionBtns.forEach((btn) => {
      btn.addEventListener("click", () => selectTour(btn.dataset.tourId, true));
    });

    // Buttons elsewhere on page that jump straight to a specific object's live tour
    document.querySelectorAll("[data-jump-tour]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.jumpTour;
        if (document.body.dataset.activeChapter !== "studio3d" && window.__goToChapter) {
          window.__goToChapter("studio3d", "studio3d", true);
          window.setTimeout(() => selectTour(id, true), 400);
        } else {
          selectTour(id, true);
        }
      });
    });

    window.addEventListener("chapterchange", (e) => {
      const ch = e.detail && e.detail.chapter;
      if (ch === "studio3d") {
        const item = TOUR_ITEMS[activeId];
        if (item && item.type === "3d") {
          const ctrl = ensureHouse3D();
          if (ctrl) {
            ctrl.start();
            ctrl.resize();
          }
        }
      } else {
        video.pause();
        if (house3dCtrl) house3dCtrl.stop();
      }
    });

    if (playBtn) {
      playBtn.addEventListener("click", () => {
        if (video.paused) {
          userPausedManually = false;
          video.play().catch(() => {});
        } else {
          userPausedManually = true;
          video.pause();
        }
        syncControlLabels();
      });
    }

    if (muteBtn) {
      muteBtn.addEventListener("click", () => {
        video.muted = !video.muted;
        if (video.paused) video.play().catch(() => {});
        syncControlLabels();
      });
    }

    video.addEventListener("play", syncControlLabels);
    video.addEventListener("pause", syncControlLabels);
    video.addEventListener("volumechange", syncControlLabels);

    // Autoplay automatically when scrolled into view; pause when scrolled away
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isVisible = entry.isIntersecting;
            const item = TOUR_ITEMS[activeId];
            if (!item) return;
            if (item.type === "3d") {
              if (isVisible) {
                const ctrl = ensureHouse3D();
                if (ctrl) ctrl.start();
              } else if (house3dCtrl) {
                house3dCtrl.stop();
              }
              return;
            }
            if (item.type !== "video") return;
            if (isVisible) {
              tryPlay();
            } else {
              video.pause();
            }
          });
        },
        { threshold: 0.2 }
      );
      observer.observe(frame);
    }

    // Pre-initialize 3D scene immediately so first frame is crisp on arrival
    selectTour("house-3d", false);
    syncControlLabels();
  }

  /* ------------------------------------------------------------------------
     5. Catalog Filters, Object Inner Tabs & Interactive Floor Plan
     ------------------------------------------------------------------------ */
  function initCatalog() {
    const filterBtns = Array.from(document.querySelectorAll("[data-filter]"));
    const cards = Array.from(document.querySelectorAll("[data-category]"));

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const cat = btn.dataset.filter;
        filterBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        cards.forEach((card) => {
          const cats = (card.dataset.category || "").split(/\s+/).filter(Boolean);
          card.hidden = cat !== "all" && !cats.includes(cat);
        });
      });
    });

    const objTabs = Array.from(document.querySelectorAll("[data-obj-tab]"));
    const objPanes = Array.from(document.querySelectorAll("[data-obj-pane]"));
    objTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.dataset.objTab;
        objTabs.forEach((t) => t.setAttribute("aria-selected", String(t === tab)));
        objPanes.forEach((p) => {
          p.hidden = p.dataset.objPane !== target;
        });
      });
    });
  }

  const ROOM_DATA = {
    "7": {
      title: "07. Кухня-гостиная · 21,1 м²",
      text: "Просторное сердце дома с витражным выходом прямо на крытую террасу и видом на свой двор.",
    },
    "8": {
      title: "08. Мастер-спальня · 16,5 м²",
      text: "Тихая главная спальня в глубине дома с широким окном и местом под вместительный гардероб.",
    },
    "5": {
      title: "05. Спальня / детская · 13,5 м²",
      text: "Комната правильной геометрии (3,53 × 3,81 м) под кровать, письменный стол и систему хранения.",
    },
    "4": {
      title: "04. Спальня с угловым окном · 13,5 м²",
      text: "Светлая комната (3,33 × 3,81 м) с эффектным угловым остеклением под спальню или кабинет.",
    },
    "3": {
      title: "03. Центральный холл · 10,7 м²",
      text: "Удобная связка без узких проходов: независимый вход в каждую жилую комнату и санузел.",
    },
    "2": {
      title: "02. Тамбур / техническая зона · 6,2 м²",
      text: "Отсекает уличный воздух, вмещает гардеробную группу при входе и инженерный узел с окном.",
    },
    "6": {
      title: "06. Санузел с окном · 5,5 м²",
      text: "Естественный свет и вентиляция, место под душевую или ванну и стиральную машину.",
    },
    "1": {
      title: "01. Крытое крыльцо · 4,3 м²",
      text: "Входная группа под единой кровлей дома защищает дверь и ступени от дождя и солнца.",
    },
  };

  function initFloorPlan() {
    const list = document.getElementById("roomList");
    const detail = document.getElementById("roomDetail");
    if (!list || !detail) return;

    const btns = Array.from(list.querySelectorAll(".room-item__btn"));
    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const info = ROOM_DATA[btn.dataset.room];
        if (!info) return;
        btns.forEach((b) => b.setAttribute("aria-expanded", String(b === btn)));
        detail.innerHTML = "";
        const strong = document.createElement("strong");
        strong.textContent = info.title;
        detail.appendChild(strong);
        detail.appendChild(document.createTextNode(info.text));
      });
    });
  }

  /* ------------------------------------------------------------------------
     5.5. Architectural Location Map & Interactive POI Ledger
     ------------------------------------------------------------------------ */
  const MAP_POIS = {
    "school-62": {
      x: 821.5,
      y: 146.8,
      title: "01 · СОШ №62, Детсад №43 и Поликлиника №13",
      summary: "~5–7 мин внутри посёлка · школа, детсад и поликлиника рядом с домом без поездок через весь город.",
    },
    "m4-exit": {
      x: 978.5,
      y: 122.8,
      title: "02 · Выезд на Восточный обход (М-4 «Дон»)",
      summary: "~5–10 мин · быстрый выход на магистраль в сторону аэропорта, OZ Mall, Ростова или моря.",
    },
    "station-loris": {
      x: 862.4,
      y: 170.6,
      title: "03 · Ж/д станция «Лорис» (городская электричка)",
      summary: "~18–20 мин электричкой до Краснодар-1 · надёжный путь в центр без утренних пробок.",
    },
    "park-krasnodar": {
      x: 422.9,
      y: 462.8,
      title: "04 · Парк «Краснодар» (парк Галицкого)",
      summary: "~20–30 мин на авто · главный ландшафтный парк юга России, Японский сад и стадион для семейных выходных.",
    },
    chistyakovskaya: {
      x: 179.8,
      y: 372.0,
      title: "05 · Чистяковская роща",
      summary: "~25–30 мин на авто · вековые деревья, тенистые аллеи и детские площадки для прохладных летних прогулок.",
    },
    "tc-lyubimovo": {
      x: 463.6,
      y: 159.4,
      title: "06 · ТЦ «Любимово»",
      summary: "~15–20 мин на авто · ближайший современный ТЦ, супермаркеты, кафе и бытовые сервисы по дороге домой.",
    },
    "oz-mall": {
      x: 909.9,
      y: 683.9,
      title: "07 · ТРЦ «OZ Mall»",
      summary: "~15–25 мин по Восточному обходу · крупный молл с магазинами, кинотеатром, катком и фуд-кортом.",
    },
    hypermarkets: {
      x: 180.5,
      y: 124.6,
      title: "08 · «Бауцентр», «Metro» и «Лента»",
      summary: "~15–20 мин на авто · строительные и продовольственные гипермаркеты в одном направлении для дома и семьи.",
    },
  };

  function initLocationMap() {
    const svg = document.getElementById("locationMapSvg");
    const routeLine = document.getElementById("mapRouteLine");
    const readout = document.getElementById("mapActiveReadout");
    const filterBtns = Array.from(document.querySelectorAll("[data-map-filter]"));
    const features = Array.from(document.querySelectorAll("[data-poi]"));
    const cards = Array.from(document.querySelectorAll("[data-poi-card]"));
    if (!svg || !features.length) return;

    const HOME_X = 744.9;
    const HOME_Y = 127.4;

    function selectPoi(id) {
      const poi = MAP_POIS[id];
      if (!poi) return;

      features.forEach((f) => f.classList.toggle("is-active", f.dataset.poi === id));
      cards.forEach((c) => {
        const active = c.dataset.poiCard === id;
        c.classList.toggle("is-active", active);
        c.setAttribute("aria-pressed", String(active));
      });

      if (routeLine) {
        const midX = (HOME_X + poi.x) / 2;
        const midY = (HOME_Y + poi.y) / 2 - 22;
        routeLine.setAttribute("d", `M ${HOME_X} ${HOME_Y} Q ${midX.toFixed(0)} ${midY.toFixed(0)} ${poi.x} ${poi.y}`);
        routeLine.style.opacity = "0.88";
      }

      if (readout) {
        readout.innerHTML = "";
        const strong = document.createElement("strong");
        strong.textContent = poi.title;
        readout.appendChild(strong);
        readout.appendChild(document.createTextNode(" — " + poi.summary));
      }
    }

    features.forEach((f) => {
      f.addEventListener("click", () => selectPoi(f.dataset.poi));
      f.addEventListener("mouseenter", () => selectPoi(f.dataset.poi));
      f.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectPoi(f.dataset.poi);
        }
      });
    });

    cards.forEach((c) => {
      c.addEventListener("click", () => selectPoi(c.dataset.poiCard));
    });

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const cat = btn.dataset.mapFilter;
        filterBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));

        let firstVisibleId = null;
        features.forEach((f) => {
          const match = cat === "all" || f.dataset.poiCat === cat;
          f.classList.toggle("is-dimmed", !match);
          if (match && !firstVisibleId) firstVisibleId = f.dataset.poi;
        });

        cards.forEach((c) => {
          const match = cat === "all" || c.dataset.poiCat === cat;
          c.hidden = !match;
        });

        if (firstVisibleId) selectPoi(firstVisibleId);
      });
    });

    selectPoi("park-krasnodar");

    // Dual Map Switcher: Architectural Hatched SVG Map <-> Interactive Yandex Maps (lazy-loaded on click)
    const modeBtns = Array.from(document.querySelectorAll("[data-map-mode]"));
    const schemePane = document.getElementById("mapSchemePane");
    const yandexPane = document.getElementById("mapYandexPane");
    const yandexIframe = document.getElementById("yandexMapIframe");
    const catFilters = document.getElementById("mapCategoryFilters");

    modeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.dataset.mapMode;
        const isYandex = mode === "yandex";
        modeBtns.forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
        if (schemePane) schemePane.hidden = isYandex;
        if (yandexPane) yandexPane.hidden = !isYandex;
        if (catFilters) catFilters.style.opacity = isYandex ? "0.45" : "1";
        if (isYandex && yandexIframe && !yandexIframe.getAttribute("src")) {
          yandexIframe.setAttribute("src", yandexIframe.dataset.src || "");
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Purchase Tabs, Mobile Menu, Lightbox, Modals, Cookie Banner & Lead Form
     ------------------------------------------------------------------------ */
  function initPurchaseTabs() {
    const tabs = Array.from(document.querySelectorAll('#purchase [role="tab"]'));
    if (!tabs.length) return;

    function activate(tab) {
      tabs.forEach((t) => {
        const selected = t === tab;
        t.setAttribute("aria-selected", String(selected));
        t.tabIndex = selected ? 0 : -1;
        const panel = document.getElementById(t.getAttribute("aria-controls"));
        if (panel) panel.hidden = !selected;
      });
    }

    tabs.forEach((tab, idx) => {
      tab.tabIndex = tab.getAttribute("aria-selected") === "true" ? 0 : -1;
      tab.addEventListener("click", () => activate(tab));
      tab.addEventListener("keydown", (e) => {
        let next = null;
        if (e.key === "ArrowRight") next = tabs[(idx + 1) % tabs.length];
        if (e.key === "ArrowLeft") next = tabs[(idx - 1 + tabs.length) % tabs.length];
        if (e.key === "Home") next = tabs[0];
        if (e.key === "End") next = tabs[tabs.length - 1];
        if (next) {
          e.preventDefault();
          activate(next);
          next.focus();
        }
      });
    });
  }

  function initMobileMenu() {
    const chipsaBtn = document.getElementById("chipsaMenuBtn");
    const chipsaBtnText = document.getElementById("chipsaMenuBtnText");
    const mobileToggle = document.getElementById("menuToggle");
    const drawer = document.getElementById("chipsaMenuDrawer");
    const hudDots = document.getElementById("hudDots");
    const hudDotLinks = Array.from(document.querySelectorAll("[data-hud-sec]"));
    const hudChatOrb = document.getElementById("hudChatOrb");
    const cookieBanner = document.getElementById("cookieBanner");
    const requestSec = document.getElementById("request");
    const footerEl = document.querySelector("footer");
    const darkSections = [document.getElementById("vision"), requestSec, footerEl].filter(Boolean);

    let isOpen = false;

    function setOpen(open) {
      if (!drawer) return;
      isOpen = open;
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      if (chipsaBtn) {
        chipsaBtn.classList.toggle("is-opened", open);
        chipsaBtn.setAttribute("aria-expanded", String(open));
      }
      if (chipsaBtnText) {
        chipsaBtnText.textContent = open ? "Закрыть" : "Меню";
      }
      if (mobileToggle) {
        mobileToggle.setAttribute("aria-expanded", String(open));
      }
      if (open) {
        document.body.style.overflow = "hidden";
      } else if (!document.querySelector(".modal-backdrop:not([hidden])")) {
        document.body.style.overflow = "";
      }
    }

    if (chipsaBtn) {
      chipsaBtn.addEventListener("click", () => setOpen(!isOpen));
    }
    if (mobileToggle) {
      mobileToggle.addEventListener("click", () => setOpen(!isOpen));
    }
    if (drawer) {
      drawer.querySelectorAll("[data-close-chipsa-menu], a, button").forEach((el) => {
        el.addEventListener("click", () => setOpen(false));
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && isOpen) {
        setOpen(false);
        if (chipsaBtn && window.innerWidth > 1120) chipsaBtn.focus();
        else if (mobileToggle) mobileToggle.focus();
      }
    });

    // Adaptive Light/Dark HUD contrast + Active Section Dots + Polite Chat Orb Hiding
    const trackedSections = hudDotLinks
      .map((a) => ({ link: a, el: document.getElementById(a.dataset.hudSec) }))
      .filter((x) => x.el);

    let rafPending = false;
    function syncHUD() {
      rafPending = false;
      const vh = window.innerHeight || 800;

      // Check dark section overlap at mid-left (50% vh) and bottom-left (92% vh)
      let midDark = false;
      let botDark = false;
      for (let i = 0; i < darkSections.length; i++) {
        const r = darkSections[i].getBoundingClientRect();
        if (r.top <= vh * 0.5 && r.bottom >= vh * 0.5) midDark = true;
        if (r.top <= vh * 0.92 && r.bottom >= vh * 0.92) botDark = true;
      }
      if (chipsaBtn) chipsaBtn.classList.toggle("is-on-dark", midDark);
      if (hudDots) hudDots.classList.toggle("is-on-dark", botDark);

      // Update active section dot
      let activeId = trackedSections[0] ? trackedSections[0].link.dataset.hudSec : "";
      for (let i = 0; i < trackedSections.length; i++) {
        const r = trackedSections[i].el.getBoundingClientRect();
        if (r.top <= vh * 0.45) activeId = trackedSections[i].link.dataset.hudSec;
      }
      hudDotLinks.forEach((a) => a.classList.toggle("is-active", a.dataset.hudSec === activeId));

      // Hide bottom-right chat orb politely over #request, footer, or open cookie banner
      if (hudChatOrb) {
        const cookieVisible = cookieBanner && !cookieBanner.hidden;
        const reqNear = requestSec && requestSec.getBoundingClientRect().top < vh * 0.85;
        hudChatOrb.classList.toggle("is-hidden", Boolean(cookieVisible || reqNear));
      }
    }

    function scheduleHUD() {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(syncHUD);
      }
    }

    window.addEventListener("scroll", scheduleHUD, { passive: true });
    window.addEventListener("resize", scheduleHUD, { passive: true });
    syncHUD();
  }

  function initLightbox() {
    const modal = document.getElementById("lightboxModal");
    const img = document.getElementById("lightboxImg");
    const cap = document.getElementById("lightboxCap");
    const closeBtn = document.getElementById("lightboxClose");
    const prevBtn = document.getElementById("lightboxPrev");
    const nextBtn = document.getElementById("lightboxNext");
    const singleTriggers = Array.from(document.querySelectorAll("[data-lightbox-src]"));
    if (!modal) return;

    const defaultAlbum = singleTriggers.map((t) => ({
      src: t.dataset.lightboxSrc || "",
      cap: t.dataset.lightboxCap || "",
      alt: (t.querySelector("img") && t.querySelector("img").alt) || "",
    }));

    let currentAlbum = defaultAlbum;
    let activeIdx = 0;
    let lastTrigger = null;

    function show(idx) {
      if (!currentAlbum.length) return;
      activeIdx = (idx + currentAlbum.length) % currentAlbum.length;
      const item = currentAlbum[activeIdx];
      img.src = item.src;
      img.alt = item.alt || item.cap;
      cap.textContent = `${item.cap} (${activeIdx + 1} / ${currentAlbum.length})`;
      modal.hidden = false;
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    }

    function hide() {
      modal.hidden = true;
      document.body.style.overflow = "";
      if (lastTrigger) lastTrigger.focus();
    }

    singleTriggers.forEach((t, idx) =>
      t.addEventListener("click", () => {
        lastTrigger = t;
        currentAlbum = defaultAlbum;
        show(idx);
      })
    );

    document.querySelectorAll("[data-case-gallery]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const album = CASE_GALLERIES[btn.dataset.caseGallery];
        if (!album || !album.length) return;
        lastTrigger = btn;
        currentAlbum = album;
        show(Number(btn.dataset.startIdx || 0));
      });
    });

    closeBtn.addEventListener("click", hide);
    prevBtn.addEventListener("click", () => show(activeIdx - 1));
    nextBtn.addEventListener("click", () => show(activeIdx + 1));
    modal.addEventListener("click", (e) => { if (e.target === modal) hide(); });
    document.addEventListener("keydown", (e) => {
      if (modal.hidden) return;
      if (e.key === "Escape") hide();
      if (e.key === "ArrowLeft") show(activeIdx - 1);
      if (e.key === "ArrowRight") show(activeIdx + 1);
    });
  }

  function initModals() {
    let opener = null;
    document.querySelectorAll("[data-open-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const modal = document.getElementById(btn.dataset.openModal);
        if (!modal) return;
        opener = btn;
        modal.hidden = false;
        document.body.style.overflow = "hidden";
        const close = modal.querySelector("[data-close-modal]");
        if (close) close.focus();
      });
    });

    document.querySelectorAll(".modal-backdrop").forEach((modal) => {
      if (modal.id === "lightboxModal" || modal.id === "quickContactModal") return;
      const close = modal.querySelector("[data-close-modal]");
      function dismiss() {
        modal.hidden = true;
        document.body.style.overflow = "";
        if (opener) opener.focus();
      }
      if (close) close.addEventListener("click", dismiss);
      modal.addEventListener("click", (e) => { if (e.target === modal) dismiss(); });
      document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) dismiss(); });
    });
  }

  function initCookieBanner() {
    const STORAGE_KEY = "sk_dinastia_cookie_pref_v1";
    const banner = document.getElementById("cookieBanner");
    const acceptBtn = document.getElementById("cookieAccept");
    const necessaryBtn = document.getElementById("cookieNecessary");
    const reopenBtn = document.getElementById("openCookieSettings");
    if (!banner) return;

    function readPref() { try { return window.localStorage.getItem(STORAGE_KEY); } catch { return null; } }
    function savePref(v) { try { window.localStorage.setItem(STORAGE_KEY, v); } catch {} banner.hidden = true; }

    if (!readPref()) banner.hidden = false;
    if (acceptBtn) acceptBtn.addEventListener("click", () => savePref("all"));
    if (necessaryBtn) necessaryBtn.addEventListener("click", () => savePref("necessary"));
    if (reopenBtn) reopenBtn.addEventListener("click", () => { banner.hidden = false; if (necessaryBtn) necessaryBtn.focus(); });
  }

  function initLeadForm() {
    const form = document.getElementById("leadForm");
    if (!form) return;

    const nameInput = document.getElementById("leadName");
    const phoneInput = document.getElementById("leadPhone");
    const topicSelect = document.getElementById("leadTopic");
    const noteInput = document.getElementById("leadNote");
    const consentPd = document.getElementById("consentPd");
    const consentNews = document.getElementById("consentNews");
    const hpInput = document.getElementById("companySite");

    // Channel pill selectors for main form
    const channelHidden = document.getElementById("leadChannel");
    document.querySelectorAll("[data-channel]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-channel]").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        if (channelHidden) channelHidden.value = btn.dataset.channel || "Позвонить";
      });
    });

    const errName = document.getElementById("errName");
    const errPhone = document.getElementById("errPhone");
    const errConsent = document.getElementById("errConsent");
    const statusBox = document.getElementById("formStatus");

    document.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-prefill]");
      if (!trigger || !topicSelect) return;
      const val = trigger.getAttribute("data-prefill");
      Array.from(topicSelect.options).forEach((opt) => {
        if (opt.value === val) topicSelect.value = val;
      });
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      errName.textContent = "";
      errPhone.textContent = "";
      errConsent.textContent = "";
      statusBox.hidden = true;

      if (hpInput && hpInput.value.trim() !== "") return;

      const name = nameInput.value.trim();
      const phone = phoneInput.value.trim();
      const digits = phone.replace(/\D/g, "");
      let valid = true;

      if (name.length < 2) {
        errName.textContent = "Укажите ваше имя (минимум 2 символа).";
        valid = false;
      }
      if (digits.length < 10 || digits.length > 15) {
        errPhone.textContent = "Укажите корректный номер телефона для связи.";
        valid = false;
      }
      if (!consentPd.checked) {
        errConsent.textContent = "Нужно согласие на обработку персональных данных.";
        valid = false;
      }

      if (!valid) {
        const firstErr = form.querySelector(".field__error:not(:empty)");
        if (firstErr && firstErr.previousElementSibling) firstErr.previousElementSibling.focus();
        return;
      }

      const payload = {
        name,
        phone,
        channel: channelHidden ? channelHidden.value : "Позвонить",
        topic: topicSelect.value,
        note: noteInput.value.trim(),
        consent_pd: true,
        consent_marketing: Boolean(consentNews.checked),
        submitted_at: new Date().toISOString(),
      };

      if (SITE_CONFIG.leadEndpoint) {
        try {
          const resp = await fetch(SITE_CONFIG.leadEndpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });
          if (!resp.ok) throw new Error("HTTP " + resp.status);
          statusBox.textContent = "Заявка отправлена. Свяжемся по номеру " + phone + " в рабочее время.";
        } catch {
          statusBox.textContent = "Не удалось отправить автоматически. Позвоните нам или напишите в @sk_dinastia.";
        }
      } else {
        statusBox.textContent =
          "Заявка проверена (локальный предпросмотр). После указания SITE_CONFIG.leadEndpoint заявки будут уходить напрямую менеджеру СК «Династия».";
      }

      statusBox.hidden = false;
      form.reset();
    });
  }

  function initQuickContactModal() {
    const modal = document.getElementById("quickContactModal");
    const topicEl = document.getElementById("quickModalTopic");
    const form = document.getElementById("quickContactForm");
    if (!modal || !form) return;

    const nameIn = document.getElementById("quickName");
    const phoneIn = document.getElementById("quickPhone");
    const channelIn = document.getElementById("quickChannel");
    const consentIn = document.getElementById("quickConsentPd");
    const hpIn = document.getElementById("quickHp");
    const errN = document.getElementById("errQuickName");
    const errP = document.getElementById("errQuickPhone");
    const errC = document.getElementById("errQuickConsent");
    const statusBox = document.getElementById("quickFormStatus");
    const closeBtn = modal.querySelector("[data-close-modal]");

    let activeTopic = "Запись на личный показ в Краснодаре";
    let opener = null;

    function open(topic, btn) {
      activeTopic = topic || activeTopic;
      opener = btn || null;
      if (topicEl) topicEl.textContent = activeTopic;
      statusBox.hidden = true;
      errN.textContent = "";
      errP.textContent = "";
      errC.textContent = "";
      modal.hidden = false;
      document.body.style.overflow = "hidden";
      if (nameIn) nameIn.focus();
    }

    function close() {
      modal.hidden = true;
      document.body.style.overflow = "";
      if (opener) opener.focus();
    }

    document.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-open-quick]");
      if (!trigger) return;
      e.preventDefault();
      open(trigger.getAttribute("data-open-quick"), trigger);
    });

    if (closeBtn) closeBtn.addEventListener("click", close);
    modal.addEventListener("click", (e) => { if (e.target === modal) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) close(); });

    document.querySelectorAll("[data-qchannel]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-qchannel]").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        if (channelIn) channelIn.value = btn.dataset.qchannel || "Позвонить";
      });
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      errN.textContent = "";
      errP.textContent = "";
      errC.textContent = "";
      statusBox.hidden = true;

      if (hpIn && hpIn.value.trim() !== "") return;
      const name = nameIn.value.trim();
      const phone = phoneIn.value.trim();
      const digits = phone.replace(/\D/g, "");
      let ok = true;

      if (name.length < 2) { errN.textContent = "Укажите ваше имя."; ok = false; }
      if (digits.length < 10 || digits.length > 15) { errP.textContent = "Укажите корректный номер телефона."; ok = false; }
      if (!consentIn.checked) { errC.textContent = "Нужно согласие на обработку персональных данных."; ok = false; }
      if (!ok) return;

      const channel = channelIn ? channelIn.value : "Позвонить";
      const payload = {
        name,
        phone,
        channel,
        topic: activeTopic,
        consent_pd: true,
        submitted_at: new Date().toISOString(),
      };

      if (SITE_CONFIG.leadEndpoint) {
        try {
          const resp = await fetch(SITE_CONFIG.leadEndpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });
          if (!resp.ok) throw new Error("HTTP " + resp.status);
          statusBox.textContent = `Запрос отправлен (${channel}). Свяжемся по номеру ${phone} в рабочее время.`;
        } catch {
          statusBox.textContent = "Не удалось отправить автоматически. Напишите нам в @sk_dinastia.";
        }
      } else {
        statusBox.textContent = `Запрос проверен (${channel} · локальный предпросмотр). После настройки SITE_CONFIG.leadEndpoint заявка уйдёт напрямую застройщику.`;
      }
      statusBox.hidden = false;
      form.reset();
    });
  }

  /* ------------------------------------------------------------------------
     12. Chipsa-Inspired Living Motion Engine (Inertial Scroll, Rail, Split
         Headlines, rAF Contextual Cursor & Subtle Photo Parallax)
     ------------------------------------------------------------------------ */
  function initSmoothScroll() {
    if (prefersReducedMotion.matches) return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!finePointer) return;

    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let running = false;
    let lastTs = 0;

    function maxScroll() {
      return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    }

    function step(ts) {
      const dt = lastTs ? Math.min(ts - lastTs, 48) : 16.667;
      lastTs = ts;
      const k = 1 - Math.pow(1 - 0.095, dt / 16.667);
      currentY += (targetY - currentY) * k;

      if (Math.abs(targetY - currentY) < 0.45) {
        currentY = targetY;
        window.scrollTo(0, currentY);
        running = false;
        lastTs = 0;
        return;
      }

      window.scrollTo(0, currentY);
      requestAnimationFrame(step);
    }

    function kick() {
      if (!running) {
        running = true;
        lastTs = 0;
        requestAnimationFrame(step);
      }
    }

    window.addEventListener(
      "wheel",
      (e) => {
        if (e.ctrlKey || e.metaKey) return;
        // Let modals, textareas, and Yandex map iframes scroll natively
        if (document.body.style.overflow === "hidden") return;
        if (e.target && e.target.closest(".modal-backdrop:not([hidden]), .yandex-map-frame, textarea, select")) return;

        // Normalize line/page wheel deltas for consistent silky glide
        let dy = e.deltaY;
        if (e.deltaMode === 1) dy *= 28;
        else if (e.deltaMode === 2) dy *= window.innerHeight * 0.85;

        e.preventDefault();
        if (!running) currentY = window.scrollY;
        targetY = Math.max(0, Math.min(maxScroll(), (running ? targetY : window.scrollY) + dy * 0.92));
        kick();
      },
      { passive: false }
    );

    // Sync smoothly when user drags native scrollbar, presses PageDown, or clicks anchors
    window.addEventListener("scroll", () => {
      if (!running) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    }, { passive: true });

    document.addEventListener("click", (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      if (link.hasAttribute("data-chapter-link")) return;
      const hash = link.getAttribute("href");
      if (!hash || hash.length < 2) return;
      const dest = document.querySelector(hash);
      if (!dest) return;
      // If destination belongs to another chapter, let chapter router handle it
      const sec = dest.closest("[data-chapter]");
      if (sec && sec.dataset.chapter !== document.body.dataset.activeChapter) return;
      e.preventDefault();
      currentY = window.scrollY;
      targetY = Math.max(0, Math.min(maxScroll(), dest.getBoundingClientRect().top + window.scrollY - 68));
      kick();
    });
  }

  function initScrollRail() {
    const fill = document.getElementById("scrollRailFill");
    if (!fill || prefersReducedMotion.matches) return;
    let rafPending = false;
    function update() {
      rafPending = false;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const p = Math.max(0, Math.min(1, window.scrollY / max));
      fill.style.transform = `scaleY(${p.toFixed(4)})`;
    }
    window.addEventListener("scroll", () => {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
    update();
  }

  function initMaskedHeadlines() {
    if (prefersReducedMotion.matches) return;
    const titles = document.querySelectorAll(".section-head .section-title, .vision-head .section-title");
    titles.forEach((title) => {
      if (title.dataset.masked) return;
      title.dataset.masked = "1";
      let idx = 0;
      const frag = document.createDocumentFragment();
      Array.from(title.childNodes).forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE) {
          const text = node.textContent;
          if (!text.trim()) {
            frag.appendChild(document.createTextNode(text));
            return;
          }
          const mask = document.createElement("span");
          mask.className = "split-mask";
          const inner = document.createElement("span");
          inner.className = "split-inner";
          inner.style.setProperty("--split-delay", `${idx * 110}ms`);
          inner.textContent = text;
          mask.appendChild(inner);
          frag.appendChild(mask);
          idx++;
        } else if (node.nodeType === Node.ELEMENT_NODE) {
          const mask = document.createElement("span");
          mask.className = "split-mask";
          const inner = document.createElement("span");
          inner.className = "split-inner";
          inner.style.setProperty("--split-delay", `${idx * 110}ms`);
          inner.appendChild(node.cloneNode(true));
          mask.appendChild(inner);
          frag.appendChild(mask);
          idx++;
        }
      });
      title.textContent = "";
      title.appendChild(frag);
    });
  }

  function initLivingCursor() {
    if (prefersReducedMotion.matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const cursor = document.getElementById("livingCursor");
    const label = document.getElementById("livingCursorLabel");
    if (!cursor || !label) return;

    let mx = window.innerWidth * 0.5;
    let my = window.innerHeight * 0.5;
    let cx = mx;
    let cy = my;
    let active = false;
    let rafId = 0;

    function loop() {
      cx += (mx - cx) * 0.18;
      cy += (my - cy) * 0.18;
      cursor.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0)`;
      if (Math.abs(mx - cx) > 0.1 || Math.abs(my - cy) > 0.1) {
        rafId = requestAnimationFrame(loop);
      } else {
        rafId = 0;
      }
    }

    function ensureLoop() {
      if (!rafId) rafId = requestAnimationFrame(loop);
    }

    document.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      mx = e.clientX;
      my = e.clientY;
      if (!active) {
        active = true;
        cx = mx;
        cy = my;
        cursor.classList.add("is-active");
      }
      ensureLoop();

      // Contextual pill mode (Chipsa-style video / 3D / photo awareness)
      const target = e.target;
      const orbitEl = target && target.closest("#house3dStage:not([hidden])");
      const videoEl = !orbitEl && target && target.closest("#theaterFrame[data-cursor='video']");
      const photoEl = !orbitEl && !videoEl && target && target.closest(".photo-essay__btn, .case-card__media, .finish-thumb");
      const linkEl = !orbitEl && !videoEl && !photoEl && target && target.closest("a, button, [role='button'], [role='tab']");

      if (orbitEl && !target.closest("button")) {
        label.textContent = "360° ВРАЩАТЬ";
        cursor.classList.add("is-pill");
        cursor.classList.remove("is-hover-link");
      } else if (videoEl) {
        const playing = videoEl.dataset.videoState === "playing";
        label.textContent = playing ? "PAUSE" : "PLAY";
        cursor.classList.add("is-pill");
        cursor.classList.remove("is-hover-link");
      } else if (photoEl) {
        label.textContent = "СМОТРЕТЬ";
        cursor.classList.add("is-pill");
        cursor.classList.remove("is-hover-link");
      } else {
        cursor.classList.remove("is-pill");
        cursor.classList.toggle("is-hover-link", Boolean(linkEl));
      }
    }, { passive: true });

    document.addEventListener("mouseleave", () => {
      active = false;
      cursor.classList.remove("is-active", "is-pill", "is-hover-link");
    });

    // Subtle magnetic micro-pull on primary CTA pills
    document.querySelectorAll(".btn--primary, .btn--brass, .floating-concierge__btn").forEach((btn) => {
      btn.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse") return;
        const r = btn.getBoundingClientRect();
        const dx = ((e.clientX - (r.left + r.width / 2)) / (r.width / 2)) * 4;
        const dy = ((e.clientY - (r.top + r.height / 2)) / (r.height / 2)) * 3;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.transform = "";
      });
    });
  }

  function initLivingParallax() {
    if (prefersReducedMotion.matches) return;
    const frames = Array.from(document.querySelectorAll(".photo-essay__btn, .case-card__media, .finish-thumb"));
    if (!frames.length) return;
    let rafPending = false;

    function update() {
      rafPending = false;
      const vh = window.innerHeight || 800;
      for (let i = 0; i < frames.length; i++) {
        const box = frames[i];
        const img = box.querySelector("img");
        if (!img) continue;
        const rect = box.getBoundingClientRect();
        if (rect.bottom < -60 || rect.top > vh + 60) continue;
        const norm = ((rect.top + rect.height * 0.5) / vh - 0.5) * 2; // -1 .. +1
        const offset = Math.max(-14, Math.min(14, norm * 11));
        img.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.045)`;
      }
    }

    window.addEventListener("scroll", () => {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
    update();
  }

  /* ------------------------------------------------------------------------
     13. Chipsa Multi-Chapter SPA Architecture + Obsidian Curtain Transitions
     ------------------------------------------------------------------------ */
  function initChipsaChapters() {
    const CHAPTER_ORDER = ["home", "studio3d", "cases", "location", "contact"];
    const CHAPTER_META = {
      home: {
        num: "01 / 05",
        label: "Главная",
        nextStep: "ДАЛЕЕ · РАЗДЕЛ 02 / 05",
        nextTitleHtml: "3D-планировки <em>и живые обзоры</em>",
        nextSub: "Покрутите 3 реальных дома в 360°, снимите крышу и пройдитесь по комнатам от первого лица",
        next: "studio3d",
      },
      studio3d: {
        num: "02 / 05",
        label: "3D-планировки и видео",
        nextStep: "ДАЛЕЕ · РАЗДЕЛ 03 / 05",
        nextTitleHtml: "Портфолио <em>и реальные кейсы</em>",
        nextSub: "12 построенных домов и проектов с адресами, фото отделки, планировками и кадастровыми номерами",
        next: "cases",
      },
      cases: {
        num: "03 / 05",
        label: "Объекты и кейсы",
        nextStep: "ДАЛЕЕ · РАЗДЕЛ 04 / 05",
        nextTitleHtml: "Реальная <em>карта Краснодара</em>",
        nextSub: "Точные координаты, школы, парки, ТЦ, выезд на М-4 и интерактивная вкладка Яндекс.Карт",
        next: "location",
      },
      location: {
        num: "04 / 05",
        label: "Карта Краснодара",
        nextStep: "ДАЛЕЕ · РАЗДЕЛ 05 / 05",
        nextTitleHtml: "Стандарты, покупка <em>и запись на показ</em>",
        nextSub: "Паспорт конструктива, семейная ипотека, честные ответы на вопросы и прямая заявка застройщику",
        next: "contact",
      },
      contact: {
        num: "05 / 05",
        label: "Стандарты и связь",
        nextStep: "ВЕРНУТЬСЯ · РАЗДЕЛ 01 / 05",
        nextTitleHtml: "На главную <em>СК «Династия»</em>",
        nextSub: "Вернуться к первому экрану и ключевым показателям компании",
        next: "home",
      },
    };

    const HASH_TO_CHAPTER = {
      "": "home",
      top: "home",
      home: "home",
      hero: "home",
      vision: "home",
      studio3d: "studio3d",
      "live-tour": "studio3d",
      evolution: "studio3d",
      cases: "cases",
      collection: "cases",
      location: "location",
      contact: "contact",
      standards: "contact",
      purchase: "contact",
      faq: "contact",
      request: "contact",
    };

    const curtain = document.getElementById("pageCurtain");
    const curtainNum = document.getElementById("pageCurtainNum");
    const curtainTitle = document.getElementById("pageCurtainTitle");
    const nextBtn = document.getElementById("chapterNextBtn");
    const nextStep = document.getElementById("chapterNextStep");
    const nextTitle = document.getElementById("chapterNextTitle");
    const nextSub = document.getElementById("chapterNextSub");

    let currentChapter = "home";
    let transitioning = false;

    function syncChapterUI(chapter) {
      currentChapter = chapter;
      document.body.dataset.activeChapter = chapter;

      document.querySelectorAll(".hud-nav [data-chapter-link]").forEach((a) => {
        a.classList.toggle("is-active", a.dataset.chapterLink === chapter);
      });

      document.querySelectorAll("[data-hud-chapter]").forEach((dot) => {
        dot.classList.toggle("is-active", dot.dataset.hudChapter === chapter);
      });

      const meta = CHAPTER_META[chapter];
      if (meta) {
        if (nextStep) nextStep.textContent = meta.nextStep;
        if (nextTitle) nextTitle.innerHTML = meta.nextTitleHtml;
        if (nextSub) nextSub.textContent = meta.nextSub;
        if (nextBtn) nextBtn.dataset.targetChapter = meta.next;
      }

      // Immediately reveal elements inside the newly visible chapter so nothing stays hidden
      document.querySelectorAll(`[data-chapter="${chapter}"] .reveal`).forEach((el) => {
        el.classList.add("is-visible");
      });

      window.dispatchEvent(new CustomEvent("chapterchange", { detail: { chapter } }));
      window.dispatchEvent(new Event("resize"));
      window.dispatchEvent(new Event("scroll"));
    }

    window.__goToChapter = goToChapter;

    function goToChapter(chapter, subAnchorId, animate = true) {
      if (!CHAPTER_META[chapter]) chapter = "home";

      const sameChapter = chapter === currentChapter;
      if (sameChapter && !animate) {
        syncChapterUI(chapter);
        return;
      }

      function finishSwitch() {
        syncChapterUI(chapter);
        const hashVal = subAnchorId && subAnchorId !== chapter ? subAnchorId : chapter;
        try {
          window.history.replaceState(null, "", "#" + hashVal);
        } catch {}

        if (subAnchorId && subAnchorId !== chapter && subAnchorId !== "top" && subAnchorId !== "home") {
          const el = document.getElementById(subAnchorId);
          if (el) {
            const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 24);
            window.scrollTo(0, top);
          } else {
            window.scrollTo(0, 0);
          }
        } else {
          window.scrollTo(0, 0);
        }
        window.dispatchEvent(new Event("scroll"));
      }

      if (!animate || !curtain || prefersReducedMotion.matches || sameChapter) {
        finishSwitch();
        return;
      }

      if (transitioning) return;
      transitioning = true;
      const meta = CHAPTER_META[chapter];
      if (curtainNum) curtainNum.textContent = meta.num;
      if (curtainTitle) curtainTitle.textContent = meta.label;

      curtain.classList.remove("is-out");
      curtain.classList.add("is-in");

      window.setTimeout(() => {
        finishSwitch();
        curtain.classList.remove("is-in");
        curtain.classList.add("is-out");
        window.setTimeout(() => {
          curtain.classList.remove("is-out");
          transitioning = false;
        }, 430);
      }, 360);
    }

    // Intercept chapter links & cross-chapter anchor links globally
    document.addEventListener("click", (e) => {
      const link = e.target.closest('a[href^="#"], [data-chapter-link]');
      if (!link) return;
      const explicitChapter = link.dataset.chapterLink;
      const href = link.getAttribute("href") || "";
      const hashKey = href.startsWith("#") ? href.slice(1) : "";
      const resolvedChapter = explicitChapter || HASH_TO_CHAPTER[hashKey];
      if (!resolvedChapter) return;
      if (resolvedChapter === currentChapter && !explicitChapter && hashKey && document.getElementById(hashKey)) {
        return; // same-chapter anchor -> let smooth scroll handle it
      }
      e.preventDefault();
      goToChapter(resolvedChapter, hashKey, resolvedChapter !== currentChapter);
    });

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        const tgt = nextBtn.dataset.targetChapter || CHAPTER_ORDER[0];
        goToChapter(tgt, tgt, true);
      });
    }

    // Initial chapter from URL hash (defaults to "home")
    const initHash = (window.location.hash || "").replace(/^#/, "");
    const initChapter = HASH_TO_CHAPTER[initHash] || "home";
    goToChapter(initChapter, initHash || "home", false);
  }

  hydrateConfig();
  initMaskedHeadlines();
  initChipsaChapters();
  initReveals();
  initSmartChrome();
  initSmoothScroll();
  initScrollRail();
  initLivingCursor();
  initLivingParallax();
  initScrollBackdrop();
  initLiveTour();
  initCatalog();
  initLocationMap();
  initFloorPlan();
  initPurchaseTabs();
  initMobileMenu();
  initLightbox();
  initModals();
  initQuickContactModal();
  initCookieBanner();
  initLeadForm();
})();

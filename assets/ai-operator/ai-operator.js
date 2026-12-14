/**
 * СК «Династия» — Drop-In AI Operator Controller
 *
 * Dual-mode architecture:
 *   1. Live LLM mode: set window.DINASTIA_AI_CONFIG.endpoint (e.g. Netlify AI Gateway function URL).
 *   2. Smart Local Fallback: works immediately on GitHub Pages / static hosting without any backend,
 *      answering buyer questions strictly from verified SK «Династия» facts.
 *
 * Zero dependencies, zero external trackers, WCAG AA keyboard support, 152-FZ compliant lead capture.
 */
(() => {
  "use strict";

  const USER_CFG = window.DINASTIA_AI_CONFIG || {};
  const CFG = {
    // Пример для продакшена: "https://<your-netlify-site>.netlify.app/api/dinastia-chat"
    // Или относительный путь "/api/dinastia-chat", если сайт сам задеплоен на Netlify.
    endpoint: USER_CFG.endpoint || "",
    leadEndpoint: USER_CFG.leadEndpoint || "",
    phoneDisplay: USER_CFG.phoneDisplay || "+7 (918) 777-77-84",
    phoneHref: USER_CFG.phoneHref || "tel:+79187777784",
    telegramUrl: USER_CFG.telegramUrl || "https://t.me/sk_dinastia",
    whatsappUrl: USER_CFG.whatsappUrl || "https://wa.me/79187777784",
    privacyUrl: USER_CFG.privacyUrl || "./privacy.html",
    maxTurns: 10,
    maxChars: 500,
    greeting:
      "Здравствуйте. Я консультант СК «Династия» в Краснодаре. Подскажу по готовым домам, планировкам, ипотеке, строительству на вашем участке и помогу записаться на личный показ.",
  };

  const QUICK_PROMPTS = [
    "Какие дома сейчас в продаже?",
    "Ипотека и семейная программа",
    "Строительство на нашем участке",
    "Записаться на личный показ",
  ];

  // ---------- Safe DOM Helper ----------
  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v === undefined || v === null) continue;
        if (k === "class") node.className = v;
        else if (k === "text") node.textContent = v;
        else if (k.startsWith("on") && typeof v === "function") {
          node.addEventListener(k.slice(2).toLowerCase(), v);
        } else {
          node.setAttribute(k, String(v));
        }
      }
    }
    if (children) {
      for (const ch of Array.isArray(children) ? children : [children]) {
        if (ch === null || ch === undefined) continue;
        node.appendChild(typeof ch === "string" ? document.createTextNode(ch) : ch);
      }
    }
    return node;
  }

  // ---------- Verified Offline Knowledge Engine (Zero Hallucinations) ----------
  const LOCAL_KB = [
    {
      keys: ["продаж", "налич", "готов", "дом", "объект", "каталог", "площад", "лазурн", "рябинов", "планиров", "спальн", "квадрат", "метр"],
      reply:
        "Сейчас в продаже 3 актуальных направления СК «Династия» в Краснодаре (10+ лет опыта, 100+ построенных домов, 85+ семей, форматы 65–140 м²):\n" +
        "• Объект №01 — одноэтажный кирпичный дом 91,3 м² (внутренняя 87,0 м²), п. Индустриальный, ул. Лазурная, 64: 3 изолированные спальни, кухня-гостиная 21,1 м² с выходом на крытую террасу, баварская кладка, предчистовая отделка, городская прописка.\n" +
        "• Объект №02 — готовый дом с ремонтом под ключ ~87 м², СНТ «Аэропорт», ул. Рябиновая, 26: 3 спальни, кухня-гостиная 22,4 м², тёплый пол, забор и откатные ворота.\n" +
        "• Объект №03 — проект дома 77 м² на участке ИЖС и проекты КК «Лазурный» (90 м², 3,5 сотки ИЖС).\n" +
        "Актуальную стоимость и наличие уточняем напрямую без агентских наценок — можно посмотреть все объекты ниже или сразу записаться на показ.",
      actions: [
        { label: "Смотреть объекты", href: "#cases" },
        { label: "3D и видеообзор", href: "#studio3d" },
        { label: "Записаться на показ", kind: "lead", primary: true },
      ],
    },
    {
      keys: ["3d", "3д", "прогулк", "видео", "обзор", "внутри", "покрут", "крыш", "макет", "комнат"],
      reply:
        "На сайте работает интерактивная 3D-студия для 3 реальных планировок (91,3 м² ул. Лазурная, ~87 м² ул. Рябиновая и 77 м² ИЖС) + 4 реальных видеообхода:\n" +
        "• Вращайте дом на 360° и включайте вечерний свет.\n" +
        "• Нажмите «Снять крышу · План», чтобы увидеть расположение всех комнат с площадями.\n" +
        "• Нажмите «Пройтись внутри», чтобы зайти в комнаты от первого лица.",
      actions: [
        { label: "Открыть 3D и видео", href: "#studio3d", primary: true },
        { label: "Записаться на живой показ", kind: "lead" },
      ],
    },
    {
      keys: ["цен", "стоимост", "сколько стоит", "прайс", "бюджет", "миллион", "млн", "рубл", "скидк"],
      reply:
        "Итоговая стоимость зависит от конкретного объекта, площади (65–140 м²), участка и формата отделки (предчистовая или ремонт под ключ), поэтому фиксированный прайс в чате не подставляем.\n" +
        "Вы общаетесь напрямую с застройщиком без агентской комиссии — оставьте контакты или позвоните по номеру " +
        CFG.phoneDisplay +
        ", отправим актуальные цены, наличие и планировки в удобный мессенджер.",
      actions: [
        { label: "Получить цены и каталог", kind: "lead", primary: true },
        { label: "Позвонить", href: CFG.phoneHref },
        { label: "Telegram", href: CFG.telegramUrl, external: true },
      ],
    },
    {
      keys: ["ипотек", "семейн", "льгот", "it", "ит-", "кредит", "рассроч", "оплат", "аккредитив", "наличн", "безнал", "покупк"],
      reply:
        "Доступны 3 понятных способа приобретения:\n" +
        "• Ипотека (семейная, льготная, IT-ипотека и базовая) — готовим полный пакет документов по дому и участку ИЖС для банка. Ставка, взнос и одобрение определяются выбранным банком индивидуально.\n" +
        "• Прямой безналичный расчёт — через аккредитив или безопасные банковские расчёты, без скрытых платежей и посредников.\n" +
        "• Поэтапная оплата по договору подряда — при строительстве дома на вашем участке.",
      actions: [
        { label: "Способы покупки", href: "#purchase" },
        { label: "Консультация по ипотеке", kind: "lead", primary: true },
      ],
    },
    {
      keys: ["участк", "своём", "своем", "заказ", "подряд", "построит", "смет", "срок", "договор"],
      reply:
        "Мы строим проверенные проекты (65–140 м²) или адаптируем планировку на вашем участке в Краснодаре и пригороде:\n" +
        "• Бесплатный выезд на участок для оценки подъезда, границ и посадки дома.\n" +
        "• Фиксация планировки, материалов, подробной сметы и графика этапов в официальном договоре подряда до начала работ.\n" +
        "• Поэтапная оплата за фактически выполненные работы и фото-/видеоотчёты скрытых этапов до их закрытия.",
      actions: [
        { label: "Обсудить строительство", kind: "lead", primary: true },
        { label: "Стандарты конструктива", href: "#standards" },
      ],
    },
    {
      keys: ["материал", "кирпич", "баварск", "фундамент", "кровл", "стен", "отделк", "ремонт", "коммуникац", "газ", "вод", "свет", "септик", "тёпл", "тепл", "пол", "качеств"],
      reply:
        "По стандартам СК «Династия» дома возводятся капитально:\n" +
        "• Конструктив: монолитный армированный фундамент с гидроизоляцией, отмосткой и площадкой под авто, облицовочный кирпич баварской кладки, графитовая металлочерепица.\n" +
        "• Внутри: предчистовая отделка (штукатурка, стяжка, разводка электрики, водяные тёплые полы, радиаторы) — также возможен ремонт под ключ.\n" +
        "• Коммуникации (электричество, вода/скважина, септик, возможность газификации) зависят от участка и фиксируются письменно до сделки. На показ можно приехать со своим технадзором.",
      actions: [
        { label: "Паспорт качества", href: "#standards" },
        { label: "Записаться на показ", kind: "lead", primary: true },
      ],
    },
    {
      keys: ["прописк", "документ", "кадастр", "ижс", "снт", "адрес", "локац", "район", "где", "индустриальн", "российск", "карт", "реквизит", "инн", "огрн"],
      reply:
        "Основной комплекс СК «Династия» расположен по адресу: г. Краснодар, п. Индустриальный, ул. Лазурная, 62–64 (Прикубанский внутригородской округ — городская прописка). Также есть сданные дома в п. Российский, п. Победитель и СНТ «Аэропорт».\n" +
        "По каждому объекту заранее показываем выписки на земельный участок и жилой дом. Реквизиты: ИП Колентеев Денис Васильевич (ИНН 236500327916, ОГРНИП 316237500010651).",
      actions: [
        { label: "Карта локации", href: "#location" },
        { label: "Записаться на показ", kind: "lead", primary: true },
      ],
    },
    {
      keys: ["показ", "посмотрет", "запис", "звонок", "позвон", "контакт", "телефон", "связ", "ватсап", "whatsapp", "телеграм", "telegram", "менеджер", "оператор", "жив"],
      reply:
        "Личный показ готовых домов и консультация напрямую с застройщиком бесплатны и ни к чему не обязывают.\n" +
        "Можно оставить номер прямо здесь — перезвоним или напишем в удобный мессенджер. Прямой телефон: " +
        CFG.phoneDisplay +
        ".",
      actions: [
        { label: "Оставить контакты", kind: "lead", primary: true },
        { label: "Позвонить", href: CFG.phoneHref },
        { label: "Telegram", href: CFG.telegramUrl, external: true },
        { label: "WhatsApp", href: CFG.whatsappUrl, external: true },
      ],
    },
  ];

  function localAnswer(text) {
    const q = text.toLowerCase();
    let best = null;
    let bestScore = 0;
    for (const item of LOCAL_KB) {
      let score = 0;
      for (const kw of item.keys) {
        if (q.includes(kw)) score += kw.length >= 6 ? 2 : 1;
      }
      if (score > bestScore) {
        bestScore = score;
        best = item;
      }
    }
    if (best && bestScore > 0) {
      return { reply: best.reply, actions: best.actions };
    }
    return {
      reply:
        "Спасибо за вопрос. Чтобы дать точный ответ именно по вашей задаче (наличие конкретного дома, стоимость, расчёт ипотеки или посадка на участок), лучше уточнить детали напрямую с застройщиком.\n" +
        "Оставьте телефон здесь или напишите нам в Telegram / WhatsApp — ответим в рабочее время без навязчивых звонков.",
      actions: [
        { label: "Оставить контакты", kind: "lead", primary: true },
        { label: "Позвонить", href: CFG.phoneHref },
        { label: "Telegram", href: CFG.telegramUrl, external: true },
      ],
    };
  }

  // ---------- Render formatted safe paragraphs & bullets ----------
  function renderMessageBody(container, text) {
    const lines = String(text || "").split(/\n+/);
    let list = null;
    for (const raw of lines) {
      const line = raw.trim();
      if (!line) continue;
      if (line.startsWith("• ") || line.startsWith("- ")) {
        if (!list) {
          list = el("ul");
          container.appendChild(list);
        }
        list.appendChild(el("li", { text: line.slice(2).trim() }));
      } else {
        list = null;
        container.appendChild(el("p", { text: line }));
      }
    }
  }

  // ---------- Build Widget UI ----------
  function init() {
    if (document.getElementById("dynAiRoot")) return;

    const history = [];
    let isOpen = false;
    let isSending = false;
    let leadShown = false;

    const root = el("div", { class: "dyn-ai", id: "dynAiRoot" });

    // Launcher button
    const launcherIcon = el("span", { class: "dyn-ai__launcher-icon", "aria-hidden": "true" });
    launcherIcon.innerHTML =
      '<svg width="15" height="15" viewBox="0 0 20 20" fill="none">' +
      '<path d="M3.5 4.5H16.5V13.5H8.5L4.5 16.5V13.5H3.5V4.5Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>' +
      '<path d="M7 8.5H13M7 11H10.8" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>' +
      "</svg>";

    const launcher = el(
      "button",
      {
        type: "button",
        class: "dyn-ai__launcher",
        id: "dynAiLauncher",
        "aria-haspopup": "dialog",
        "aria-expanded": "false",
        "aria-controls": "dynAiPanel",
        "aria-label": "Открыть чат с консультантом СК Династия",
      },
      [
        launcherIcon,
        el("span", { class: "dyn-ai__launcher-text" }, [
          el("span", { class: "dyn-ai__launcher-eyebrow", text: "Онлайн-консультант" }),
          el("span", { class: "dyn-ai__launcher-label", text: "Задать вопрос" }),
        ]),
      ]
    );

    // Drawer panel
    const closeBtn = el("button", {
      type: "button",
      class: "dyn-ai__icon-btn",
      "aria-label": "Закрыть чат консультанта",
      text: "×",
      onClick: () => setOpen(false),
    });

    const resetBtn = el("button", {
      type: "button",
      class: "dyn-ai__icon-btn",
      title: "Начать диалог заново",
      "aria-label": "Начать диалог заново",
      onClick: () => resetChat(),
    });
    resetBtn.innerHTML =
      '<svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden="true">' +
      '<path d="M16 10A6 6 0 1 1 14.2 5.7M16 4V7.5H12.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
      "</svg>";

    const headTitle = el("h2", { class: "dyn-ai__head-title", id: "dynAiTitle" });
    headTitle.appendChild(document.createTextNode("Консультант "));
    headTitle.appendChild(el("em", { text: "Династии" }));

    const header = el("header", { class: "dyn-ai__head" }, [
      el("div", { class: "dyn-ai__head-meta" }, [
        el("p", {
          class: "dyn-ai__head-eyebrow",
          text: CFG.endpoint ? "ИИ-оператор · СК «Династия»" : "Цифровой консультант · СК «Династия»",
        }),
        headTitle,
      ]),
      el("div", { class: "dyn-ai__head-actions" }, [resetBtn, closeBtn]),
    ]);

    const messagesEl = el("div", {
      class: "dyn-ai__messages",
      id: "dynAiMessages",
      role: "log",
      "aria-live": "polite",
      "aria-relevant": "additions",
    });

    const quickEl = el("div", { class: "dyn-ai__quick", role: "group", "aria-label": "Частые вопросы" });
    for (const qText of QUICK_PROMPTS) {
      quickEl.appendChild(
        el("button", {
          type: "button",
          class: "dyn-ai__chip",
          text: qText,
          onClick: () => sendUserMessage(qText),
        })
      );
    }

    const inputEl = el("textarea", {
      class: "dyn-ai__input",
      id: "dynAiInput",
      rows: "1",
      maxlength: String(CFG.maxChars),
      placeholder: "Спросите про дома, ипотеку или участок…",
      "aria-label": "Ваш вопрос консультанту",
    });

    const sendBtn = el("button", {
      type: "submit",
      class: "dyn-ai__send",
      "aria-label": "Отправить вопрос",
    });
    sendBtn.innerHTML =
      '<svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">' +
      '<path d="M3.5 10L16.5 3.5L13 16.5L9.5 11.5L3.5 10Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>' +
      "</svg>";

    const composer = el("form", { class: "dyn-ai__composer", novalidate: "true" }, [inputEl, sendBtn]);

    const footer = el("footer", { class: "dyn-ai__foot" }, [
      el("span", { text: "Не является публичной офертой (ст. 437 ГК РФ)." }),
      el("a", { href: CFG.phoneHref, text: CFG.phoneDisplay }),
    ]);

    const panel = el(
      "section",
      {
        class: "dyn-ai__panel",
        id: "dynAiPanel",
        role: "dialog",
        "aria-labelledby": "dynAiTitle",
        hidden: "",
      },
      [header, messagesEl, quickEl, composer, footer]
    );

    root.appendChild(launcher);
    root.appendChild(panel);
    document.body.appendChild(root);

    // ---------- Position sync with existing #floatingConcierge ----------
    function syncOffset() {
      const concierge = document.getElementById("floatingConcierge");
      const cookie = document.getElementById("cookieBanner");
      let offset = 0;
      if (concierge && !concierge.hidden && concierge.classList.contains("is-shown")) {
        offset = Math.max(offset, concierge.offsetHeight + 14);
      }
      if (cookie && !cookie.hidden) {
        offset = Math.max(offset, cookie.offsetHeight + 14);
      }
      root.style.setProperty("--ai-offset-y", `${offset}px`);
    }

    syncOffset();
    const obsTarget = [
      document.getElementById("floatingConcierge"),
      document.getElementById("cookieBanner"),
    ].filter(Boolean);
    if (obsTarget.length && typeof MutationObserver !== "undefined") {
      const mo = new MutationObserver(syncOffset);
      obsTarget.forEach((n) => mo.observe(n, { attributes: true, attributeFilter: ["class", "hidden"] }));
    }
    window.addEventListener("resize", syncOffset, { passive: true });
    window.addEventListener("scroll", syncOffset, { passive: true });

    // ---------- Open / Close ----------
    function setOpen(next) {
      isOpen = Boolean(next);
      launcher.setAttribute("aria-expanded", String(isOpen));
      if (isOpen) {
        panel.hidden = false;
        requestAnimationFrame(() => panel.classList.add("is-open"));
        setTimeout(() => inputEl.focus(), 80);
      } else {
        panel.classList.remove("is-open");
        setTimeout(() => {
          if (!isOpen) panel.hidden = true;
        }, 260);
        launcher.focus();
      }
    }

    launcher.addEventListener("click", () => setOpen(true));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && isOpen) setOpen(false);
    });

    // Expose tiny safe API for external buttons (e.g. [data-open-ai])
    window.DinastiaAI = {
      open: () => setOpen(true),
      close: () => setOpen(false),
      ask: (q) => {
        setOpen(true);
        if (q) sendUserMessage(q);
      },
    };
    document.addEventListener("click", (e) => {
      const trigger = e.target.closest && e.target.closest("[data-open-ai]");
      if (!trigger) return;
      e.preventDefault();
      const prompt = trigger.getAttribute("data-open-ai");
      window.DinastiaAI.ask(prompt && prompt !== "true" ? prompt : "");
    });

    // ---------- Messaging Helpers ----------
    function scrollToBottom() {
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function addMessage(role, text, actions) {
      const box = el("div", { class: `dyn-ai__msg dyn-ai__msg--${role}` });
      renderMessageBody(box, text);

      if (actions && actions.length) {
        const bar = el("div", { class: "dyn-ai__msg-actions" });
        for (const act of actions) {
          const cls = "dyn-ai__action-btn" + (act.primary ? " dyn-ai__action-btn--primary" : "");
          if (act.kind === "lead") {
            bar.appendChild(
              el("button", {
                type: "button",
                class: cls,
                text: act.label,
                onClick: () => openLeadCapture(act.topic || "Запрос из чата консультанта"),
              })
            );
          } else if (act.href) {
            const linkAttrs = { class: cls, href: act.href, text: act.label };
            if (act.external) {
              linkAttrs.target = "_blank";
              linkAttrs.rel = "noopener noreferrer";
            } else if (act.href.startsWith("#")) {
              linkAttrs.onClick = () => setOpen(false);
            }
            bar.appendChild(el("a", linkAttrs));
          }
        }
        box.appendChild(bar);
      }

      messagesEl.appendChild(box);
      scrollToBottom();
      return box;
    }

    function openLeadCapture(topic) {
      // If site has native quickContactModal trigger, prefer seamless inline form or native modal
      if (leadShown) {
        const existing = messagesEl.querySelector(".dyn-ai__lead-card");
        if (existing) {
          existing.scrollIntoView({ behavior: "smooth", block: "nearest" });
          return;
        }
      }
      leadShown = true;

      const nameIn = el("input", {
        type: "text",
        class: "dyn-ai__lead-input",
        placeholder: "Ваше имя *",
        autocomplete: "name",
        required: "true",
      });
      const phoneIn = el("input", {
        type: "tel",
        class: "dyn-ai__lead-input",
        placeholder: "+7 (999) 000-00-00 *",
        autocomplete: "tel",
        required: "true",
      });
      const hpIn = el("input", {
        type: "text",
        tabindex: "-1",
        autocomplete: "off",
        "aria-hidden": "true",
        style: "position:absolute;left:-9999px;width:1px;height:1px;opacity:0",
      });
      const consentIn = el("input", { type: "checkbox", required: "true" });
      const errEl = el("div", { class: "dyn-ai__lead-err", role: "alert" });
      const submitBtn = el("button", { type: "submit", class: "dyn-ai__lead-submit", text: "Отправить контакты" });

      const consentLabel = el("label", { class: "dyn-ai__lead-consent" }, [
        consentIn,
        el("span", null, [
          "Мне 18+, согласен(на) на обработку ПДн по ",
          el("a", { href: CFG.privacyUrl, target: "_blank", rel: "noopener noreferrer", text: "Политике (152-ФЗ)" }),
          ".*",
        ]),
      ]);

      const form = el("form", { class: "dyn-ai__lead-card", novalidate: "true" }, [
        el("p", { class: "dyn-ai__lead-title", text: "Запись на показ и расчёт" }),
        hpIn,
        nameIn,
        phoneIn,
        consentLabel,
        errEl,
        submitBtn,
      ]);

      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        errEl.textContent = "";
        if (hpIn.value) return;

        const name = nameIn.value.trim();
        const phone = phoneIn.value.trim();
        const digits = phone.replace(/\D/g, "");
        if (name.length < 2) {
          errEl.textContent = "Укажите ваше имя (от 2 символов).";
          nameIn.focus();
          return;
        }
        if (digits.length < 10) {
          errEl.textContent = "Проверьте номер телефона (минимум 10 цифр).";
          phoneIn.focus();
          return;
        }
        if (!consentIn.checked) {
          errEl.textContent = "Нужно согласие на обработку персональных данных.";
          consentIn.focus();
          return;
        }

        submitBtn.disabled = true;
        submitBtn.textContent = "Отправляем…";

        const targetUrl = CFG.leadEndpoint || CFG.endpoint;
        const summary = history
          .slice(-4)
          .map((m) => `${m.role === "user" ? "Клиент" : "Бот"}: ${m.content.slice(0, 140)}`)
          .join("\n");

        if (targetUrl) {
          try {
            const res = await fetch(targetUrl, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ action: "lead", name, phone, topic, summary, consent_pd: true }),
            });
            if (!res.ok) throw new Error("HTTP " + res.status);
            form.remove();
            leadShown = false;
            addMessage(
              "bot",
              `Спасибо, ${name}. Передали ваш номер ${phone} застройщику СК «Династия» — свяжемся в рабочее время.`
            );
            return;
          } catch (_) {
            // Fall through to direct messenger handoff
          }
        }

        // Static / offline fallback: open pre-filled WhatsApp / direct handoff without losing the lead
        const waText = encodeURIComponent(
          `Здравствуйте! Меня зовут ${name} (${phone}). Вопрос с сайта СК «Династия»: ${topic}.`
        );
        form.remove();
        leadShown = false;
        addMessage(
          "bot",
          `${name}, заявка подготовлена. Выберите удобный канал, чтобы отправить её напрямую застройщику, или позвоните ${CFG.phoneDisplay}:`,
          [
            { label: "Отправить в WhatsApp", href: `${CFG.whatsappUrl}?text=${waText}`, external: true, primary: true },
            { label: "Написать в Telegram", href: CFG.telegramUrl, external: true },
            { label: "Позвонить", href: CFG.phoneHref },
          ]
        );
      });

      messagesEl.appendChild(form);
      scrollToBottom();
      nameIn.focus();
    }

    function showTyping() {
      const node = el("div", { class: "dyn-ai__typing", id: "dynAiTyping" }, [
        el("span", { class: "dyn-ai__dots", "aria-hidden": "true" }, [el("span"), el("span"), el("span")]),
        el("span", { text: "Подбираю ответ…" }),
      ]);
      messagesEl.appendChild(node);
      scrollToBottom();
      return node;
    }

    async function sendUserMessage(rawText) {
      const text = String(rawText || "").trim().slice(0, CFG.maxChars);
      if (!text || isSending) return;

      isSending = true;
      sendBtn.disabled = true;
      inputEl.value = "";
      inputEl.style.height = "auto";
      quickEl.hidden = true;

      addMessage("user", text);
      history.push({ role: "user", content: text });
      if (history.length > CFG.maxTurns * 2) history.splice(0, 2);

      const typingNode = showTyping();

      try {
        if (CFG.endpoint) {
          const ctrl = new AbortController();
          const timer = setTimeout(() => ctrl.abort(), 25000);
          const res = await fetch(CFG.endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              messages: history.slice(-CFG.maxTurns),
            }),
            signal: ctrl.signal,
          });
          clearTimeout(timer);

          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const data = await res.json();
          const reply = String(data.reply || "").trim();
          if (!reply) throw new Error("Empty reply");

          typingNode.remove();
          const actions = data.suggestLead
            ? [
                { label: "Оставить контакты", kind: "lead", primary: true },
                { label: "Позвонить", href: CFG.phoneHref },
              ]
            : null;
          addMessage("bot", reply, actions);
          history.push({ role: "assistant", content: reply });
        } else {
          // Graceful short delay for natural pacing in local mode
          await new Promise((r) => setTimeout(r, 260));
          typingNode.remove();
          const local = localAnswer(text);
          addMessage("bot", local.reply, local.actions);
          history.push({ role: "assistant", content: local.reply });
        }
      } catch (_) {
        typingNode.remove();
        const fallback = localAnswer(text);
        addMessage("bot", fallback.reply, fallback.actions);
        history.push({ role: "assistant", content: fallback.reply });
      } finally {
        isSending = false;
        sendBtn.disabled = false;
        inputEl.focus();
      }
    }

    function resetChat() {
      history.length = 0;
      leadShown = false;
      messagesEl.innerHTML = "";
      quickEl.hidden = false;
      addMessage("bot", CFG.greeting);
    }

    // Composer events
    composer.addEventListener("submit", (e) => {
      e.preventDefault();
      sendUserMessage(inputEl.value);
    });

    inputEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        sendUserMessage(inputEl.value);
      }
    });

    inputEl.addEventListener("input", () => {
      inputEl.style.height = "auto";
      inputEl.style.height = Math.min(inputEl.scrollHeight, 104) + "px";
    });

    // Initial welcome
    addMessage("bot", CFG.greeting);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

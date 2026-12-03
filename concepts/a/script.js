/* Fitass — Concept A */
(() => {
  "use strict";

  const CLASSES = {
    yoga:       { name: "Yoga flow",          trainers: "Szabó Réka" },
    functional: { name: "Functional Training", trainers: "Tóth Márton" },
    upper:      { name: "Upper Body",         trainers: "Nagy Péter" },
    boxing:     { name: "Boxing",             trainers: "Nagy Péter" },
    stretching: { name: "Stretching",         trainers: "Kovács Anna, Szabó Réka" },
    trx:        { name: "TRX",                trainers: "Tóth Márton" },
  };
  const DAYS = ["hétfő", "kedd", "szerda", "csütörtök", "péntek", "szombat", "vasárnap"];
  const DAYS_SHORT = ["Hé", "Ke", "Sze", "Cs", "Pé", "Szo", "Va"];
  // [nap (0 = hétfő), kezdés, óra, edző]
  const SCHEDULE = [
    [0, "07:30", "stretching", "Kovács Anna"], [0, "18:00", "functional", "Tóth Márton"], [0, "19:15", "yoga", "Szabó Réka"],
    [1, "07:30", "trx", "Tóth Márton"], [1, "18:00", "upper", "Nagy Péter"], [1, "19:00", "boxing", "Nagy Péter"],
    [2, "07:30", "yoga", "Szabó Réka"], [2, "17:30", "yoga", "Szabó Réka"], [2, "18:45", "stretching", "Kovács Anna"],
    [3, "07:30", "boxing", "Nagy Péter"], [3, "18:30", "trx", "Tóth Márton"], [3, "19:45", "functional", "Tóth Márton"],
    [4, "07:30", "functional", "Tóth Márton"], [4, "17:30", "stretching", "Szabó Réka"], [4, "18:30", "boxing", "Nagy Péter"],
    [5, "10:00", "yoga", "Szabó Réka"], [5, "11:30", "functional", "Tóth Márton"],
    [6, "10:00", "stretching", "Kovács Anna"], [6, "11:30", "upper", "Nagy Péter"],
  ];
  const PLANS = {
    group: {
      label: "Csoportos edzések",
      items: [
        ["Egyszeri edzés", "1 alkalom", 5000, 1],
        ["Bérlet", "4 edzés · 1 hónap", 18000, 4],
        ["Bérlet", "8 edzés · 1 hónap", 34000, 8],
        ["Bérlet", "12 edzés · 1 hónap", 48000, 12],
        ["Bérlet", "24 edzés · 3 hónap", 92000, 24],
      ],
      unlimitedTitle: "Korlátlan bérletek csoportos edzésekre",
      unlimited: [["Korlátlan kártya", "3 hónapra", 120000], ["Korlátlan kártya", "6 hónapra", 230000]],
    },
    personal: {
      label: "Személyes edzések",
      items: [
        ["Egyszeri személyi edzés", "1 alkalom", 12000, 1],
        ["Bérlet", "4 edzés · 1 hónap", 44000, 4],
        ["Bérlet", "8 edzés · 1 hónap", 84000, 8],
        ["Bérlet", "12 edzés · 1 hónap", 120000, 12],
        ["Bérlet", "24 edzés · 3 hónap", 228000, 24],
      ],
      unlimitedTitle: "Korlátlan személyes támogatás",
      unlimited: [["VIP kártya", "3 hónapra", 290000], ["VIP kártya", "6 hónapra", 560000]],
    },
    split: {
      label: "Split edzések",
      items: [
        ["Egyszeri split edzés", "1 alkalom", 8500, 1],
        ["Bérlet", "4 edzés · 1 hónap", 31000, 4],
        ["Bérlet", "8 edzés · 1 hónap", 59000, 8],
        ["Bérlet", "12 edzés · 1 hónap", 84000, 12],
        ["Bérlet", "24 edzés · 3 hónap", 162000, 24],
      ],
      unlimitedTitle: "Korlátlan split csomagok",
      unlimited: [["Split kártya", "3 hónapra", 198000], ["Split kártya", "6 hónapra", 382000]],
    },
  };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const ft = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " Ft";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const icons = () => window.lucide && window.lucide.createIcons({ attrs: { "stroke-width": 1.75 } });

  /* ---- következő alkalom ---- */
  function nextSlot(cls) {
    const now = new Date();
    const today = (now.getDay() + 6) % 7;
    const mins = now.getHours() * 60 + now.getMinutes();
    for (let off = 0; off < 8; off++) {
      const d = (today + off) % 7;
      const hit = SCHEDULE.filter((s) => s[0] === d && s[2] === cls)
        .find((s) => off > 0 || +s[1].slice(0, 2) * 60 + +s[1].slice(3) > mins);
      if (hit) return { slot: hit, off };
    }
    return { slot: SCHEDULE.find((s) => s[2] === cls), off: 7 };
  }
  const slotKey = (s) => `${s[0]}|${s[1]}|${s[2]}`;
  function when(r) {
    const [d, t] = r.slot;
    const lead = r.off === 0 ? "ma" : r.off === 1 ? "holnap" : DAYS[d];
    return `${lead} ${t}`;
  }

  /* ---- hero választó ---- */
  let current = "functional";
  const chips = $$(".chip");
  const heroImgs = $$(".hv");
  function pick(cls) {
    current = cls;
    chips.forEach((c) => {
      const on = c.dataset.class === cls;
      c.classList.toggle("is-on", on);
      c.setAttribute("aria-pressed", String(on));
    });
    heroImgs.forEach((i) => {
      if (i.dataset.src && !i.src) { i.src = i.dataset.src; }
      i.classList.toggle("is-on", i.dataset.class === cls);
    });
    $("#heroCap").textContent = CLASSES[cls].name;
    const n = nextSlot(cls);
    $("#nextWhen").textContent = when(n);
    $("#nextWho").textContent = `${CLASSES[cls].name} · ${n.slot[3]}`;
    $("#nextBook").dataset.slot = slotKey(n.slot);
    $$(".cls").forEach((c) => c.classList.toggle("is-pick", c.dataset.class === cls));
  }
  chips.forEach((c) => c.addEventListener("click", () => pick(c.dataset.class)));
  // a többi hero kép betöltése, amikor a böngésző tétlen
  const warm = () => heroImgs.forEach((i) => { if (i.dataset.src && !i.src) i.src = i.dataset.src; });
  addEventListener("load", () => ("requestIdleCallback" in window ? requestIdleCallback(warm, { timeout: 4000 }) : setTimeout(warm, 2500)));

  /* ---- űrlap: kiválasztó mezők ---- */
  const form = $("#bookForm");
  const fClass = $("#f-class");
  const fSlot = $("#f-slot");
  Object.entries(CLASSES).forEach(([k, v]) => fClass.add(new Option(v.name, k)));

  function fillSlots(cls, selected) {
    fSlot.length = 1;
    if (!cls) { fSlot.options[0].text = "Először az edzésformát válassza"; return; }
    fSlot.options[0].text = "Válasszon időpontot…";
    SCHEDULE.filter((s) => s[2] === cls).forEach((s) => fSlot.add(new Option(`${DAYS[s[0]]} ${s[1]} – ${s[3]}`, slotKey(s))));
    fSlot.value = selected || "";
  }
  function summary() {
    const cls = fClass.value;
    $("#sumClass").textContent = cls ? CLASSES[cls].name : "Még nincs választva";
    const opt = fSlot.selectedOptions[0];
    $("#sumWhen").textContent = fSlot.value ? opt.text.split(" – ")[0] : "Időpont: még nincs választva";
    $("#sumWho").textContent = cls ? `Edző: ${fSlot.value ? opt.text.split(" – ")[1] : CLASSES[cls].trainers}` : "";
  }
  function setBooking(cls, slot, scroll = true) {
    fClass.value = cls;
    fillSlots(cls, slot || slotKey(nextSlot(cls).slot));
    summary();
    ["f-class", "f-slot"].forEach((id) => clearState($("#" + id)));
    if (scroll) {
      const t = $("#probaedzes");
      t.scrollIntoView({ behavior: reduce.matches ? "auto" : "smooth", block: "start" });
      setTimeout(() => $("#f-name").focus({ preventScroll: true }), reduce.matches ? 0 : 600);
    }
  }
  fClass.addEventListener("change", () => { fillSlots(fClass.value, fClass.value ? slotKey(nextSlot(fClass.value).slot) : ""); summary(); });
  fSlot.addEventListener("change", summary);

  $("#nextBook").addEventListener("click", (e) => { e.preventDefault(); setBooking(current, $("#nextBook").dataset.slot); });
  $$("[data-book]").forEach((b) => b.addEventListener("click", () => setBooking(b.dataset.book)));

  /* ---- órarend ---- */
  const week = $("#week");
  const tabs = $("#dayTabs");
  const todayIdx = (new Date().getDay() + 6) % 7;
  DAYS.forEach((d, i) => {
    const t = document.createElement("button");
    t.type = "button"; t.className = "day"; t.role = "tab"; t.id = `tab-${i}`;
    t.textContent = d.charAt(0).toUpperCase() + d.slice(1);
    t.setAttribute("aria-selected", String(i === todayIdx));
    t.setAttribute("aria-controls", `col-${i}`);
    t.addEventListener("click", () => selectDay(i));
    tabs.append(t);

    const col = document.createElement("div");
    col.className = "dcol" + (i === todayIdx ? " is-on" : ""); col.id = `col-${i}`;
    col.setAttribute("role", "group"); col.setAttribute("aria-label", d.charAt(0).toUpperCase() + d.slice(1));
    col.innerHTML = `<h3 class="dcol__h">${d.charAt(0).toUpperCase() + d.slice(1)}</h3>`;
    SCHEDULE.filter((s) => s[0] === i).forEach((s) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "slot";
      b.innerHTML = `<span class="slot__t">${s[1]}</span> <span class="slot__c">${CLASSES[s[2]].name}</span> <span class="slot__w">${s[3]}</span> <span class="slot__go">Foglalás</span>`;
      b.setAttribute("aria-label", `${s[1]} ${CLASSES[s[2]].name} ${s[3]} Foglalás, ${d}`);
      b.addEventListener("click", () => setBooking(s[2], slotKey(s)));
      col.append(b);
    });
    week.append(col);
  });
  function selectDay(i) {
    $$(".day").forEach((t, k) => t.setAttribute("aria-selected", String(k === i)));
    $$(".dcol").forEach((c, k) => c.classList.toggle("is-on", k === i));
  }

  /* ---- árak ---- */
  const planTabs = $("#planTabs");
  const priceBox = $("#prices");
  let plan = "group";
  Object.entries(PLANS).forEach(([k, v]) => {
    const b = document.createElement("button");
    b.type = "button"; b.role = "tab"; b.textContent = v.label; b.dataset.plan = k;
    b.setAttribute("aria-selected", String(k === plan));
    b.addEventListener("click", () => { plan = k; renderPrices(); });
    planTabs.append(b);
  });
  function card(title, sub, price, per, hi, un) {
    return `<article class="pcard${hi ? " pcard--hi" : ""}${un ? " pcard--un" : ""}"><h3>${title}</h3><p class="u">${sub}</p><p class="p">${price}</p>${per || ""}</article>`;
  }
  function renderPrices() {
    $$("button", planTabs).forEach((b) => b.setAttribute("aria-selected", String(b.dataset.plan === plan)));
    const p = PLANS[plan];
    let html = card("Próbaedzés", "Az első alkalom", "Ingyenes", `<a class="btn btn--oak btn--sm" href="#probaedzes" style="margin-top:.6rem">Foglalom</a>`, true);
    p.items.forEach(([t, sub, price, n]) => {
      const per = n > 1 ? `<p class="per">≈ ${ft(Math.round(price / n))} / edzés</p>` : "";
      html += card(t, sub, ft(price), per);
    });
    p.unlimited.forEach(([t, sub, price]) => { html += card(t, `${sub} · ${p.unlimitedTitle}`, ft(price), "", false, true); });
    priceBox.innerHTML = html;
  }
  renderPrices();

  /* ---- űrlap validáció ---- */
  const fields = $$("input, select", form);
  const touched = new WeakSet();
  function clearState(el) {
    const wrap = el.closest(".field"); const e = $("#" + el.id + "-e");
    wrap.classList.remove("bad", "good"); e.hidden = true; el.removeAttribute("aria-invalid"); el.removeAttribute("aria-describedby");
    touched.delete(el);
  }
  function check(el, force) {
    if (!force && !touched.has(el)) return true;
    const wrap = el.closest(".field"); const e = $("#" + el.id + "-e");
    if (el.type !== "checkbox") el.value = el.value.trim();
    const ok = el.checkValidity();
    wrap.classList.toggle("bad", !ok); wrap.classList.toggle("good", ok && el.type !== "checkbox");
    e.hidden = ok; e.textContent = ok ? "" : el.dataset.err;
    el.setAttribute("aria-invalid", String(!ok));
    if (!ok) el.setAttribute("aria-describedby", e.id); else el.removeAttribute("aria-describedby");
    return ok;
  }
  fields.forEach((el) => {
    el.addEventListener("blur", () => { touched.add(el); check(el); });
    el.addEventListener("input", () => check(el));
    el.addEventListener("change", () => { touched.add(el); check(el); });
  });
  const note = $("#formNote");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let first = null;
    fields.forEach((el) => { touched.add(el); if (!check(el, true) && !first) first = el; });
    if (first) {
      note.hidden = false; note.textContent = "Kérjük, javítsa a megjelölt mezőket.";
      first.focus();
      return;
    }
    note.hidden = true;
    const opt = fSlot.selectedOptions[0].text.split(" – ");
    $("#doneTitle").textContent = `Köszönjük, ${$("#f-name").value}!`;
    $("#doneText").textContent = `Rögzítettük a próbaedzést: ${CLASSES[fClass.value].name}, ${opt[0]}, edző: ${opt[1]}. A megadott telefonszámon hamarosan visszahívjuk.`;
    form.hidden = true; const done = $("#done"); done.hidden = false; done.focus();
  });
  $("#again").addEventListener("click", () => {
    form.reset(); fields.forEach(clearState); fillSlots("", ""); summary();
    $("#done").hidden = true; form.hidden = false; $("#f-name").focus();
  });

  /* ---- edző videók: csak a látótér közelében töltődnek ---- */
  const trVids = $$(".tr video");
  const playBtns = new Map();
  trVids.forEach((v) => playBtns.set(v, $(".tr__play", v.parentElement)));
  function setBtn(v, playing) {
    const b = playBtns.get(v); const who = v.getAttribute("aria-label").replace(" edző bemutatkozó videója", "");
    b.setAttribute("aria-label", `${playing ? "Videó szüneteltetése" : "Videó lejátszása"}: ${who}`);
    b.innerHTML = `<i data-lucide="${playing ? "pause" : "play"}" class="icon"></i>`;
    icons();
  }
  function load(v) {
    if (v.dataset.loaded) return; v.dataset.loaded = "1";
    v.poster = v.dataset.poster; v.src = v.dataset.src; v.preload = "metadata";
  }
  playBtns.forEach((b, v) => b.addEventListener("click", () => {
    load(v);
    if (v.paused) { v.play().catch(() => {}); } else { v.pause(); v.dataset.manual = "1"; }
  }));
  trVids.forEach((v) => {
    v.addEventListener("play", () => setBtn(v, true));
    v.addEventListener("pause", () => setBtn(v, false));
  });
  if ("IntersectionObserver" in window) {
    const near = new IntersectionObserver((es) => es.forEach((en) => {
      if (en.isIntersecting) { load(en.target); near.unobserve(en.target); }
    }), { rootMargin: "400px 0px" });
    const view = new IntersectionObserver((es) => es.forEach((en) => {
      const v = en.target;
      if (en.isIntersecting && !reduce.matches && !v.dataset.manual) v.play().catch(() => {});
      else if (!en.isIntersecting) v.pause();
    }), { threshold: 0.6 });
    trVids.forEach((v) => { near.observe(v); view.observe(v); });
  }

  /* ---- menü, térkép, demó gombok ---- */
  const toggle = $(".top__toggle"); const nav = $("#nav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Menü bezárása" : "Menü megnyitása");
    toggle.innerHTML = `<i data-lucide="${open ? "x" : "menu"}" class="icon"></i>`; icons();
  });
  nav.addEventListener("click", (e) => { if (e.target.tagName === "A" && nav.classList.contains("is-open")) toggle.click(); });

  $("#mapBtn").addEventListener("click", () => {
    const f = document.createElement("iframe");
    f.title = "Térkép: Budapest, Andrássy út 22–24"; f.loading = "lazy";
    f.src = "https://www.google.com/maps?q=Budapest%2C%20Andr%C3%A1ssy%20%C3%BAt%2022-24&output=embed";
    $("#map").replaceChildren(f);
  });
  $$("[data-demo]").forEach((b) => b.addEventListener("click", () => { $("#demoNote").hidden = false; }));

  pick(current);
  setBooking("functional", slotKey(nextSlot("functional").slot), false);
  /* Lucide (CDN) – a betöltés után, tétlen időben töltődik, hogy ne lassítsa az első megjelenítést */
  const loadLucide = () => {
    const s = document.createElement("script");
    s.src = "https://unpkg.com/lucide@latest/dist/umd/lucide.js";
    s.onload = icons;
    document.head.append(s);
  };
  const idle = () => ("requestIdleCallback" in window ? requestIdleCallback(loadLucide, { timeout: 2500 }) : setTimeout(loadLucide, 1200));
  if (document.readyState === "complete") idle(); else addEventListener("load", idle);
  icons();
})();

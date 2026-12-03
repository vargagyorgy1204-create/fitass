/* Erőtér — Concept C */
(() => {
  "use strict";

  const CLASSES = {
    yoga:       { name: "Yoga flow",           trainers: "Szabó Réka", tag: "Mozgás & légzés", dur: "60 perc", lvl: "Minden szint", int: 2, desc: "Dinamikus gyakorlat, ahol egyik ászanából a másikba áramlunk. Fejleszti a mobilitást, javítja a fókuszt, és segít a stressz oldásában." },
    functional: { name: "Functional Training", trainers: "Tóth Márton", tag: "Erő & állóképesség", dur: "60 perc", lvl: "Minden szint", int: 4, desc: "Teljes testet megdolgoztató tréning, amely a stabilitásra, az állóképességre és az erőre épít. Hatékony és változatos edzés a hétköznapi teljesítményhez." },
    upper:      { name: "Upper Body",          trainers: "Nagy Péter", tag: "Váll, hát, mellkas, kar", dur: "45 perc", lvl: "Haladó", int: 4, desc: "A váll, a hát, a mellkas és a kar célzott fejlesztése progresszív terheléssel. Haladó szintű óra, az edző a terhelést mégis hozzád igazítja." },
    boxing:     { name: "Boxing",              trainers: "Nagy Péter", tag: "Küzdősport & kondíció", dur: "60 perc", lvl: "Minden szint", int: 5, desc: "Ütéskombinációk, lábmunka és erőnléti blokkok. Kezdőknek és haladóknak: a technika és a dinamika együtt fejlődik, a koordináció és a reakcióidő mellett." },
    stretching: { name: "Stretching",          trainers: "Kovács Anna, Szabó Réka", tag: "Mobilitás & regeneráció", dur: "45 perc", lvl: "Kezdő", int: 1, desc: "Fókusz a mobilitáson, a testtartáson és az izomegyensúlyon. A célzott nyújtások javítják a mozgástartományt és támogatják a regenerációt." },
    trx:        { name: "TRX",                 trainers: "Tóth Márton", tag: "Saját testsúly, kontroll", dur: "45 perc", lvl: "Minden szint", int: 3, desc: "Teljes test edzés TRX szalaggal, saját testsúllyal és kontrollal. A törzsizomzat aktiválására épül, egyszerre fejleszti az erőt és az egyensúlyt, alacsony ízületi terheléssel." },
  };
  const DAYS = ["Hétfő", "Kedd", "Szerda", "Csütörtök", "Péntek", "Szombat", "Vasárnap"];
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
        ["Egyszeri edzés", "1 alkalom", 5000],
        ["Bérlet", "4 edzés · 1 hónap", 18000],
        ["Bérlet", "8 edzés · 1 hónap", 34000],
        ["Bérlet", "12 edzés · 1 hónap", 48000],
        ["Bérlet", "24 edzés · 3 hónap", 92000],
      ],
      unlimitedTitle: "Korlátlan bérletek csoportos edzésekre",
      unlimited: [["Korlátlan kártya", "3 hónapra", 120000], ["Korlátlan kártya", "6 hónapra", 230000]],
    },
    personal: {
      label: "Személyes edzések",
      items: [
        ["Egyszeri személyi edzés", "1 alkalom", 12000],
        ["Bérlet", "4 edzés · 1 hónap", 44000],
        ["Bérlet", "8 edzés · 1 hónap", 84000],
        ["Bérlet", "12 edzés · 1 hónap", 120000],
        ["Bérlet", "24 edzés · 3 hónap", 228000],
      ],
      unlimitedTitle: "Korlátlan személyes támogatás",
      unlimited: [["VIP kártya", "3 hónapra", 290000], ["VIP kártya", "6 hónapra", 560000]],
    },
    split: {
      label: "Split edzések",
      items: [
        ["Egyszeri split edzés", "1 alkalom", 8500],
        ["Bérlet", "4 edzés · 1 hónap", 31000],
        ["Bérlet", "8 edzés · 1 hónap", 59000],
        ["Bérlet", "12 edzés · 1 hónap", 84000],
        ["Bérlet", "24 edzés · 3 hónap", 162000],
      ],
      unlimitedTitle: "Korlátlan split csomagok",
      unlimited: [["Split kártya", "3 hónapra", 198000], ["Split kártya", "6 hónapra", 382000]],
    },
  };
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const ft = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " Ft";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");

  /* ---- idő (Budapest) ---- */
  function budapestNow() {
    const parts = new Intl.DateTimeFormat("en-US", { timeZone: "Europe/Budapest", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
    const g = (t) => parts.find((p) => p.type === t).value;
    const day = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(g("weekday"));
    return { day, mins: +g("hour") * 60 + +g("minute") };
  }
  const DOOR_OPEN = "<path d=\"M10 21H2\" /><path d=\"M10 3H7a2 2 0 0 0-2 2v16\" /><path d=\"M14 12h.01\" /><path d=\"M19 21V5a2 2 0 0 0-1.675-1.974l-6.163-1.013A1 1 0 0 0 10 3v18a1 1 0 0 0 1.124.992z\" /><path d=\"M22 21h-3\" />";
  const DOOR_CLOSED = "<path d=\"M19 21V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v16\" /><path d=\"M2 21h20\" /><path d=\"M9 12h.01\" />";
  function openStatus() {
    const { day, mins } = budapestNow();
    const [o, c] = day < 5 ? [450, 1260] : [570, 870];
    const el = $("#openNow");
    const fmt = (m) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;
    if (mins >= o && mins < c) el.textContent = `Most nyitva vagyunk, zárás ${fmt(c)}-kor`;
    else el.textContent = `Most zárva vagyunk. Nyitvatartás: hétfő–péntek 7:30–21:00, hétvégén 9:30–14:30`;
    const ic = $(".hero__status .icon");
    if (ic) ic.innerHTML = mins >= o && mins < c ? DOOR_OPEN : DOOR_CLOSED;
  }
  function nextSlot(cls, who) {
    const { day, mins } = budapestNow();
    for (let off = 0; off < 8; off++) {
      const d = (day + off) % 7;
      const hit = SCHEDULE.filter((s) => s[0] === d && s[2] === cls && (!who || s[3] === who)).find((s) => off > 0 || +s[1].slice(0, 2) * 60 + +s[1].slice(3) > mins);
      if (hit) return hit;
    }
    return who ? nextSlot(cls) : SCHEDULE.find((s) => s[2] === cls);
  }
  const slotKey = (s) => `${s[0]}|${s[1]}|${s[2]}`;

  /* ---- menü (dialog) ---- */
  const menu = $("#menu");
  $("#menuOpen").addEventListener("click", () => menu.showModal());
  $("#menuClose").addEventListener("click", () => menu.close());
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) menu.close(); });

  /* ---- órák ---- */

  /* ---- edzők: lista + kurzor-előnézet + profil fiók ---- */
  const TR = {
    anna:   { who: "Kovács Anna", cls: "stretching", alt: "Kovács Anna edző mosolyogva, karba tett kézzel áll a teremben",
              bio: "Mozgásterapeuta háttérrel dolgozik. Az óráin a mobilitásra, a testtartásra és a légzésre figyelünk, lassan és pontosan. Aki egész nap ül, tőle egy rövid rutint is kap, amit otthon is folytathat.",
              certs: ["Mozgásterapeuta végzettség", "Nyújtás- és mobilitásoktatói képzés", "Elsősegély-tanfolyam"] },
    peter:  { who: "Nagy Péter", cls: "boxing", alt: "Nagy Péter edző egy bokszzsákra támaszkodva áll a teremben",
              bio: "Korábban amatőr versenyeken bokszolt, ma technikát és kondíciót tanít. Az óráin először a lábmunka és az alapütések jönnek, a tempót te állítod be. Az Upper Body órákon a vállra, a hátra és a karra épít fokozatos terheléssel.",
              certs: ["Boksz edzői képesítés", "Személyi edzői végzettség", "Elsősegély-tanfolyam"] },
    reka:   { who: "Szabó Réka", cls: "yoga", alt: "Szabó Réka edző jógamatracot tart a karjában a teremben",
              bio: "Az óráit a folyamatos mozgás és a tudatos légzés köré építi. A pózokat több változatban mutatja meg, így kezdőként is megtalálod a hozzád illőt. A Stretching órákon a nyújtásé a főszerep, kényelmes tempóban.",
              certs: ["Jógaoktatói képzés", "Mobilitás- és nyújtásoktatói képzés", "Elsősegély-tanfolyam"] },
    marton: { who: "Tóth Márton", cls: "functional", alt: "Tóth Márton edző a teremben áll, mellette TRX szalagok lógnak",
              bio: "Erőnléti edzőként a mozgásminták pontos kivitelezésére figyel. A Functional Training és a TRX órákon is megmutatja, hogyan könnyíthetsz vagy nehezíthetsz egy gyakorláson. Az órái intenzívek, a terhelést mégis hozzád igazítja.",
              certs: ["Funkcionális tréner képzés", "Személyi edzői végzettség", "Szalagos tréning oktatói tanfolyam"] },
  };
  const trSrc = (v, small) => `../media/c3-trainer-${v}${small ? "-480" : ""}.webp`;
  const trSet = (v) => `${trSrc(v, true)} 480w, ${trSrc(v)} 720w`;
  const tr = $("#tr");
  const items = $$(".tr__li", tr);
  const img = $("#stageImg");
  const cur = $("#trCur");
  const curImgs = $$("img", cur);
  const cursorMode = matchMedia("(hover: hover) and (pointer: fine) and (min-width: 901px) and (prefers-reduced-motion: no-preference)");
  const warmed = new Set(["anna"]);
  let activeV = "anna";
  function warm(v) { // betöltés szándékra (hover / fókusz / érintés)
    if (warmed.has(v)) return;
    warmed.add(v);
    const i = new Image();
    i.sizes = img.sizes; i.srcset = trSet(v); i.src = trSrc(v);
  }
  function showStage(v) { // statikus fotó: mobil, érintés, mozgáscsökkentés
    if (v === activeV) return;
    activeV = v;
    img.loading = "eager";
    img.alt = TR[v].alt;
    img.srcset = trSet(v);
    img.src = trSrc(v);
    img.classList.remove("is-in");
    (img.decode ? img.decode() : Promise.resolve()).catch(() => {}).then(() => {
      if (activeV !== v) return;
      void img.offsetWidth;
      img.classList.add("is-in"); // mozgáscsökkentésnél a CSS kikapcsolja
    });
  }
  /* kurzor-előnézet: transform-only, késleltetett követés */
  let cx = 0, cy = 0, tx = 0, ty = 0, raf = 0, curShown = false;
  const curLoop = () => {
    cx += (tx - cx) * 0.16; cy += (ty - cy) * 0.16;
    cur.style.transform = `translate3d(${cx.toFixed(1)}px,${cy.toFixed(1)}px,0)`;
    raf = Math.abs(tx - cx) > 0.3 || Math.abs(ty - cy) > 0.3 ? requestAnimationFrame(curLoop) : 0;
  };
  function curMove(e) {
    const w = 280, h = 360, g = 28;
    tx = e.clientX + g + w > innerWidth - 8 ? e.clientX - g - w : e.clientX + g;
    ty = Math.min(Math.max(e.clientY - h / 2, 8), innerHeight - h - 8);
    if (!curShown) { cx = tx; cy = ty; cur.style.transform = `translate3d(${cx}px,${cy}px,0)`; }
    if (!raf) raf = requestAnimationFrame(curLoop);
  }
  function curShow(v) {
    const ci = curImgs.find((i) => i.dataset.v === v);
    if (!ci.getAttribute("src")) { ci.srcset = trSet(v); ci.sizes = "280px"; ci.src = trSrc(v); }
    curImgs.forEach((i) => i.classList.toggle("is-on", i === ci));
    cur.classList.add("is-show"); curShown = true;
  }
  const curHide = () => { cur.classList.remove("is-show"); curShown = false; };
  function syncMode() {
    tr.classList.toggle("tr--cursor", cursorMode.matches);
    if (!cursorMode.matches) curHide();
  }
  cursorMode.addEventListener("change", syncMode);
  syncMode();
  const mouseOnly = (fn) => (e) => { if (e.pointerType === "mouse" && cursorMode.matches) fn(e); };
  $("#trList").addEventListener("pointermove", mouseOnly((e) => {
    curMove(e);
    if (!curShown) { const li = e.target.closest(".tr__li"); if (li) curShow(li.dataset.v); }
  }));
  $("#trList").addEventListener("pointerleave", mouseOnly(curHide));
  addEventListener("scroll", () => { if (curShown) curHide(); }, { passive: true });

  /* profil fiók (<dialog>: fókuszcsapda, Esc, háttérzár a böngészőtől) */
  const dr = $("#trDrawer");
  let openV = null, openRow = null, skipRefocus = false;
  const lock = (on) => document.documentElement.classList.toggle("lock", on);
  function openDrawer(v, row) {
    const t = TR[v], li = row.closest(".tr__li");
    openV = v; openRow = row;
    $("#drImg").src = trSrc(v); $("#drImg").srcset = trSet(v); $("#drImg").sizes = "(min-width: 520px) 520px, 100vw"; $("#drImg").alt = t.alt;
    $("#drRole").textContent = $(".tr__spec", li).textContent;
    $("#drName").textContent = t.who;
    $("#drExp").textContent = $(".tr__exp", li).textContent;
    $("#drBio").textContent = t.bio;
    $("#drCerts").innerHTML = t.certs.map((c) => `<li>${c}</li>`).join("");
    curHide(); lock(true);
    dr.showModal();
    dr.querySelector(".drawer__in").scrollTop = 0;
  }
  function closeDrawer() { if (dr.open) dr.close(); lock(false); }
  dr.addEventListener("close", () => {
    lock(false);
    if (!skipRefocus && openRow) openRow.focus({ preventScroll: true });
    skipRefocus = false;
  });
  dr.addEventListener("click", (e) => { if (e.target === dr) closeDrawer(); }); // háttér-kattintás
  $("#drClose").addEventListener("click", closeDrawer);
  dr.addEventListener("keydown", (e) => { // fókuszcsapda: Tab körbeér a fiókon belül
    if (e.key !== "Tab") return;
    const f = $$("button, a[href]", dr).filter((x) => x.offsetParent !== null);
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  $("#drBook").addEventListener("click", () => {
    const t = TR[openV];
    skipRefocus = true;
    closeDrawer();
    setBooking(t.cls, slotKey(nextSlot(t.cls, t.who)));
  });

  items.forEach((li) => {
    const b = $(".tr__row", li), v = li.dataset.v;
    b.addEventListener("click", () => { showStage(v); openDrawer(v, b); });
    b.addEventListener("focus", () => { warm(v); if (!cursorMode.matches) showStage(v); });
    b.addEventListener("pointerdown", () => warm(v));
    b.addEventListener("pointerenter", (e) => {
      warm(v);
      if (e.pointerType !== "mouse") return;
      if (cursorMode.matches) { curMove(e); curShow(v); } else if (matchMedia("(min-width: 900px)").matches) showStage(v);
    });
  });

  /* ---- osztályválasztó (A konverziós motorja) ---- */
  const pkItems = $$(".pk__i");
  const pvs = $$(".pv");
  const loadPv = (i) => { if (i.dataset.src && !i.getAttribute("src")) { i.srcset = i.dataset.srcset; i.src = i.dataset.src; } };
  let current = "functional";
  function whenText(s) {
    const { day } = budapestNow();
    const off = (s[0] - day + 7) % 7;
    const lead = off === 0 ? "ma" : off === 1 ? "holnap" : DAYS[s[0]].toLowerCase();
    return `${lead} ${s[1]}`;
  }
  function pick(cls) {
    current = cls;
    pkItems.forEach((b) => { const on = b.dataset.class === cls; b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", String(on)); });
    pvs.forEach((i) => { loadPv(i); i.classList.toggle("is-on", i.dataset.class === cls); });
    const c = CLASSES[cls], n = nextSlot(cls);
    $("#pkTag").textContent = c.tag;
    $("#pkName").textContent = c.name;
    $("#pkDur").textContent = c.dur;
    $("#pkLvl").textContent = c.lvl;
    const m = $("#pkInt");
    m.setAttribute("aria-label", `Intenzitás: ${c.int}/5`);
    m.innerHTML = [1, 2, 3, 4, 5].map((i) => `<i class="${i <= c.int ? "on" : ""}"></i>`).join("");
    $("#pkName").textContent = c.name;
    $("#pkDesc").textContent = c.desc;
    $("#pkWho").textContent = `Edző: ${c.trainers}`;
    $("#pkWhen").textContent = `${whenText(n)}, ${n[3]}`;
    $("#pkBook").dataset.slot = slotKey(n);
  }
  pkItems.forEach((b) => b.addEventListener("click", () => pick(b.dataset.class)));
  $("#pkBook").addEventListener("click", () => setBooking(current, $("#pkBook").dataset.slot));
  const warmPv = () => pvs.forEach(loadPv);
  addEventListener("load", () => ("requestIdleCallback" in window ? requestIdleCallback(warmPv, { timeout: 4000 }) : setTimeout(warmPv, 2500)));

  /* ---- órarend + árak: a hajtás alatt vannak, ezért tétlen időben épülnek fel ---- */
  let lateDone = false;
  function buildLate() {
    if (lateDone) return;
    lateDone = true;
    /* ---- órarend ---- */
    const board = $("#board");
    const today = budapestNow().day;
    DAYS.forEach((d, i) => {
      const row = document.createElement("article");
      row.className = "drow" + (i === today ? " is-today" : "");
      row.innerHTML = `<h3 class="drow__d">${d}${i === today ? '<span class="drow__today">Ma</span>' : ""}</h3><div class="drow__s"></div>`;
      const box = $(".drow__s", row);
      SCHEDULE.filter((s) => s[0] === i).forEach((s) => {
        const b = document.createElement("button");
        b.type = "button"; b.className = "bs";
        b.innerHTML = `<span class="bs__t">${s[1]}</span> <span class="bs__c">${CLASSES[s[2]].name}</span> <span class="bs__w">${s[3]}</span>`;
        b.setAttribute("aria-label", `${s[1]} ${CLASSES[s[2]].name} ${s[3]}, ${d}: próbaedzés foglalása`);
        b.addEventListener("click", () => setBooking(s[2], slotKey(s)));
        box.append(b);
      });
      board.append(row);
    });

    /* ---- árak ---- */
    const tabs = $("#planTabs"), ledger = $("#ledger");
    let plan = "group";
    Object.entries(PLANS).forEach(([k, v]) => {
      const b = document.createElement("button");
      b.type = "button"; b.role = "tab"; b.textContent = v.label; b.dataset.plan = k;
      b.addEventListener("click", () => { plan = k; renderPrices(); });
      tabs.append(b);
    });
    const row = (n, s, p, cls = "") => `<div class="lr ${cls}"><span class="lr__n">${n}</span><span class="lr__s">${s}</span><span class="lr__p">${p}</span></div>`;
    function renderPrices() {
      $$("button", tabs).forEach((b) => b.setAttribute("aria-selected", String(b.dataset.plan === plan)));
      const p = PLANS[plan];
      let h = row("Első próbaedzés", "Foglalj az alábbi űrlapon", "Ingyenes", "lr--free");
      p.items.forEach(([n, s, pr]) => { h += row(n, s, ft(pr)); });
      h += `<h3 class="lr__h">${p.unlimitedTitle}</h3>`;
      p.unlimited.forEach(([n, s, pr]) => { h += row(n, s, ft(pr)); });
      ledger.innerHTML = h;
    }
    renderPrices();
  }
  const lateIdle = () => ("requestIdleCallback" in window ? requestIdleCallback(buildLate, { timeout: 1500 }) : setTimeout(buildLate, 800));
  if (document.readyState === "complete") lateIdle(); else addEventListener("load", lateIdle);
  ["pointerdown", "keydown", "scroll", "hashchange"].forEach((ev) => addEventListener(ev, buildLate, { once: true, passive: true }));

  /* ---- űrlap ---- */
  const form = $("#bookForm");
  const fSlot = $("#f-slot");
  const radios = $("#radios");
  Object.entries(CLASSES).forEach(([k, v]) => {
    const l = document.createElement("label"); l.className = "rd";
    l.innerHTML = `<input type="radio" name="class" value="${k}" required><span>${v.name}</span>`;
    radios.append(l);
  });
  const radioEls = $$("input[name=class]", form);
  const chosen = () => (radioEls.find((r) => r.checked) || {}).value || "";
  function fillSlots(cls, selected) {
    fSlot.length = 1;
    if (!cls) { fSlot.options[0].text = "Először az edzésformát válaszd ki"; return; }
    fSlot.options[0].text = "Válassz időpontot…";
    SCHEDULE.filter((s) => s[2] === cls).forEach((s) => fSlot.add(new Option(`${DAYS[s[0]].toLowerCase()} ${s[1]} – ${s[3]}`, slotKey(s))));
    fSlot.value = selected || "";
  }
  function summary() {
    const cls = chosen();
    $("#sumClass").textContent = cls ? CLASSES[cls].name : "Még nincs választva";
    const o = fSlot.selectedOptions[0];
    $("#sumWhen").textContent = fSlot.value ? `Időpont: ${o.text.split(" – ")[0]}` : "Időpont: még nincs választva";
    $("#sumWho").textContent = cls ? `Edző: ${fSlot.value ? o.text.split(" – ")[1] : CLASSES[cls].trainers}` : "";
  }
  function setBooking(cls, slot) {
    radioEls.forEach((r) => { r.checked = r.value === cls; });
    fillSlots(cls, slot || slotKey(nextSlot(cls)));
    summary();
    hideErr($("#f-class-e")); hideErr($("#f-slot-e")); $("#f-slot").closest(".f").classList.remove("bad");
    $("#probaedzes").scrollIntoView({ behavior: reduce.matches ? "auto" : "smooth", block: "start" });
    setTimeout(() => $("#f-name").focus({ preventScroll: true }), reduce.matches ? 0 : 600);
  }
  radioEls.forEach((r) => r.addEventListener("change", () => { fillSlots(chosen(), slotKey(nextSlot(chosen()))); summary(); hideErr($("#f-class-e")); }));
  fSlot.addEventListener("change", summary);

  const hideErr = (e) => { e.hidden = true; e.textContent = ""; };
  const touched = new WeakSet();
  const textFields = $$("input:not([type=radio]), select", form);
  function check(el, force) {
    if (!force && !touched.has(el)) return true;
    const wrap = el.closest(".f"); const e = $("#" + el.id + "-e");
    if (el.type === "text" || el.type === "tel" || el.type === "email") el.value = el.value.trim();
    const ok = el.checkValidity();
    wrap.classList.toggle("bad", !ok);
    e.hidden = ok; e.textContent = ok ? "" : el.dataset.err;
    el.setAttribute("aria-invalid", String(!ok));
    if (!ok) el.setAttribute("aria-describedby", e.id); else el.removeAttribute("aria-describedby");
    return ok;
  }
  textFields.forEach((el) => {
    el.addEventListener("blur", () => { touched.add(el); check(el); });
    el.addEventListener("input", () => check(el));
    el.addEventListener("change", () => { touched.add(el); check(el); });
  });
  const note = $("#formNote");
  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    let first = null;
    textFields.forEach((el) => { touched.add(el); if (!check(el, true) && !first) first = el; });
    const classOk = !!chosen();
    const ce = $("#f-class-e");
    ce.hidden = classOk; ce.textContent = classOk ? "" : "Válassz edzésformát.";
    if (!classOk) first = radioEls[0];
    // az edzésforma mező a DOM-ban a név és telefon után, az időpont előtt van
    if (first) {
      note.hidden = false; note.textContent = "Javítsd a megjelölt mezőket.";
      first.focus();
      return;
    }
    note.hidden = true;
    const [when, who] = fSlot.selectedOptions[0].text.split(" – ");
    $("#doneTitle").textContent = `Rendben, ${$("#f-name").value}!`;
    $("#doneText").textContent = `${CLASSES[chosen()].name} próbaedzés: ${when}, edző: ${who}. A megadott telefonszámon hamarosan visszahívunk.`;
    form.hidden = true; const d = $("#done"); d.hidden = false; d.focus();
  });
  $("#again").addEventListener("click", () => {
    form.reset(); textFields.forEach((el) => { el.removeAttribute("aria-invalid"); el.removeAttribute("aria-describedby"); el.closest(".f").classList.remove("bad"); touched.delete(el); });
    $$(".e", form).forEach(hideErr); fillSlots("", ""); summary();
    $("#done").hidden = true; form.hidden = false; $("#f-name").focus();
  });

  $$("[data-demo]").forEach((b) => b.addEventListener("click", () => { $("#demoNote").hidden = false; }));

  /* mágneses CTA (csak finom mutatóeszköz, mozgáscsökkentés nélkül) */
  const cta = $("#heroCta");
  if (matchMedia("(pointer: fine)").matches && !reduce.matches) {
    cta.addEventListener("pointermove", (e) => {
      const r = cta.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      cta.style.setProperty("--mx", `${(dx * 8).toFixed(1)}px`);
      cta.style.setProperty("--my", `${(dy * 6).toFixed(1)}px`);
    });
    cta.addEventListener("pointerleave", () => { cta.style.removeProperty("--mx"); cta.style.removeProperty("--my"); });
  }

  openStatus();
  pick(current);
  radioEls.forEach((r) => { r.checked = r.value === "functional"; });
  fillSlots("functional", slotKey(nextSlot("functional")));
  summary();
})();

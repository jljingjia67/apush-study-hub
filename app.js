(function () {
  const APUSH = window.APUSH || { units: {} };
  const units = APUSH.units || {};
  const essays = APUSH.essays || {};
  const images = APUSH.images || {};
  const app = document.getElementById("app");

  const ROMAN = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];
  const UNIT_LIST = [
    { n: 1, range: "1491–1607" },
    { n: 2, range: "1607–1754" },
    { n: 3, range: "1754–1800" },
    { n: 4, range: "1800–1848" },
    { n: 5, range: "1844–1877" },
    { n: 6, range: "1865–1898" },
    { n: 7, range: "1890–1945" },
    { n: 8, range: "1945–1980" },
    { n: 9, range: "1980–Present" },
  ];
  const FIRST_UNIT = (UNIT_LIST.find((u) => units[u.n]) || { n: 4 }).n;

  const THEMES = {
    NAT: "American & National Identity",
    WXT: "Work, Exchange & Technology",
    GEO: "Geography & Environment",
    MIG: "Migration & Settlement",
    PCE: "Politics & Power",
    WOR: "America in the World",
    ARC: "American & Regional Culture",
    SOC: "Social Structures",
  };

  const ESSAY_LIST = [
    { id: "saq", name: "SAQ", sub: "Short Answer" },
    { id: "dbq", name: "DBQ", sub: "Document-Based" },
    { id: "leq", name: "LEQ", sub: "Long Essay" },
  ];

  // ---------- helpers ----------
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  };
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const startYear = (y) => { const m = String(y).match(/\d{4}/); return m ? parseInt(m[0], 10) : 0; };
  const wikiUrl = (t) => "https://en.wikipedia.org/wiki/" + encodeURIComponent(t.replace(/ /g, "_"));
  const fileUrl = (f) => "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(f.replace(/ /g, "_"));

  function highlight(text, q) {
    const safe = esc(text);
    if (!q) return safe;
    const re = new RegExp("(" + esc(q).replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "gi");
    return safe.replace(re, "<mark>$1</mark>");
  }

  function setNav(section) {
    document.querySelectorAll("[data-nav]").forEach((a) => a.classList.toggle("active", a.dataset.nav === section));
    const t = document.querySelector('[data-nav="timeline"]');
    if (t && section !== "timeline") t.setAttribute("href", "#unit-" + (store.get("apush-last-unit", FIRST_UNIT)));
  }

  function imageFor(e) {
    const img = (e.imageWiki && images[e.imageWiki]) || (e.wiki && images[e.wiki]);
    if (!img) return "";
    const credit = [img.artist, img.license].filter(Boolean).join(" · ") || "Wikimedia Commons";
    return `<figure class="card-img">
      <img src="${esc(img.src)}" alt="${esc(e.title)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.closest('figure').remove()" />
      <a class="credit" href="${esc(fileUrl(img.file))}" target="_blank" rel="noopener">Image: ${esc(credit)}</a>
    </figure>`;
  }

  // ---------- Timeline view ----------
  function renderUnit(n) {
    const unit = units[n];
    setNav("timeline");
    const rail = UNIT_LIST.map((u) => `<a class="unit-pill ${u.n === n ? "active" : ""}" href="#unit-${u.n}">
        <span class="num">${ROMAN[u.n]}</span><span class="rng">${u.range}</span></a>`).join("");

    if (!unit) {
      app.innerHTML = `<nav class="unit-rail" aria-label="Units">${rail}</nav><div class="empty"><h2>Unit ${n} is being written</h2><p>Check back soon.</p></div>`;
      return;
    }
    store.set("apush-last-unit", n);

    const eraIndex = Object.fromEntries(unit.eras.map((e, i) => [e.id, i]));
    const eraById = Object.fromEntries(unit.eras.map((e) => [e.id, e]));
    const eraColor = (id) => `var(--e${(eraIndex[id] ?? 0) % 6})`;
    const byDate = unit.events.map((e, i) => ({ ...e, _i: i })).sort((a, b) => startYear(a.year) - startYear(b.year) || a._i - b._i);
    const state = { q: "", era: "all", theme: "all", keyOnly: false, openAll: false, order: store.get("apush-order", "date") };

    app.innerHTML = `
      <nav class="unit-rail" aria-label="Units">${rail}</nav>
      <section class="hero">
        <div class="eyebrow">Unit ${ROMAN[unit.number]} · Period ${unit.number} · ${esc(unit.title)}</div>
        <h1>${esc(unit.name)}</h1>
        <div class="flourish"><span>✦</span></div>
        <div class="hero-stats">
          <div class="stat"><b>${byDate.length}</b>Events</div>
          <div class="stat"><b>${byDate.filter((e) => e.key).length}</b>Must-know</div>
          <div class="stat"><b>${esc(unit.examWeight)}</b>Of the exam</div>
        </div>
      </section>
      <section class="overview">
        <div class="panel"><h3>The story of this period</h3><p class="dropcap">${esc(unit.overview)}</p></div>
        <div class="panel"><h3>Big ideas to remember</h3><ul>${unit.bigIdeas.map((b) => `<li>${esc(b)}</li>`).join("")}</ul></div>
      </section>
      <div class="toolbar">
        <input class="search" type="search" placeholder="Search events, people, laws…" aria-label="Search events" />
        <select class="select" data-f="era" aria-label="Filter by era">
          <option value="all">All eras</option>
          ${unit.eras.map((e) => `<option value="${esc(e.id)}">${esc(e.label)} (${esc(e.range)})</option>`).join("")}
        </select>
        <select class="select" data-f="theme" aria-label="Filter by theme">
          <option value="all">All themes</option>
          ${Object.entries(THEMES).map(([k, v]) => `<option value="${k}">${k}: ${esc(v)}</option>`).join("")}
        </select>
        <select class="select" data-f="order" aria-label="Order">
          <option value="date" ${state.order === "date" ? "selected" : ""}>Order: by date</option>
          <option value="era" ${state.order === "era" ? "selected" : ""}>Order: grouped by era</option>
        </select>
        <button class="toggle" data-toggle="key" aria-pressed="false">★ Must-know</button>
        <button class="toggle" data-toggle="open" aria-pressed="false">Expand all</button>
        <span class="result-count" aria-live="polite"></span>
      </div>
      <section class="timeline" aria-label="Timeline"></section>`;

    const tl = app.querySelector(".timeline");
    const count = app.querySelector(".result-count");

    function cardHtml(e, side, q) {
      const era = eraById[e.era] || { label: "" };
      return `<article class="tl-item ${side} ${e.key ? "key" : ""}" style="--era:${eraColor(e.era)}">
        <div class="card ${state.openAll ? "open" : ""}">
          ${imageFor(e)}
          <div class="card-body">
            <div class="card-top">
              <span class="year">${esc(e.year)}</span>
              ${e.key ? '<span class="key-badge">★ Must-know</span>' : ""}
            </div>
            <h3>${highlight(e.title, q)}</h3>
            <p>${highlight(e.summary, q)}</p>
            <div class="why"><div><div class="why-inner"><b>Why it matters</b>${highlight(e.significance, q)}</div></div></div>
            <div class="card-foot">
              <button class="why-btn" aria-expanded="${state.openAll}"><span class="arrow">▸</span> Why it matters</button>
              <div class="themes">
                <span class="theme" style="color:var(--era);border-color:var(--era)" title="Era">${esc(era.label)}</span>
                ${e.themes.map((t) => `<span class="theme" title="${esc(THEMES[t] || t)}">${esc(t)}</span>`).join("")}
              </div>
            </div>
            ${e.wiki ? `<div style="margin-top:10px"><a class="wiki-link" href="${esc(wikiUrl(e.wiki))}" target="_blank" rel="noopener">Read more on Wikipedia ↗</a></div>` : ""}
          </div>
        </div>
      </article>`;
    }

    function draw() {
      const q = state.q.trim().toLowerCase();
      const list = byDate.filter((e) =>
        (state.era === "all" || e.era === state.era) &&
        (state.theme === "all" || e.themes.includes(state.theme)) &&
        (!state.keyOnly || e.key) &&
        (!q || [e.title, e.summary, e.significance, e.year].join(" ").toLowerCase().includes(q))
      );
      count.textContent = `${list.length} of ${byDate.length} events`;
      if (!list.length) { tl.innerHTML = `<p class="empty">No events match. Try clearing a filter.</p>`; return; }
      let html = "", side = 0;
      if (state.order === "era") {
        unit.eras.forEach((era) => {
          const group = list.filter((e) => e.era === era.id);
          if (!group.length) return;
          html += `<div class="era-banner" style="--era:${eraColor(era.id)}"><span>${esc(era.label)}</span><small>${esc(era.range)}</small></div>`;
          group.forEach((e) => { html += cardHtml(e, side++ % 2 ? "right" : "", q); });
        });
      } else {
        list.forEach((e) => { html += cardHtml(e, side++ % 2 ? "right" : "", q); });
      }
      tl.innerHTML = html;
    }

    app.querySelector(".search").addEventListener("input", (ev) => { state.q = ev.target.value; draw(); });
    app.querySelectorAll("[data-f]").forEach((sel) => sel.addEventListener("change", (ev) => {
      state[sel.dataset.f] = ev.target.value;
      if (sel.dataset.f === "order") store.set("apush-order", ev.target.value);
      draw();
    }));
    app.querySelector('[data-toggle="key"]').addEventListener("click", (ev) => {
      state.keyOnly = !state.keyOnly; ev.currentTarget.setAttribute("aria-pressed", state.keyOnly); draw();
    });
    app.querySelector('[data-toggle="open"]').addEventListener("click", (ev) => {
      state.openAll = !state.openAll;
      ev.currentTarget.setAttribute("aria-pressed", state.openAll);
      ev.currentTarget.textContent = state.openAll ? "Collapse all" : "Expand all";
      draw();
    });
    tl.addEventListener("click", (ev) => {
      const b = ev.target.closest(".why-btn"); if (!b) return;
      const card = b.closest(".card");
      card.classList.toggle("open");
      b.setAttribute("aria-expanded", card.classList.contains("open"));
    });
    draw();
  }

  // ---------- Essay view ----------
  function renderEssay(id) {
    setNav("essays");
    const guide = essays[id];
    const tabs = ESSAY_LIST.map((e) => `<a class="essay-tab ${e.id === id ? "active" : ""}" href="#${e.id}"><b>${e.name}</b><small>${e.sub}</small></a>`).join("");

    if (!guide) {
      app.innerHTML = `<nav class="essay-tabs">${tabs}</nav><div class="empty"><h2>The ${id.toUpperCase()} guide is being written</h2></div>`;
      return;
    }

    const key = "apush-check-" + id;
    let checked = store.get(key, {});
    const items = guide.rubric.flatMap((r) => r.items);
    const pointMode = !guide.score; // DBQ/LEQ: one checklist item = one rubric point
    const total = pointMode ? items.length : items.length;
    const C = 2 * Math.PI * 38;
    const ptsLabel = (r) => r.perPart ? "1 pt per part" : r.points ? `${r.points} pt${r.points > 1 ? "s" : ""}` : "Checklist";

    app.innerHTML = `
      <nav class="essay-tabs">${tabs}</nav>
      <section class="hero">
        <div class="eyebrow">Essay Guide</div>
        <h1>${guide.name}: ${esc(guide.full)}</h1>
        <div class="flourish"><span>✦</span></div>
        <div class="hero-stats">${guide.meta.map((m) => `<div class="stat"><b>${esc(m.value)}</b>${esc(m.label)}</div>`).join("")}</div>
      </section>
      ${guide.intro ? `<p class="essay-intro">${esc(guide.intro)}</p>` : ""}
      <div class="essay-grid">
        <div>
          ${guide.rubric.map((r) => `
            <div class="rubric-block">
              <div class="rubric-head"><h3>${esc(r.category)}</h3><span class="pts">${ptsLabel(r)}</span></div>
              ${r.items.map((it) => `
                <label class="check ${checked[it.id] ? "done" : ""}" data-id="${esc(it.id)}">
                  <input type="checkbox" ${checked[it.id] ? "checked" : ""} />
                  <span class="box"><svg viewBox="0 0 24 24"><polyline points="4 12 10 18 20 6"/></svg></span>
                  <span><span class="check-text">${esc(it.text)}</span>${it.detail ? `<span class="check-detail">${esc(it.detail)}</span>` : ""}</span>
                </label>`).join("")}
            </div>`).join("")}
        </div>
        <aside class="stack score-card">
          <div class="panel">
            <div class="score-ring">
              <svg class="ring" viewBox="0 0 88 88"><circle class="bg" cx="44" cy="44" r="38"/><circle class="fg" cx="44" cy="44" r="38" stroke-dasharray="${C}" stroke-dashoffset="${C}"/><text x="44" y="52" text-anchor="middle" class="ring-num">0</text></svg>
              <div class="score-label"><b class="score-text"></b>${pointMode ? "rubric points checked off" : "checklist items done"}</div>
            </div>
            <button class="btn reset">Reset checklist</button>
          </div>
          ${guide.card ? `<div class="panel"><h3>${esc(guide.card.title)}</h3><div class="mnemonic">${guide.card.items.map((h) => `<div><span class="letter">${esc(h.letter)}</span><b>${esc(h.word)}</b><p>${esc(h.q)}</p></div>`).join("")}</div></div>` : ""}
        </aside>
      </div>
      <section class="overview">
        <div class="panel"><h3>Structure</h3><ol class="outline">${guide.outline.map((o) => `<li><b>${esc(o.part)}</b>${esc(o.body)}</li>`).join("")}</ol></div>
        <div class="panel"><h3>Tips that save points</h3><ul>${guide.tips.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></div>
      </section>`;

    const ring = app.querySelector(".fg");
    const num = app.querySelector(".ring-num");
    const label = app.querySelector(".score-text");
    function score() {
      const done = items.filter((it) => checked[it.id]).length;
      ring.style.strokeDashoffset = C * (1 - done / total);
      num.textContent = done;
      label.textContent = pointMode ? `${done} / ${total} points` : `${done} / ${total} checks`;
    }
    app.querySelectorAll(".check").forEach((el) => {
      el.querySelector("input").addEventListener("change", (ev) => {
        checked[el.dataset.id] = ev.target.checked;
        el.classList.toggle("done", ev.target.checked);
        store.set(key, checked); score();
      });
    });
    app.querySelector(".reset").addEventListener("click", () => {
      checked = {}; store.set(key, checked);
      app.querySelectorAll(".check").forEach((el) => { el.classList.remove("done"); el.querySelector("input").checked = false; });
      score();
    });
    score();
  }

  // ---------- Router ----------
  function route() {
    const h = location.hash.replace("#", "");
    const m = h.match(/^unit-(\d)$/);
    if (m) renderUnit(parseInt(m[1], 10));
    else if (["saq", "dbq", "leq"].includes(h)) renderEssay(h);
    else renderUnit(store.get("apush-last-unit", FIRST_UNIT));
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);
  route();
})();

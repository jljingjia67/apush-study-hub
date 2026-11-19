(function () {
  const { units, essays } = window.APUSH;
  const app = document.getElementById("app");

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

  // ---------- storage helpers (fail safely) ----------
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  };

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const startYear = (y) => parseInt(String(y).match(/\d{4}/)[0], 10);

  function highlight(text, q) {
    const safe = esc(text);
    if (!q) return safe;
    const re = new RegExp("(" + q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "gi");
    return safe.replace(re, "<mark>$1</mark>");
  }

  function setNav(section) {
    document.querySelectorAll("[data-nav]").forEach((a) => a.classList.toggle("active", a.dataset.nav === section));
  }

  // ---------- Timeline view ----------
  function renderUnit(n) {
    const unit = units[n];
    setNav("timeline");
    const rail = UNIT_LIST.map((u) => {
      const ready = !!units[u.n];
      return `<a class="unit-pill ${u.n === n ? "active" : ""} ${ready ? "" : "soon"}" ${ready ? `href="#unit-${u.n}"` : 'aria-disabled="true" title="Coming soon"'}>
        <small>Unit ${u.n}${ready ? "" : " · soon"}</small><span>${u.range}</span></a>`;
    }).join("");

    if (!unit) {
      app.innerHTML = `<div class="unit-rail">${rail}</div><div class="empty"><h2 class="serif">Unit ${n} is coming soon</h2><p>Start with <a href="#unit-4">Unit 4</a> for now.</p></div>`;
      return;
    }

    const eraById = Object.fromEntries(unit.eras.map((e) => [e.id, e]));
    const events = unit.events.slice().sort((a, b) => startYear(a.year) - startYear(b.year));
    const state = { q: "", era: "all", theme: "all", keyOnly: false, openAll: false };

    app.innerHTML = `
      <div class="unit-rail">${rail}</div>
      <section class="hero">
        <div class="eyebrow">Unit ${unit.number} · Period ${unit.number} · ${unit.title}</div>
        <h1>${esc(unit.name)}</h1>
        <div class="hero-stats">
          <div class="stat"><b>${events.length}</b>events</div>
          <div class="stat"><b>${events.filter((e) => e.key).length}</b>must-know</div>
          <div class="stat"><b>${unit.examWeight}</b>of the exam</div>
        </div>
      </section>
      <section class="overview">
        <div class="panel"><h3>The story in one paragraph</h3><p>${esc(unit.overview)}</p></div>
        <div class="panel"><h3>Big ideas to remember</h3><ul>${unit.bigIdeas.map((b) => `<li>${esc(b)}</li>`).join("")}</ul></div>
      </section>
      <div class="toolbar">
        <div class="toolbar-row">
          <input class="search" type="search" placeholder="Search events, people, laws…" aria-label="Search events" />
          <button class="chip" data-toggle="key" aria-pressed="false">★ Must-know only</button>
          <button class="chip ghost" data-toggle="open" aria-pressed="false">Expand all</button>
        </div>
        <div class="chips-scroll" data-group="era">
          <button class="chip" data-era="all" aria-pressed="true">All eras</button>
          ${unit.eras.map((e) => `<button class="chip" data-era="${e.id}" aria-pressed="false"><span class="dot" style="background:var(--era-${e.id})"></span>${esc(e.label)} <span style="opacity:.6">${e.range}</span></button>`).join("")}
        </div>
        <div class="chips-scroll" data-group="theme">
          <button class="chip" data-theme="all" aria-pressed="true">All themes</button>
          ${Object.entries(THEMES).map(([k, v]) => `<button class="chip" data-theme="${k}" aria-pressed="false" title="${esc(v)}">${k} · ${esc(v)}</button>`).join("")}
          <span class="result-count"></span>
        </div>
      </div>
      <section class="timeline" aria-label="Timeline"></section>`;

    const tl = app.querySelector(".timeline");
    const count = app.querySelector(".result-count");

    function draw() {
      const q = state.q.trim().toLowerCase();
      const list = events.filter((e) =>
        (state.era === "all" || e.era === state.era) &&
        (state.theme === "all" || e.themes.includes(state.theme)) &&
        (!state.keyOnly || e.key) &&
        (!q || [e.title, e.summary, e.significance, e.year].join(" ").toLowerCase().includes(q))
      );
      count.textContent = `${list.length} of ${events.length}`;
      if (!list.length) { tl.innerHTML = `<p class="empty">No events match. Try clearing a filter.</p>`; return; }
      tl.innerHTML = list.map((e) => {
        const era = eraById[e.era];
        return `<article class="tl-item ${e.key ? "key" : ""}" style="--era:var(--era-${e.era})">
          <div class="card ${state.openAll ? "open" : ""}">
            <div class="card-top">
              <span class="year">${esc(e.year)}</span>
              <span class="era-tag">${esc(era.label)}</span>
              ${e.key ? '<span class="key-badge">★ Must-know</span>' : ""}
            </div>
            <h3>${highlight(e.title, q)}</h3>
            <p>${highlight(e.summary, q)}</p>
            <button class="why-btn" aria-expanded="${state.openAll}"><span class="arrow">▸</span> Why it matters</button>
            <div class="why"><div><div class="why-inner"><b>Significance</b>${highlight(e.significance, q)}</div></div></div>
            <div class="themes">${e.themes.map((t) => `<span class="theme" title="${esc(THEMES[t])}">${t}</span>`).join("")}</div>
          </div>
        </article>`;
      }).join("");
    }

    app.querySelector(".search").addEventListener("input", (ev) => { state.q = ev.target.value; draw(); });
    app.querySelector('[data-group="era"]').addEventListener("click", (ev) => {
      const b = ev.target.closest("[data-era]"); if (!b) return;
      state.era = b.dataset.era;
      b.parentElement.querySelectorAll("[data-era]").forEach((x) => x.setAttribute("aria-pressed", x === b));
      draw();
    });
    app.querySelector('[data-group="theme"]').addEventListener("click", (ev) => {
      const b = ev.target.closest("[data-theme]"); if (!b) return;
      state.theme = b.dataset.theme;
      b.parentElement.querySelectorAll("[data-theme]").forEach((x) => x.setAttribute("aria-pressed", x === b));
      draw();
    });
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
    const tabs = ESSAY_LIST.map((e) => {
      const ready = !!essays[e.id];
      return `<a class="essay-tab ${e.id === id ? "active" : ""} ${ready ? "" : "soon"}" ${ready ? `href="#${e.id}"` : 'aria-disabled="true" title="Coming soon"'}>
        <b>${e.name}</b><small>${e.sub}${ready ? "" : " · soon"}</small></a>`;
    }).join("");

    if (!guide) {
      app.innerHTML = `<div class="essay-tabs">${tabs}</div><div class="empty"><h2 class="serif">The ${id.toUpperCase()} guide is coming soon</h2><p>Check out the <a href="#dbq">DBQ guide</a> for now.</p></div>`;
      return;
    }

    const key = "apush-check-" + id;
    let checked = store.get(key, {});
    const items = guide.rubric.flatMap((r) => r.items);
    const total = guide.rubric.reduce((s, r) => s + r.points, 0);
    const C = 2 * Math.PI * 36;

    app.innerHTML = `
      <div class="essay-tabs">${tabs}</div>
      <section class="hero">
        <div class="eyebrow">Essay guide</div>
        <h1>${guide.name}: ${esc(guide.full)}</h1>
        <div class="hero-stats">${guide.meta.map((m) => `<div class="stat"><b>${esc(m.value)}</b>${esc(m.label)}</div>`).join("")}</div>
      </section>
      <div class="essay-grid">
        <div>
          <p class="sub" style="color:var(--ink-2);margin:0 0 16px">Use this as a checklist while you write or grade a practice essay. Check off each rubric point you've earned. Your checks save in this browser.</p>
          ${guide.rubric.map((r) => `
            <div class="rubric-block">
              <div class="rubric-head"><h3>${esc(r.category)}</h3><span class="pts">${r.points} pt${r.points > 1 ? "s" : ""}</span></div>
              ${r.items.map((it) => `
                <label class="check ${checked[it.id] ? "done" : ""}" data-id="${it.id}">
                  <input type="checkbox" ${checked[it.id] ? "checked" : ""} />
                  <span class="box"><svg viewBox="0 0 24 24"><polyline points="4 12 10 18 20 6"/></svg></span>
                  <span><span class="check-text">${esc(it.text)}</span><span class="check-detail">${esc(it.detail)}</span></span>
                </label>`).join("")}
            </div>`).join("")}
        </div>
        <aside class="stack score-card">
          <div class="panel">
            <div class="score-ring">
              <svg class="ring" viewBox="0 0 84 84"><circle class="bg" cx="42" cy="42" r="36"/><circle class="fg" cx="42" cy="42" r="36" stroke-dasharray="${C}" stroke-dashoffset="${C}"/><text x="42" y="50" text-anchor="middle" class="ring-num">0</text></svg>
              <div class="score-label"><b class="score-text">0 / ${total} points</b>checked on your practice essay</div>
            </div>
            <button class="btn reset">Reset checklist</button>
          </div>
          <div class="panel"><h3>HIPP for sourcing</h3><div class="hipp">${guide.hipp.map((h) => `<div><span class="letter">${h.letter}</span><b>${esc(h.word)}</b><p>${esc(h.q)}</p></div>`).join("")}</div></div>
        </aside>
      </div>
      <section class="overview">
        <div class="panel"><h3>Paragraph-by-paragraph outline</h3><ol class="outline">${guide.outline.map((o) => `<li><b>${esc(o.part)}</b>${esc(o.body)}</li>`).join("")}</ol></div>
        <div class="panel"><h3>Tips that save points</h3><ul>${guide.tips.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></div>
      </section>`;

    const ring = app.querySelector(".fg");
    const num = app.querySelector(".ring-num");
    const label = app.querySelector(".score-text");
    function score() {
      const pts = items.filter((it) => checked[it.id]).length; // each item = 1 point
      ring.style.strokeDashoffset = C * (1 - pts / total);
      num.textContent = pts;
      label.textContent = `${pts} / ${total} points`;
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
    const h = location.hash.replace("#", "") || "unit-4";
    const m = h.match(/^unit-(\d)$/);
    if (m) renderUnit(parseInt(m[1], 10));
    else if (["saq", "dbq", "leq"].includes(h)) renderEssay(h);
    else renderUnit(4);
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);
  route();
})();

(function () {
  const APUSH = window.APUSH || { units: {} };
  const units = APUSH.units || {};
  const essays = APUSH.essays || {};
  const images = APUSH.images || {};
  const quizzes = APUSH.quizzes || {};
  const QUIZ_LIST = Object.values(quizzes).sort((a, b) => a.chapter - b.chapter);
  const app = document.getElementById("app");

  const ROMAN = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV"];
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

  // **bold** after escaping; optional search highlight
  const rich = (text, q) => highlight(text, q).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");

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

  // ---------- Quiz notes view ----------
  function renderQuiz(id) {
    setNav("quizzes");
    const quiz = quizzes[id];
    const tabs = QUIZ_LIST.map((z) => `<a class="essay-tab ${z.id === id ? "active" : ""}" href="#quiz-${z.id}"><b>Ch. ${z.chapter}</b><small>${esc(z.title)}</small></a>`).join("");
    if (!quiz) {
      app.innerHTML = `<nav class="essay-tabs">${tabs}</nav><div class="empty"><h2>No notes for that quiz yet</h2></div>`;
      return;
    }
    store.set("apush-last-quiz", id);
    const mode = store.get("apush-quiz-mode", "notes");
    const ansKey = "apush-quiz-" + id;
    let answers = store.get(ansKey, {});

    const noteHtml = (b, q) => b.startsWith("→")
      ? `<li class="sub">${rich(b.replace(/^→\s*/, ""), q)}</li>`
      : `<li>${rich(b, q)}</li>`;

    app.innerHTML = `
      <nav class="essay-tabs">${tabs}</nav>
      <section class="hero">
        <div class="eyebrow">Chapter ${quiz.chapter} Quiz · Unit ${ROMAN[quiz.unit]} · ${esc(quiz.range)}</div>
        <h1>${esc(quiz.title)}</h1>
        <div class="flourish"><span>✦</span></div>
        <div class="hero-stats">
          <div class="stat"><b>${quiz.sections.length}</b>Sections</div>
          <div class="stat"><b>${quiz.terms.length}</b>Key terms</div>
          <div class="stat"><b>${quiz.questions.length + quiz.saqs.length}</b>Practice Qs</div>
        </div>
      </section>
      <section class="overview">
        <div class="panel"><h3>The chapter in brief</h3><p class="dropcap">${esc(quiz.summary)}</p></div>
        <div class="panel"><h3>The big picture</h3><ol class="chain">${quiz.bigPicture.map((b) => `<li>${esc(b)}</li>`).join("")}</ol></div>
      </section>
      <div class="toolbar quiz-bar">
        <div class="seg" role="tablist">
          <button class="toggle" data-mode="notes">Notes</button>
          <button class="toggle" data-mode="terms">Key terms</button>
          <button class="toggle" data-mode="practice">Practice quiz</button>
        </div>
        <input class="search" type="search" placeholder="Search the notes…" aria-label="Search notes" />
        <span class="result-count" aria-live="polite"></span>
      </div>
      <section class="quiz-body"></section>`;

    const body = app.querySelector(".quiz-body");
    const search = app.querySelector(".search");
    const count = app.querySelector(".result-count");
    const state = { mode, q: "", flash: true };

    function drawNotes() {
      const q = state.q.trim().toLowerCase();
      const hit = (t) => !q || t.toLowerCase().includes(q);
      const secs = quiz.sections.map((s, i) => ({ ...s, i, list: hit(s.title) ? s.bullets : s.bullets.filter(hit) })).filter((s) => s.list.length);
      count.textContent = q ? `${secs.reduce((n, s) => n + s.list.length, 0)} matching notes` : "";
      body.innerHTML = !secs.length ? `<p class="empty">Nothing matches. Try another word.</p>` : `
        ${q ? "" : `<nav class="toc">${quiz.sections.map((s, i) => `<a href="#" data-jump="${i}"><span>${ROMAN[i + 1] || i + 1}</span>${esc(s.title)}</a>`).join("")}</nav>`}
        ${secs.map((s) => `
          <article class="panel note" id="note-${s.i}" style="--era:var(--e${s.i % 6})">
            <div class="note-head"><span class="note-num">${ROMAN[s.i + 1] || s.i + 1}</span><div><h3>${highlight(s.title, state.q.trim())}</h3><small>${esc(s.range)}</small></div></div>
            <ul class="note-list">${s.list.map((b) => noteHtml(b, state.q.trim())).join("")}</ul>
          </article>`).join("")}`;
    }

    function drawTerms() {
      const q = state.q.trim().toLowerCase();
      const list = quiz.terms.filter((t) => !q || (t.term + " " + t.def + " " + t.year).toLowerCase().includes(q));
      count.textContent = `${list.length} of ${quiz.terms.length} terms`;
      body.innerHTML = `
        <div class="term-head">
          <p>${state.flash ? "Flashcard mode: tap a card to flip it." : "Showing all definitions."}</p>
          <button class="btn" data-flash>${state.flash ? "Show all definitions" : "Flashcard mode"}</button>
        </div>
        <div class="terms ${state.flash ? "flash" : ""}">
          ${list.map((t) => `<button class="term" type="button">
            <span class="term-front"><small>${esc(t.year)}</small><b>${highlight(t.term, state.q.trim())}</b></span>
            <span class="term-back">${highlight(t.def, state.q.trim())}</span>
          </button>`).join("") || `<p class="empty">No terms match.</p>`}
        </div>`;
    }

    function drawPractice() {
      count.textContent = "";
      const done = quiz.questions.filter((_, i) => answers[i] != null).length;
      const right = quiz.questions.filter((x, i) => answers[i] === x.answer).length;
      body.innerHTML = `
        <div class="quiz-score panel">
          <div><b>${right} / ${quiz.questions.length}</b> correct · ${done} answered</div>
          <button class="btn" data-reset>Start over</button>
        </div>
        <ol class="mcq-list">
          ${quiz.questions.map((x, i) => {
            const a = answers[i];
            return `<li class="panel mcq ${a != null ? "answered" : ""}" data-q="${i}">
              <p class="mcq-q">${esc(x.q)}</p>
              <div class="choices">${x.choices.map((c, j) => {
                const cls = a == null ? "" : j === x.answer ? "right" : j === a ? "wrong" : "dim";
                return `<button class="choice ${cls}" data-c="${j}" ${a != null ? "disabled" : ""}><span class="letter">${"ABCD"[j]}</span>${esc(c)}</button>`;
              }).join("")}</div>
              ${a != null ? `<div class="why-inner"><b>${a === x.answer ? "Correct" : "Not quite"}</b>${esc(x.why)}</div>` : ""}
            </li>`;
          }).join("")}
        </ol>
        <h2 class="saq-title">Short-answer practice</h2>
        <p class="saq-note">Write your answer first, then compare. A good SAQ answer is 2–3 sentences: answer the question, then back it up with specific evidence.</p>
        ${quiz.saqs.map((s) => `<details class="panel saq"><summary>${esc(s.prompt)}</summary><div class="why-inner"><b>Sample answer</b>${esc(s.answer)}</div></details>`).join("")}`;
    }

    function draw() {
      app.querySelectorAll("[data-mode]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.mode === state.mode));
      search.hidden = state.mode === "practice";
      search.placeholder = state.mode === "terms" ? "Search key terms…" : "Search the notes…";
      ({ notes: drawNotes, terms: drawTerms, practice: drawPractice })[state.mode]();
    }

    app.querySelectorAll("[data-mode]").forEach((b) => b.addEventListener("click", () => {
      state.mode = b.dataset.mode; store.set("apush-quiz-mode", state.mode); draw();
      const bar = app.querySelector(".quiz-bar");
      const top = bar.getBoundingClientRect().top + window.scrollY - 64;
      if (window.scrollY > top) window.scrollTo({ top, behavior: "auto" });
    }));
    search.addEventListener("input", () => { state.q = search.value; draw(); });
    body.addEventListener("click", (ev) => {
      const jump = ev.target.closest("[data-jump]");
      if (jump) { ev.preventDefault(); document.getElementById("note-" + jump.dataset.jump)?.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
      if (ev.target.closest("[data-flash]")) { state.flash = !state.flash; draw(); return; }
      const term = ev.target.closest(".terms.flash .term");
      if (term) { term.classList.toggle("flipped"); return; }
      if (ev.target.closest("[data-reset]")) { answers = {}; store.set(ansKey, answers); draw(); return; }
      const choice = ev.target.closest(".choice:not([disabled])");
      if (choice) {
        const qi = choice.closest(".mcq").dataset.q;
        answers[qi] = parseInt(choice.dataset.c, 10); store.set(ansKey, answers);
        const y = window.scrollY; draw(); window.scrollTo(0, y);
      }
    });
    draw();
  }

  // ---------- Router ----------
  function route() {
    const h = location.hash.replace("#", "");
    const m = h.match(/^unit-(\d)$/);
    if (m) renderUnit(parseInt(m[1], 10));
    else if (["saq", "dbq", "leq"].includes(h)) renderEssay(h);
    else if (h.startsWith("quiz-")) renderQuiz(h.slice(5));
    else if (h === "quizzes") renderQuiz(quizzes[store.get("apush-last-quiz")] ? store.get("apush-last-quiz") : (QUIZ_LIST[0] || {}).id);
    else renderUnit(store.get("apush-last-unit", FIRST_UNIT));
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);
  route();
})();

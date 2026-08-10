/* Motor de dinamicas interactivas — FCC / UIFCE
   Sin dependencias externas. Sonido sintetizado (Web Audio API), sin animaciones
   ni locuciones grabadas: todo el feedback es sonoro (beep) + visual (color/estado). */

const SFX = (() => {
  let ctx;
  function ac() {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    return ctx;
  }
  function tone(freq, dur, type = "sine", gain = 0.06, delay = 0) {
    try {
      const c = ac();
      const t0 = c.currentTime + delay;
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t0);
      g.gain.setValueAtTime(0, t0);
      g.gain.linearRampToValueAtTime(gain, t0 + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(g).connect(c.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.02);
    } catch (e) { /* audio no disponible: se ignora en silencio */ }
  }
  return {
    click: () => tone(520, 0.07, "triangle"),
    drop: () => tone(380, 0.09, "triangle"),
    success: () => { tone(660, 0.09, "sine"); tone(880, 0.13, "sine", 0.06, 0.09); },
    error: () => { tone(220, 0.16, "sawtooth", 0.05); },
    open: () => tone(500, 0.06, "sine", 0.05),
  };
})();

function uifcitoSVG(size = 56) {
  return `<svg class="uifcito-svg" width="${size}" height="${size}" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="32" cy="32" r="30" fill="var(--uifce-gold-400)"/>
    <circle cx="32" cy="30" r="20" fill="#fff"/>
    <circle cx="24" cy="28" r="3.4" fill="var(--uifce-blue-900)"/>
    <circle cx="40" cy="28" r="3.4" fill="var(--uifce-blue-900)"/>
    <path d="M22 38q10 8 20 0" stroke="var(--uifce-blue-900)" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M14 18q6-10 18-10M50 18q-6-10-18-10" stroke="var(--uifce-blue-700)" stroke-width="4" fill="none" stroke-linecap="round"/>
  </svg>`;
}

function uifcito(message, opts = {}) {
  const onHero = opts.onHero ? " on-hero" : "";
  return `<div class="uifcito-row">${uifcitoSVG(opts.size || 56)}<div class="bubble${onHero}">${message}</div></div>`;
}

function el(html) {
  const t = document.createElement("template");
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ---------------- Index nav (indice interactivo de secciones) ---------------- */
function buildIndexNav(container, sections) {
  const nav = el(`<nav class="index-nav" role="navigation" aria-label="Indice de la leccion"></nav>`);
  sections.forEach((s) => {
    const btn = el(`<button type="button">${s.label}</button>`);
    btn.addEventListener("click", () => {
      SFX.click();
      document.getElementById(s.target)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    nav.appendChild(btn);
  });
  container.appendChild(nav);

  const targets = sections.map((s) => document.getElementById(s.target)).filter(Boolean);
  if (targets.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = targets.indexOf(entry.target);
            [...nav.children].forEach((b, i) => b.classList.toggle("active", i === idx));
          }
        });
      },
      { rootMargin: "-30% 0px -55% 0px" }
    );
    targets.forEach((t) => io.observe(t));
  }
}

/* ---------------- Flip cards ---------------- */
function buildFlipCards(container, items, cols = 2) {
  const grid = el(`<div class="grid cols-${cols}"></div>`);
  items.forEach((it) => {
    const card = el(`
      <div class="flip-card" tabindex="0" role="button" aria-label="${it.front}">
        <div class="flip-inner">
          <div class="flip-face flip-front"><div class="hint">Toca para ver</div><strong>${it.front}</strong></div>
          <div class="flip-face flip-back">${it.back}</div>
        </div>
      </div>`);
    const toggle = () => { card.classList.toggle("flipped"); SFX.open(); };
    card.addEventListener("click", toggle);
    card.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } });
    grid.appendChild(card);
  });
  container.appendChild(grid);
}

/* ---------------- Accordion ---------------- */
function buildAccordion(container, items) {
  const wrap = el(`<div class="accordion"></div>`);
  items.forEach((it) => {
    const item = el(`
      <div class="accordion-item">
        <button type="button">${it.title}<span class="chev">&#9662;</span></button>
        <div class="panel"><div class="panel-inner">${it.body}</div></div>
      </div>`);
    item.querySelector("button").addEventListener("click", () => {
      item.classList.toggle("open");
      SFX.open();
    });
    wrap.appendChild(item);
  });
  container.appendChild(wrap);
}

/* ---------------- Two-column compare (reveal on click) ---------------- */
function buildCompare(container, labelA, labelB, rows) {
  const wrap = el(`
    <div class="compare">
      <div class="col-a"><span class="chip">${labelA}</span></div>
      <div class="col-b"><span class="chip">${labelB}</span></div>
    </div>`);
  const colA = wrap.querySelector(".col-a");
  const colB = wrap.querySelector(".col-b");
  rows.forEach((r) => {
    const a = el(`<div class="compare-item"><div class="crit">${r.crit}</div><div class="ans">${r.a}</div></div>`);
    const b = el(`<div class="compare-item"><div class="crit">${r.crit}</div><div class="ans">${r.b}</div></div>`);
    const reveal = () => { a.classList.add("revealed"); b.classList.add("revealed"); SFX.open(); };
    a.addEventListener("click", reveal);
    b.addEventListener("click", reveal);
    colA.appendChild(a);
    colB.appendChild(b);
  });
  container.appendChild(wrap);
}

/* ---------------- Drag & drop: matching 1:1 ---------------- */
function buildDragMatch(container, pairs, opts = {}) {
  const wrap = el(`
    <div>
      <div class="dnd-wrap">
        <div class="dnd-pool" aria-label="Elementos"></div>
        <div class="dnd-targets" aria-label="Destinos"></div>
      </div>
      <div class="attempts">Intentos: <span class="cnt">0</span> · Aciertos: <span class="ok">0</span> / ${pairs.length}</div>
      <div class="feedback-msg"></div>
    </div>`);
  const pool = wrap.querySelector(".dnd-pool");
  const targets = wrap.querySelector(".dnd-targets");
  const attemptsEl = wrap.querySelector(".cnt");
  const okEl = wrap.querySelector(".ok");
  const feedback = wrap.querySelector(".feedback-msg");
  let attempts = 0, correct = 0;

  const shuffledItems = shuffle(pairs.map((p, i) => ({ id: i, text: p.item })));
  shuffledItems.forEach((it) => {
    const chip = el(`<div class="dnd-chip" draggable="true" data-id="${it.id}">${it.text}</div>`);
    chip.addEventListener("dragstart", (e) => {
      e.dataTransfer.setData("text/plain", it.id);
      chip.classList.add("dragging");
    });
    chip.addEventListener("dragend", () => chip.classList.remove("dragging"));
    pool.appendChild(chip);
  });

  shuffle(pairs.map((p, i) => ({ id: i, text: p.target }))).forEach((tg) => {
    const box = el(`<div class="dnd-target" data-id="${tg.id}"><span class="label">${tg.text}</span></div>`);
    box.addEventListener("dragover", (e) => { e.preventDefault(); box.classList.add("over"); });
    box.addEventListener("dragleave", () => box.classList.remove("over"));
    box.addEventListener("drop", (e) => {
      e.preventDefault();
      box.classList.remove("over");
      if (box.querySelector(".dropped-chip")) return;
      const id = e.dataTransfer.getData("text/plain");
      const chip = pool.querySelector(`.dnd-chip[data-id="${id}"]`);
      if (!chip) return;
      attempts++; attemptsEl.textContent = attempts;
      const isOk = String(id) === String(tg.id);
      SFX.drop();
      if (isOk) {
        correct++; okEl.textContent = correct;
        box.classList.add("filled-ok");
        const dropped = el(`<div class="dropped-chip">${chip.textContent}</div>`);
        box.appendChild(dropped);
        chip.classList.add("placed");
        chip.setAttribute("draggable", "false");
        SFX.success();
        if (correct === pairs.length) {
          feedback.textContent = (opts.doneMessage || "¡Completado! Emparejaste todo correctamente.");
          feedback.className = "feedback-msg ok";
        }
      } else {
        box.classList.add("filled-bad");
        SFX.error();
        feedback.textContent = "Esa pareja no es correcta. Vuelve a intentarlo.";
        feedback.className = "feedback-msg err";
        setTimeout(() => box.classList.remove("filled-bad"), 500);
      }
    });
    targets.appendChild(box);
  });

  container.appendChild(wrap);
}

/* ---------------- Drag & drop: classify into N buckets ---------------- */
function buildDragClassify(container, buckets, items, opts = {}) {
  const nCol = Math.min(buckets.length, 5);
  const wrap = el(`
    <div>
      <div class="classify-pool"></div>
      <div class="buckets n${nCol}"></div>
      <div class="attempts">Colocados: <span class="cnt">0</span> / ${items.length} · Aciertos a la primera: <span class="ok">0</span></div>
      <div class="feedback-msg"></div>
    </div>`);
  const pool = wrap.querySelector(".classify-pool");
  const bucketsWrap = wrap.querySelector(".buckets");
  const cntEl = wrap.querySelector(".cnt");
  const okEl = wrap.querySelector(".ok");
  const feedback = wrap.querySelector(".feedback-msg");
  let placed = 0, firstTry = 0;
  const triedOnce = new Set();

  const bucketEls = {};
  buckets.forEach((b) => {
    const box = el(`<div class="bucket" data-key="${b.key}"><span class="label">${b.label}</span></div>`);
    box.addEventListener("dragover", (e) => { e.preventDefault(); box.classList.add("over"); });
    box.addEventListener("dragleave", () => box.classList.remove("over"));
    box.addEventListener("drop", (e) => {
      e.preventDefault();
      box.classList.remove("over");
      const id = e.dataTransfer.getData("text/plain");
      const chip = pool.querySelector(`.dnd-chip[data-id="${id}"]`);
      if (!chip || chip.classList.contains("placed")) return;
      const correctKey = items[id].key;
      SFX.drop();
      if (correctKey === b.key) {
        chip.classList.add("placed");
        chip.setAttribute("draggable", "false");
        box.appendChild(chip);
        placed++; cntEl.textContent = placed;
        if (!triedOnce.has(id)) { firstTry++; okEl.textContent = firstTry; }
        SFX.success();
        if (placed === items.length) {
          feedback.textContent = opts.doneMessage || "¡Listo! Clasificaste todos los elementos.";
          feedback.className = "feedback-msg ok";
        }
      } else {
        triedOnce.add(id);
        SFX.error();
        feedback.textContent = `"${chip.textContent}" no pertenece a "${b.label}". Intenta otra vez.`;
        feedback.className = "feedback-msg err";
        box.classList.add("over");
        setTimeout(() => box.classList.remove("over"), 300);
      }
    });
    bucketEls[b.key] = box;
    bucketsWrap.appendChild(box);
  });

  shuffle(items.map((it, i) => ({ ...it, id: i }))).forEach((it) => {
    const chip = el(`<div class="dnd-chip" draggable="true" data-id="${it.id}">${it.label}</div>`);
    chip.addEventListener("dragstart", (e) => { e.dataTransfer.setData("text/plain", it.id); chip.classList.add("dragging"); });
    chip.addEventListener("dragend", () => chip.classList.remove("dragging"));
    pool.appendChild(chip);
  });

  container.appendChild(wrap);
}

/* ---------------- Quiz de seleccion multiple ---------------- */
function buildQuiz(container, questions) {
  const wrap = el(`<div class="quiz"></div>`);
  let score = 0;
  const scoreEl = el(`<p class="muted">Puntaje: <strong><span class="s">0</span> / ${questions.length}</strong></p>`);
  questions.forEach((q, qi) => {
    const qBox = el(`<div class="quiz-q"><div class="qtext">${qi + 1}. ${q.q}</div></div>`);
    q.options.forEach((opt, oi) => {
      const btn = el(`<button type="button" class="quiz-opt">${opt}</button>`);
      btn.addEventListener("click", () => {
        const isCorrect = oi === q.correct;
        [...qBox.querySelectorAll(".quiz-opt")].forEach((b, i) => {
          b.setAttribute("disabled", "true");
          if (i === q.correct) b.classList.add("correct");
        });
        if (!isCorrect) btn.classList.add("wrong");
        if (isCorrect) { score++; scoreEl.querySelector(".s").textContent = score; SFX.success(); }
        else SFX.error();
      });
      qBox.appendChild(btn);
    });
    wrap.appendChild(qBox);
  });
  container.appendChild(scoreEl);
  container.appendChild(wrap);
}

/* ---------------- Timeline explorer ---------------- */
function buildTimeline(container, points) {
  const scroll = el(`<div class="timeline-scroll"><div class="timeline-track"></div></div>`);
  const track = scroll.querySelector(".timeline-track");
  points.forEach((p) => {
    const pt = el(`
      <div class="tl-point">
        <div class="tl-dot"></div>
        <div class="tl-year">${p.year}</div>
        <div class="tl-card">${p.text}</div>
      </div>`);
    pt.addEventListener("click", () => { pt.classList.toggle("open"); SFX.open(); });
    track.appendChild(pt);
  });
  container.appendChild(scroll);
}

/* ---------------- Drag to timeline period (clasificar hitos por periodo) ---------------- */
function buildTimelineDrag(container, periods, milestones, opts = {}) {
  buildDragClassify(
    container,
    periods.map((p) => ({ key: p.key, label: p.label })),
    milestones.map((m) => ({ key: m.period, label: m.text })),
    opts
  );
}

/* ---------------- Flow diagram (pasos clicables) ---------------- */
function buildFlow(container, steps) {
  const wrap = el(`<div class="flow"></div>`);
  steps.forEach((s, i) => {
    const step = el(`<div class="flow-step"><strong>${s.title}</strong><div class="detail">${s.detail}</div></div>`);
    step.addEventListener("click", () => { step.classList.toggle("open"); SFX.open(); });
    wrap.appendChild(step);
    if (i < steps.length - 1) wrap.appendChild(el(`<div class="flow-arrow">&#8594;</div>`));
  });
  container.appendChild(wrap);
}

/* ---------------- Carousel ---------------- */
function buildCarousel(container, items) {
  let idx = 0;
  const wrap = el(`
    <div>
      <div class="carousel">
        <button type="button" class="car-btn prev" aria-label="Anterior">&#8592;</button>
        <div class="car-item"><strong class="ci-title"></strong><div class="ci-body"></div></div>
        <button type="button" class="car-btn next" aria-label="Siguiente">&#8594;</button>
      </div>
      <div class="car-dots"></div>
    </div>`);
  const title = wrap.querySelector(".ci-title");
  const body = wrap.querySelector(".ci-body");
  const dots = wrap.querySelector(".car-dots");
  items.forEach(() => dots.appendChild(el(`<span></span>`)));
  function render() {
    title.textContent = items[idx].title;
    body.textContent = items[idx].body;
    [...dots.children].forEach((d, i) => d.classList.toggle("active", i === idx));
  }
  wrap.querySelector(".prev").addEventListener("click", () => { idx = (idx - 1 + items.length) % items.length; SFX.click(); render(); });
  wrap.querySelector(".next").addEventListener("click", () => { idx = (idx + 1) % items.length; SFX.click(); render(); });
  render();
  container.appendChild(wrap);
}

/* ---------------- Org chart builder (arrastrar cajas a su lugar) ---------------- */
function buildOrgChartBuilder(container, levels, opts = {}) {
  const allBoxes = levels.flat();
  const wrap = el(`
    <div class="orgchart-wrap">
      <div class="dnd-pool" aria-label="Cargos"></div>
      <div class="orgchart-tree"></div>
    </div>`);
  const pool = wrap.querySelector(".dnd-pool");
  const tree = wrap.querySelector(".orgchart-tree");
  let filled = 0;

  shuffle(allBoxes.map((b, i) => ({ ...b, id: i }))).forEach((b) => {
    const chip = el(`<div class="dnd-chip" draggable="true" data-id="${b.id}">${b.label}</div>`);
    chip.addEventListener("dragstart", (e) => { e.dataTransfer.setData("text/plain", b.id); chip.classList.add("dragging"); });
    chip.addEventListener("dragend", () => chip.classList.remove("dragging"));
    pool.appendChild(chip);
  });

  let counter = 0;
  levels.forEach((levelBoxes) => {
    const levelEl = el(`<div class="org-level"></div>`);
    levelBoxes.forEach((b) => {
      const myId = allBoxes.indexOf(b);
      const slot = el(`<div class="org-slot" data-id="${myId}">?</div>`);
      slot.addEventListener("dragover", (e) => { e.preventDefault(); slot.classList.add("over"); });
      slot.addEventListener("dragleave", () => slot.classList.remove("over"));
      slot.addEventListener("drop", (e) => {
        e.preventDefault();
        slot.classList.remove("over");
        if (slot.classList.contains("filled")) return;
        const id = e.dataTransfer.getData("text/plain");
        const chip = pool.querySelector(`.dnd-chip[data-id="${id}"]`);
        if (!chip) return;
        SFX.drop();
        if (String(id) === String(myId)) {
          slot.textContent = chip.textContent;
          slot.classList.add("filled");
          chip.remove();
          filled++;
          SFX.success();
          if (filled === allBoxes.length && opts.onDone) opts.onDone();
        } else {
          SFX.error();
        }
      });
      levelEl.appendChild(slot);
    });
    tree.appendChild(levelEl);
    counter++;
  });

  container.appendChild(wrap);
}

/* ---------------- Guided stepper calculator ---------------- */
function buildStepperCalculator(container, fields, formula, opts = {}) {
  const wrap = el(`<div><div class="calc-grid"></div><div class="calc-result">Completa los campos para ver el resultado.</div></div>`);
  const grid = wrap.querySelector(".calc-grid");
  const result = wrap.querySelector(".calc-result");
  const values = {};
  fields.forEach((f) => {
    const field = el(`
      <div class="calc-field">
        <label>${f.label}</label>
        <input type="number" inputmode="decimal" data-key="${f.key}" placeholder="0"/>
      </div>`);
    field.querySelector("input").addEventListener("input", (e) => {
      values[f.key] = parseFloat(e.target.value) || 0;
      update();
    });
    grid.appendChild(field);
  });
  function update() {
    const out = formula(values);
    result.innerHTML = out.html;
    result.className = "calc-result" + (out.ok ? " ok" : "");
    if (out.ok) SFX.success();
  }
  container.appendChild(wrap);
}

/* Ejercicio numerico guiado por pasos con verificacion contra una clave */
function buildStepExercise(container, steps) {
  const wrap = el(`<div></div>`);
  steps.forEach((s) => {
    const stepEl = el(`
      <div class="calc-step">
        <div class="step-title">${s.title}</div>
        <p class="muted">${s.help || ""}</p>
        <div class="calc-field"><label>${s.inputLabel}</label><input type="number" inputmode="decimal"/></div>
        <div class="feedback-msg"></div>
      </div>`);
    const input = stepEl.querySelector("input");
    const feedback = stepEl.querySelector(".feedback-msg");
    input.addEventListener("change", () => {
      const val = parseFloat(input.value);
      const ok = Math.abs(val - s.answer) < 0.5;
      if (ok) {
        stepEl.classList.add("done");
        feedback.textContent = `Correcto: ${s.answer.toLocaleString("es-CO")} (miles).`;
        feedback.className = "feedback-msg ok";
        SFX.success();
      } else {
        feedback.textContent = "Aun no coincide con la clave de verificacion. Revisa la formula sugerida y vuelve a intentarlo.";
        feedback.className = "feedback-msg err";
        SFX.error();
      }
    });
    wrap.appendChild(stepEl);
  });
  container.appendChild(wrap);
}

/* ---------------- Objectives checklist ---------------- */
function buildObjectives(container, items) {
  const ul = el(`<ul class="objectives-list"></ul>`);
  items.forEach((txt) => ul.appendChild(el(`<li><span class="ok-badge">&#10003;</span><span>${txt}</span></li>`)));
  container.appendChild(ul);
}

window.FCCEngine = {
  SFX, el, shuffle, uifcito, uifcitoSVG,
  buildIndexNav, buildFlipCards, buildAccordion, buildCompare,
  buildDragMatch, buildDragClassify, buildQuiz, buildTimeline, buildTimelineDrag,
  buildFlow, buildCarousel, buildOrgChartBuilder, buildStepperCalculator, buildStepExercise,
  buildObjectives,
};

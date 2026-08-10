/* Renderizador generico de leccion: toma window.LESSON (definido por lessons/lessonN.js)
   y construye el DOM completo dentro de #app usando FCCEngine. */
(function () {
  const E = window.FCCEngine;

  function widget(container, w) {
    if (!w) return;
    if (Array.isArray(w)) { w.forEach((one) => widget(container, one)); return; }
    if (w.label) container.appendChild(E.el(`<h3 style="margin-top:14px">${w.label}</h3>`));
    switch (w.type) {
      case "flip": E.buildFlipCards(container, w.items, w.cols || 2); break;
      case "accordion": E.buildAccordion(container, w.items); break;
      case "compare": E.buildCompare(container, w.labelA, w.labelB, w.rows); break;
      case "dragMatch": E.buildDragMatch(container, w.pairs, w.opts || {}); break;
      case "dragClassify": E.buildDragClassify(container, w.buckets, w.items, w.opts || {}); break;
      case "quiz": E.buildQuiz(container, w.questions); break;
      case "timeline": E.buildTimeline(container, w.points); break;
      case "timelineDrag": E.buildTimelineDrag(container, w.periods, w.milestones, w.opts || {}); break;
      case "flow": E.buildFlow(container, w.steps); break;
      case "carousel": E.buildCarousel(container, w.items); break;
      case "orgchart": E.buildOrgChartBuilder(container, w.levels, w.opts || {}); break;
      case "stepperCalc": E.buildStepperCalculator(container, w.fields, w.formula, w.opts || {}); break;
      case "stepExercise": E.buildStepExercise(container, w.steps); break;
      default: break;
    }
  }

  function section(id, tag, titleHtml, bodyBuilder) {
    const sec = E.el(`<section class="block" id="${id}"><span class="tag">${tag}</span></section>`);
    if (titleHtml) sec.appendChild(E.el(`<div>${titleHtml}</div>`));
    bodyBuilder(sec);
    return sec;
  }

  function renderLesson(L) {
    const app = document.getElementById("app");

    // Portada
    app.appendChild(E.el(`
      <div class="hero">
        ${E.uifcitoSVG(64)}
        <div>
          <div class="kicker">${L.code}</div>
          <h1>${L.title}</h1>
          <p>${L.portadaMsg}</p>
        </div>
      </div>`));

    // Introduccion
    const intro = section("sec-intro", "Introducción", `<h2>Introducción</h2>`, (sec) => {
      sec.appendChild(E.el(`<p>${L.introTexto}</p>`));
      const navHost = E.el(`<div></div>`);
      sec.appendChild(navHost);
      E.buildIndexNav(navHost, L.indice);
      sec.appendChild(E.el(`<p class="muted"><strong>Objetivo:</strong> ${L.objetivoPrincipal}</p>`));
    });
    app.appendChild(intro);

    // Contextualizacion
    app.appendChild(section("sec-context", "Desarrollo · Contextualización", `<h2>Contextualización</h2>`, (sec) => {
      sec.appendChild(E.el(`<p>${L.contextualizacion.texto}</p>`));
    }));

    // Capa base
    app.appendChild(section("sec-base", "Capa base", `<h2>${L.base.titulo || "Explicación conceptual"}</h2>`, (sec) => {
      sec.appendChild(E.el(`<p>${L.base.texto}</p>`));
      const host = E.el(`<div></div>`);
      sec.appendChild(host);
      widget(host, L.base.widget);
    }));

    // Capa expansion
    if (L.expansion) {
      app.appendChild(section("sec-expansion", "Capa de expansión", `<h2>${L.expansion.titulo || "Para quien quiere profundizar"}</h2>`, (sec) => {
        sec.appendChild(E.el(`<p>${L.expansion.texto}</p>`));
        const host = E.el(`<div></div>`);
        sec.appendChild(host);
        widget(host, L.expansion.widget);
      }));
    }

    // Capa aplicada
    app.appendChild(section("sec-aplicada", "Capa aplicada", `<h2>${L.aplicada.titulo || "Aplicación práctica"}</h2>`, (sec) => {
      sec.appendChild(E.el(`<p>${L.aplicada.texto}</p>`));
      const host = E.el(`<div></div>`);
      sec.appendChild(host);
      widget(host, L.aplicada.widget);
    }));

    // Resultado profesional
    app.appendChild(section("sec-resultado", "Resultado profesional", `<h2>Cierre de la lección</h2>`, (sec) => {
      sec.appendChild(E.el(`<p>${L.resultado.texto}</p>`));
    }));

    // Actividad practica
    app.appendChild(section("sec-actividad", "Actividad práctica", `<h2>${L.actividad.titulo}</h2>`, (sec) => {
      sec.appendChild(E.el(`<p>${L.actividad.texto}</p>`));
      const host = E.el(`<div></div>`);
      sec.appendChild(host);
      widget(host, L.actividad.widget);
    }));

    // Objetivos cumplidos
    app.appendChild(section("sec-objetivos", "Objetivos cumplidos", `<h2>Al terminar esta lección lograste:</h2>`, (sec) => {
      const host = E.el(`<div></div>`);
      sec.appendChild(host);
      E.buildObjectives(host, L.objetivos);
    }));

    app.appendChild(E.el(`<footer class="course-footer">VA_FCC_FUN_FundamentosContabCostosGestion_2026-1 · UIFCE — Área de Virtualización Académica</footer>`));
  }

  window.FCCRender = { renderLesson };
})();

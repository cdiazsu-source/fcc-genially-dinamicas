window.LESSON = {
  id: 2,
  code: "Pestaña 3 — Lección 2",
  title: "Enfoques de gestión: de la contabilidad convencional a la gestión estratégica de costos",
  portadaMsg: "Verás cómo la gestión de costos dejó de mirar solo hacia adentro de la empresa para convertirse en gestión estratégica, y qué escuelas de administración dieron forma a esa manera de pensar.",
  objetivoPrincipal: "Diferenciar el enfoque convencional de gestión de costos frente a la gestión estratégica de costos, en el marco de las escuelas de administración.",
  introTexto: "Después de ubicar los subsistemas contables, esta lección profundiza en cómo ha evolucionado la manera de pensar la gestión de costos. Verás la diferencia entre gestión convencional y gestión estratégica de costos, las escuelas de administración, los enfoques instrumentales y la teoría general de sistemas, y la teoría neoclásica de los costos de producción.",
  indice: [
    { label: "1. Contextualización", target: "sec-context" },
    { label: "2. Convencional vs. estratégica", target: "sec-base" },
    { label: "3. Escuelas de administración", target: "sec-expansion" },
    { label: "4. Teoría de sistemas y neoclásica", target: "sec-aplicada" },
  ],
  contextualizacion: {
    texto: "Una empresa solo controla sus costos revisando sus propios centros de responsabilidad; otra analiza también a sus proveedores, sus procesos internos y a sus clientes finales, buscando ventajas a lo largo de toda la cadena. La segunda ya gestiona costos de forma estratégica.",
  },
  base: {
    titulo: "Gestión convencional vs. gestión estratégica de costos",
    texto: "Ambos enfoques se diferencian en cinco aspectos. Toca cada uno para comparar.",
    widget: {
      type: "compare",
      labelA: "Convencional",
      labelB: "Estratégica",
      rows: [
        { crit: "Foco", a: "Interno.", b: "Externo." },
        { crit: "Perspectiva", a: "Centrada en el valor añadido.", b: "Conjunto de actividades desde proveedores hasta clientes finales." },
        { crit: "Inductores de costos", a: "El costo es función del volumen.", b: "Múltiples inductores: estructurales (complejidad, tecnología) y de ejecución." },
        { crit: "Contención de costos", a: "Reduce costos por centros de responsabilidad o costo de productos.", b: "Reduce costos actuando sobre los inductores de las actividades que añaden valor." },
        { crit: "Decisiones estratégicas", a: "No dispone de información válida al respecto.", b: "Busca ventajas de costos/diferenciación controlando inductores de toda la cadena de valor." },
      ],
    },
  },
  expansion: {
    titulo: "Escuelas de administración de empresas",
    texto: "Estas ideas son herederas de distintas escuelas de administración. Despliega cada una.",
    widget: {
      type: "accordion",
      items: [
        { title: "Clásica (Taylor y Fayol)", body: "Enfoque fundacional de la administración científica y de procesos, base de la organización del trabajo." },
        { title: "Relaciones humanas y motivación del trabajo", body: "Pone el foco en el factor humano y la motivación dentro de la organización." },
        { title: "Burocrática", body: "Centrada en el enfoque de toma de decisiones dentro de estructuras formales." },
        { title: "Enfoques instrumentales", body: "Se apoyan en la teoría general de los sistemas para entender la empresa." },
        { title: "Planificación y dirección estratégica", body: "Orienta la gestión hacia objetivos de largo plazo y ventaja competitiva." },
        { title: "Teoría neoclásica de los costos de producción", body: "La empresa persigue la maximización del beneficio: ingreso menos costo de los factores." },
        { title: "Nueva economía institucional", body: "Centrada en los costos de transacción entre agentes económicos." },
        { title: "Gestión de la calidad", body: "Orienta procesos y decisiones hacia la mejora continua y la calidad total." },
      ],
    },
  },
  aplicada: {
    titulo: "Teoría de sistemas y teoría neoclásica",
    texto: "Los enfoques instrumentales se apoyan en la teoría general de los sistemas: la empresa se entiende a partir de cuatro características. Toca cada una.",
    widget: [
      {
        type: "flip",
        cols: 4,
        items: [
          { front: "Globalidad compleja", back: "La empresa está compuesta por partes que forman un todo complejo." },
          { front: "Interacción", back: "Las partes de la empresa interactúan entre sí." },
          { front: "Finalidad común", back: "Todas las partes se orientan hacia un propósito compartido." },
          { front: "Control", back: "El sistema requiere mecanismos de control para mantenerse orientado a su finalidad." },
        ],
      },
      {
        type: "flow",
        label: "Teoría neoclásica: la empresa maximiza el beneficio",
        steps: [
          { title: "Ingreso", detail: "Por venta de productos o prestación de servicios." },
          { title: "− Costo de los factores", detail: "Recursos utilizados en la producción o prestación del servicio." },
          { title: "= Beneficio", detail: "Objetivo único de la empresa según la teoría neoclásica, sin importar la forma de organización." },
        ],
      },
    ],
  },
  resultado: {
    texto: "Entender estas raíces teóricas te permite comprender por qué la gestión estratégica de costos mira hoy más allá de los límites internos de la empresa: proveedores, procesos y clientes forman parte de una misma cadena de valor.",
  },
  actividad: {
    titulo: "Clasificación y quiz de escuelas",
    texto: "Clasifica cada afirmación según el enfoque de gestión y luego responde el quiz sobre las escuelas de administración.",
    widget: [
      {
        type: "dragClassify",
        label: "Clasifica: ¿convencional o estratégica?",
        buckets: [
          { key: "conv", label: "Gestión convencional" },
          { key: "estr", label: "Gestión estratégica de costos" },
        ],
        items: [
          { key: "conv", label: "El costo se reduce controlando centros de responsabilidad." },
          { key: "estr", label: "Se analizan las relaciones con proveedores y clientes." },
          { key: "conv", label: "El costo se considera función del volumen de producción." },
          { key: "estr", label: "Se reconocen inductores estructurales como la complejidad y la tecnología." },
          { key: "conv", label: "El foco de análisis es interno a la empresa." },
          { key: "estr", label: "Se busca ventaja de diferenciación a lo largo de la cadena de valor." },
        ],
      },
      {
        type: "quiz",
        label: "Quiz: escuelas de administración",
        questions: [
          { q: "¿Qué escuela se asocia con Taylor y Fayol?", options: ["Clásica", "Burocrática", "Gestión de la calidad"], correct: 0 },
          { q: "¿Qué escuela se apoya en la teoría general de los sistemas?", options: ["Relaciones humanas", "Enfoques instrumentales", "Nueva economía institucional"], correct: 1 },
          { q: "¿Qué escuela sostiene que la empresa maximiza el beneficio (ingreso menos costo de factores)?", options: ["Teoría neoclásica", "Planificación estratégica", "Burocrática"], correct: 0 },
          { q: "¿Qué escuela se centra en los costos de transacción?", options: ["Gestión de la calidad", "Relaciones humanas", "Nueva economía institucional"], correct: 2 },
        ],
      },
    ],
  },
  objetivos: [
    "Diferenciaste la gestión de costos convencional de la gestión estratégica de costos.",
    "Reconociste las principales escuelas de administración de empresas.",
    "Aplicaste las características de la teoría general de sistemas al análisis de una organización.",
    "Explicaste el principio de maximización del beneficio de la teoría neoclásica.",
    "Relacionaste los inductores de costos con las decisiones estratégicas de una empresa.",
    "Comprendiste por qué la gestión estratégica de costos mira más allá de los límites internos de la empresa.",
  ],
};

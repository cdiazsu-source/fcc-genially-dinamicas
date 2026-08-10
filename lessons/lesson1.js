window.LESSON = {
  id: 1,
  code: "Pestaña 2 — Lección 1",
  title: "La contabilidad como sistema de información: subsistemas y contabilidad directiva",
  portadaMsg: "Bienvenido a Fundamentos de Contabilidad de Costos y de Gestión. Descubrirás qué es la contabilidad, cómo se organiza en subsistemas de información y qué lugar ocupa el profesional de costos en la organización.",
  objetivoPrincipal: "Reconocer la contabilidad como sistema de información y diferenciar sus subsistemas dentro de la organización.",
  introTexto: "La contabilidad es una de las disciplinas centrales de las Ciencias Económicas: de ella depende la información con la que se administran empresas, se toman decisiones de inversión y se rinde cuentas a terceros. Verás la contabilidad como sistema de información y sus subsistemas, las diferencias entre la contabilidad financiera y la administrativa, las áreas de la contabilidad directiva, y el lugar del contador administrativo en la organización.",
  indice: [
    { label: "1. Contextualización", target: "sec-context" },
    { label: "2. Subsistemas contables", target: "sec-base" },
    { label: "3. Financiera vs. Administrativa", target: "sec-expansion" },
    { label: "4. Contabilidad directiva y organigrama", target: "sec-aplicada" },
  ],
  contextualizacion: {
    texto: "El gerente general pide estados financieros para los accionistas, el jefe de planta pide el costo de cada producto y la dirección pide indicadores en tiempo real. Una misma empresa genera información contable distinta según quién la necesita: por eso la contabilidad se organiza en subsistemas.",
  },
  base: {
    titulo: "La contabilidad y sus cuatro subsistemas",
    texto: "La contabilidad es la técnica que produce, de forma sistemática, información cuantitativa en unidades monetarias sobre las transacciones económicas de una entidad, para facilitar la toma de decisiones. Ese sistema se organiza en cuatro subsistemas. Toca cada tarjeta para ver su definición.",
    widget: {
      type: "flip",
      cols: 2,
      items: [
        { front: "Contabilidad Financiera", back: "Orientada a dar información a terceros —accionistas, entidades de crédito, inversionistas— para facilitar sus decisiones." },
        { front: "Contabilidad Administrativa", back: "Identifica, recolecta, mide, controla y reporta datos útiles para los administradores en la planeación, el control y la toma de decisiones." },
        { front: "Contabilidad de Costos", back: "Identifica, mide, reporta y analiza los costos directos e indirectos de la producción y comercialización; también mide desempeño, calidad y productividad." },
        { front: "Contabilidad Directiva", back: "Sistema de información continua que, mediante modelos informatizados, suministra a los directivos información en tiempo real para decidir y controlar." },
      ],
    },
  },
  expansion: {
    titulo: "Contabilidad Financiera vs. Contabilidad Administrativa",
    texto: "Toca cada criterio para comparar ambos subsistemas en sus nueve diferencias principales.",
    widget: {
      type: "compare",
      labelA: "Financiera",
      labelB: "Administrativa",
      rows: [
        { crit: "Usuarios", a: "Externa (accionistas, bancos, inversionistas).", b: "Interna (administradores)." },
        { crit: "Tiempo", a: "Histórica.", b: "Énfasis en el futuro." },
        { crit: "Precisión", a: "Más precisa.", b: "Prioriza pertinencia y oportunidad." },
        { crit: "Normatividad", a: "Decreto 2649 y 2650 de 1993, Código de Comercio.", b: "No se rige por ninguna norma." },
        { crit: "Obligatoriedad", a: "Obligatoria.", b: "Opcional." },
        { crit: "Estructura", a: "Rígida.", b: "Adaptada al negocio." },
        { crit: "Tipo de información", a: "Monetaria y cuantitativa.", b: "También cualitativa y no monetaria." },
        { crit: "Alcance", a: "La empresa como un todo.", b: "Da importancia a los segmentos." },
        { crit: "Fin", a: "Estados financieros.", b: "Medio para planear, dirigir y controlar." },
      ],
    },
  },
  aplicada: {
    titulo: "Contabilidad directiva y estructura organizacional",
    texto: "La Contabilidad Directiva se desarrolla en dos frentes: control de productividad y costos (mano de obra, inventarios, pedidos, comportamiento de costos, distribución) y planificación, presupuestación y control (centros de responsabilidad, variaciones, relación costo-volumen-utilidad). Arrastra cada cargo a su lugar en el organigrama de la Gerencia Financiera.",
    widget: {
      type: "orgchart",
      levels: [
        [{ label: "Gerencia General" }],
        [{ label: "Gerencia de Producción" }, { label: "Gerencia Comercial" }, { label: "Gerencia Administrativa" }, { label: "Gerencia Financiera" }],
        [{ label: "Contabilidad Financiera" }, { label: "Contabilidad Administrativa" }, { label: "Tesorería" }, { label: "Impuestos" }],
      ],
    },
  },
  resultado: {
    texto: "Comprender este mapa de subsistemas y la ubicación del contador administrativo te permite identificar dónde se genera la información de costos, quién la necesita y para qué la usará: el punto de partida antes de estudiar cómo se piensan y se calculan los costos.",
  },
  actividad: {
    titulo: "Emparejamiento: subsistemas contables",
    texto: "Arrastra cada definición al subsistema contable que le corresponde.",
    widget: {
      type: "dragMatch",
      pairs: [
        { item: "Da información a terceros: accionistas, bancos e inversionistas.", target: "Contabilidad Financiera" },
        { item: "Apoya la planeación, el control y la toma de decisiones internas.", target: "Contabilidad Administrativa" },
        { item: "Mide costos directos e indirectos de producción y comercialización.", target: "Contabilidad de Costos" },
        { item: "Suministra información en tiempo real mediante modelos informatizados.", target: "Contabilidad Directiva" },
      ],
      opts: { doneMessage: "¡Muy bien! Reconociste los cuatro subsistemas contables." },
    },
  },
  objetivos: [
    "Reconociste la contabilidad como un sistema de información.",
    "Diferenciaste los subsistemas contable: financiero, administrativo, de costos y directivo.",
    "Distinguiste la contabilidad financiera de la contabilidad administrativa según sus usuarios, precisión y normatividad.",
    "Identificaste las principales áreas de desarrollo de la contabilidad directiva.",
    "Ubicaste al contador administrativo dentro de la estructura organizacional de una empresa.",
    "Relacionaste cada subsistema contable con el tipo de información que produce.",
  ],
};

window.LESSON = {
  id: 3,
  code: "Pestaña 4 — Lección 3",
  title: "Sistemas de costos: evolución, funciones y objeto de costeo",
  portadaMsg: "Descubre cómo han evolucionado los sistemas de costos a lo largo de cuatro fases, para qué sirven realmente los costos y qué significa definir un objeto de costos.",
  objetivoPrincipal: "Analizar la evolución y las funciones de los sistemas de costos a partir del modelo de cuatro fases y del concepto de objeto de costos.",
  introTexto: "Con los marcos teóricos de la Lección 2, ya puedes analizar cómo evolucionan los sistemas de costos. Verás el modelo de cuatro fases, las funciones de los costos para la contabilidad financiera y la administrativa, qué es un objeto de costos y sus costos directos/indirectos, y los usos modernos de la información de costos.",
  indice: [
    { label: "1. Contextualización", target: "sec-context" },
    { label: "2. Modelo de cuatro fases", target: "sec-base" },
    { label: "3. Funciones de los costos", target: "sec-expansion" },
    { label: "4. Objeto de costos", target: "sec-aplicada" },
  ],
  contextualizacion: {
    texto: "Una empresa no tiene ningún sistema de costos y solo hace inventarios periódicos; otra cuenta con sistemas ABC totalmente integrados. Entre esos dos extremos existe un camino de evolución que se describe en cuatro fases.",
  },
  base: {
    titulo: "El modelo de cuatro fases",
    texto: "Explora cada fase de evolución de un sistema de costos, desde la Fase 0 hasta la Fase IV.",
    widget: {
      type: "timeline",
      points: [
        { year: "Fase 0", text: "Sin sistema de costos: solo inventarios periódicos, sin datos de costos; informes externos e internos inadecuados o inexistentes." },
        { year: "Fase I", text: "Sistemas inconsistentes, con muchos errores y grandes desviaciones en la calidad de los datos; informes inadecuados." },
        { year: "Fase II", text: "Satisface principios contables, potenciado para informes externos; costos por cliente/producto aún inexactos; feedback limitado y con retraso." },
        { year: "Fase III", text: "Sistemas especializados: bases de datos compartidas, sistemas independientes y vínculos informales; varios sistemas ABC autónomos." },
        { year: "Fase IV", text: "Sistemas y bases de datos totalmente integrados; ABC integrado para costos de cliente y producto; evaluación estratégica y operativa." },
      ],
    },
  },
  expansion: {
    titulo: "Funciones de los costos",
    texto: "Los costos cumplen funciones distintas según el subsistema que los use. Voltea cada tarjeta.",
    widget: {
      type: "flip",
      cols: 2,
      items: [
        { front: "Para Contabilidad Financiera", back: "Sirven para valuar inventarios y cuantificar el costo de los productos vendidos, insumo para los estados financieros." },
        { front: "Para Contabilidad Administrativa", back: "Sirven para calcular el costo de actividades, productos y clientes, y dar retroalimentación sobre la eficiencia de los procesos." },
      ],
    },
  },
  aplicada: {
    titulo: "Objeto de costos: directos e indirectos",
    texto: "Un objeto de costos es cualquier cosa para la que se desea una medición separada de costos: ¿qué es lo que se quiere costear? Frente a él existen costos directos (seguimiento económicamente factible: materiales directos, mano de obra directa, servicios contratados) y costos indirectos (se asignan mediante un método de asignación). Explora también los usos modernos de la información de costos.",
    widget: [
      {
        type: "flow",
        steps: [
          { title: "Objeto de costos", detail: "Cualquier cosa para la que se desea una medición separada de costos." },
          { title: "Costos directos", detail: "Se relacionan con el objeto de costos y se les hace seguimiento de forma económicamente factible." },
          { title: "Costos indirectos", detail: "Se relacionan con el objeto de costos pero se asignan mediante un método de asignación de costos." },
        ],
      },
      {
        type: "carousel",
        label: "Usos modernos de la información de costos",
        items: [
          { title: "Diseño de productos rentables", body: "Diseñar productos y servicios rentables que satisfagan al cliente." },
          { title: "Mejora continua", body: "Detectar dónde hacer mejoras continuas o reingeniería en calidad, eficiencia o rapidez." },
          { title: "Decisiones de inversión", body: "Guiar decisiones de inversión y de mezcla de productos." },
          { title: "Elección de proveedores", body: "Elegir entre proveedores alternativos." },
          { title: "Negociación con clientes", body: "Negociar precio, calidad, entrega y servicio con los clientes." },
          { title: "Procesos de distribución", body: "Estructurar procesos de distribución y servicio eficientes para el mercado objetivo." },
        ],
      },
    ],
  },
  resultado: {
    texto: "Hoy la información de costos se usa para diseñar productos rentables, mejorar procesos, guiar decisiones de inversión, elegir proveedores, negociar con clientes y estructurar la distribución hacia los segmentos objetivo.",
  },
  actividad: {
    titulo: "Clasificación por fases y por objeto de costos",
    texto: "Arrastra cada característica a la fase que le corresponde y luego clasifica partidas como costo directo o indirecto.",
    widget: [
      {
        type: "dragClassify",
        label: "Clasifica por fase del sistema de costos",
        buckets: [
          { key: "f0", label: "Fase 0" },
          { key: "f1", label: "Fase I" },
          { key: "f2", label: "Fase II" },
          { key: "f3", label: "Fase III" },
          { key: "f4", label: "Fase IV" },
        ],
        items: [
          { key: "f0", label: "Solo inventarios periódicos, sin datos de costos." },
          { key: "f1", label: "Sistemas inconsistentes con muchos errores." },
          { key: "f2", label: "Satisface principios contables; costos por producto aún inexactos." },
          { key: "f3", label: "Varios sistemas ABC autónomos conviven con vínculos informales." },
          { key: "f4", label: "Sistemas y bases de datos completamente integrados." },
        ],
      },
      {
        type: "dragClassify",
        label: "Clasifica frente al objeto de costos \"unidad producida\"",
        buckets: [
          { key: "dir", label: "Costo directo" },
          { key: "ind", label: "Costo indirecto" },
        ],
        items: [
          { key: "dir", label: "Materiales directos de la unidad." },
          { key: "dir", label: "Mano de obra directa." },
          { key: "ind", label: "Arrendamiento de la planta." },
          { key: "ind", label: "Supervisión general de fábrica." },
          { key: "dir", label: "Servicios contratados específicos de la unidad." },
        ],
      },
    ],
  },
  objetivos: [
    "Describiste las cuatro fases de evolución de un sistema de costos.",
    "Diferenciaste las funciones de los costos para la contabilidad financiera y para la administrativa.",
    "Definiste qué es un objeto de costos.",
    "Distinguiste los costos directos de los costos indirectos frente a un objeto de costos.",
    "Relacionaste el método de asignación de costos con los costos indirectos.",
    "Identificaste los usos modernos de la información de costos en la toma de decisiones.",
  ],
};

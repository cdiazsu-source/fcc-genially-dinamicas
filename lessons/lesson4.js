window.LESSON = {
  id: 4,
  code: "Pestaña 5 — Lección 4",
  title: "Marco teórico de los costos: costo, gasto y clasificación de las empresas",
  portadaMsg: "Aprenderás a distinguir un costo de un gasto —una de las decisiones más importantes que toma un contador— y a clasificar las empresas según su actividad.",
  objetivoPrincipal: "Distinguir los conceptos de costo y gasto y su clasificación según el tipo de empresa.",
  introTexto: "Toda la contabilidad de costos descansa sobre la distinción entre costo y gasto. Verás el marco teórico de los costos, qué es gasto y qué es costo, el impacto de costo y gasto en el estado de resultados, y la clasificación de las empresas según su actividad.",
  indice: [
    { label: "1. Contextualización", target: "sec-context" },
    { label: "2. Costo vs. gasto", target: "sec-base" },
    { label: "3. Decreto 2649 de 1993", target: "sec-expansion" },
    { label: "4. Estado de resultados y tipos de empresa", target: "sec-aplicada" },
  ],
  contextualizacion: {
    texto: "Un contador debe decidir si un desembolso se convierte en inventario (costo) o si afecta de inmediato el resultado del periodo (gasto). Esa sola decisión cambia la utilidad que la empresa reporta a sus accionistas.",
  },
  base: {
    titulo: "Costo y gasto",
    texto: "El marco teórico de los costos responde cuatro preguntas: qué es gasto y costo, cómo se clasifican las empresas, cuáles son los elementos del costo, y cómo se clasifican los costos. Un activo es un costo no expirado que puede dar beneficios futuros; un gasto es un costo que ya produjo un beneficio y ya expiró.",
    widget: {
      type: "flow",
      steps: [
        { title: "Desembolso", detail: "Un negocio incurre en costos con el propósito de obtener ingresos." },
        { title: "¿Da beneficio futuro?", detail: "Pregunta clave para decidir el tratamiento contable." },
        { title: "Sí → Activo / Costo", detail: "Costo no expirado: valores incorporados a activos reales, producidos o adquiridos a terceros." },
        { title: "No → Gasto", detail: "Equivalente monetario de activos cuyo valor expiró o se consumió en el ejercicio." },
      ],
    },
  },
  expansion: {
    titulo: "Definición normativa (Decreto 2649 de 1993)",
    texto: "El Decreto 2649 de 1993 formaliza la distinción entre costo y gasto.",
    widget: {
      type: "flip",
      cols: 2,
      items: [
        { front: "Art. 39 — Costo", back: "Erogaciones y cargos asociados clara y directamente con la adquisición o producción de bienes, o con la prestación de servicios, de los cuales un ente económico obtuvo sus ingresos." },
        { front: "Art. 40 — Gasto", back: "Flujo de salida de recursos (disminución del activo o incremento del pasivo) que genera disminución del patrimonio, incurrido en administración, comercialización, investigación y financiación, y que no proviene de retiros de capital o utilidades." },
      ],
    },
  },
  aplicada: {
    titulo: "Impacto en el estado de resultados y tipos de empresa",
    texto: "Todo desembolso sigue una de tres rutas hacia el estado de resultados. El tipo de empresa también determina cómo se calculan sus costos.",
    widget: [
      {
        type: "flow",
        label: "Tres rutas de un desembolso",
        steps: [
          { title: "Inventariable / del producto", detail: "Se convierte en costo del producto y, al venderse, en costo de ventas." },
          { title: "Activo fijo", detail: "Genera depreciación/amortización: costo del producto (ej. maquinaria de planta) o gasto del periodo (ej. edificio administrativo), según el uso." },
          { title: "Del periodo", detail: "Se convierte directamente en gasto del periodo y, de ahí, en gastos de operación." },
        ],
      },
      {
        type: "flip",
        label: "Clasificación de las empresas según su actividad",
        cols: 3,
        items: [
          { front: "Comercial", back: "No transforma materiales; su costo principal es el de la mercancía vendida." },
          { front: "Industrial", back: "Transforma materiales en productos; calcula un costo de producción propiamente dicho." },
          { front: "De servicios", back: "El costo se centra en el personal y los recursos usados para prestar el servicio." },
          { front: "Financiera", back: "Su actividad gira en torno a la intermediación de recursos financieros." },
          { front: "Extractiva", back: "Obtiene recursos naturales como materia prima de su actividad económica." },
          { front: "Tecnológica", back: "El costo se asocia con desarrollo, licenciamiento o prestación de servicios digitales." },
        ],
      },
    ],
  },
  resultado: {
    texto: "El tipo de empresa determina cómo se calculan sus costos: una comercial no transforma materiales, mientras que una industrial sí, y por eso calcula un costo de producción propiamente dicho.",
  },
  actividad: {
    titulo: "Clasificación de erogaciones y de empresas",
    texto: "Clasifica cada erogación como costo del producto o gasto del periodo, y clasifica un grupo de empresas según su actividad económica.",
    widget: [
      {
        type: "dragClassify",
        label: "Costo del producto o gasto del periodo",
        buckets: [
          { key: "costo", label: "Costo del producto" },
          { key: "gasto", label: "Gasto del periodo" },
        ],
        items: [
          { key: "costo", label: "Compra de materia prima." },
          { key: "gasto", label: "Salario del vendedor." },
          { key: "costo", label: "Depreciación de la maquinaria de planta." },
          { key: "gasto", label: "Arriendo de la oficina administrativa." },
          { key: "costo", label: "Mano de obra directa de fábrica." },
          { key: "gasto", label: "Publicidad y mercadeo." },
        ],
      },
      {
        type: "quiz",
        label: "Clasifica empresas según su actividad",
        questions: [
          { q: "Una fábrica de muebles que transforma madera en productos terminados es una empresa:", options: ["Comercial", "Industrial", "De servicios"], correct: 1 },
          { q: "Un supermercado que revende mercancía sin transformarla es una empresa:", options: ["Comercial", "Extractiva", "Tecnológica"], correct: 0 },
          { q: "Una firma de consultoría cuyo costo principal es el personal es una empresa:", options: ["Industrial", "De servicios", "Financiera"], correct: 1 },
          { q: "Una compañía minera que extrae carbón es una empresa:", options: ["Extractiva", "Comercial", "Tecnológica"], correct: 0 },
        ],
      },
    ],
  },
  objetivos: [
    "Diferenciaste el concepto de costo del concepto de gasto.",
    "Distinguiste entre costos del producto y costos del periodo.",
    "Aplicaste la definición del Decreto 2649 de 1993 sobre costo y gasto.",
    "Explicaste el impacto de un costo y de un gasto en el estado de resultados.",
    "Relacionaste la depreciación con su doble posibilidad de tratamiento contable.",
    "Clasificaste una empresa según su actividad económica.",
  ],
};

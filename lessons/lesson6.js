window.LESSON = {
  id: 6,
  code: "Pestaña 7 — Lección 6",
  title: "Clasificación de los costos y elementos del costo",
  portadaMsg: "Un mismo costo se puede mirar de varias formas. Aprenderás los criterios para clasificar los costos y los elementos que los componen.",
  objetivoPrincipal: "Clasificar los costos según los distintos criterios contables y organizar los elementos del costo.",
  introTexto: "Ya conoces qué es un costo y cómo evolucionaron los sistemas de costos; ahora es momento de organizarlos. Verás la clasificación de los costos según distintos criterios, la clasificación funcional, los factores de producción y los elementos del costo tradicionales y según el Decreto 2650 de 1993.",
  indice: [
    { label: "1. Contextualización", target: "sec-context" },
    { label: "2. Criterios de clasificación", target: "sec-base" },
    { label: "3. Clasificación funcional", target: "sec-expansion" },
    { label: "4. Elementos del costo", target: "sec-aplicada" },
  ],
  contextualizacion: {
    texto: "El mismo dato de costo responde preguntas distintas según el criterio con que se mire: ¿varía con la producción?, ¿en qué momento se determinó?, ¿bajo qué sistema de costeo se registró? Cada pregunta exige una \"lente\" de clasificación distinta.",
  },
  base: {
    titulo: "Cuatro criterios de clasificación",
    texto: "Toca cada criterio para ver sus categorías.",
    widget: {
      type: "accordion",
      items: [
        { title: "Según su comportamiento", body: "Fijos, variables, semifijos y semivariables." },
        { title: "Según el tipo de producción o servicio", body: "Discreto (por órdenes) o continuo (por serie)." },
        { title: "Según el tiempo en que se determina", body: "Históricos o reales, y predeterminados (estimados o estándar)." },
        { title: "Según el sistema de costeo", body: "Total o por absorción, y directo o variable. También, según la base: costeo por volumen (tradicional) o costeo basado en actividades (ABC)." },
      ],
    },
  },
  expansion: {
    titulo: "Clasificación funcional",
    texto: "Sigue la estructura gerencial de la empresa.",
    widget: {
      type: "flow",
      steps: [
        { title: "Gerencia de Producción", detail: "Ajustada por inventarios, genera el costo de ventas." },
        { title: "Gerencia de Ventas", detail: "Genera los gastos de ventas." },
        { title: "Gerencia Administrativa", detail: "Genera los gastos de administración." },
        { title: "Gerencia Financiera", detail: "Genera los gastos no operacionales." },
      ],
    },
  },
  aplicada: {
    titulo: "Factores de producción y elementos del costo",
    texto: "Los factores clásicos de producción —tierra, trabajo y capital— se traducen en los elementos del costo: materiales, mano de obra y costos indirectos. El Decreto 2650 de 1993 agrega un cuarto elemento: servicios contratados.",
    widget: {
      type: "flip",
      cols: 4,
      items: [
        { front: "Materiales", back: "Elemento del costo asociado al factor de producción \"Tierra\" (recursos y materias primas)." },
        { front: "Mano de obra", back: "Elemento del costo asociado al factor de producción \"Trabajo\"." },
        { front: "Costos indirectos de producción", back: "Fijos o variables; asociados al factor \"Capital\" (equipos, instalaciones)." },
        { front: "Servicios contratados", back: "Cuarto elemento del costo agregado por el Decreto 2650 de 1993." },
      ],
    },
  },
  resultado: {
    texto: "Este conjunto de criterios es la caja de herramientas que un contador de costos usa a diario: para presupuestar costos fijos y variables, elegir entre costeo por absorción o variable, y estructurar un plan de cuentas conforme al Decreto 2650.",
  },
  actividad: {
    titulo: "Clasificación múltiple y emparejamiento",
    texto: "Clasifica costos de ejemplo según tres criterios simultáneos y luego empareja cada elemento del costo con su factor de producción.",
    widget: [
      {
        type: "dragClassify",
        label: "Clasifica según su comportamiento",
        buckets: [
          { key: "fijo", label: "Fijo" },
          { key: "variable", label: "Variable" },
        ],
        items: [
          { key: "fijo", label: "Arrendamiento mensual de la planta." },
          { key: "variable", label: "Materia prima consumida por unidad producida." },
          { key: "fijo", label: "Salario del jefe de planta." },
          { key: "variable", label: "Comisión por unidad vendida." },
        ],
      },
      {
        type: "dragClassify",
        label: "Clasifica según el tiempo de determinación",
        buckets: [
          { key: "hist", label: "Histórico / real" },
          { key: "pred", label: "Predeterminado (estimado o estándar)" },
        ],
        items: [
          { key: "hist", label: "Costo registrado después de terminada la producción." },
          { key: "pred", label: "Costo estándar calculado antes de producir." },
        ],
      },
      {
        type: "dragMatch",
        label: "Empareja elemento del costo con factor de producción",
        pairs: [
          { item: "Materiales", target: "Tierra" },
          { item: "Mano de obra", target: "Trabajo" },
          { item: "Costos indirectos de producción", target: "Capital" },
          { item: "Servicios contratados", target: "Cuarto elemento (Decreto 2650/93)" },
        ],
      },
    ],
  },
  objetivos: [
    "Clasificaste los costos según su comportamiento, tipo de producción, tiempo de determinación y sistema de costeo.",
    "Diferenciaste el costeo total o por absorción del costeo directo o variable.",
    "Relacionaste la clasificación funcional de los costos con la estructura gerencial de una empresa.",
    "Asociaste los factores de producción (tierra, trabajo, capital) con los elementos del costo.",
    "Identificaste los elementos tradicionales del costo y los del Decreto 2650 de 1993.",
    "Reconociste los servicios contratados como el cuarto elemento del costo según la normatividad colombiana.",
  ],
};

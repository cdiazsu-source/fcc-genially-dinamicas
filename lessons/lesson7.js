window.LESSON = {
  id: 7,
  code: "Pestaña 8 — Lección 7",
  title: "Costo de producción: materiales, transformación y control",
  portadaMsg: "Aprende a calcular exactamente cuánto cuesta producir un bien o prestar un servicio, y qué se necesita para controlar correctamente los materiales.",
  objetivoPrincipal: "Determinar los componentes del costo de producción y aplicar los principios de control de materiales.",
  introTexto: "Una fábrica necesita saber con precisión cuánto le cuesta producir cada unidad. Verás la composición del costo de producción —costo primo y costo de conversión—, los materiales y su costo de adquisición, el costo de transformación, y el control de materiales e inventarios físicos.",
  indice: [
    { label: "1. Contextualización", target: "sec-context" },
    { label: "2. Costo primo y de conversión", target: "sec-base" },
    { label: "3. Materiales y transformación", target: "sec-expansion" },
    { label: "4. Control de materiales", target: "sec-aplicada" },
  ],
  contextualizacion: {
    texto: "Una fábrica no solo suma lo que gastó en materia prima: también debe sumar la mano de obra, los servicios contratados y los costos indirectos que hicieron posible transformar esa materia prima en un producto terminado. Esa suma total es el costo de producción.",
  },
  base: {
    titulo: "Costo primo y costo de conversión",
    texto: "El costo de producción es la suma de cuatro elementos: materiales, mano de obra, servicios contratados y costos indirectos. Dentro de esa suma se distinguen dos combinaciones especiales.",
    widget: {
      type: "flip",
      cols: 2,
      items: [
        { front: "Costo primo", back: "Materiales + Mano de obra. Lo que cuesta, en su forma más básica, el material y quien lo trabaja." },
        { front: "Costo de conversión (transformación)", back: "Mano de obra + Servicios contratados + Costos indirectos. Todo lo necesario para convertir el material en producto terminado, sin incluir el material mismo." },
      ],
    },
  },
  expansion: {
    titulo: "Materiales y transformación",
    texto: "Dos fórmulas clave del costo de producción.",
    widget: {
      type: "accordion",
      items: [
        { title: "Costo de adquisición de los materiales", body: "Precio de compra + aranceles de importación y otros impuestos no recuperables + transporte + almacenamiento + otros costos directamente atribuibles − descuentos comerciales y rebajas." },
        { title: "Costo de transformación", body: "Mano de obra directa + parte sistemática de los costos indirectos (fijos o variables) incurridos para transformar la materia prima en productos terminados." },
        { title: "Costos indirectos fijos", body: "Permanecen relativamente constantes con independencia del volumen: amortización y mantenimiento de edificios y equipos, gestión y administración de la planta." },
        { title: "Costos indirectos variables", body: "Varían de forma directa o casi directa con el volumen de producción: materiales y mano de obra indirecta." },
      ],
    },
  },
  aplicada: {
    titulo: "Control de materiales e inventario físico",
    texto: "Un control adecuado exige cumplir objetivos de control interno. Simula además una comparación de kárdex contra inventario físico.",
    widget: [
      {
        type: "accordion",
        label: "Objetivos de control interno de materiales",
        items: [
          { title: "Controles de autorización", body: "Relacionados con la trazabilidad y la oportunidad." },
          { title: "Procesamiento y clasificación", body: "Registro correcto de las operaciones de materiales." },
          { title: "Verificación", body: "Mediante el inventario físico." },
          { title: "Cierre del ejercicio", body: "Permanente (rotativo) u otro tipo." },
          { title: "Evaluación", body: "Revisión periódica del desempeño del control." },
          { title: "Salvaguarda física", body: "Protección física de los materiales almacenados." },
        ],
      },
      {
        type: "stepperCalc",
        label: "Simulación: kárdex vs. inventario físico",
        fields: [
          { key: "kardex", label: "Cantidad según kárdex" },
          { key: "fisico", label: "Cantidad según inventario físico" },
        ],
        formula: (v) => {
          const diff = (v.fisico || 0) - (v.kardex || 0);
          const txt = diff === 0
            ? "Sin diferencias: el kárdex coincide con el inventario físico."
            : `Diferencia detectada: ${diff > 0 ? "sobrante" : "faltante"} de ${Math.abs(diff)} unidades.`;
          return { html: `<strong>Diferencia:</strong> ${diff} unidades. ${txt}`, ok: diff === 0 };
        },
      },
    ],
  },
  resultado: {
    texto: "Un control riguroso de los materiales protege la exactitud del costo de producción que acabas de calcular, y es una responsabilidad central del contador de costos, con impacto directo en la valoración de inventarios y en los estados financieros.",
  },
  actividad: {
    titulo: "Calculadora de costo de producción",
    texto: "Ingresa los cuatro elementos del costo de un caso genérico y observa cómo se construyen automáticamente el costo primo, el costo de conversión y el costo total. Luego empareja cada situación con su objetivo de control interno.",
    widget: [
      {
        type: "stepperCalc",
        label: "Calculadora guiada",
        fields: [
          { key: "materiales", label: "Materiales" },
          { key: "manoObra", label: "Mano de obra" },
          { key: "servicios", label: "Servicios contratados" },
          { key: "indirectos", label: "Costos indirectos" },
        ],
        formula: (v) => {
          const primo = (v.materiales || 0) + (v.manoObra || 0);
          const conversion = (v.manoObra || 0) + (v.servicios || 0) + (v.indirectos || 0);
          const total = (v.materiales || 0) + (v.manoObra || 0) + (v.servicios || 0) + (v.indirectos || 0);
          return {
            html: `<strong>Costo primo:</strong> ${primo.toLocaleString("es-CO")} · <strong>Costo de conversión:</strong> ${conversion.toLocaleString("es-CO")} · <strong>Costo de producción total:</strong> ${total.toLocaleString("es-CO")}`,
            ok: total > 0,
          };
        },
      },
      {
        type: "dragMatch",
        label: "Empareja situación con objetivo de control interno",
        pairs: [
          { item: "Se cuentan físicamente los materiales del almacén.", target: "Verificación" },
          { item: "Solo personal autorizado puede aprobar salidas de bodega.", target: "Controles de autorización" },
          { item: "Cada movimiento se registra en la cuenta correcta.", target: "Procesamiento y clasificación" },
          { item: "El almacén permanece bajo llave y con acceso restringido.", target: "Salvaguarda física" },
        ],
      },
    ],
  },
  objetivos: [
    "Calculaste el costo de producción a partir de sus cuatro elementos.",
    "Diferenciaste el costo primo del costo de conversión o transformación.",
    "Identificaste los componentes del costo de adquisición de los materiales.",
    "Distinguiste entre costos indirectos fijos y variables dentro del costo de transformación.",
    "Reconociste los objetivos de control interno aplicables a los materiales.",
    "Aplicaste el procedimiento de un inventario físico de materiales.",
  ],
};

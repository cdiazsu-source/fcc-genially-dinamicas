window.LESSON = {
  id: 8,
  code: "Pestaña 9 — Lección 8",
  title: "Normativa contable, inventarios y aplicación práctica",
  portadaMsg: "Cierra el módulo conociendo la normativa contable relacionada con los costos y aplicando todo lo aprendido en un ejercicio completo de estado de resultados.",
  objetivoPrincipal: "Relacionar la normativa contable vigente con el registro de inventarios y aplicar los conceptos del curso en un ejercicio de estado de resultados.",
  introTexto: "En esta última lección, todos los conceptos anteriores confluyen en la elaboración de la información financiera bajo la normativa contable vigente. Verás las normas NIC 2, NIIF 15 y NIC 23, los aspectos del Decreto 2649 y 2650 de 1993, los inventarios y otras cuentas de costos, y un ejercicio aplicado de estado de resultados.",
  indice: [
    { label: "1. Contextualización", target: "sec-context" },
    { label: "2. Normas NIC/NIIF y decretos", target: "sec-base" },
    { label: "3. Inventarios y cuentas", target: "sec-expansion" },
    { label: "4. Caso Corporación Piedemont", target: "sec-aplicada" },
  ],
  contextualizacion: {
    texto: "Todo lo que has aprendido sobre subsistemas, costo y gasto, elementos del costo y control de materiales converge cuando hay que preparar la información financiera de una empresa bajo normas contables específicas.",
  },
  base: {
    titulo: "Normas contables relacionadas con costos",
    texto: "Tres normas son especialmente relevantes, junto con los Decretos 2649 y 2650 de 1993.",
    widget: {
      type: "flip",
      cols: 3,
      items: [
        { front: "NIC 2", back: "Existencias: reconocimiento y medición de los inventarios." },
        { front: "NIIF 15", back: "Ingresos de actividades ordinarias procedentes de contratos con clientes." },
        { front: "NIC 23", back: "Costos por préstamos: distingue entre bienes aptos y no aptos para capitalizar costos financieros." },
      ],
    },
  },
  expansion: {
    titulo: "Inventarios y otras cuentas relacionadas con costos",
    texto: "Los inventarios de una empresa industrial y la cuenta de productos en proceso.",
    widget: {
      type: "accordion",
      items: [
        { title: "Tipos de inventario en una empresa industrial", body: "Materias primas, productos en proceso, productos terminados, mercancías no fabricadas por la empresa, materiales/repuestos/accesorios, envases y empaques, e inventarios en tránsito." },
        { title: "Productos en proceso", body: "Agrupa materiales, mano de obra, costos indirectos (variables y fijos) y servicios contratados ya incorporados a la producción, pero aún sin terminar." },
        { title: "Otras cuentas relacionadas con costos", body: "Gastos de administración, gastos de ventas, gastos de distribución y costo de ventas." },
        { title: "Cuentas del Decreto 2649 y 2650 de 1993", body: "Inventarios, costo de producción, materiales, mano de obra, costos indirectos, servicios contratados, costo de ventas, gastos de administración, gastos de ventas y gastos de distribución." },
      ],
    },
  },
  aplicada: {
    titulo: "Caso: Corporación Piedemont",
    texto: "Ejercicio integrador (Horngren, Datar y Foster, ejercicio 2-33). Datos en miles: ingresos de operación 720.000; materiales directos: inventario inicial 65.000, compras 128.000, inventario final 34.000; mano de obra directa 106.000; costos indirectos de fabricación (mano de obra indirecta 48.000, materiales indirectos 14.000, seguros de planta 2.000, depreciación edificio y equipo 21.000, servicios generales 12.000, reparaciones y mantenimiento 8.000, arrendamiento de equipo 32.000); productos en proceso: inventario inicial 83.000, final 72.000; productos terminados: inventario inicial 123.000, final 102.000; costos de marketing/distribución/servicio al cliente 62.000; costos generales y administrativos 34.000.",
    widget: {
      type: "accordion",
      items: [
        { title: "Ver todos los datos de la Corporación Piedemont", body: "Ingresos de operación: 720.000 · Inventario inicial/final materiales directos: 65.000 / 34.000 · Compras de materiales directos: 128.000 · Mano de obra directa: 106.000 · Mano de obra indirecta: 48.000 · Materiales indirectos: 14.000 · Seguros de planta: 2.000 · Depreciación edificio y equipo de planta: 21.000 · Servicios generales de planta: 12.000 · Reparaciones y mantenimiento de planta: 8.000 · Arrendamiento de equipo de planta: 32.000 · Inventario inicial/final productos en proceso: 83.000 / 72.000 · Inventario inicial/final productos terminados: 123.000 / 102.000 · Costos de marketing, distribución y servicio al cliente: 62.000 · Costos generales y administrativos: 34.000. (Cifras en miles)." },
      ],
    },
  },
  resultado: {
    texto: "Resolver este ejercicio es, en esencia, el trabajo diario de un contador de gestión: convertir datos dispersos de costos en un estado de resultados claro y confiable. Con esto cierras los fundamentos de contabilidad de costos y de gestión.",
  },
  actividad: {
    titulo: "Ejercicio numérico aplicado: estado de resultados",
    texto: "Completa paso a paso el cálculo del costo de los materiales directos usados, el costo de producción, el costo de los productos terminados, el costo de ventas y la utilidad operacional. El sistema valida cada paso contra la clave de verificación (cifras en miles, a confirmar por el docente contra la edición citada de Horngren).",
    widget: {
      type: "stepExercise",
      steps: [
        {
          title: "1. Materiales directos usados",
          help: "Inventario inicial de materiales (65.000) + Compras (128.000) − Inventario final de materiales (34.000).",
          inputLabel: "Materiales directos usados (miles)",
          answer: 159000,
        },
        {
          title: "2. Costos indirectos de fabricación",
          help: "Suma de mano de obra indirecta, materiales indirectos, seguros, depreciación, servicios generales, reparaciones y arrendamiento de planta.",
          inputLabel: "Costos indirectos de fabricación (miles)",
          answer: 137000,
        },
        {
          title: "3. Costo de producción del periodo",
          help: "Materiales directos usados + Mano de obra directa (106.000) + Costos indirectos de fabricación.",
          inputLabel: "Costo de producción del periodo (miles)",
          answer: 402000,
        },
        {
          title: "4. Costo de productos terminados",
          help: "Inventario inicial de productos en proceso (83.000) + Costo de producción del periodo − Inventario final de productos en proceso (72.000).",
          inputLabel: "Costo de productos terminados (miles)",
          answer: 413000,
        },
        {
          title: "5. Costo de ventas",
          help: "Inventario inicial de productos terminados (123.000) + Costo de productos terminados − Inventario final de productos terminados (102.000).",
          inputLabel: "Costo de ventas (miles)",
          answer: 434000,
        },
        {
          title: "6. Utilidad operacional",
          help: "Ingresos de operación (720.000) − Costo de ventas − Costos de marketing/distribución/servicio (62.000) − Costos generales y administrativos (34.000).",
          inputLabel: "Utilidad operacional (miles)",
          answer: 190000,
        },
      ],
    },
  },
  objetivos: [
    "Relacionaste la NIC 2, la NIIF 15 y la NIC 23 con el registro contable de los costos.",
    "Identificaste las cuentas contables asociadas a costos según el Decreto 2649 y 2650 de 1993.",
    "Clasificaste los distintos tipos de inventario de una empresa industrial.",
    "Reconociste las cuentas de gastos de administración, ventas y distribución.",
    "Calculaste el costo de producción, el costo de ventas y el resultado operacional de un caso aplicado.",
    "Integraste los conceptos del curso en la elaboración de un estado de resultados.",
  ],
};

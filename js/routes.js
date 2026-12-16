// ============================================================
// RUTA después del resultado: qué opciones tiene el estudiante según su nivel.
// Aquí están TODOS los precios y textos de la ruta (ya no se muestran fechas). Para cambiarlos edita solo este archivo.
// ============================================================

import { infoEmailFor, DEFAULT_INFO_EMAIL } from "./institutions.js";

export const ROUTE_STEPS = [
  { id: "formacion", name: "Formación previa", sub: "Curso intensivo" },
  { id: "preparacion", name: "Preparación", sub: "Curso preparatorio" },
  { id: "certificacion", name: "Certificación", sub: "Examen" }
];

// Qué se recomienda según el nivel obtenido (en orden de importancia)
//   recommended: tarjetas que se muestran abiertas · others: tarjetas que quedan en "Ver otras opciones"
export const ROUTE_BY_LEVEL = {
  B2: {
    headline: "Tu nivel ya está listo para certificarse",
    text: "Lo recomendado es ir directo al examen de certificación, que certifica el nivel que obtuviste.",
    recommended: ["certificacion"], others: ["preparacion", "formacion"], entry: "certificacion"
  },
  B1: {
    headline: "Estás muy cerca de certificarte",
    text: "Puedes presentar el examen de certificación, o prepararte antes con el curso preparatorio para llegar más seguro.",
    recommended: ["certificacion", "preparacion"], others: ["formacion"], entry: ["preparacion", "certificacion"]
  },
  A2: {
    headline: "Te recomendamos fortalecer tu inglés primero",
    text: "Lo recomendado es el curso intensivo, empezando en el curso A2 (resaltado abajo). Después podrás prepararte y certificarte.",
    recommended: ["formacion"], others: ["preparacion", "certificacion"], entry: "formacion"
  },
  A1: {
    headline: "Te recomendamos fortalecer tu inglés primero",
    text: "Lo recomendado es el curso intensivo, empezando en el curso A1 (resaltado abajo). Después podrás prepararte y certificarte.",
    recommended: ["formacion"], others: ["preparacion", "certificacion"], entry: "formacion"
  }
};

// Instituciones distintas de EAM: el examen se llama "suficiencia" (no "certificación").
export const isEam = (slug) => slug === "eam";
export const ROUTE_STEPS_SUF = ROUTE_STEPS.map(st => st.id === "certificacion" ? { ...st, name: "Suficiencia" } : st);
export const ROUTE_BY_LEVEL_SUF = {
  B2: { ...ROUTE_BY_LEVEL.B2,
    headline: "Tu nivel ya está listo para la suficiencia",
    text: "Lo recomendado es ir directo al examen de suficiencia, que valida el nivel que obtuviste." },
  B1: { ...ROUTE_BY_LEVEL.B1,
    headline: "Estás muy cerca de tu suficiencia",
    text: "Puedes presentar el examen de suficiencia, o prepararte antes con el curso preparatorio para llegar más seguro." },
  A2: { ...ROUTE_BY_LEVEL.A2,
    text: "Lo recomendado es el curso intensivo, empezando en el curso A2 (resaltado abajo). Después podrás prepararte y presentar la suficiencia." },
  A1: { ...ROUTE_BY_LEVEL.A1,
    text: "Lo recomendado es el curso intensivo, empezando en el curso A1 (resaltado abajo). Después podrás prepararte y presentar la suficiencia." }
};
export function routeCopy(slug) {
  return isEam(slug) ? { steps: ROUTE_STEPS, byLevel: ROUTE_BY_LEVEL } : { steps: ROUTE_STEPS_SUF, byLevel: ROUTE_BY_LEVEL_SUF };
}

// Curso intensivo donde EMPIEZA según el nivel en que lo ubica el examen (punto de partida: aún le falta lograr ese nivel).
export const START_COURSE = { A1: "A1", A2: "A2", B1: "B1.1", B2: "B2" };

// Vigencia de los valores que se muestran en la ruta (se ve debajo de los precios de cada opción).
export const PRICE_NOTE = "Valores 2026, vigentes hasta el 31 de diciembre.";

// Correo para dudas y facilidades de pago
export const CONTACT_EMAIL = DEFAULT_INFO_EMAIL;   // por institución: infoEmailFor(slug)

export const INTENSIVE_PRICES = [
  ["A1", "$958.725"], ["A2", "$958.725"], ["B1.1", "$861.600"], ["B1.2", "$1.045.125"], ["B2", "$1.045.125"]
];

export function routeCards(level, institutionSlug) {
  const eam = isEam(institutionSlug);
  const cards = {
    certificacion: {
      step: "Directo a certificarte",
      title: "Examen de certificación",
      what: "Prueba estandarizada con sello de acreditación internacional. Certifica el nivel que obtuviste.",
      facts: ["3 habilidades: Listening, Reading y Language Use", "Duración: 2 horas", "En línea, con supervisión remota (proctoring)"],
      price: [["Valor del examen", "$228.560"]]
    },
    preparacion: {
      step: "Preparación",
      title: "Curso preparatorio",
      what: "Te ayuda a conocer las características del examen y a responder mejor las preguntas, para aprovechar el tiempo del examen y mejorar tu desempeño. Incluye simulacro del examen.",
      facts: ["Duración: 4 semanas", "16 horas con acompañamiento docente (4 semanales)", "60 horas de trabajo autónomo"],
      price: [["Curso preparatorio", "$582.900"], ["Simulacro + valor de la prueba", "$228.560"], ["Total inversión", "$811.460"]]
    },
    formacion: {
      step: "Formación previa",
      title: "Curso intensivo a distancia",
      what: "Cursos por niveles (A1, A2, B1.1, B1.2 y B2) para fortalecer tu inglés antes de prepararte y certificarte.",
      facts: ["12 semanas por nivel", "80 horas de trabajo autónomo", "32 horas de clases sincrónicas", "8 horas de actividades grupales"],
      priceTitle: "Valores con 20% de descuento para estudiantes",
      price: INTENSIVE_PRICES,
      highlightPrice: START_COURSE[level] || null,   // se resalta el curso donde empieza
      startNote: START_COURSE[level] ? `Te corresponde empezar en el curso ${START_COURSE[level]}` : "",
      payNote: `Pregunta por las facilidades de pago y créditos: ${infoEmailFor(institutionSlug)}`
    }
  };
  if (!eam) {
    // Resto de instituciones: "suficiencia" presencial.
    cards.certificacion = { ...cards.certificacion,
      step: "Directo a tu suficiencia",
      title: "Examen de suficiencia",
      what: "Prueba estandarizada con sello de acreditación internacional. Valida el nivel que obtuviste.",
      facts: ["3 habilidades: Listening, Reading y Language Use", "Duración: 2 horas", "Modalidad presencial"] };
    cards.formacion = { ...cards.formacion,
      what: "Cursos por niveles (A1, A2, B1.1, B1.2 y B2) para fortalecer tu inglés antes de prepararte y presentar la suficiencia." };
  }
  return cards;
}

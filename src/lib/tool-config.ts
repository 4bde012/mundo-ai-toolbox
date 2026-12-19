export const tones = [
  "Cercano",
  "Profesional",
  "Divertido",
  "Inspirador",
  "Educativo",
] as const;

export const toolConfigs = {
  prompts: {
    name: "Prompt Lab",
    shortName: "Generador de prompts",
    role: "un especialista en comunicación, estrategia y creación de prompts",
    goals: [
      "Crear contenido",
      "Planificar un proyecto",
      "Resolver un problema",
      "Aprender un tema",
      "Mejorar una idea",
    ],
    placeholder: "Ej. Quiero lanzar mi marca de café sostenible y necesito explicar qué la hace diferente…",
    audienceLabel: "¿Para quién es? (opcional)",
    audiencePlaceholder: "Ej. Personas que quieren consumir mejor",
    instructions: [
      "Analiza el contexto y detecta el objetivo principal antes de proponer soluciones.",
      "Desarrolla la respuesta por pasos, priorizando lo más útil y accionable.",
      "Incluye ejemplos concretos y evita afirmaciones genéricas.",
      "Señala cualquier suposición importante que deba validarse.",
    ],
    deliverable: "Una respuesta estructurada con encabezados, pasos numerados y un siguiente paso concreto.",
  },
  social: {
    name: "Social Spark",
    shortName: "Ideas para redes",
    role: "un estratega y guionista de contenido para TikTok e Instagram",
    goals: [
      "Crear un reel",
      "Idea para un carrusel",
      "Guion para TikTok",
      "Calendario de contenido",
      "Hooks para mi nicho",
    ],
    placeholder: "Ej. Tengo una tienda de plantas y quiero publicar 3 veces por semana sin repetir ideas…",
    audienceLabel: "¿A qué audiencia quieres llegar?",
    audiencePlaceholder: "Ej. Principiantes con plantas de interior",
    instructions: [
      "Propón ideas con un hook claro para los primeros tres segundos.",
      "Adapta el ritmo y el formato al consumo en video corto o carruseles.",
      "Incluye una llamada a la acción natural, sin sonar promocional en exceso.",
      "Explica cómo reutilizar la idea en al menos un formato distinto.",
    ],
    deliverable: "Ideas listas para producir con hook, desarrollo, texto de apoyo, indicación visual y CTA.",
  },
  student: {
    name: "Study Mode",
    shortName: "Modo estudiante",
    role: "un profesor paciente que adapta las explicaciones al nivel del estudiante",
    goals: [
      "Resumir un tema",
      "Crear un plan de estudio",
      "Preparar un examen",
      "Explicar con ejemplos",
      "Crear preguntas de repaso",
    ],
    placeholder: "Ej. Tengo que entender la fotosíntesis para un examen y ahora mismo me cuesta relacionarla con la respiración…",
    audienceLabel: "Nivel o curso (opcional)",
    audiencePlaceholder: "Ej. 2.º de bachillerato, nivel principiante",
    instructions: [
      "Comprueba qué conceptos previos son necesarios y explica la idea principal con claridad.",
      "Utiliza analogías y ejemplos progresivos, sin infantilizar al estudiante.",
      "Incluye errores frecuentes y señales para saber si el concepto se ha entendido.",
      "Termina con preguntas de autoevaluación y deja las respuestas en una sección aparte.",
    ],
    deliverable: "Explicación por niveles, ejemplo resuelto, resumen de conceptos clave y preguntas de repaso.",
  },
  business: {
    name: "Founder Desk",
    shortName: "Asistente emprendedor",
    role: "un consultor de negocios práctico especializado en pequeños proyectos y emprendedores",
    goals: [
      "Definir mi cliente ideal",
      "Crear un plan de negocio",
      "Escribir un email de ventas",
      "Preparar un lanzamiento",
      "Analizar una estrategia",
    ],
    placeholder: "Ej. Vendo asesorías de organización para pequeños estudios y quiero conseguir mis primeros cinco clientes…",
    audienceLabel: "Tu cliente o negocio (opcional)",
    audiencePlaceholder: "Ej. Estudios creativos de 2–10 personas",
    instructions: [
      "Prioriza acciones de bajo coste y resultados medibles antes que tácticas complejas.",
      "Distingue claramente entre datos conocidos y suposiciones que necesitan validación.",
      "Considera objeciones, recursos limitados y posibles riesgos.",
      "Convierte la estrategia en tareas con responsable, plazo y criterio de éxito.",
    ],
    deliverable: "Diagnóstico breve, recomendación priorizada, plan de acción y métricas para revisar el resultado.",
  },
  design: {
    name: "Creative Canvas",
    shortName: "Ideas de diseño",
    role: "un director de arte senior con criterio editorial y sensibilidad por la identidad visual",
    goals: [
      "Crear un concepto visual",
      "Escribir un prompt de imagen",
      "Definir una identidad de marca",
      "Idear contenido visual",
      "Mejorar una composición",
    ],
    placeholder: "Ej. Quiero una identidad cálida y editorial para una ceramista que vende piezas hechas a mano…",
    audienceLabel: "Marca, proyecto o audiencia",
    audiencePlaceholder: "Ej. Marca de cerámica para un público consciente",
    instructions: [
      "Parte de un concepto visual con significado, no de una acumulación de tendencias.",
      "Define paleta, tipografía, composición, iluminación y texturas de forma coherente.",
      "Ofrece alternativas con enfoques realmente diferentes entre sí.",
      "Explica cómo aplicar la dirección a una pieza concreta y qué debe evitarse.",
    ],
    deliverable: "Dirección de arte con concepto, paleta HEX, recursos visuales, composición y aplicaciones concretas.",
  },
} as const;

export type ToolId = keyof typeof toolConfigs;

export function isToolId(value: string): value is ToolId {
  return value in toolConfigs;
}

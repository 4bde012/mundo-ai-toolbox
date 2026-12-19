import { asc } from "drizzle-orm";
import { db } from "@/db";
import { prompts } from "@/db/schema";
import type { PromptItem } from "@/lib/prompt-types";

const seedPrompts = [
  {
    slug: "hook-para-atrapar-en-tres-segundos",
    title: "Hook para atrapar en 3 segundos",
    description: "Convierte tu tema en una apertura breve, clara y difícil de ignorar para TikTok o Reels.",
    category: "Contenido",
    tags: ["TikTok", "Reels", "Hooks"],
    accent: "violet",
    uses: 128,
    featured: true,
    content: `ACTÚA COMO UN CREADOR DE CONTENIDO ESPECIALIZADO EN VIDEO CORTO.

CONTEXTO
Tema del video: [ESCRIBE TU TEMA]
Público: [A QUIÉN TE DIRIGES]
Plataforma: [TIKTOK / INSTAGRAM / YOUTUBE SHORTS]

TU MISIÓN
Crea 10 hooks de máximo 12 palabras. Deben despertar curiosidad sin recursar clickbait, prometer un beneficio concreto y sonar naturales al decirlos en voz alta.

INCLUYE
• 3 hooks que planteen un problema común.
• 3 que desafíen una creencia.
• 2 con una cifra o resultado concreto.
• 2 con una pregunta intrigante.

ENTREGA
Una tabla con: hook, emoción que busca generar y por qué funciona. Termina recomendando el mejor hook y una frase de transición para los primeros 5 segundos.`,
  },
  {
    slug: "guion-de-reel-que-si-se-guarda",
    title: "Guion de reel que sí se guarda",
    description: "Estructura un video útil de principio a fin, con hook, desarrollo y llamada a guardar.",
    category: "Contenido",
    tags: ["Guiones", "Instagram", "Video"],
    accent: "lime",
    uses: 96,
    featured: true,
    content: `ACTÚA COMO GUIONISTA DE CONTENIDO EDUCATIVO PARA INSTAGRAM.

DATOS
Tema: [TEMA]
Duración: [15 / 30 / 45 / 60 SEGUNDOS]
Audiencia: [DESCRIBE TU AUDIENCIA]
Objetivo: [ENSEÑAR / INSPIRAR / VENDER / GENERAR CONVERSACIÓN]

CREA UN GUION CON:
1. Hook (0–3 s): una frase directa y visual.
2. Desarrollo (3–45 s): tres ideas máximo, una por bloque.
3. Ejemplo práctico: una situación reconocible.
4. Cierre: un resumen memorable.
5. CTA: una invitación natural a guardar o comentar.

FORMATO
Escribe el texto literal que se dirá, una indicación visual entre corchetes y la duración de cada bloque. Evita introducciones largas y frases genéricas.`,
  },
  {
    slug: "calendario-de-siete-dias-sin-bloquearte",
    title: "Calendario de 7 días sin bloquearte",
    description: "Una semana de ideas conectadas entre sí para no tener que improvisar cada publicación.",
    category: "Contenido",
    tags: ["Calendario", "Estrategia", "Redes"],
    accent: "peach",
    uses: 74,
    featured: false,
    content: `ACTÚA COMO ESTRATEGA DE CONTENIDO.

MI MARCA O PERFIL
[NOMBRE Y DESCRIPCIÓN]

A QUIÉN AYUDO
[PÚBLICO]

TEMAS PRINCIPALES
[LISTA 2–4 TEMAS]

OBJETIVO DE LA SEMANA
[CONSEGUIR SEGUIDORES / VENDER / EDUCAR / GENERAR CONFIANZA]

DISEÑA UN CALENDARIO DE 7 DÍAS
Para cada día incluye: formato, idea, hook, mensaje central y CTA. Alterna contenido educativo, cercano y promocional. Conecta las publicaciones para que formen una pequeña historia, no piezas aisladas.

CIERRA CON
• Los 3 temas que mejor funcionan juntos.
• Una idea para reutilizar en otro formato.
• Una métrica concreta para revisar al final de la semana.`,
  },
  {
    slug: "explica-como-si-tuviera-doce-anos",
    title: "Explica cualquier tema como si tuviera 12 años",
    description: "Transforma un concepto difícil en una explicación simple, con ejemplos y analogías.",
    category: "Estudiantes",
    tags: ["Aprender", "Resúmenes", "Exámenes"],
    accent: "sky",
    uses: 142,
    featured: true,
    content: `ACTÚA COMO UN PROFESOR PACIENTE Y CLARO.

TEMA: [ESCRIBE EL TEMA]
NIVEL ACTUAL: [PRINCIPIANTE / INTERMEDIO / AVANZADO]
ASIGNATURA: [ASIGNATURA]

EXPLÍCAMELO EN 4 PASOS
1. La idea principal en una frase sencilla.
2. Una analogía cotidiana que ayude a entenderla.
3. Un ejemplo paso a paso.
4. Un error frecuente y cómo evitarlo.

Después hazme 3 preguntas para comprobar que lo entendí. No me des las respuestas todavía. Usa un tono cercano, sin infantilizar ni omitir los conceptos importantes. Si falta información, hazme una sola pregunta antes de empezar.`,
  },
  {
    slug: "plan-de-estudio-para-un-examen",
    title: "Plan de estudio para un examen",
    description: "Reparte los temas en sesiones realistas según tus días, tu nivel y tu tiempo disponible.",
    category: "Estudiantes",
    tags: ["Plan de estudio", "Organización"],
    accent: "yellow",
    uses: 117,
    featured: true,
    content: `ACTÚA COMO COACH ACADÉMICO.

EXAMEN: [ASIGNATURA Y FECHA]
DÍAS DISPONIBLES: [NÚMERO]
TIEMPO POR DÍA: [MINUTOS U HORAS]
TEMAS: [LISTA LOS TEMAS]
NIVEL ACTUAL: [DESCRIBE QUÉ DOMINAS Y QUÉ NO]

CREA UN PLAN REALISTA
• Reparte los temas priorizando los de mayor peso y dificultad.
• Incluye sesiones de repaso espaciado y simulacros.
• Reserva tiempo para descanso y posibles imprevistos.
• Indica un resultado observable para cada sesión.

ENTREGA
Una tabla por días con tema, actividad, duración y criterio de avance. Añade una rutina de 10 minutos para el día anterior al examen.`,
  },
  {
    slug: "resumen-con-preguntas-de-repaso",
    title: "Resumen con preguntas de repaso",
    description: "Convierte apuntes extensos en ideas clave, conceptos y preguntas para autoevaluarte.",
    category: "Estudiantes",
    tags: ["Apuntes", "Repaso", "Flashcards"],
    accent: "pink",
    uses: 89,
    featured: false,
    content: `ACTÚA COMO ASISTENTE DE ESTUDIO.

Pegaré mis apuntes al final. No inventes información que no aparezca en ellos.

APUNTES:
[PEGA AQUÍ EL TEXTO]

NECESITO
1. Un resumen de máximo 200 palabras.
2. Los 8 conceptos clave con una definición breve.
3. Una lista de relaciones entre conceptos.
4. 10 preguntas de autoevaluación ordenadas de fácil a difícil.
5. Las respuestas en una sección separada.

Señala cualquier parte confusa o incompleta de los apuntes. Utiliza encabezados claros y un lenguaje preciso.`,
  },
  {
    slug: "email-de-ventas-sin-sonar-robotico",
    title: "Email de ventas sin sonar robótico",
    description: "Escribe un correo cercano y persuasivo centrado en el problema real de tu cliente.",
    category: "Negocios",
    tags: ["Ventas", "Email", "Copywriting"],
    accent: "peach",
    uses: 105,
    featured: true,
    content: `ACTÚA COMO COPYWRITER DE VENTAS CON UN TONO HUMANO.

PRODUCTO O SERVICIO: [DESCRIBE]
CLIENTE IDEAL: [DESCRIBE]
PROBLEMA QUE RESUELVE: [DESCRIBE]
OFERTA O CTA: [ENLACE, DESCUENTO O LLAMADA]
TONO: [CERCANO / PROFESIONAL / DIVERTIDO]

ESCRIBE UN EMAIL DE MÁXIMO 180 PALABRAS
• Asunto: claro y específico, sin promesas exageradas.
• Apertura: reconoce una situación real del cliente.
• Desarrollo: conecta problema, beneficio y prueba.
• Cierre: una sola llamada a la acción de baja fricción.

Después ofrece 2 asuntos alternativos y explica qué mejoraría con un dato real del cliente. No uses urgencia falsa ni lenguaje grandilocuente.`,
  },
  {
    slug: "analiza-a-tu-cliente-ideal",
    title: "Analiza a tu cliente ideal",
    description: "Va más allá de la edad y el género para entender motivaciones, objeciones y lenguaje.",
    category: "Negocios",
    tags: ["Cliente ideal", "Estrategia", "Research"],
    accent: "violet",
    uses: 83,
    featured: false,
    content: `ACTÚA COMO ANALISTA DE CLIENTES Y ESTRATEGA DE NEGOCIO.

NEGOCIO: [QUÉ VENDES]
PRECIO APROXIMADO: [PRECIO]
CLIENTES ACTUALES: [LO QUE SEPAS DE ELLOS]

CREA UN PERFIL ACCIONABLE
• Situación y contexto de vida.
• Problema urgente que quiere resolver.
• Resultado que desea conseguir.
• Objeciones antes de comprar.
• Canales donde busca información.
• Palabras y frases que probablemente utiliza.

Distingue entre hechos que tengo y suposiciones que debo validar. Termina con 5 preguntas para entrevistar a clientes reales y 3 experimentos de bajo coste.`,
  },
  {
    slug: "plan-de-lanzamiento-en-catorce-dias",
    title: "Plan de lanzamiento en 14 días",
    description: "Organiza mensaje, contenido y acciones comerciales para lanzar sin improvisar.",
    category: "Negocios",
    tags: ["Lanzamiento", "Plan", "Marketing"],
    accent: "lime",
    uses: 67,
    featured: false,
    content: `ACTÚA COMO CONSULTOR DE LANZAMIENTOS PARA PEQUEÑOS NEGOCIOS.

QUÉ LANZO: [PRODUCTO / SERVICIO]
PARA QUIÉN: [CLIENTE]
FECHA: [FECHA]
RECURSOS: [TIEMPO, EQUIPO Y PRESUPUESTO]
CANALES: [EMAIL, REDES, WEB, OTROS]

DISEÑA UN PLAN DE 14 DÍAS
Divídelo en preparación, calentamiento, lanzamiento y seguimiento. Para cada día indica acción, responsable, entregable y métrica.

INCLUYE
• Un mensaje central reutilizable.
• 5 piezas de contenido.
• Una secuencia de 3 emails.
• Un plan para resolver objeciones.
• Una revisión final con decisiones basadas en datos.`,
  },
  {
    slug: "director-de-arte-para-tu-proxima-idea",
    title: "Director de arte para tu próxima idea",
    description: "Define una dirección visual coherente antes de abrir tu herramienta de diseño.",
    category: "Diseño",
    tags: ["Branding", "Dirección de arte", "Ideas"],
    accent: "pink",
    uses: 91,
    featured: true,
    content: `ACTÚA COMO DIRECTOR DE ARTE SENIOR.

MARCA O PROYECTO: [DESCRIBE]
PERSONALIDAD: [3 ADJETIVOS]
AUDIENCIA: [DESCRIBE]
PIEZA: [POST, WEB, PRESENTACIÓN, PACKAGING…]
REFERENCIAS: [ESTILOS QUE TE GUSTAN Y NO TE GUSTAN]

PROPÓN 3 DIRECCIONES VISUALES DIFERENTES
Para cada una define: concepto, paleta con códigos HEX, tipografías, composición, texturas, estilo de imagen y un elemento distintivo.

DESPUÉS
Recomienda la dirección más alineada con la personalidad de marca y explica cómo aplicarla en una pieza concreta. Evita tendencias que no aporten significado.`,
  },
  {
    slug: "prompt-de-imagen-con-direccion-visual",
    title: "Prompt de imagen con dirección visual",
    description: "Describe sujeto, escena, luz, lente y estilo para obtener imágenes más intencionadas.",
    category: "Diseño",
    tags: ["Imágenes", "IA", "Prompts"],
    accent: "sky",
    uses: 134,
    featured: false,
    content: `ACTÚA COMO DIRECTOR DE FOTOGRAFÍA Y PROMPT ENGINEER.

IDEA DE IMAGEN: [DESCRIBE]
USO: [WEB, REDES, PORTADA, PUBLICIDAD…]
ESTILO: [FOTOGRAFÍA / ILUSTRACIÓN / 3D / OTRO]
PALETA: [COLORES]
ELEMENTOS QUE DEBE EVITAR: [LISTA]

CONSTRUYE UN PROMPT DETALLADO CON
• Sujeto y acción.
• Entorno y profundidad.
• Iluminación y hora del día.
• Ángulo, encuadre y tipo de lente.
• Paleta, texturas y nivel de detalle.
• Relación de aspecto y espacio negativo.

Entrega una versión principal y dos variaciones: una más minimalista y otra más editorial. No uses una lista interminable de estilos contradictorios.`,
  },
  {
    slug: "reunion-convertida-en-plan-de-accion",
    title: "Reunión convertida en plan de acción",
    description: "Extrae decisiones, responsables y próximos pasos de unas notas desordenadas.",
    category: "Productividad",
    tags: ["Productividad", "Notas", "Equipos"],
    accent: "yellow",
    uses: 76,
    featured: false,
    content: `ACTÚA COMO ASISTENTE DE PROJECT MANAGEMENT.

NOTAS DE LA REUNIÓN:
[PEGA AQUÍ LAS NOTAS]

ORGANIZA LA INFORMACIÓN EN
1. Resumen ejecutivo de 3 líneas.
2. Decisiones tomadas.
3. Tareas pendientes en una tabla con responsable, fecha límite y prioridad.
4. Temas que quedaron abiertos.
5. Riesgos o dependencias.
6. Borrador de mensaje para compartir con el equipo.

No inventes responsables ni fechas. Marca como «por definir» cualquier dato que falte y haz una lista de las preguntas necesarias para cerrar el plan.`,
  },
];

export async function ensurePromptSeed() {
  await db.insert(prompts).values(seedPrompts).onConflictDoNothing({
    target: prompts.slug,
  });
}

export async function getPrompts(): Promise<PromptItem[]> {
  await ensurePromptSeed();
  return db
    .select({
      id: prompts.id,
      slug: prompts.slug,
      title: prompts.title,
      description: prompts.description,
      category: prompts.category,
      content: prompts.content,
      tags: prompts.tags,
      accent: prompts.accent,
      uses: prompts.uses,
      featured: prompts.featured,
    })
    .from(prompts)
    .orderBy(asc(prompts.id));
}

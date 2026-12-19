export type PromptItem = {
  id: number;
  slug: string;
  title: string;
  description: string;
  category: string;
  content: string;
  tags: string[];
  accent: string;
  uses: number;
  featured: boolean;
};

export const libraryCategories = [
  "Todos",
  "Contenido",
  "Estudiantes",
  "Negocios",
  "Diseño",
  "Productividad",
] as const;

export type Step = { text: string; tex?: string };

export type Slide = {
  kind: "portada" | "concepto" | "ejercicio";
  kicker: string;
  title: string;
  lead?: string;
  steps: Step[];
  diagram: string;
};

export type Leccion = {
  cap: number;
  bloque: string;
  titulo: string;
  slides: Slide[];
};

export const framesOf = (s: Slide): number => {
  if (s.kind === "portada") return 240;
  const per = 138;
  const intro = s.kind === "ejercicio" ? 84 : 48;
  return intro + s.steps.length * per + 24;
};

export const totalFrames = (slides: Slide[]): number => slides.reduce((n, s) => n + framesOf(s), 0);

export const portada = (title: string, lead: string, diagram: string, steps: Step[]): Slide => ({
  kind: "portada",
  kicker: "En esta lección",
  title,
  lead,
  diagram,
  steps,
});

export const concepto = (title: string, diagram: string, steps: Step[], lead?: string): Slide => ({
  kind: "concepto",
  kicker: "Idea",
  title,
  lead,
  diagram,
  steps,
});

export const ejercicio = (n: number, title: string, lead: string, diagram: string, steps: Step[]): Slide => ({
  kind: "ejercicio",
  kicker: `Ejercicio ${n} · original`,
  title,
  lead,
  diagram,
  steps,
});

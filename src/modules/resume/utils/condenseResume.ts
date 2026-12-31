/*
  El CV público es la versión de dos páginas. No reescribe nada: elige del JSON
  maestro según los campos que ya trae (`priority`, `featured`).
  - Equipos: la primera frase del resumen y su logro de mayor prioridad.
  - Proyectos: solo los destacados, con su resumen.
  - Las tecnologías van una sola vez, en Habilidades.
  El CV completo se ve en el CV Lab, que carga el maestro sin recortar.
*/
const HIGHLIGHTS_PER_TEAM = 1;

const byPriority = (a: any, b: any) => (a?.priority ?? 0) - (b?.priority ?? 0);

/** Hasta el primer punto seguido de espacio y mayúscula: «Next.js y…» no corta. */
const firstSentence = (text = '') => text.split(/(?<=\.)\s+(?=[A-ZÁÉÍÓÚÑ])/)[0];

export function condenseResume(data: any): any {
  return {
    ...data,
    works: data.works.map((work: any) => ({
      ...work,
      teams: work.teams?.map((team: any) => ({
        ...team,
        stack: [],
        summary: firstSentence(team.summary),
        highlights: [...(team.highlights ?? [])].sort(byPriority).slice(0, HIGHLIGHTS_PER_TEAM),
      })),
    })),
    projects: data.projects
      .filter((project: any) => project.featured)
      .map((project: any) => ({ ...project, technologies: [], status: '', highlights: [] })),
  };
}

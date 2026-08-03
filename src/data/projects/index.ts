export type Project = {
  slug: string;
  title: string;
  version: string;
  summary: string;
  tags: string[];
  status: 'active' | 'shipping';
  builders: number;
  audience: string;
  period: string;
  architecture: string[];
  mdxFile: string;
  pathDemo?: string;
  urlProject?: string;
};

/**
 * Project discovery is intentionally whitelisted: a route may only read one
 * of these MDX documents, never a path supplied by the browser.
 */
export const projects: Project[] = [
  {
    slug: 'caja-inteligente',
    title: 'Caja Inteligente',
    version: 'MVP',
    summary:
      'Herramienta para que asesores de crédito estructuren evidencia financiera de comerciantes informales en Bolivia.',
    tags: ['React', 'TypeScript', 'FastAPI', 'MySQL', 'Gemini Flash'],
    status: 'active',
    builders: 4,
    audience: 'asesores de crédito',
    period: 'MVP en desarrollo',
    architecture: [
      'Aplicación web',
      'API FastAPI',
      'MySQL + evidencia',
      'IA / resumen',
    ],
    mdxFile: 'caja-inteligente.mdx',
    pathDemo: '/projects/caja-inteligente/demo.mp4',
  },
];

export function getProject(slug: string) {
  return projects.find(project => project.slug === slug);
}

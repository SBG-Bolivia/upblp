import { readFile } from 'node:fs/promises';
import path from 'node:path';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import ProjectMdx from '@/components/ProjectMdx';
import { getProject, projects } from '@/data/projects';
import { notFound } from 'next/navigation';

export const runtime = 'nodejs';
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.title} | AWS UPB La Paz`,
    description: project.summary,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const source = await readFile(
    path.join(process.cwd(), 'src', 'data', 'projects', project.mdxFile),
    'utf8'
  );

  return (
    <main className="min-h-screen bg-paper pt-24 text-ink-900 dark:bg-ink-950 dark:text-ink-050">
      <article className="mx-auto max-w-5xl px-6 pb-20 md:px-8">
        <Link
          href="/#proyectos"
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-ink-500 transition-colors hover:text-navy-700 dark:text-ink-400 dark:hover:text-signal-500"
        >
          <ArrowLeft size={14} aria-hidden /> Volver a proyectos
        </Link>

        <header className="mt-10 border-b border-ink-200 pb-10 dark:border-ink-800">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-signal-700 dark:text-signal-500">
            Proyecto / {project.version}
          </p>
          <h1 className="mt-3 max-w-3xl text-[clamp(36px,7vw,64px)] font-semibold leading-[0.98] tracking-[-0.04em]">
            {project.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-ink-600 dark:text-ink-300">
            {project.summary}
          </p>
          <div className="mt-7 flex flex-wrap gap-2">
            {project.tags.map(tag => (
              <span
                key={tag}
                className="rounded-md bg-ink-100 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.06em] text-ink-600 dark:bg-ink-800 dark:text-ink-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </header>

        <section
          className="my-10 rounded-2xl border border-ink-200 bg-white p-5 shadow-sm dark:border-ink-800 dark:bg-ink-900/50 md:p-7"
          aria-labelledby="architecture-title"
        >
          <p
            id="architecture-title"
            className="font-mono text-[10px] uppercase tracking-[0.12em] text-signal-700 dark:text-signal-500"
          >
            Arquitectura del MVP
          </p>
          <div className="mt-5 flex flex-col items-stretch gap-3 md:flex-row md:items-center md:gap-2">
            {project.architecture.map((layer, index) => (
              <div key={layer} className="contents">
                <div className="flex min-h-20 flex-1 items-center justify-center rounded-xl border border-navy-100 bg-navy-050 px-4 text-center text-sm font-medium text-navy-700 dark:border-navy-700/60 dark:bg-navy-900/40 dark:text-navy-200">
                  {layer}
                </div>
                {index < project.architecture.length - 1 && (
                  <ArrowRight
                    className="mx-auto shrink-0 rotate-90 text-signal-600 md:rotate-0"
                    size={18}
                    aria-hidden
                  />
                )}
              </div>
            ))}
          </div>
        </section>

        {project.pathDemo && (
          <section
            className="my-10 rounded-2xl border border-ink-200 bg-white p-5 shadow-sm dark:border-ink-800 dark:bg-ink-900/50 md:p-7"
            aria-labelledby="demo-title"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-signal-700 dark:text-signal-500">
                  Presentación rápida
                </p>
                <h2
                  id="demo-title"
                  className="mt-1 text-2xl font-semibold tracking-[-0.02em]"
                >
                  Demo del proyecto
                </h2>
              </div>
              <a
                href={project.pathDemo}
                className="font-mono text-[11px] text-navy-700 underline decoration-navy-300 underline-offset-4 transition-colors hover:text-navy-500 dark:text-signal-300 dark:decoration-signal-700 dark:hover:text-signal-100"
              >
                Abrir video
              </a>
            </div>
            <video
              controls
              preload="metadata"
              className="mt-5 aspect-video w-full rounded-xl bg-ink-950 shadow-sm"
            >
              <source src={project.pathDemo} type="video/mp4" />
              Tu navegador no puede reproducir este video.
            </video>
            <p className="mt-3 break-all font-mono text-[11px] text-ink-500 dark:text-ink-400">
              Ruta: <code>{project.pathDemo}</code>
            </p>
          </section>
        )}

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_220px]">
          <ProjectMdx source={source} />
          <aside className="h-fit rounded-xl border border-ink-200 bg-ink-050 p-5 text-sm dark:border-ink-800 dark:bg-ink-900/40 lg:sticky lg:top-24">
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-500">
              Ficha
            </p>
            <dl className="mt-4 space-y-4">
              <div>
                <dt className="text-ink-500 dark:text-ink-400">Personas</dt>
                <dd className="mt-1 font-medium">{project.builders} builder</dd>
              </div>
              <div>
                <dt className="text-ink-500 dark:text-ink-400">Enfocado en</dt>
                <dd className="mt-1 font-medium">{project.audience}</dd>
              </div>
              <div>
                <dt className="text-ink-500 dark:text-ink-400">Estado</dt>
                <dd className="mt-1 font-medium">{project.period}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </article>
    </main>
  );
}

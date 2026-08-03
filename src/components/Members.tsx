"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Code2, FileText, Globe2, Link, Mail, RotateCcw } from "lucide-react";
import { gsap } from "@/lib/gsap";

/**
 * Shape used for the member directory. Keep these keys aligned with the CSV:
 * Full Name, Personal description, Career, Initials, GitHub, Favorite Color,
 * LinkedIn, Portfolio, CV and Photo.
 */
export type Member = {
  fullName: string;
  personalDescription: string;
  career: string;
  initials: string;
  role?: string;
  email?: string;
  github?: string;
  favoriteColor: string;
  linkedin?: string;
  portfolio?: string;
  cv?: string;
  /** Public path for the member photo, for example /members/name.jpg. */
  photo?: string;
};

// Replace this array with the rows parsed from the member CSV.
const MEMBERS: Member[] = [
  {
    fullName: "José Samuel Carrasco Encinas",
    personalDescription:
      "Desarrollador Full Stack con experiencia en React, Node.js y bases de datos. Apasionado por crear aplicaciones web eficientes y escalables",
    career: "Ingeniería de Sistemas",
    initials: "JSCE",
    role: "Technical Team Member",
    email: "jsce2021@gmail.com",
    github: "https://github.com/Samuel-Carrasco-21",
    favoriteColor: "#c6e2ff",
    linkedin: "https://www.linkedin.com/in/jose-carrasco-encinas-177727268",
    portfolio: "https://samuel-carrasco-21-portfolio.vercel.app",
    photo: "/team-members/jose-samuel-carrasco-encinas.webp",
  },
  {
    fullName: "Sidney Nadeiva Delgadillo Franco",
    personalDescription:
      "Estudiante de Ingeniería Industrial y de Sistemas, responsable, creativa y comprometida con aprender, resolver problemas y trabajar en equipo",
    career: "Ingeniería Industrial y de Sistemas",
    initials: "SNDF",
    role: "Marketing & Social Media Team Member",
    email: "sidneydelgadillofranco2007@gmail.com",
    favoriteColor: "#28ff00",
    linkedin: "https://www.linkedin.com/in/sidney-nadeiva-delgadillo-franco-890279360",
    photo: "/team-members/sidney-nadeiva-delgadillo-franco.webp",
  },
];

const LINK_META = [
  { key: "github", label: "GitHub", Icon: Code2 },
  { key: "linkedin", label: "LinkedIn", Icon: Link },
  { key: "portfolio", label: "Portfolio", Icon: Globe2 },
  { key: "cv", label: "CV", Icon: FileText },
] as const;

function contrastColor(hex: string) {
  const clean = hex.replace("#", "");
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return "#ffffff";
  const [r, g, b] = [0, 2, 4].map((start) => parseInt(clean.slice(start, start + 2), 16));
  return r * 0.299 + g * 0.587 + b * 0.114 > 168 ? "#06175d" : "#ffffff";
}

export default function Members() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const [flipped, setFlipped] = useState<string | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: headRef.current, start: "top 82%" },
        }
      );
      gsap.fromTo(
        gridRef.current?.children ? Array.from(gridRef.current.children) : [],
        { opacity: 0, y: 28, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: gridRef.current, start: "top 82%" },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="miembros"
      ref={sectionRef}
      className="py-24 bg-navy-900 dark:bg-ink-950 border-b border-white/6"
    >
      <div className="max-w-310 mx-auto px-6 md:px-8">
        <div ref={headRef} className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-12 mb-14">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/40">
              <span className="text-signal-600">●</span> 04 / Miembros
            </p>
          </div>
          <div>
            <h2 className="text-[clamp(28px,4vw,44px)] font-semibold text-white mb-4 leading-[1.05]" style={{ letterSpacing: "-0.025em" }}>
              Las personas detrás de la comunidad.
            </h2>
            <p className="text-[16px] text-white/55 leading-relaxed max-w-xl">
              Conocé a quienes construyen AWS Student Builder Group UPB La Paz.
              Volteá cada perfil para descubrir su trabajo y sus enlaces públicos.
            </p>
          </div>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {MEMBERS.map((member) => {
            const isFlipped = flipped === member.fullName;
            const textColor = contrastColor(member.favoriteColor);
            return (
              <article key={member.fullName} className="h-[340px] [perspective:1200px]">
                <div className={`relative h-full transition-transform duration-700 [transform-style:preserve-3d] ${isFlipped ? "[transform:rotateY(180deg)]" : ""}`}>
                  <div className="absolute inset-0 flex flex-col rounded-2xl border border-white/[0.1] bg-white/[0.04] p-7 [backface-visibility:hidden]">
                    <div className="flex items-start justify-between gap-4">
                      <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl font-mono text-sm font-semibold shadow-lg" style={{ backgroundColor: member.favoriteColor, color: textColor }}>
                        {member.photo ? (
                          <Image src={member.photo} alt={`Foto de ${member.fullName}`} fill sizes="64px" className="object-cover" />
                        ) : (
                          member.initials
                        )}
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/35">UPB · LPZ</span>
                    </div>
                    <div className="mt-auto">
                      <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-signal-500 mb-2">{member.career}</p>
                      <h3 className="text-xl font-semibold leading-tight text-white">{member.fullName}</h3>
                      {member.role && (
                        <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.12em] text-white/45">
                          {member.role}
                        </p>
                      )}
                      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-white/58">{member.personalDescription}</p>
                    </div>
                    <button type="button" onClick={() => setFlipped(member.fullName)} className="mt-5 inline-flex w-fit items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-white/50 transition-colors hover:text-signal-500" aria-expanded={isFlipped}>
                      Ver perfil <span aria-hidden>↗</span>
                    </button>
                  </div>

                  <div className="absolute inset-0 flex flex-col rounded-2xl border border-signal-500/30 bg-[#081543] p-7 [backface-visibility:hidden] [transform:rotateY(180deg)]">
                    <div className="flex items-center justify-between gap-4 border-b border-white/[0.1] pb-4">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-signal-500">Perfil público</p>
                        <h3 className="mt-1 text-base font-semibold text-white">{member.fullName}</h3>
                        {member.role && (
                          <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-white/45">
                            {member.role}
                          </p>
                        )}
                      </div>
                      <div className="h-3 w-3 rounded-full" style={{ backgroundColor: member.favoriteColor }} />
                    </div>
                    <p className="mt-5 text-sm leading-relaxed text-white/70">{member.personalDescription}</p>
                    <div className="mt-auto grid grid-cols-2 gap-2 pt-5">
                      {member.email && (
                        <a
                          href={`mailto:${member.email}`}
                          className="inline-flex items-center gap-2 rounded-lg border border-signal-500/40 bg-signal-500/10 px-3 py-2 text-xs text-signal-300 transition-colors hover:border-signal-500 hover:bg-signal-500/20 hover:text-white"
                          aria-label={`Enviar un correo a ${member.fullName}`}
                        >
                          <Mail size={14} aria-hidden /> Correo
                        </a>
                      )}
                      {LINK_META.map(({ key, label, Icon }) => {
                        const href = member[key];
                        if (!href) return null;
                        return (
                          <a key={key} href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-white/[0.1] bg-white/[0.04] px-3 py-2 text-xs text-white/75 transition-colors hover:border-signal-500/50 hover:text-white">
                            <Icon size={14} aria-hidden /> {label}
                          </a>
                        );
                      })}
                    </div>
                    <button type="button" onClick={() => setFlipped(null)} className="mt-4 inline-flex w-fit items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-white/45 transition-colors hover:text-signal-500">
                      <RotateCcw size={12} aria-hidden /> Volver
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

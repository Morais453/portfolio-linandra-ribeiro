import React from 'react';
import { Briefcase, Stethoscope, Cookie } from 'lucide-react';
import { portfolioConfig } from '../config/portfolio';

export const Experience: React.FC = () => {
  return (
    <section
      id="experiencia"
      className="scroll-mt-20 border-t border-slate-200/80 bg-slate-50 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
            Experiência &amp; Projetos
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Trajetória prática e compromisso contínuo
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {portfolioConfig.experiences.map((exp) => {
            const isVet = exp.area === 'vet';
            const Icon = isVet ? Stethoscope : Cookie;
            return (
              <article
                key={exp.id}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-4">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                      isVet ? 'bg-teal-50 text-teal-700' : 'bg-amber-50 text-amber-800'
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                    <Briefcase className="h-3 w-3" aria-hidden="true" />
                    {exp.period}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold text-slate-900">{exp.role}</h3>
                <p
                  className={`text-sm font-semibold ${
                    isVet ? 'text-teal-700' : 'text-amber-800'
                  }`}
                >
                  {exp.organization}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">{exp.description}</p>

                <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                  {exp.achievements.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-slate-600">
                      <span
                        className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                          isVet ? 'bg-teal-600' : 'bg-amber-600'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { Check } from 'lucide-react';
import { portfolioConfig } from '../config/portfolio';

export const Skills: React.FC = () => {
  const accentStyles = {
    teal: {
      border: 'border-teal-200/80',
      badge: 'bg-teal-50 text-teal-800',
      check: 'bg-teal-100 text-teal-700',
    },
    amber: {
      border: 'border-amber-200/80',
      badge: 'bg-amber-50 text-amber-800',
      check: 'bg-amber-100 text-amber-800',
    },
    slate: {
      border: 'border-slate-200/80',
      badge: 'bg-slate-100 text-slate-800',
      check: 'bg-slate-200 text-slate-700',
    },
  };

  return (
    <section
      id="habilidades"
      className="scroll-mt-20 border-t border-slate-200/80 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
            Habilidades &amp; Qualificações
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Competências que sustentam cada entrega
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {portfolioConfig.skills.map((group) => {
            const style = accentStyles[group.accent];
            return (
              <div
                key={group.category}
                className={`rounded-2xl border ${style.border} bg-white p-6 shadow-sm`}
              >
                <span
                  className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${style.badge}`}
                >
                  {group.category}
                </span>

                <ul className="mt-5 space-y-3">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${style.check}`}
                      >
                        <Check className="h-3 w-3" aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

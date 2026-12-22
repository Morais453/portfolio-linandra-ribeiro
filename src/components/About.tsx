import React from 'react';
import { HeartHandshake, ShieldCheck, Sparkles } from 'lucide-react';
import { portfolioConfig } from '../config/portfolio';

export const About: React.FC = () => {
  const { profile } = portfolioConfig;

  const pillars = [
    {
      icon: HeartHandshake,
      title: 'Atendimento Humanizado',
      desc: 'Escuta atenta e transparência em cada orientação veterinária ou encomenda artesanal.',
    },
    {
      icon: ShieldCheck,
      title: 'Higiene e Segurança',
      desc: 'Boas práticas rigorosas tanto no cuidado animal quanto na manipulação de alimentos.',
    },
    {
      icon: Sparkles,
      title: 'Qualidade Comprovada',
      desc: 'Compromisso com pontualidade, capricho nos detalhes e satisfação de cada cliente.',
    },
  ];

  return (
    <section id="sobre" className="scroll-mt-20 border-t border-slate-200/80 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
            Sobre Mim
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Profissionalismo, cuidado e dedicação em cada detalhe
          </h2>
        </div>

        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 text-base leading-relaxed text-slate-600 lg:col-span-7">
            {profile.aboutParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="grid gap-4 lg:col-span-5">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 transition-colors hover:border-teal-200"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-800">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{pillar.title}</h3>
                    <p className="mt-1 text-sm text-slate-600">{pillar.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

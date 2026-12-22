import React from 'react';
import { ArrowRight, MessageCircle, Stethoscope, Cookie, ShieldCheck } from 'lucide-react';
import { portfolioConfig } from '../config/portfolio';
import { buildSafeWhatsAppUrl } from '../utils/security';

export const Hero: React.FC = () => {
  const { profile, contact } = portfolioConfig;
  const whatsappUrl = buildSafeWhatsAppUrl(
    contact.whatsappNumber,
    contact.defaultWhatsappMessage
  );

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-gradient-to-b from-white via-teal-50/30 to-slate-50 pb-16 pt-12 sm:pb-24 sm:pt-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Texto Principal */}
          <div className="lg:col-span-7">
            <div className="mb-5 inline-flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800 ring-1 ring-inset ring-teal-200">
                <Stethoscope className="h-3.5 w-3.5" aria-hidden="true" />
                Medicina Veterinária
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800 ring-1 ring-inset ring-amber-200">
                <Cookie className="h-3.5 w-3.5" aria-hidden="true" />
                Brownies &amp; Doces Artesanais
              </span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              {profile.name}
            </h1>

            <p className="mt-4 text-lg font-medium leading-relaxed text-slate-700 sm:text-xl">
              {profile.tagline}
            </p>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
              {profile.shortBio}
            </p>

            {/* Botões de Ação */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#servicos"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-teal-800 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:ring-offset-2"
              >
                Conhecer Serviços
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 shadow-sm transition-all hover:border-teal-600 hover:text-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:ring-offset-2"
              >
                <MessageCircle className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                Contato Rápido (WhatsApp)
              </a>
            </div>

            {/* Selo de confiança */}
            <div className="mt-6 flex items-center gap-2 text-xs text-slate-500">
              <ShieldCheck className="h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
              <span>Atendimento direto e sem intermediários • Região: {contact.serviceRegion}</span>
            </div>
          </div>

          {/* Cartão Visual / Avatar Profissional */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <div className="flex flex-col items-center text-center">
                {profile.photoUrl ? (
                  <img
                    src={profile.photoUrl}
                    alt={`Foto profissional de ${profile.name}`}
                    className="h-32 w-32 rounded-full object-cover ring-4 ring-teal-50 shadow-md"
                    loading="eager"
                  />
                ) : (
                  <div
                    className="flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-teal-700 to-teal-900 text-3xl font-extrabold text-white ring-4 ring-teal-50 shadow-md"
                    aria-hidden="true"
                  >
                    {profile.initials}
                  </div>
                )}

                <h2 className="mt-4 text-lg font-bold text-slate-900">{profile.name}</h2>
                <p className="text-sm font-medium text-teal-700">{profile.role}</p>

                <div className="mt-6 grid w-full grid-cols-1 gap-3 border-t border-slate-100 pt-6 sm:grid-cols-3 lg:grid-cols-1">
                  {profile.highlights.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3 text-left"
                    >
                      <span className="text-xs font-medium text-slate-500">{item.label}</span>
                      <span className="text-xs font-bold text-slate-900">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

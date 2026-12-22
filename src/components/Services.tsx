import React, { useState } from 'react';
import {
  Stethoscope,
  Cookie,
  CheckCircle2,
  MessageCircle,
  Clock,
  MapPin,
  Truck,
  Shield,
  Sparkles,
} from 'lucide-react';
import { portfolioConfig } from '../config/portfolio';
import { ServiceCategory } from '../types/portfolio';
import { buildSafeWhatsAppUrl } from '../utils/security';

export const Services: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ServiceCategory>('all');
  const { vet, brownie, contact } = portfolioConfig;

  const showVet = activeTab === 'all' || activeTab === 'vet';
  const showBrownie = activeTab === 'all' || activeTab === 'brownie';

  return (
    <section id="servicos" className="scroll-mt-20 border-t border-slate-200/80 bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho + Filtro */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
              Serviços Oferecidos
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Duas áreas de atuação, o mesmo padrão de excelência
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Escolha a categoria abaixo para explorar os detalhes ou solicite um atendimento direto pelo WhatsApp.
            </p>
          </div>

          <div
            className="inline-flex self-start rounded-xl border border-slate-200 bg-white p-1 shadow-sm"
            role="tablist"
            aria-label="Filtrar categoria de serviços"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'all'}
              onClick={() => setActiveTab('all')}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                activeTab === 'all'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Todos
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'vet'}
              onClick={() => setActiveTab('vet')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                activeTab === 'vet'
                  ? 'bg-teal-700 text-white shadow-sm'
                  : 'text-slate-600 hover:text-teal-700'
              }`}
            >
              <Stethoscope className="h-3.5 w-3.5" aria-hidden="true" />
              Veterinária
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'brownie'}
              onClick={() => setActiveTab('brownie')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                activeTab === 'brownie'
                  ? 'bg-amber-700 text-white shadow-sm'
                  : 'text-slate-600 hover:text-amber-700'
              }`}
            >
              <Cookie className="h-3.5 w-3.5" aria-hidden="true" />
              Brownies &amp; Doces
            </button>
          </div>
        </div>

        <div className="mt-12 space-y-16">
          {/* CATEGORIA A: MEDICINA VETERINÁRIA */}
          {showVet && (
            <div className="rounded-3xl border border-teal-200/80 bg-white p-6 shadow-sm sm:p-10">
              <div className="flex flex-col gap-4 border-b border-slate-100 pb-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800">
                    <Stethoscope className="h-3.5 w-3.5" aria-hidden="true" />
                    {vet.badge}
                  </span>
                  <h3 className="mt-2 text-2xl font-bold text-slate-900">{vet.title}</h3>
                  <p className="mt-1.5 max-w-2xl text-sm text-slate-600">{vet.subtitle}</p>
                </div>
              </div>

              {/* Cards de Serviços Vet */}
              <div className="mt-8 grid gap-5 md:grid-cols-2">
                {vet.services.map((service) => (
                  <article
                    key={service.id}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-slate-50/60 p-5 transition-all hover:border-teal-300 hover:bg-white hover:shadow-sm"
                  >
                    <div>
                      <h4 className="text-base font-bold text-slate-900">{service.title}</h4>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {service.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {service.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md bg-teal-50 px-2.5 py-1 text-xs font-medium text-teal-800"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <a
                      href={buildSafeWhatsAppUrl(contact.whatsappNumber, service.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-teal-700 transition-colors hover:text-teal-900"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Solicitar informações pelo WhatsApp
                    </a>
                  </article>
                ))}
              </div>

              {/* Competências e Recursos Vet */}
              <div className="mt-8 grid gap-6 rounded-2xl bg-teal-50/50 p-5 sm:grid-cols-2 sm:p-6">
                <div>
                  <h4 className="text-sm font-bold text-teal-950">Competências Principais</h4>
                  <ul className="mt-3 space-y-2">
                    {vet.competencies.map((comp) => (
                      <li key={comp} className="flex items-start gap-2 text-sm text-slate-700">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-teal-700"
                          aria-hidden="true"
                        />
                        <span>{comp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-teal-950">Recursos e Boas Práticas</h4>
                  <ul className="mt-3 space-y-2">
                    {vet.technologies.map((tech) => (
                      <li key={tech} className="flex items-start gap-2 text-sm text-slate-700">
                        <Sparkles
                          className="mt-0.5 h-4 w-4 shrink-0 text-teal-700"
                          aria-hidden="true"
                        />
                        <span>{tech}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 rounded-xl bg-white/80 p-3 text-xs leading-relaxed text-slate-600 ring-1 ring-teal-100">
                    {vet.customServiceNote}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* CATEGORIA B: VENDA DE BROWNIES E DOCES */}
          {showBrownie && (
            <div className="rounded-3xl border border-amber-200/80 bg-white p-6 shadow-sm sm:p-10">
              <div className="flex flex-col gap-4 border-b border-slate-100 pb-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">
                    <Cookie className="h-3.5 w-3.5" aria-hidden="true" />
                    {brownie.badge}
                  </span>
                  <h3 className="mt-2 text-2xl font-bold text-slate-900">{brownie.title}</h3>
                  <p className="mt-1.5 max-w-2xl text-sm text-slate-600">{brownie.subtitle}</p>
                </div>
              </div>

              {/* Cards de Produtos */}
              <div className="mt-8 grid gap-5 md:grid-cols-3">
                {brownie.products.map((product) => (
                  <article
                    key={product.id}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-amber-50/20 p-5 transition-all hover:border-amber-300 hover:bg-white hover:shadow-sm"
                  >
                    <div>
                      <h4 className="text-base font-bold text-slate-900">{product.title}</h4>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {product.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {product.options.map((opt) => (
                          <span
                            key={opt}
                            className="rounded-md bg-amber-100/70 px-2.5 py-1 text-xs font-medium text-amber-900"
                          >
                            {opt}
                          </span>
                        ))}
                      </div>
                    </div>

                    <a
                      href={buildSafeWhatsAppUrl(contact.whatsappNumber, product.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-amber-800 transition-colors hover:text-amber-950"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Fazer pedido pelo WhatsApp
                    </a>
                  </article>
                ))}
              </div>

              {/* Logística, Disponibilidade e Privacidade */}
              <div className="mt-8 rounded-2xl bg-amber-50/50 p-5 sm:p-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-amber-800" aria-hidden="true" />
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">Disponibilidade</h4>
                      <p className="mt-1 text-sm text-slate-600">{brownie.availability}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-amber-800" aria-hidden="true" />
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">Região de Atendimento</h4>
                      <p className="mt-1 text-sm text-slate-600">{brownie.serviceArea}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 border-t border-amber-200/60 pt-5">
                  <h4 className="flex items-center gap-2 text-sm font-bold text-slate-900">
                    <Truck className="h-4 w-4 text-amber-800" aria-hidden="true" />
                    Modalidades de Entrega e Retirada
                  </h4>
                  <div className="mt-3 grid gap-3 sm:grid-cols-3">
                    {brownie.deliveryModes.map((mode) => (
                      <div
                        key={mode.title}
                        className="rounded-xl bg-white p-3.5 shadow-sm ring-1 ring-amber-100"
                      >
                        <p className="text-xs font-bold text-slate-900">{mode.title}</p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">{mode.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex items-start gap-2 rounded-xl bg-white/80 px-3.5 py-2.5 text-xs text-slate-600 ring-1 ring-amber-200/60">
                  <Shield className="mt-0.5 h-4 w-4 shrink-0 text-amber-800" aria-hidden="true" />
                  <span>{brownie.privacyNote}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

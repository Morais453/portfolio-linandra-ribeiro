import React from 'react';
import { Cookie, MessageCircle, Clock, MapPin, Truck, Shield } from 'lucide-react';
import { portfolioConfig } from '../config/portfolio';
import { buildSafeWhatsAppUrl } from '../utils/security';

export const Services: React.FC = () => {
  const { brownie, contact } = portfolioConfig;

  return (
    <section id="brownies" className="scroll-mt-20 border-t border-slate-200/80 bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
            Cardápio
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Escolha o seu brownie
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Sabores artesanais preparados sob encomenda para consumo próprio, presentes e eventos.
          </p>
        </div>

        <div className="mt-10 rounded-3xl border border-amber-200/80 bg-white p-6 shadow-sm sm:p-10">
          <div className="flex flex-col gap-4 border-b border-slate-100 pb-6">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">
              <Cookie className="h-3.5 w-3.5" aria-hidden="true" />
              {brownie.badge}
            </span>
            <h3 className="text-2xl font-bold text-slate-900">{brownie.title}</h3>
            <p className="max-w-2xl text-sm text-slate-600">{brownie.subtitle}</p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {brownie.products.map((product) => (
              <article
                key={product.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-amber-50/20 p-5 transition-all hover:border-amber-300 hover:bg-white hover:shadow-sm"
              >
                <div>
                  <div className="relative mb-4 aspect-[4/3] overflow-hidden rounded-xl bg-amber-100">
                    <div className="flex h-full items-center justify-center text-sm font-medium text-amber-800">
                      Foto do produto
                    </div>
                    <img
                      src={product.imageUrl}
                      alt={product.title}
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.style.display = 'none';
                      }}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </div>
                  <h4 className="text-base font-bold text-slate-900">{product.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {product.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {product.options.map((option) => (
                      <span
                        key={option}
                        className="rounded-md bg-amber-100/70 px-2.5 py-1 text-xs font-medium text-amber-900"
                      >
                        {option}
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
                  <div key={mode.title} className="rounded-xl bg-white p-3.5 shadow-sm ring-1 ring-amber-100">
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
      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { MessageCircle, Send, ShieldCheck, Mail, Instagram, MapPin, Clock } from 'lucide-react';
import { portfolioConfig } from '../config/portfolio';
import { buildSafeWhatsAppUrl, validateContactForm } from '../utils/security';

export const Contact: React.FC = () => {
  const { contact } = portfolioConfig;

  const [name, setName] = useState('');
  const [service, setService] = useState('Brownie Tradicional');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [lastSubmitAt, setLastSubmitAt] = useState<number>(0);

  const directWhatsAppUrl = buildSafeWhatsAppUrl(
    contact.whatsappNumber,
    contact.defaultWhatsappMessage
  );

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    // Rate-limit simples no cliente (evita cliques repetidos/automação)
    const now = Date.now();
    if (now - lastSubmitAt < 3000) {
      setError('Aguarde alguns segundos antes de enviar novamente.');
      return;
    }

    const validation = validateContactForm({ name, service, message, honeypot });
    if (!validation.valid || !validation.sanitized) {
      setError(validation.error || 'Verifique os campos preenchidos.');
      return;
    }

    const composedMessage = `Olá Linandra! Meu nome é ${validation.sanitized.name}. Tenho interesse em: ${validation.sanitized.service}. Mensagem: ${validation.sanitized.message}`;
    const url = buildSafeWhatsAppUrl(contact.whatsappNumber, composedMessage);

    setLastSubmitAt(now);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contato" className="scroll-mt-20 border-t border-slate-200/80 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Coluna Esquerda: Canais Diretos */}
          <div className="lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
              Contato
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Vamos conversar?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              O canal mais rápido para tirar dúvidas e fazer sua encomenda de brownies é o WhatsApp.
            </p>

            <div className="mt-6 space-y-3">
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-emerald-600 px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:ring-offset-2"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Iniciar Conversa no WhatsApp
              </a>

              {contact.email && (
                <a
                  href={`mailto:${contact.email}`}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-teal-600 hover:text-teal-700"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  {contact.email}
                </a>
              )}

              {contact.instagramUrl && (
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-teal-600 hover:text-teal-700"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                  Instagram Profissional
                </a>
              )}
            </div>

            <div className="mt-6 space-y-2.5 rounded-2xl border border-slate-200/80 bg-slate-50 p-4 text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-teal-700" aria-hidden="true" />
                <span>{contact.serviceRegion}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-teal-700" aria-hidden="true" />
                <span>{contact.responseTime}</span>
              </div>
              <div className="flex items-start gap-2 pt-1 text-slate-500">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
                <span>
                  Privacidade (LGPD): este site não armazena seus dados pessoais em banco de dados.
                </span>
              </div>
            </div>
          </div>

          {/* Coluna Direita: Formulário Rápido Seguro (Monta mensagem pro WhatsApp) */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-slate-200 bg-slate-50/70 p-6 shadow-sm sm:p-8"
            >
              <h3 className="text-lg font-bold text-slate-900">
                Envie uma mensagem personalizada
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Preencha os campos abaixo para abrir o WhatsApp com sua solicitação pronta.
              </p>

              {/* Campo Honeypot invisível para proteção anti-spam */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Não preencha este campo</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="mt-6 space-y-4">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-semibold text-slate-800">
                    Seu nome
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    maxLength={80}
                    placeholder="Ex.: Maria Silva"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                  />
                </div>

                <div>
                  <label htmlFor="contact-service" className="block text-sm font-semibold text-slate-800">
                    Área de interesse
                  </label>
                  <select
                    id="contact-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                  >
                    <option value="Brownie Tradicional">Brownie Tradicional</option>
                    <option value="Brownie Recheado">Brownie Recheado</option>
                    <option value="Caixa Presenteável">Caixa Presenteável</option>
                    <option value="Encomenda para Evento">Encomenda para Evento</option>
                    <option value="Outro Assunto">Outro Assunto</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-semibold text-slate-800">
                    Como posso ajudar?
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    maxLength={500}
                    placeholder="Conte brevemente o que você precisa (sem enviar documentos ou dados sensíveis)."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-1.5 w-full resize-none rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                  />
                  <p className="mt-1 text-right text-xs text-slate-400">
                    {message.length}/500 caracteres
                  </p>
                </div>

                {error && (
                  <p
                    role="alert"
                    className="rounded-xl bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700 ring-1 ring-red-200"
                  >
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-teal-800 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:ring-offset-2"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Enviar via WhatsApp
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

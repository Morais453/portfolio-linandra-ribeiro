import React from 'react';
import { MessageCircle } from 'lucide-react';
import { portfolioConfig } from '../config/portfolio';
import { buildSafeWhatsAppUrl } from '../utils/security';

export const FloatingWhatsApp: React.FC = () => {
  const url = buildSafeWhatsAppUrl(
    portfolioConfig.contact.whatsappNumber,
    portfolioConfig.contact.defaultWhatsappMessage
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com Linandra Ribeiro no WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:scale-105 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:ring-offset-2"
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
};

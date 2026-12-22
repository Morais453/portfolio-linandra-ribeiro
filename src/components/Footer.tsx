import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { portfolioConfig } from '../config/portfolio';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-slate-900 py-10 text-slate-300">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <div>
          <p className="text-sm font-bold text-white">{portfolioConfig.profile.name}</p>
          <p className="mt-1 text-xs text-slate-400">
            Medicina Veterinária &amp; Brownies Artesanais • Todos os direitos reservados © {currentYear}
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-full bg-slate-800 px-3.5 py-1.5 text-xs text-slate-300">
          <ShieldCheck className="h-4 w-4 text-teal-400" aria-hidden="true" />
          <span>Site público seguro • Sem coleta de dados sensíveis (LGPD)</span>
        </div>
      </div>
    </footer>
  );
};

import React from 'react';
import { ArrowLeft, AlertCircle } from 'lucide-react';

interface NotFoundProps {
  onGoHome: () => void;
}

export const NotFound: React.FC<NotFoundProps> = ({ onGoHome }) => {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
          <AlertCircle className="h-7 w-7" aria-hidden="true" />
        </div>
        <p className="mt-4 text-xs font-bold uppercase tracking-wider text-teal-700">Erro 404</p>
        <h1 className="mt-1 text-2xl font-extrabold text-slate-900">Página não encontrada</h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          O endereço que você tentou acessar não existe ou foi movido. Volte para a página inicial
          do portfólio.
        </p>
        <button
          type="button"
          onClick={onGoHome}
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Voltar ao Início
        </button>
      </div>
    </main>
  );
};

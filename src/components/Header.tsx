import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { COMPANY_LOGO_URL, WORKFLOW_STAGES } from '../data/mockData';
import { WorkflowStageId } from '../types/workflow';
import { SocialLinks } from './SocialLinks';
import { handleLogoError } from '../utils/imageFallback';

interface HeaderProps {
  activeView: 'home' | 'quoter';
  currentStage: WorkflowStageId;
  onGoHome: () => void;
  onGoToStage: (stage: WorkflowStageId) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeView,
  currentStage,
  onGoHome,
  onGoToStage,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeStageMeta =
    WORKFLOW_STAGES.find((s) => s.id === currentStage) || WORKFLOW_STAGES[0];

  const getProgressLabel = () => {
    if (activeView === 'home') {
      return 'Cotizador en 4 etapas · Miel, envases, diseño de marca y NOM-051';
    }
    return activeStageMeta.headerSummary;
  };

  const progressPercent =
    activeView === 'home' ? 0 : (currentStage / 4) * 100;

  const handleMobileNav = (action: () => void) => {
    setMobileMenuOpen(false);
    action();
  };

  return (
    <header
      className="sticky top-0 z-[1000] bg-white/95 backdrop-blur-md border-b border-stone-200 shadow-xs"
      style={{ position: 'sticky', top: 0, zIndex: 1000 }}
    >
      {/* Fila principal del encabezado (3 zonas) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-6">
        {/* Zona 1: Logotipo oficial IMPI + Marca (redirige a Home) */}
        <button
          type="button"
          onClick={() => handleMobileNav(onGoHome)}
          aria-label="Ir al inicio de Grupo Global Agronext Ventures"
          className="flex items-center gap-2.5 min-h-[48px] py-1 pr-2 rounded-xl hover:opacity-85 transition-opacity cursor-pointer shrink-0 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700"
        >
          <img
            src={COMPANY_LOGO_URL}
            alt="Logotipo oficial Grupo Global Agronext"
            referrerPolicy="no-referrer"
            onError={handleLogoError}
            className="h-9 w-9 sm:h-10 sm:w-10 object-contain rounded-md mix-blend-multiply shrink-0"
          />
          <span className="text-base sm:text-lg font-bold tracking-tight text-stone-900 font-serif whitespace-nowrap">
            Grupo Global Agronext
          </span>
        </button>

        {/* Zona 2: Enlaces limpios en una línea (Escritorio) */}
        <nav className="hidden lg:flex items-center gap-5 text-sm font-semibold text-stone-600">
          <button
            type="button"
            onClick={onGoHome}
            className={`min-h-[48px] px-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeView === 'home'
                ? 'text-stone-950 underline decoration-[#b85a1c] decoration-2 underline-offset-8'
                : 'hover:text-stone-900'
            }`}
          >
            Inicio
          </button>
          <button
            type="button"
            onClick={() => onGoToStage(1)}
            className={`min-h-[48px] px-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeView === 'quoter' && currentStage === 1
                ? 'text-stone-950 underline decoration-[#b85a1c] decoration-2 underline-offset-8'
                : 'hover:text-stone-900'
            }`}
          >
            1. Tu Negocio
          </button>
          <button
            type="button"
            onClick={() => onGoToStage(2)}
            className={`min-h-[48px] px-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeView === 'quoter' && currentStage === 2
                ? 'text-stone-950 underline decoration-[#b85a1c] decoration-2 underline-offset-8'
                : 'hover:text-stone-900'
            }`}
          >
            2. Miel y Envases
          </button>
          <button
            type="button"
            onClick={() => onGoToStage(3)}
            className={`min-h-[48px] px-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeView === 'quoter' && currentStage === 3
                ? 'text-stone-950 underline decoration-[#b85a1c] decoration-2 underline-offset-8'
                : 'hover:text-stone-900'
            }`}
          >
            3. Diseño y NOM-051
          </button>
          <button
            type="button"
            onClick={() => onGoToStage(4)}
            className={`min-h-[48px] px-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeView === 'quoter' && currentStage === 4
                ? 'text-stone-950 underline decoration-[#b85a1c] decoration-2 underline-offset-8'
                : 'hover:text-stone-900'
            }`}
          >
            4. Resumen
          </button>
        </nav>

        {/* Zona 3: Acción primaria + botón menú móvil */}
        <div className="flex items-center gap-2 shrink-0">
          {activeView === 'home' ? (
            <button
              type="button"
              onClick={() => handleMobileNav(() => onGoToStage(1))}
              className="min-h-[48px] px-4 sm:px-5 py-2 text-xs sm:text-sm font-bold text-white bg-[#b85a1c] hover:bg-[#9c4913] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
            >
              Cotizar →
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handleMobileNav(onGoHome)}
              className="min-h-[48px] px-4 py-2 text-xs sm:text-sm font-bold text-stone-800 bg-stone-100 hover:bg-stone-200 border border-stone-300 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Inicio
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú de navegación y redes'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden min-w-[48px] min-h-[48px] rounded-xl border border-stone-200 bg-stone-50 hover:bg-stone-100 text-stone-800 flex items-center justify-center cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menú móvil desplegable con etapas + redes sociales directas */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-stone-200 px-4 py-4 space-y-3 shadow-lg">
          <div className="grid grid-cols-1 gap-1.5">
            <button
              type="button"
              onClick={() => handleMobileNav(onGoHome)}
              className="min-h-[48px] px-3 rounded-xl text-left text-sm font-bold text-stone-800 hover:bg-stone-100 cursor-pointer"
            >
              Inicio (Catálogo y Submarcas)
            </button>
            {WORKFLOW_STAGES.map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => handleMobileNav(() => onGoToStage(st.id))}
                className={`min-h-[48px] px-3 rounded-xl text-left text-sm font-semibold cursor-pointer ${
                  activeView === 'quoter' && currentStage === st.id
                    ? 'bg-amber-50 text-[#9c4913] font-bold'
                    : 'text-stone-700 hover:bg-stone-100'
                }`}
              >
                Etapa {st.id}: {st.title}
              </button>
            ))}
          </div>

          <div className="space-y-1.5">
            <div className="text-xs font-bold text-stone-500 uppercase tracking-wider px-1">
              Redes y Contacto Directo
            </div>
            <SocialLinks variant="mobile-menu" />
          </div>
        </div>
      )}

      {/* Barra inferior del header con resumen de progreso */}
      <div className="bg-stone-100/90 border-t border-stone-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-7 flex items-center justify-between gap-4 text-xs">
          <span className="font-semibold text-stone-700 truncate">
            {getProgressLabel()}
          </span>
          {activeView === 'quoter' && (
            <span className="font-mono tabular-nums font-bold text-[#9c4913] shrink-0">
              {currentStage}/4
            </span>
          )}
        </div>
        <div className="w-full h-0.5 bg-stone-200">
          <div
            className="h-full bg-[#b85a1c] transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>
    </header>
  );
};

import React from 'react';
import { HelpCircle, ShieldCheck, Palette } from 'lucide-react';
import {
  IMAGES,
  LABEL_FINISH_CARDS,
  DESIGN_IDENTITY_PRICE,
  NOM051_COMPLIANCE_PRICE,
  PHYSICAL_LABEL_UNIT_PRICE,
  SOCIAL_LINKS,
} from '../../data/mockData';
import {
  QuoteConfig,
  BriefingData,
} from '../../types/workflow';
import { handleImageError } from '../../utils/imageFallback';

interface Stage3DesignNom051Props {
  quote: QuoteConfig;
  briefing: BriefingData;
  onChangeQuote: (updated: Partial<QuoteConfig>) => void;
  onChangeBriefing: (updated: Partial<BriefingData>) => void;
  onOpenHelp: (key: string) => void;
  onNext: () => void;
  onBack: () => void;
}

const COLOR_PALETTES: Array<{
  id: BriefingData['colorPalette'];
  emoji: string;
  swatch: string;
}> = [
  { id: 'Oro Ámbar & Negro', emoji: '🟡', swatch: 'bg-amber-400' },
  { id: 'Kraft Orgánico & Miel', emoji: '🤎', swatch: 'bg-amber-700' },
  { id: 'Verde Botánico & Ocre', emoji: '🌿', swatch: 'bg-emerald-700' },
  { id: 'Terracota Cálido & Crema', emoji: '🏺', swatch: 'bg-[#b85a1c]' },
];

const SYMBOL_OPTIONS: Array<{ id: string; label: string }> = [
  { id: 'Abeja / Panal', label: '🐝 Abeja / Panal' },
  { id: 'Flor / Botánica', label: '🌸 Flor / Botánica' },
  { id: 'Montaña / Origen', label: '⛰️ Origen / Campo' },
  { id: 'Sello Artesanal', label: '🏅 Sello Artesanal' },
  { id: 'Espiga / Cosecha', label: '🌾 Espiga / Cosecha' },
];

export const Stage3DesignNom051: React.FC<Stage3DesignNom051Props> = ({
  quote,
  briefing,
  onChangeQuote,
  onChangeBriefing,
  onOpenHelp,
  onNext,
  onBack,
}) => {
  const toggleSymbol = (symbolId: string) => {
    const exists = briefing.preferredSymbols.includes(symbolId);
    const updated = exists
      ? briefing.preferredSymbols.filter((s) => s !== symbolId)
      : [...briefing.preferredSymbols, symbolId];
    onChangeBriefing({ preferredSymbols: updated });
  };

  return (
    <div className="space-y-10 py-2">
      {/* Encabezado */}
      <div className="border-b border-stone-200 pb-6 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="space-y-0.5">
            <span className="text-xs sm:text-sm font-bold text-[#9c4913] uppercase tracking-wider block">
              Etapa 3 de 4 · Diseño de Marca y Norma NOM-051
            </span>
            <span className="text-xs font-semibold text-stone-500 block">
              Por Estudio Hexagonal
            </span>
          </div>
          <a
            href={SOCIAL_LINKS.estudioHexagonalWeb}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-stone-500 hover:text-[#9c4913] underline underline-offset-4"
          >
            hexagonalstudio.com.mx ↗
          </a>
        </div>
        <h1 className="text-2xl sm:text-4xl font-bold font-serif text-stone-900 leading-tight">
          Elige tu diseño gráfico y el cumplimiento NOM-051 por separado
        </h1>
        <p className="text-stone-600 text-base sm:text-lg max-w-3xl leading-relaxed">
          Separamos la parte creativa de tu marca de la parte técnica regulatoria para que contrates exactamente lo que necesitas.
        </p>
      </div>

      {/* BLOQUE INDEPENDIENTE 1: Diseño de Identidad / Etiqueta */}
      <section className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-xs space-y-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-100 pb-5">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9c4913]">
              <Palette className="w-4 h-4" />
              <span>🎨 Bloque 1 · Diseño Gráfico de Identidad y Etiqueta</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-stone-900">
              Identidad visual, tipografía y trazo de etiqueta
            </h2>
            <p className="text-sm text-stone-600">
              Creación o depuración profesional de tu etiqueta en archivo listo para imprenta (${DESIGN_IDENTITY_PRICE.toFixed(0)} MXN pago único).
            </p>
          </div>

          <button
            type="button"
            onClick={() => onChangeQuote({ includeLabelDesign: !quote.includeLabelDesign })}
            className={`min-h-[52px] px-5 py-3 rounded-2xl border-2 flex items-center gap-3 cursor-pointer transition-all shrink-0 ${
              quote.includeLabelDesign
                ? 'border-[#b85a1c] bg-amber-50 text-stone-900'
                : 'border-stone-200 bg-stone-50 text-stone-600 hover:border-stone-300'
            }`}
          >
            <span className="text-sm font-bold">
              {quote.includeLabelDesign
                ? `✅ Incluido ($${DESIGN_IDENTITY_PRICE} MXN)`
                : 'No incluir diseño'}
            </span>
            <div
              className={`w-11 h-6 flex items-center rounded-full p-1 transition-colors ${
                quote.includeLabelDesign ? 'bg-[#b85a1c]' : 'bg-stone-300'
              }`}
            >
              <div
                className={`bg-white w-4 h-4 rounded-full shadow-xs transform transition-transform ${
                  quote.includeLabelDesign ? 'translate-x-5' : ''
                }`}
              />
            </div>
          </button>
        </div>

        {quote.includeLabelDesign && (
          <div className="space-y-7">
            {/* Estilo visual */}
            <div className="space-y-3">
              <div className="text-sm font-bold text-stone-800">
                🎨 1. Estilo visual para tu etiqueta:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {[
                  {
                    id: 'Rústico & Botánico' as const,
                    emoji: '🌿',
                    title: 'Rústico y Botánico',
                    desc: 'Ilustraciones naturales, flores y calidez artesanal.',
                  },
                  {
                    id: 'Moderno & Minimalista' as const,
                    emoji: '✨',
                    title: 'Limpio y Moderno',
                    desc: 'Tipografía geométrica, contraste nítido y aire gourmet.',
                  },
                  {
                    id: 'Clásico & Serif' as const,
                    emoji: '🏛️',
                    title: 'Tradicional y Familiar',
                    desc: 'Sellos heráldicos, serifs elegantes y herencia de origen.',
                  },
                ].map((st) => {
                  const active = briefing.typographicStyle === st.id;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => onChangeBriefing({ typographicStyle: st.id })}
                      className={`min-h-[76px] p-4 rounded-2xl border-2 text-left transition-all cursor-pointer flex items-start gap-3 ${
                        active
                          ? 'border-stone-900 bg-stone-900 text-white shadow-sm'
                          : 'border-stone-200 bg-stone-50/60 hover:border-stone-300 text-stone-800'
                      }`}
                    >
                      <span className="text-2xl shrink-0 leading-none mt-0.5" aria-hidden="true">
                        {st.emoji}
                      </span>
                      <div>
                        <div className="text-sm font-bold">{st.title}</div>
                        <div
                          className={`text-xs mt-1 leading-relaxed ${
                            active ? 'text-stone-300' : 'text-stone-500'
                          }`}
                        >
                          {st.desc}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Acabado / Material */}
            <div className="space-y-3">
              <div className="text-sm font-bold text-stone-800">
                🏷️ 2. Acabado recomendado de impresión (con ayuda técnica):
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {LABEL_FINISH_CARDS.map((card) => {
                  const isSelected = quote.printMaterial === card.id;
                  return (
                    <div
                      key={card.id}
                      className={`p-4 rounded-2xl border-2 text-left transition-all flex flex-col justify-between ${
                        isSelected
                          ? 'border-[#b85a1c] bg-amber-50/40'
                          : 'border-stone-200 bg-white hover:border-stone-300'
                      }`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#9c4913] pt-2">
                            {card.tagline}
                          </span>
                          <button
                            type="button"
                            onClick={() => onOpenHelp(card.modalKey)}
                            aria-label={`Ayuda sobre ${card.shortName}`}
                            className="min-w-[48px] min-h-[48px] px-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold cursor-pointer flex items-center justify-center gap-1 shrink-0"
                          >
                            <HelpCircle className="w-4 h-4 shrink-0" />
                            <span>(?)</span>
                          </button>
                        </div>

                        <h3 className="text-base font-bold text-stone-900">{card.shortName}</h3>
                        <p className="text-xs text-stone-600 leading-relaxed">{card.description}</p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-stone-100">
                        <button
                          type="button"
                          onClick={() => onChangeQuote({ printMaterial: card.id })}
                          className={`w-full min-h-[48px] rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-[#b85a1c] text-white'
                              : 'bg-stone-100 hover:bg-stone-200 text-stone-800'
                          }`}
                        >
                          {isSelected ? '✅ Seleccionado' : 'Elegir acabado'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Impresión física opcional de etiquetas */}
            <div className="p-4 sm:p-5 rounded-2xl border border-stone-200 bg-stone-50/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-sm font-bold text-stone-900">
                  🖨️ ¿Deseas también impresión física de tus etiquetas? (${PHYSICAL_LABEL_UNIT_PRICE.toFixed(2)} MXN / pza)
                </div>
                <p className="text-xs text-stone-600">
                  Si prefieres solo los archivos digitales para imprimir por tu cuenta, déjalo desactivado.
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                {quote.includePhysicalLabels && (
                  <select
                    aria-label="Cantidad de etiquetas impresas"
                    value={quote.labelQuantity}
                    onChange={(e) => onChangeQuote({ labelQuantity: Number(e.target.value) })}
                    className="min-h-[48px] px-3 rounded-xl border border-stone-300 bg-white text-sm font-bold text-stone-900"
                  >
                    <option value={100}>100 pzs</option>
                    <option value={250}>250 pzs</option>
                    <option value={500}>500 pzs</option>
                    <option value={1000}>1,000 pzs</option>
                  </select>
                )}
                <button
                  type="button"
                  onClick={() =>
                    onChangeQuote({ includePhysicalLabels: !quote.includePhysicalLabels })
                  }
                  className={`min-h-[48px] px-4 rounded-xl text-sm font-bold border-2 cursor-pointer transition-colors ${
                    quote.includePhysicalLabels
                      ? 'border-stone-900 bg-stone-900 text-white'
                      : 'border-stone-300 bg-white text-stone-800 hover:bg-stone-100'
                  }`}
                >
                  {quote.includePhysicalLabels ? '✅ Imprimir lote' : 'Solo digital ($0)'}
                </button>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* NUEVO BLOQUE FUNCIONAL CON IMAGEN DE EJEMPLO: De tu idea a una marca funcional */}
      <section className="bg-amber-50/40 p-6 sm:p-8 rounded-3xl border border-amber-200 shadow-xs space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
          {/* Imagen real de ejemplo */}
          <div className="lg:col-span-5 space-y-3">
            <div className="rounded-2xl overflow-hidden border border-amber-200 bg-white shadow-sm">
              <img
                src={IMAGES.labelExample}
                alt="Ejemplo real de frasco hexagonal con etiqueta profesional, sello de garantía en tapa y sellos NOM-051"
                referrerPolicy="no-referrer"
                onError={handleImageError}
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="flex flex-wrap gap-2 text-xs font-semibold text-stone-700">
              <span className="px-2.5 py-1 rounded-lg bg-white border border-amber-200">
                🍯 Ejemplo real de etiqueta
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-white border border-amber-200">
                📐 Troquel + sello en tapa
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-white border border-amber-200">
                🛡️ Sellos NOM-051 incluidos
              </span>
            </div>
          </div>

          {/* Personalización visual funcional que se envía en la cotización */}
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-1.5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#9c4913] block">
                ✨ Inspiración y Personalización Visual
              </span>
              <h2 className="text-xl sm:text-2xl font-bold font-serif text-stone-900 leading-tight">
                De una idea o boceto a una etiqueta lista para tienda 🏪
              </h2>
              <p className="text-sm text-stone-700 leading-relaxed">
                Si ya tienes un boceto a mano o una imagen de referencia, la convertimos en un diseño vectorial nítido con tipografía legible, contraste real de impresión y espacio exacto para sellos y código de barras. Elige aquí tus preferencias para incluirlas en tu pedido:
              </p>
            </div>

            {/* Paleta de colores funcional */}
            <div className="space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-wider text-stone-700">
                🎨 Paleta de colores preferida:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {COLOR_PALETTES.map((pal) => {
                  const isActive = briefing.colorPalette === pal.id;
                  return (
                    <button
                      key={pal.id}
                      type="button"
                      onClick={() => onChangeBriefing({ colorPalette: pal.id })}
                      className={`min-h-[48px] px-3.5 py-2.5 rounded-xl border-2 text-left text-xs sm:text-sm font-bold flex items-center gap-2.5 cursor-pointer transition-all ${
                        isActive
                          ? 'border-stone-900 bg-stone-900 text-white shadow-xs'
                          : 'border-stone-200 bg-white hover:border-amber-400 text-stone-800'
                      }`}
                    >
                      <span className={`w-3.5 h-3.5 rounded-full shrink-0 border border-black/10 ${pal.swatch}`} />
                      <span className="truncate">
                        {pal.emoji} {pal.id}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Elementos clave funcionales */}
            <div className="space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-wider text-stone-700">
                🖼️ Elementos que te gustaría ver en tu etiqueta:
              </div>
              <div className="flex flex-wrap gap-2">
                {SYMBOL_OPTIONS.map((sym) => {
                  const isActive = briefing.preferredSymbols.includes(sym.id);
                  return (
                    <button
                      key={sym.id}
                      type="button"
                      onClick={() => toggleSymbol(sym.id)}
                      className={`min-h-[44px] px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-bold cursor-pointer transition-colors ${
                        isActive
                          ? 'border-[#b85a1c] bg-[#b85a1c] text-white'
                          : 'border-stone-200 bg-white hover:bg-amber-50 text-stone-800'
                      }`}
                    >
                      {sym.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BLOQUE INDEPENDIENTE 2: Cumplimiento Normativo (NOM-051) */}
      <section className="bg-white p-6 sm:p-8 rounded-3xl border-2 border-emerald-700/30 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-100 pb-5">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-800">
              <ShieldCheck className="w-4 h-4" />
              <span>🛡️ Bloque 2 · Cumplimiento Normativo (NOM-051)</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-stone-900">
              📋 Adecuación legal NOM-051-SCFI/SSA1-2010
            </h2>
            <p className="text-sm text-stone-600">
              Servicio técnico independiente para evitar rechazos o multas en tiendas y supermercados (${NOM051_COMPLIANCE_PRICE.toFixed(0)} MXN pago único).
            </p>
          </div>

          <button
            type="button"
            onClick={() => onChangeQuote({ includeNom051: !quote.includeNom051 })}
            className={`min-h-[52px] px-5 py-3 rounded-2xl border-2 flex items-center gap-3 cursor-pointer transition-all shrink-0 ${
              quote.includeNom051
                ? 'border-emerald-700 bg-emerald-50 text-emerald-950'
                : 'border-stone-200 bg-stone-50 text-stone-600 hover:border-stone-300'
            }`}
          >
            <span className="text-sm font-bold">
              {quote.includeNom051
                ? `✅ Incluida NOM-051 ($${NOM051_COMPLIANCE_PRICE} MXN)`
                : 'Sin adecuación NOM-051'}
            </span>
            <div
              className={`w-11 h-6 flex items-center rounded-full p-1 transition-colors ${
                quote.includeNom051 ? 'bg-emerald-700' : 'bg-stone-300'
              }`}
            >
              <div
                className={`bg-white w-4 h-4 rounded-full shadow-xs transform transition-transform ${
                  quote.includeNom051 ? 'translate-x-5' : ''
                }`}
              />
            </div>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="p-4 rounded-2xl bg-emerald-50/40 border border-emerald-200/70 space-y-1.5">
            <div className="font-bold text-stone-900 flex items-center gap-2">
              <span aria-hidden="true">📊</span>
              <span>Tabla Nutrimental y Sellos</span>
            </div>
            <p className="text-xs text-stone-600 leading-relaxed">
              Cálculo y trazado exacto de tabla nutrimental y octágonos negros de advertencia según la formulación de tu producto.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-emerald-50/40 border border-emerald-200/70 space-y-1.5">
            <div className="font-bold text-stone-900 flex items-center gap-2">
              <span aria-hidden="true">⚖️</span>
              <span>Denominación y Declaraciones</span>
            </div>
            <p className="text-xs text-stone-600 leading-relaxed">
              Contenido neto en milímetros reglamentarios, lista de ingredientes, razón social, lote y fecha de caducidad.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-emerald-50/40 border border-emerald-200/70 space-y-1.5">
            <div className="font-bold text-stone-900 flex items-center gap-2">
              <span aria-hidden="true">🛒</span>
              <span>Código de Barras EAN-13</span>
            </div>
            <p className="text-xs text-stone-600 leading-relaxed">
              Inserción en blanco y negro de alto contraste validado para lectura inmediata en escáneres de supermercado.
            </p>
          </div>
        </div>
      </section>

      {/* Navegación */}
      <div className="pt-4 border-t border-stone-200 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[48px] px-6 py-3 rounded-2xl border border-stone-300 bg-white hover:bg-stone-100 text-stone-700 text-sm font-bold transition-colors cursor-pointer text-center"
        >
          ← Volver a Miel y Envases
        </button>

        <button
          type="button"
          onClick={onNext}
          className="min-h-[52px] px-8 py-3.5 rounded-2xl bg-[#b85a1c] hover:bg-[#9c4913] text-white text-base font-bold shadow-md transition-all active:scale-95 cursor-pointer text-center"
        >
          Ver Resumen y Enviar por WhatsApp (Paso 4) →
        </button>
      </div>
    </div>
  );
};

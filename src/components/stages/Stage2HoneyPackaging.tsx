import React from 'react';
import { HelpCircle } from 'lucide-react';
import {
  HONEY_OPTIONS,
  PACKAGING_OPTIONS,
  calculateQuoteTotals,
} from '../../data/mockData';
import { QuoteConfig } from '../../types/workflow';
import { handleImageError } from '../../utils/imageFallback';

interface Stage2HoneyPackagingProps {
  quote: QuoteConfig;
  onChangeQuote: (updated: Partial<QuoteConfig>) => void;
  onOpenHelp: (key: string) => void;
  onNext: () => void;
  onSkipStage2: () => void;
  onBack: () => void;
}

export const Stage2HoneyPackaging: React.FC<Stage2HoneyPackagingProps> = ({
  quote,
  onChangeQuote,
  onOpenHelp,
  onNext,
  onSkipStage2,
  onBack,
}) => {
  const totals = calculateQuoteTotals(quote);
  const selectedHoney =
    HONEY_OPTIONS.find((h) => h.id === quote.selectedHoneyId) || HONEY_OPTIONS[0];
  const selectedJar =
    PACKAGING_OPTIONS.find((j) => j.id === quote.selectedJarId) || PACKAGING_OPTIONS[0];

  const isOwnJar = !quote.includeContainers || selectedJar.isOwnContainer || quote.selectedJarId === 'no-jar';

  return (
    <div className="space-y-10 py-2">
      {/* Encabezado + Botón claro para omitir */}
      <div className="border-b border-stone-200 pb-6 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <span className="text-xs sm:text-sm font-bold text-[#9c4913] uppercase tracking-wider block">
            Etapa 2 de 4 · Miel y Envases (Opcional)
          </span>
          <h1 className="text-2xl sm:text-4xl font-bold font-serif text-stone-900 leading-tight">
            Elige miel pura y/o envases Melixa
          </h1>
          <p className="text-stone-600 text-base sm:text-lg leading-relaxed">
            Si ya tienes tus frascos o solo buscas diseño de etiqueta y NOM-051, puedes omitir esta etapa sin afectar tu cotización.
          </p>
        </div>

        <button
          type="button"
          onClick={onSkipStage2}
          className="min-h-[48px] px-5 py-3 rounded-2xl border-2 border-stone-300 bg-white hover:bg-stone-100 text-stone-900 text-sm font-bold transition-colors cursor-pointer shrink-0"
        >
          Omitir Miel y Envases (Solo Etiquetas) →
        </button>
      </div>

      {/* BLOQUE A: Central de Mieles Mexicanas */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-xs font-semibold text-stone-500 block">
              Por Central de Mieles Mexicanas
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-stone-900">
              A. Selección de Miel Pura (Opcional)
            </h2>
            <p className="text-sm text-stone-500">
              Activa esta opción si deseas surtido de miel 100% pura envasada o por cubeta de 27 kg.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onChangeQuote({ includePureHoney: !quote.includePureHoney })}
            className={`min-h-[48px] px-4 py-2.5 rounded-2xl border-2 flex items-center gap-3 cursor-pointer transition-colors shrink-0 ${
              quote.includePureHoney
                ? 'border-[#b85a1c] bg-amber-50 text-stone-900'
                : 'border-stone-200 bg-white text-stone-600 hover:border-stone-300'
            }`}
          >
            <span className="text-sm font-bold">
              {quote.includePureHoney ? '✓ Incluir miel pura' : 'No necesito miel'}
            </span>
            <div
              className={`w-11 h-6 flex items-center rounded-full p-1 transition-colors ${
                quote.includePureHoney ? 'bg-[#b85a1c]' : 'bg-stone-300'
              }`}
            >
              <div
                className={`bg-white w-4 h-4 rounded-full shadow-xs transform transition-transform ${
                  quote.includePureHoney ? 'translate-x-5' : ''
                }`}
              />
            </div>
          </button>
        </div>

        {quote.includePureHoney && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {HONEY_OPTIONS.map((honey) => {
                const isSelected = quote.selectedHoneyId === honey.id;
                return (
                  <button
                    key={honey.id}
                    type="button"
                    onClick={() => onChangeQuote({ selectedHoneyId: honey.id })}
                    className={`p-4 rounded-2xl border-2 text-left transition-all cursor-pointer flex gap-3.5 items-center ${
                      isSelected
                        ? 'border-[#b85a1c] bg-amber-50/70 ring-1 ring-[#b85a1c]'
                        : 'border-stone-200 bg-white hover:border-stone-300'
                    }`}
                  >
                    <img
                      src={honey.image}
                      alt={honey.name}
                      referrerPolicy="no-referrer"
                      onError={handleImageError}
                      className="w-20 h-20 rounded-xl object-cover shrink-0 border border-stone-100"
                    />
                    <div className="min-w-0 space-y-1">
                      <div className="text-sm font-bold text-stone-900 leading-snug">
                        {honey.name}
                      </div>
                      <div className="text-xs text-stone-500">{honey.origin}</div>
                      <div className="text-sm font-bold text-[#9c4913] tabular-nums">
                        {honey.unitLabel}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {selectedHoney.isBulkBucket && (
              <div className="bg-white p-5 rounded-2xl border border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-base font-bold text-stone-900">
                    Cantidad de Cubetas a Granel (27 kg c/u)
                  </div>
                  <div className="text-xs text-stone-500">
                    Precio por cubeta hermética grado alimenticio: $2,970.00 MXN
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {[1, 2, 4, 8].map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => onChangeQuote({ bulkBuckets: b })}
                      className={`min-h-[48px] min-w-[48px] px-4 rounded-xl font-bold text-sm border cursor-pointer ${
                        quote.bulkBuckets === b
                          ? 'bg-stone-900 text-white border-stone-900'
                          : 'bg-stone-50 text-stone-800 border-stone-200 hover:bg-stone-100'
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </section>

      {/* BLOQUE B: Envases Melixa */}
      <section className="border-t border-stone-200/80 pt-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-xs font-semibold text-stone-500 block">
              Por Envases Melixa
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-stone-900">
              B. Frascos y Botellas (Vidrio, PET y Goteros)
            </h2>
            <p className="text-sm text-stone-500">
              Selecciona el modelo y capacidad en texto claro. Todas las imágenes son limpias y sin etiquetas pegadas.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenHelp('jar_catalog')}
            className="min-h-[48px] px-4 py-2 rounded-xl bg-white hover:bg-stone-100 border border-stone-300 text-stone-800 text-sm font-bold inline-flex items-center gap-2 cursor-pointer self-start sm:self-auto"
          >
            <HelpCircle className="w-4 h-4 text-[#b85a1c]" />
            <span>Ayuda sobre envases (?)</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PACKAGING_OPTIONS.map((jar) => {
            const isSelected =
              (jar.isOwnContainer && isOwnJar) ||
              (quote.includeContainers && jar.id === quote.selectedJarId);

            return (
              <div
                key={jar.id}
                className={`p-4 rounded-3xl border-2 text-left transition-all flex flex-col justify-between bg-white ${
                  isSelected
                    ? 'border-[#b85a1c] bg-amber-50/40 ring-1 ring-[#b85a1c] shadow-sm'
                    : 'border-stone-200 hover:border-stone-300'
                }`}
              >
                <div>
                  <button
                    type="button"
                    onClick={() =>
                      onChangeQuote({
                        includeContainers: !jar.isOwnContainer,
                        selectedJarId: jar.id,
                        selectedJarVariantLabel: jar.variants[0].label,
                      })
                    }
                    className="w-full aspect-[4/3] rounded-2xl overflow-hidden bg-stone-100 mb-3 border border-stone-100 block cursor-pointer"
                  >
                    <img
                      src={jar.image}
                      alt={jar.name}
                      referrerPolicy="no-referrer"
                      onError={handleImageError}
                      className="w-full h-full object-cover"
                    />
                  </button>

                  <div className="space-y-1.5">
                    <div className="text-xs font-semibold text-stone-500">{jar.material}</div>
                    <h3 className="text-lg font-bold text-stone-900 leading-tight">{jar.name}</h3>
                    <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                      {jar.description}
                    </p>
                  </div>

                  {/* Selectores de capacidad */}
                  <div className="flex flex-wrap gap-2 pt-3">
                    {jar.variants.map((v) => {
                      const isVarActive =
                        isSelected && quote.selectedJarVariantLabel === v.label;
                      return (
                        <button
                          key={v.label}
                          type="button"
                          onClick={() =>
                            onChangeQuote({
                              includeContainers: !jar.isOwnContainer,
                              selectedJarId: jar.id,
                              selectedJarVariantLabel: v.label,
                            })
                          }
                          className={`min-h-[44px] px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                            isVarActive
                              ? 'bg-stone-900 text-white border-stone-900'
                              : 'bg-stone-50 hover:bg-stone-100 text-stone-800 border-stone-200'
                          }`}
                        >
                          {v.label}
                          {v.unitPrice > 0 ? ` · $${v.unitPrice.toFixed(2)}` : ''}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-stone-500">
                    {jar.isOwnContainer ? 'Solo diseño / etiquetas' : `Mínimo ${jar.minOrder} pzs`}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onChangeQuote({
                        includeContainers: !jar.isOwnContainer,
                        selectedJarId: jar.id,
                        selectedJarVariantLabel:
                          isSelected && quote.selectedJarVariantLabel
                            ? quote.selectedJarVariantLabel
                            : jar.variants[0].label,
                      })
                    }
                    className={`min-h-[48px] px-4 rounded-xl text-sm font-bold cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-[#b85a1c] text-white'
                        : 'bg-stone-100 hover:bg-stone-200 text-stone-800'
                    }`}
                  >
                    {isSelected ? '✓ Seleccionado' : 'Elegir'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Volumen de piezas (si seleccionó envase Melixa) */}
        {!isOwnJar && (
          <div className="bg-white p-6 rounded-3xl border border-stone-200 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="text-lg font-bold text-stone-900">
                Cantidad de envases ({selectedJar.name} · {quote.selectedJarVariantLabel})
              </div>
              <div className="text-xl font-bold text-stone-900 tabular-nums">
                {quote.quantity} piezas
                {totals.discountPercent > 0 && (
                  <span className="ml-2 text-xs font-bold text-emerald-700">
                    (-{(totals.discountPercent * 100).toFixed(0)}% mayoreo)
                  </span>
                )}
              </div>
            </div>

            <input
              type="range"
              min={12}
              max={500}
              step={12}
              value={quote.quantity}
              onChange={(e) => onChangeQuote({ quantity: Number(e.target.value) })}
              aria-label="Cantidad de piezas de envase"
              className="w-full accent-[#b85a1c] cursor-pointer h-3 bg-stone-200 rounded-lg"
            />

            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
              {[12, 24, 48, 120, 240, 500].map((qty) => (
                <button
                  key={qty}
                  type="button"
                  onClick={() => onChangeQuote({ quantity: qty })}
                  className={`min-h-[48px] px-3 py-2 text-sm font-bold rounded-xl border transition-colors cursor-pointer ${
                    quote.quantity === qty
                      ? 'bg-stone-900 text-white border-stone-900'
                      : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                  }`}
                >
                  {qty} pzs
                </button>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Subtotal parcial y navegación */}
      <div className="pt-6 border-t border-stone-200 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-white p-5 rounded-2xl border border-stone-200">
          <div className="text-sm font-semibold text-stone-600">
            Subtotal acumulado en Miel y Envases:
          </div>
          <div className="text-2xl font-bold font-serif text-stone-900 tabular-nums">
            ${(totals.jarsSubtotal - totals.packagingDiscount + totals.honeySubtotal).toFixed(2)} MXN
          </div>
        </div>

        <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[48px] px-6 py-3 rounded-2xl border border-stone-300 bg-white hover:bg-stone-100 text-stone-700 text-sm font-bold transition-colors cursor-pointer text-center"
          >
            ← Volver a Tu Negocio
          </button>

          <button
            type="button"
            onClick={onNext}
            className="min-h-[52px] px-8 py-3.5 rounded-2xl bg-[#b85a1c] hover:bg-[#9c4913] text-white text-base font-bold shadow-md transition-all active:scale-95 cursor-pointer text-center"
          >
            Continuar a Diseño y Norma NOM-051 (Paso 3) →
          </button>
        </div>
      </div>
    </div>
  );
};

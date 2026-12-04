import React from 'react';
import { HelpCircle, ExternalLink, Check } from 'lucide-react';
import {
  IMAGES,
  HONEY_OPTIONS,
  PACKAGING_OPTIONS,
  SOCIAL_LINKS,
} from '../../data/mockData';
import { HoneyVarietyId } from '../../types/workflow';
import { handleImageError } from '../../utils/imageFallback';

interface HomeLandingProps {
  onStartQuoter: () => void;
  onStartLabelOnly: () => void;
  onQuickSelectHoney: (honeyId: HoneyVarietyId) => void;
  onQuickSelectJar: (jarId: string, variantLabel: string) => void;
  onOpenHelp: (key: string) => void;
}

export const HomeLanding: React.FC<HomeLandingProps> = ({
  onStartQuoter,
  onStartLabelOnly,
  onQuickSelectHoney,
  onQuickSelectJar,
  onOpenHelp,
}) => {
  return (
    <div className="space-y-16 sm:space-y-24 py-2">
      {/* 1. Hero Section Limpio */}
      <section className="relative rounded-3xl overflow-hidden bg-stone-900 text-white min-h-[420px] sm:min-h-[460px] flex flex-col justify-end p-6 sm:p-12 lg:p-14 shadow-lg">
        <img
          src={IMAGES.hero}
          alt="Miel pura mexicana y envases de vidrio limpios de Grupo Global Agronext"
          referrerPolicy="no-referrer"
          onError={handleImageError}
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/75 to-transparent" />

        <div className="relative z-10 max-w-2xl space-y-5">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-semibold text-amber-200">
            <span>Hecho en San Luis Potosí</span>
            <span aria-hidden="true">·</span>
            <span>Miel Pura de Cosecha</span>
            <span aria-hidden="true">·</span>
            <span>Envases y Etiquetas NOM-051</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold font-serif text-white tracking-tight leading-tight text-balance">
            De la tierra al envase.
          </h1>

          <p className="text-stone-200 text-base sm:text-xl font-normal leading-relaxed">
            Cotiza miel pura a mayoreo, envases de vidrio o PET y el diseño profesional de tu etiqueta con norma NOM-051 en un solo lugar.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row gap-3.5">
            <button
              type="button"
              onClick={onStartQuoter}
              className="w-full sm:w-auto min-h-[52px] py-3.5 px-7 bg-[#b85a1c] hover:bg-[#9c4913] text-white text-base sm:text-lg font-bold rounded-2xl transition-all shadow-md active:scale-95 cursor-pointer text-center"
            >
              Cotizar en 4 Pasos →
            </button>
            <button
              type="button"
              onClick={onStartLabelOnly}
              className="w-full sm:w-auto min-h-[52px] py-3.5 px-7 bg-stone-800/90 hover:bg-stone-700 text-white text-base sm:text-lg font-bold rounded-2xl border border-stone-600 transition-all active:scale-95 cursor-pointer text-center"
            >
              Solo Diseño / Etiquetas
            </button>
          </div>
        </div>
      </section>

      {/* 2. Catálogo de Miel Pura (Subtítulo discreto: Por Central de Mieles Mexicanas) */}
      <section
        id="central-mieles"
        className="scroll-mt-28 space-y-8 border-t border-stone-200/80 pt-12"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs sm:text-sm font-semibold text-stone-500 block">
              Por Central de Mieles Mexicanas
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold font-serif text-stone-900 leading-tight">
              Catálogo de miel pura y venta a granel
            </h2>
            <p className="text-stone-600 text-base sm:text-lg">
              Cosechas seleccionadas del Altiplano y la Huasteca potosina, disponibles para envasado directo o por cubeta de 27 kg.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onQuickSelectHoney('mezquite')}
            className="min-h-[48px] px-5 py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-sm font-bold transition-colors cursor-pointer self-start md:self-auto shrink-0"
          >
            Cotizar Miel Pura →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {HONEY_OPTIONS.map((honey) => (
            <div
              key={honey.id}
              className="bg-white rounded-3xl border border-stone-200 overflow-hidden flex flex-col justify-between hover:border-[#b85a1c] hover:shadow-md transition-all"
            >
              <div className="aspect-[4/3] w-full bg-stone-100 overflow-hidden">
                <img
                  src={honey.image}
                  alt={honey.name}
                  referrerPolicy="no-referrer"
                  onError={handleImageError}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-1.5">
                  <div className="text-xs font-semibold text-stone-500">
                    {honey.origin} · {honey.presentation}
                  </div>
                  <h3 className="text-lg font-bold text-stone-900 leading-snug">
                    {honey.name}
                  </h3>
                  <p className="text-sm text-stone-600 leading-relaxed">
                    {honey.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-stone-100 flex items-center justify-between gap-3">
                  <span className="text-base font-bold text-[#9c4913] tabular-nums">
                    {honey.unitLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => onQuickSelectHoney(honey.id)}
                    className="min-h-[48px] px-4 py-2 rounded-xl bg-amber-50 hover:bg-[#b85a1c] text-[#9c4913] hover:text-white text-sm font-bold border border-amber-200 hover:border-[#b85a1c] transition-colors cursor-pointer shrink-0"
                  >
                    Cotizar →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Catálogo de Envases (Subtítulo discreto: Por Envases Melixa) */}
      <section
        id="envases-melixa"
        className="scroll-mt-28 space-y-8 border-t border-stone-200/80 pt-12"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs sm:text-sm font-semibold text-stone-500 block">
              Por Envases Melixa
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold font-serif text-stone-900 leading-tight">
              Vidrio grado alimenticio, PET y goteros ámbar
            </h2>
            <p className="text-stone-600 text-base sm:text-lg">
              Envases limpios listos para tu marca con tapa hermética incluida. Si ya cuentas con tus frascos, elige Envase Propio.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenHelp('jar_catalog')}
            className="min-h-[48px] px-5 py-2.5 rounded-xl bg-white hover:bg-stone-100 text-stone-800 text-sm font-bold border border-stone-300 transition-colors cursor-pointer inline-flex items-center gap-2 self-start md:self-auto shrink-0"
          >
            <HelpCircle className="w-4 h-4 text-[#b85a1c]" />
            <span>Detalles de envases (?)</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PACKAGING_OPTIONS.map((jar) => {
            const firstVariant = jar.variants[0];
            return (
              <div
                key={jar.id}
                className="bg-white rounded-3xl border border-stone-200 overflow-hidden flex flex-col justify-between hover:border-[#b85a1c] hover:shadow-md transition-all"
              >
                <div className="aspect-[4/3] w-full bg-stone-100 overflow-hidden">
                  <img
                    src={jar.image}
                    alt={`${jar.name} — ${jar.material}`}
                    referrerPolicy="no-referrer"
                    onError={handleImageError}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="text-xs font-semibold text-stone-500">
                      {jar.material}
                    </div>
                    <h3 className="text-lg font-bold text-stone-900 leading-snug">
                      {jar.name}
                    </h3>
                    <p className="text-sm text-stone-600 leading-relaxed">
                      {jar.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {jar.variants.map((v) => (
                        <button
                          key={v.label}
                          type="button"
                          onClick={() => onQuickSelectJar(jar.id, v.label)}
                          className="min-h-[40px] px-3 py-1 rounded-lg bg-stone-100 hover:bg-amber-100 text-stone-800 text-xs font-bold border border-stone-200 transition-colors cursor-pointer"
                        >
                          {v.label}
                          {v.unitPrice > 0 ? ` · $${v.unitPrice.toFixed(2)}` : ''}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-stone-100 flex items-center justify-between gap-3">
                    <div className="text-sm font-bold text-[#9c4913] tabular-nums">
                      {jar.isOwnContainer
                        ? 'Sin costo de envase'
                        : `Desde $${firstVariant.unitPrice.toFixed(2)} MXN`}
                    </div>
                    <button
                      type="button"
                      onClick={() => onQuickSelectJar(jar.id, firstVariant.label)}
                      className="min-h-[48px] px-4 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-sm font-bold transition-colors cursor-pointer shrink-0"
                    >
                      Elegir →
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Diseño y NOM-051 (Subtítulo discreto: Por Estudio Hexagonal) */}
      <section
        id="estudio-hexagonal"
        className="scroll-mt-28 space-y-8 border-t border-stone-200/80 pt-12"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 rounded-3xl overflow-hidden border border-stone-200 shadow-sm bg-white">
            <img
              src={IMAGES.labelMaterials}
              alt="Muestras limpias de sustratos para etiqueta: plástico impermeable, papel kraft y papel brillante"
              referrerPolicy="no-referrer"
              onError={handleImageError}
              className="w-full h-auto object-cover"
            />
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs sm:text-sm font-semibold text-stone-500">
                  Por Estudio Hexagonal
                </span>
                <a
                  href={SOCIAL_LINKS.estudioHexagonalWeb}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-stone-500 hover:text-[#9c4913] inline-flex items-center gap-1 underline underline-offset-4"
                >
                  <span>hexagonalstudio.com.mx</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
              <h2 className="text-2xl sm:text-4xl font-bold font-serif text-stone-900 leading-tight">
                Diseño de marca profesional separado de la norma NOM-051
              </h2>
              <p className="text-stone-600 text-base sm:text-lg leading-relaxed">
                No necesitas comprar frascos ni miel para trabajar tu etiqueta con nosotros. Puedes contratar únicamente tu identidad gráfica, únicamente tu adecuación técnica NOM-051, o el paquete completo.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-stone-200 space-y-2">
                <div className="text-sm font-bold text-stone-900">
                  1. Diseño de Identidad y Etiqueta
                </div>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  De una idea o imagen generada por IA a una marca funcional, legible y adaptable a cualquier troquel.
                </p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-stone-200 space-y-2">
                <div className="text-sm font-bold text-stone-900">
                  2. Cumplimiento Norma NOM-051
                </div>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  Tabla nutrimental, sellos de advertencia, lote/caducidad y código de barras listos para autoservicio.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onStartLabelOnly}
              className="w-full sm:w-auto min-h-[52px] px-7 py-3.5 bg-[#b85a1c] hover:bg-[#9c4913] text-white text-base font-bold rounded-2xl shadow-md transition-all cursor-pointer"
            >
              Cotizar solo Diseño / NOM-051 →
            </button>
          </div>
        </div>
      </section>

      {/* 5. Casos de Éxito (Transformación en Anaquel · Foto demostrativa) */}
      <section
        id="trashumante"
        className="scroll-mt-28 space-y-8 border-t border-stone-200/80 pt-12"
      >
        <div className="space-y-2 max-w-2xl">
          <span className="text-xs sm:text-sm font-semibold text-stone-500 block">
            Casos de éxito reales en anaquel
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold font-serif text-stone-900 leading-tight">
            Productores que pasaron de envase casero a tienda formal
          </h2>
          <p className="text-stone-600 text-base sm:text-lg">
            Con una etiqueta profesional, resistente y en regla con la norma NOM-051, tus frascos entran directo a tiendas gourmet y autoservicios.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-stone-200 shadow-sm bg-white">
            <img
              src={IMAGES.successShelf}
              alt="Anaquel de tienda gourmet con frascos terminados de miel y salsas artesanales listos para venta"
              referrerPolicy="no-referrer"
              onError={handleImageError}
              className="w-full h-auto object-cover"
            />
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white p-6 sm:p-7 rounded-3xl border border-stone-200 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 flex items-center gap-1.5">
                <Check className="w-4 h-4" />
                <span>Caso Miel Pura · San Luis Potosí</span>
              </div>
              <p className="text-stone-800 text-base sm:text-lg italic leading-relaxed">
                “Logré entrar a mi primera tienda artesanal gracias a mi nueva etiqueta. La gente ya no me pide rebaja porque el frasco se ve formal y confiable.”
              </p>
              <div className="pt-2 border-t border-stone-100">
                <div className="font-bold text-stone-900">Don Carlos Mendoza</div>
                <div className="text-xs text-stone-500">Apiario Luna Real · Tarro Hexagonal 500g + NOM-051</div>
              </div>
            </div>

            <div className="bg-white p-6 sm:p-7 rounded-3xl border border-stone-200 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 flex items-center gap-1.5">
                <Check className="w-4 h-4" />
                <span>Caso Salsa Macha · Zona Media</span>
              </div>
              <p className="text-stone-800 text-base sm:text-lg italic leading-relaxed">
                “Ya tenía mis frascos pero mis etiquetas de papel se manchaban de aceite. Con el plástico impermeable y la tabla NOM-051 pude vender en supermercados regionales.”
              </p>
              <div className="pt-2 border-t border-stone-100">
                <div className="font-bold text-stone-900">Elena Morales</div>
                <div className="text-xs text-stone-500">Salsas El Altiplano · Solo Diseño + NOM-051</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

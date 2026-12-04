import React from 'react';
import { PRODUCT_CATEGORIES } from '../../data/mockData';
import { BriefingData, ProductCategory, QuoteConfig } from '../../types/workflow';

interface Stage1BusinessProps {
  quote: QuoteConfig;
  briefing: BriefingData;
  onChangeQuote: (updated: Partial<QuoteConfig>) => void;
  onChangeBriefing: (updated: Partial<BriefingData>) => void;
  onNext: () => void;
  onSkipToDesign: () => void;
  onBackHome: () => void;
}

export const Stage1Business: React.FC<Stage1BusinessProps> = ({
  quote,
  briefing,
  onChangeQuote,
  onChangeBriefing,
  onNext,
  onSkipToDesign,
  onBackHome,
}) => {
  const handleSelectCategory = (catId: ProductCategory, label: string) => {
    onChangeQuote({
      productCategory: catId,
      includePureHoney: catId === 'miel' ? quote.includePureHoney : false,
    });
    onChangeBriefing({ productType: label });
  };

  return (
    <div className="space-y-10 py-2">
      <div className="border-b border-stone-200 pb-6 space-y-2">
        <span className="text-xs sm:text-sm font-bold text-[#9c4913] uppercase tracking-wider block">
          Etapa 1 de 4 · Tu Negocio y Giro
        </span>
        <h1 className="text-2xl sm:text-4xl font-bold font-serif text-stone-900 leading-tight">
          Cuéntanos de tu producto y contacto
        </h1>
        <p className="text-stone-600 text-base sm:text-lg max-w-2xl leading-relaxed">
          Elige qué produces y dinos a qué nombre preparamos tu cotización. Puedes cotizar el paquete completo o pasar directo a diseño de etiquetas.
        </p>
      </div>

      {/* 1. Giro del producto */}
      <section className="space-y-4">
        <h2 className="text-lg sm:text-xl font-bold text-stone-900">
          1. ¿Qué producto elaboras o vendes?
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {PRODUCT_CATEGORIES.map((cat) => {
            const isSelected = quote.productCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleSelectCategory(cat.id, cat.label)}
                className={`min-h-[68px] p-4 rounded-2xl border-2 text-left transition-all flex items-start gap-3 cursor-pointer active:scale-[0.98] ${
                  isSelected
                    ? 'border-[#b85a1c] bg-amber-50/70 text-stone-900 shadow-xs'
                    : 'border-stone-200 bg-white hover:border-stone-300 text-stone-800'
                }`}
              >
                <span className="text-2xl shrink-0 mt-0.5">{cat.icon}</span>
                <div className="min-w-0">
                  <div className="text-base font-bold leading-snug">{cat.label}</div>
                  <div className="text-xs text-stone-500 mt-0.5 leading-snug">
                    {cat.shortDesc}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. Datos de contacto */}
      <section className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 space-y-6">
        <div className="space-y-1">
          <h2 className="text-lg sm:text-xl font-bold text-stone-900">
            2. Tus datos de contacto
          </h2>
          <p className="text-sm text-stone-500">
            Para personalizar tu presupuesto y enviarte la propuesta por WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="brandName" className="text-sm font-bold text-stone-800 block mb-1.5">
              Nombre de tu marca o negocio
            </label>
            <input
              id="brandName"
              type="text"
              value={briefing.brandName}
              onChange={(e) => onChangeBriefing({ brandName: e.target.value })}
              placeholder="Ej: Apiario Luna Real, Salsas El Campo"
              className="w-full min-h-[48px] px-4 py-3 text-base bg-stone-50 border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#b85a1c] text-stone-900"
            />
          </div>

          <div>
            <label htmlFor="producerName" className="text-sm font-bold text-stone-800 block mb-1.5">
              Tu nombre completo
            </label>
            <input
              id="producerName"
              type="text"
              value={briefing.producerName}
              onChange={(e) => onChangeBriefing({ producerName: e.target.value })}
              placeholder="Ej: Carlos Mendoza"
              className="w-full min-h-[48px] px-4 py-3 text-base bg-stone-50 border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#b85a1c] text-stone-900"
            />
          </div>

          <div>
            <label htmlFor="phoneWhatsapp" className="text-sm font-bold text-stone-800 block mb-1.5">
              Teléfono WhatsApp
            </label>
            <input
              id="phoneWhatsapp"
              type="tel"
              value={briefing.phoneWhatsapp}
              onChange={(e) => onChangeBriefing({ phoneWhatsapp: e.target.value })}
              placeholder="Ej: +52 444 829 1102"
              className="w-full min-h-[48px] px-4 py-3 text-base bg-stone-50 border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#b85a1c] text-stone-900"
            />
          </div>

          <div>
            <label htmlFor="originState" className="text-sm font-bold text-stone-800 block mb-1.5">
              Ciudad / Estado de origen
            </label>
            <input
              id="originState"
              type="text"
              value={briefing.originState}
              onChange={(e) => onChangeBriefing({ originState: e.target.value })}
              placeholder="Ej: San Luis Potosí"
              className="w-full min-h-[48px] px-4 py-3 text-base bg-stone-50 border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#b85a1c] text-stone-900"
            />
          </div>
        </div>
      </section>

      {/* 3. Canal de venta */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-lg sm:text-xl font-bold text-stone-900">
            3. ¿Dónde vas a vender tu producto?
          </h2>
          <p className="text-sm text-stone-600">
            Define los requisitos de sellos y código de barras de la norma NOM-051.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          {[
            {
              value: 'Mercados locales y ferias artesanales' as const,
              title: 'Ferias y Mercados Locales',
              desc: 'Venta directa, tianguis y pedidos regionales.',
            },
            {
              value: 'Tiendas gourmet y orgánicas' as const,
              title: 'Tiendas Gourmet y Orgánicas',
              desc: 'Comercios especializados, cafeterías y regalos.',
            },
            {
              value: 'Supermercados nacionales (Walmart, HEB, Chedraui)' as const,
              title: 'Supermercados Nacionales',
              desc: 'Cadenas de autoservicio con código de barras EAN-13.',
            },
          ].map((opt) => {
            const isSel = briefing.futureVisionMarket === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => onChangeBriefing({ futureVisionMarket: opt.value })}
                className={`min-h-[64px] p-4 rounded-2xl border-2 text-left transition-all cursor-pointer active:scale-[0.98] ${
                  isSel
                    ? 'border-stone-900 bg-stone-900 text-white shadow-sm'
                    : 'border-stone-200 bg-white hover:border-stone-300 text-stone-800'
                }`}
              >
                <div className="text-base font-bold">{opt.title}</div>
                <div className={`text-xs mt-1 ${isSel ? 'text-stone-300' : 'text-stone-500'}`}>
                  {opt.desc}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Acciones */}
      <div className="pt-4 border-t border-stone-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackHome}
          className="min-h-[48px] px-5 py-3 rounded-2xl border border-stone-300 bg-white hover:bg-stone-100 text-stone-700 text-sm font-bold transition-colors cursor-pointer text-center"
        >
          ← Volver al Inicio
        </button>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={onSkipToDesign}
            className="min-h-[48px] px-5 py-3 rounded-2xl border border-stone-300 bg-white hover:bg-stone-100 text-stone-800 text-sm font-bold transition-colors cursor-pointer text-center"
          >
            Omitir envases (Ir a Diseño y NOM-051)
          </button>

          <button
            type="button"
            onClick={onNext}
            className="min-h-[52px] px-7 py-3.5 rounded-2xl bg-[#b85a1c] hover:bg-[#9c4913] text-white text-base font-bold shadow-md transition-all active:scale-95 cursor-pointer text-center"
          >
            Continuar a Miel y Envases (Paso 2) →
          </button>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import {
  HONEY_OPTIONS,
  PACKAGING_OPTIONS,
  WHATSAPP_NUMBER,
  calculateQuoteTotals,
} from '../../data/mockData';
import { QuoteConfig, BriefingData } from '../../types/workflow';

interface Stage4SummaryWhatsAppProps {
  quote: QuoteConfig;
  briefing: BriefingData;
  onChangeQuote: (updated: Partial<QuoteConfig>) => void;
  onBack: () => void;
  onEditStage2: () => void;
}

export const Stage4SummaryWhatsApp: React.FC<Stage4SummaryWhatsAppProps> = ({
  quote,
  briefing,
  onChangeQuote,
  onBack,
  onEditStage2,
}) => {
  const [copied, setCopied] = useState(false);

  const totals = calculateQuoteTotals(quote);
  const selectedHoney =
    HONEY_OPTIONS.find((h) => h.id === quote.selectedHoneyId) || HONEY_OPTIONS[0];
  const selectedJar =
    PACKAGING_OPTIONS.find((j) => j.id === quote.selectedJarId) || PACKAGING_OPTIONS[0];
  const isOwnJar =
    !quote.includeContainers ||
    Boolean(selectedJar.isOwnContainer) ||
    quote.selectedJarId === 'no-jar';

  const productLabel = briefing.productType || quote.productCategory || 'Miel de Abeja';
  const brandLabel = briefing.brandName.trim() || 'Por definir';
  const clientLabel = briefing.producerName.trim() || 'Cliente web';

  const honeyLine = quote.includePureHoney
    ? selectedHoney.isBulkBucket
      ? `${selectedHoney.name} (${quote.bulkBuckets} cubeta${quote.bulkBuckets > 1 ? 's' : ''})`
      : `${selectedHoney.name}`
    : 'No incluida';

  const containerLine = isOwnJar
    ? 'Envase propio del cliente / Etapa omitida'
    : `${selectedJar.name} (${quote.selectedJarVariantLabel}) · ${quote.quantity} pzs`;

  const designDetails = quote.includeLabelDesign
    ? `Sí (${briefing.typographicStyle} · Paleta: ${briefing.colorPalette}${
        briefing.preferredSymbols.length > 0
          ? ` · Íconos: ${briefing.preferredSymbols.join(', ')}`
          : ''
      })`
    : 'No solicitado';

  const whatsappSummary =
    `¡Hola Grupo Global Agronext! Solicito esta cotización:\n\n` +
    `• Cliente: ${clientLabel}\n` +
    `• Marca: ${brandLabel}\n` +
    `• Giro / Producto: ${productLabel}\n` +
    `• Venta objetivo: ${briefing.futureVisionMarket}\n` +
    `• Miel pura: ${honeyLine}\n` +
    `• Envase: ${containerLine}\n` +
    `• Diseño de Identidad / Etiqueta: ${designDetails}\n` +
    `• Cumplimiento Norma NOM-051: ${
      quote.includeNom051 ? 'Sí (Tabla, sellos y código de barras)' : 'No solicitado'
    }\n` +
    `${
      quote.includePhysicalLabels
        ? `• Impresión física de etiquetas: ${quote.labelQuantity} pzs (${quote.printMaterial})\n`
        : ''
    }` +
    `• Entrega: ${
      totals.isDigitalOnly
        ? 'Digital (archivos listos para imprenta)'
        : quote.deliveryMode === 'workshop_slp'
        ? 'Taller San Luis Potosí (Gratis)'
        : 'Envío nacional asegurado'
    }\n` +
    `• Total Estimado (c/IVA): $${totals.totalAmount.toFixed(2)} MXN\n\n` +
    `¿Me apoyan con los siguientes pasos para comenzar?`;

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    whatsappSummary
  )}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(whatsappSummary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="space-y-10 py-2">
      {/* Encabezado */}
      <div className="border-b border-stone-200 pb-6 space-y-2">
        <span className="text-xs sm:text-sm font-bold text-[#9c4913] uppercase tracking-wider block">
          Etapa 4 de 4 · Resumen y Envío por WhatsApp
        </span>
        <h1 className="text-2xl sm:text-4xl font-bold font-serif text-stone-900 leading-tight">
          Revisa tu presupuesto y envíalo en un toque
        </h1>
        <p className="text-stone-600 text-base sm:text-lg max-w-2xl leading-relaxed">
          {totals.isDigitalOnly
            ? 'Cotización independiente lista para tus servicios de Diseño y/o Norma NOM-051, sin cobro de envases ni envío físico.'
            : 'Desglose transparente con precios en pesos mexicanos, descuentos de mayoreo e IVA incluido.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Columna Izquierda: Detalle del Pedido y Entrega (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white p-6 sm:p-7 rounded-3xl border border-stone-200 space-y-4">
            <h2 className="text-lg font-bold text-stone-900 border-b border-stone-100 pb-3">
              Detalle de tu configuración
            </h2>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-xs font-semibold text-stone-500">Marca y Contacto</dt>
                <dd className="font-bold text-stone-900 mt-0.5">
                  {brandLabel} · {clientLabel}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-stone-500">Producto / Giro</dt>
                <dd className="font-bold text-stone-900 mt-0.5">{productLabel}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-stone-500">Miel Pura</dt>
                <dd className="font-bold text-stone-900 mt-0.5">{honeyLine}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-stone-500">Envase Melixa</dt>
                <dd className="font-bold text-stone-900 mt-0.5">{containerLine}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-stone-500">Diseño Gráfico de Marca</dt>
                <dd className="font-bold text-stone-900 mt-0.5">
                  {quote.includeLabelDesign
                    ? `Sí (${briefing.typographicStyle} · ${briefing.colorPalette})`
                    : 'No incluido'}
                </dd>
                {quote.includeLabelDesign && briefing.preferredSymbols.length > 0 && (
                  <div className="text-xs text-stone-500 mt-0.5">
                    Íconos: {briefing.preferredSymbols.join(', ')}
                  </div>
                )}
              </div>
              <div>
                <dt className="text-xs font-semibold text-stone-500">Cumplimiento NOM-051</dt>
                <dd className="font-bold text-stone-900 mt-0.5">
                  {quote.includeNom051 ? 'Sí (Tabla, sellos y EAN-13)' : 'No incluido'}
                </dd>
              </div>
            </dl>

            {isOwnJar && !quote.includePureHoney && (
              <div className="pt-2 flex items-center justify-between gap-3 border-t border-stone-100 text-xs text-stone-600">
                <span>Cotizando únicamente diseño / etiquetas sin envases físicos.</span>
                <button
                  type="button"
                  onClick={onEditStage2}
                  className="min-h-[44px] px-3 font-bold text-[#9c4913] underline cursor-pointer shrink-0"
                >
                  Agregar miel o envases
                </button>
              </div>
            )}
          </div>

          {!totals.isDigitalOnly && (
            <div className="bg-white p-6 sm:p-7 rounded-3xl border border-stone-200 space-y-3">
              <h2 className="text-base font-bold text-stone-900">Modalidad de entrega física</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => onChangeQuote({ deliveryMode: 'shipping' })}
                  className={`min-h-[52px] p-4 rounded-2xl border-2 text-left text-sm font-bold cursor-pointer transition-all ${
                    quote.deliveryMode === 'shipping'
                      ? 'border-stone-900 bg-stone-900 text-white'
                      : 'border-stone-200 bg-stone-50 text-stone-800 hover:border-stone-300'
                  }`}
                >
                  Envío nacional asegurado
                </button>
                <button
                  type="button"
                  onClick={() => onChangeQuote({ deliveryMode: 'workshop_slp' })}
                  className={`min-h-[52px] p-4 rounded-2xl border-2 text-left text-sm font-bold cursor-pointer transition-all ${
                    quote.deliveryMode === 'workshop_slp'
                      ? 'border-stone-900 bg-stone-900 text-white'
                      : 'border-stone-200 bg-stone-50 text-stone-800 hover:border-stone-300'
                  }`}
                >
                  Recoger en Taller San Luis Potosí (Gratis)
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Columna Derecha: Desglose Automático de Costos y Botón WhatsApp (5 cols) */}
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <div className="bg-white rounded-3xl border border-stone-200 p-6 sm:p-7 shadow-lg space-y-6">
            <div className="border-b border-stone-200 pb-4">
              <span className="text-xs font-bold text-[#9c4913] uppercase tracking-wider">
                Resumen Automático
              </span>
              <h2 className="text-xl sm:text-2xl font-bold font-serif text-stone-900 mt-0.5">
                Total de tu Cotización
              </h2>
            </div>

            <div className="space-y-3 text-sm sm:text-base text-stone-700">
              {totals.jarsSubtotal > 0 && (
                <div className="flex justify-between gap-2">
                  <span>
                    {selectedJar.name} ({quote.quantity} pzs)
                  </span>
                  <span className="font-mono tabular-nums text-stone-900 font-bold">
                    ${totals.jarsSubtotal.toFixed(2)} MXN
                  </span>
                </div>
              )}

              {totals.packagingDiscount > 0 && (
                <div className="flex justify-between gap-2 text-emerald-700 font-bold">
                  <span>Descuento mayoreo ({(totals.discountPercent * 100).toFixed(0)}%)</span>
                  <span className="font-mono tabular-nums">
                    -${totals.packagingDiscount.toFixed(2)} MXN
                  </span>
                </div>
              )}

              {totals.honeySubtotal > 0 && (
                <div className="flex justify-between gap-2">
                  <span>{selectedHoney.name}</span>
                  <span className="font-mono tabular-nums text-stone-900 font-bold">
                    ${totals.honeySubtotal.toFixed(2)} MXN
                  </span>
                </div>
              )}

              {totals.designFee > 0 && (
                <div className="flex justify-between gap-2">
                  <span>Diseño de Identidad / Etiqueta</span>
                  <span className="font-mono tabular-nums text-stone-900 font-bold">
                    ${totals.designFee.toFixed(2)} MXN
                  </span>
                </div>
              )}

              {totals.nom051Fee > 0 && (
                <div className="flex justify-between gap-2">
                  <span>Cumplimiento Norma NOM-051</span>
                  <span className="font-mono tabular-nums text-stone-900 font-bold">
                    ${totals.nom051Fee.toFixed(2)} MXN
                  </span>
                </div>
              )}

              {totals.physicalLabelsSubtotal > 0 && (
                <div className="flex justify-between gap-2">
                  <span>Impresión etiquetas ({quote.labelQuantity} pzs)</span>
                  <span className="font-mono tabular-nums text-stone-900 font-bold">
                    ${totals.physicalLabelsSubtotal.toFixed(2)} MXN
                  </span>
                </div>
              )}

              <div className="flex justify-between gap-2 text-sm text-stone-600">
                <span>Entrega</span>
                <span className="font-mono tabular-nums text-stone-900 font-bold">
                  {totals.isDigitalOnly
                    ? 'Digital ($0.00 MXN)'
                    : totals.shippingFee === 0
                    ? 'Taller SLP ($0.00)'
                    : `$${totals.shippingFee.toFixed(2)} MXN`}
                </span>
              </div>

              <div className="flex justify-between gap-2 text-xs text-stone-500 pt-2 border-t border-stone-200">
                <span>IVA (16%)</span>
                <span className="font-mono tabular-nums">
                  ${totals.estimatedTax.toFixed(2)} MXN
                </span>
              </div>

              <div className="pt-4 border-t-2 border-stone-900 flex items-baseline justify-between gap-2">
                <div>
                  <div className="text-xs uppercase font-bold text-stone-600">Total Neto</div>
                  <div className="text-xs text-stone-500">Pesos mexicanos (MXN)</div>
                </div>
                <div className="text-3xl font-bold font-serif text-stone-900 tabular-nums">
                  ${totals.totalAmount.toFixed(2)}{' '}
                  <span className="text-sm font-sans font-normal text-stone-500">MXN</span>
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[54px] py-3.5 px-6 bg-[#16a34a] hover:bg-[#15803d] active:scale-95 text-white font-bold text-base sm:text-lg rounded-2xl shadow-md transition-all flex items-center justify-center gap-2.5 cursor-pointer text-center"
              >
                <span>Enviar Cotización por WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="w-full min-h-[48px] py-3 px-5 bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold text-sm rounded-2xl border border-stone-300 transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-700" />
                    <span>Resumen copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copiar resumen de cotización</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onBack}
                className="w-full min-h-[48px] py-2.5 text-stone-600 hover:text-stone-900 text-sm font-semibold transition-colors cursor-pointer text-center"
              >
                ← Modificar Diseño y NOM-051
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

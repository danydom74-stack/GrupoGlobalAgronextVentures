import {
  JarPackaging,
  HoneyOption,
  BriefingData,
  HelpModalContent,
  LabelFinishType,
  ProductCategory,
  QuoteConfig,
  QuoteTotals,
} from '../types/workflow';

// Clean, text-free, non-repetitive image assets
import cleanHeroImg from '../assets/images/clean_hero_honey_1795129895977.jpg';
import honeyMezquiteImg from '../assets/images/honey_mezquite_altiplano_1795136038103.jpg';
import honeyMultifloralImg from '../assets/images/honey_multifloral_wild_1795136037680.jpg';
import honeyAzaharImg from '../assets/images/honey_azahar_citrus_1795136037365.jpg';
import honeyMantequillaImg from '../assets/images/honey_mantequilla_cream_1795136037871.jpg';
import honeyPanalImg from '../assets/images/honey_panal_virgin_1795136038125.jpg';
import honeyGranelImg from '../assets/images/honey_granel_cubeta_1795136036818.jpg';
import cleanJarHexagonalImg from '../assets/images/clean_jar_hexagonal_1795129895991.jpg';
import cleanJarMieleroImg from '../assets/images/clean_jar_mielero_1795129895873.jpg';
import cleanJarCylindricalImg from '../assets/images/clean_jar_cylindrical_1795129895933.jpg';
import cleanJarSalsaImg from '../assets/images/clean_jar_salsa_1795129896217.jpg';
import cleanJarOsitoImg from '../assets/images/clean_jar_osito_1795129895871.jpg';
import cleanDropperAmberImg from '../assets/images/clean_dropper_amber_1795129896845.jpg';
import ownContainerImg from '../assets/images/own_container_assortment_1795136037149.jpg';
import cleanLabelMaterialsImg from '../assets/images/clean_label_materials_1795129895838.jpg';
import trashumanteShelfImg from '../assets/images/trashumante_success_shelf_1795136037684.jpg';
import labelExampleImg from '../assets/images/label-mockup.jpg';

export const COMPANY_LOGO_URL = './assets/logo-agronext.jpg';
export const WHATSAPP_NUMBER = '524448291102';
export const WHATSAPP_DEFAULT_DOUBT_MESSAGE =
  'Hola, tengo una duda antes de cotizar mis envases y etiquetas en la página web.';

export const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/grupoglobalagronext/',
  facebook: 'https://www.facebook.com/grupoglobalagronext/',
  whatsappBusiness: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    WHATSAPP_DEFAULT_DOUBT_MESSAGE
  )}`,
  estudioHexagonalWeb: 'https://www.hexagonalstudio.com.mx/inicio',
};

export const IMAGES = {
  hero: cleanHeroImg,
  jarHexagonal: cleanJarHexagonalImg,
  jarMielero: cleanJarMieleroImg,
  jarCylindrical: cleanJarCylindricalImg,
  jarSalsa: cleanJarSalsaImg,
  jarOsito: cleanJarOsitoImg,
  dropperAmber: cleanDropperAmberImg,
  ownContainer: ownContainerImg,
  labelMaterials: cleanLabelMaterialsImg,
  successShelf: trashumanteShelfImg,
  labelExample: labelExampleImg,
};

export const PRODUCT_CATEGORIES: Array<{
  id: ProductCategory;
  label: string;
  shortDesc: string;
  icon: string;
}> = [
  { id: 'miel', label: 'Miel de Abeja', shortDesc: 'Cruda, mantequilla, panal o granel', icon: '🍯' },
  { id: 'salsas', label: 'Salsas y Aderezos', shortDesc: 'Salsa macha, habanero, chimichurri', icon: '🌶️' },
  { id: 'mermeladas', label: 'Mermeladas y Conservas', shortDesc: 'Fruta artesanal, cajeta y jaleas', icon: '🍓' },
  { id: 'cosmetica', label: 'Cosmética y Goteros', shortDesc: 'Sueros, aceites, jabones y bálsamos', icon: '🧴' },
  { id: 'cafe', label: 'Café y Té de Grano', shortDesc: 'Tostado artesanal y mezclas', icon: '☕' },
  { id: 'mezcal', label: 'Mezcal y Destilados', shortDesc: 'Botellas y licores regionales', icon: '🍶' },
  { id: 'otro', label: 'Otro Producto', shortDesc: 'Alimentos, botanas o artesanías', icon: '📦' },
];

export const HONEY_OPTIONS: HoneyOption[] = [
  {
    id: 'mezquite',
    name: 'Miel de Mezquite (Altiplano)',
    origin: 'Altiplano Potosino',
    description: 'Tono ámbar claro, notas florales suaves y dulzor limpio sin astringencia.',
    pricePerKg: 145,
    unitLabel: '$145 MXN / kg',
    presentation: 'Envasada en frasco o cubeta',
    image: honeyMezquiteImg,
  },
  {
    id: 'multifloral',
    name: 'Miel Multifloral',
    origin: 'Sierra y Zona Media S.L.P.',
    description: 'Cosecha de floración silvestre de temporada con aroma profundo y gran cuerpo.',
    pricePerKg: 125,
    unitLabel: '$125 MXN / kg',
    presentation: 'Versátil para venta diaria',
    image: honeyMultifloralImg,
  },
  {
    id: 'azahar',
    name: 'Miel de Azahar / Cítricos',
    origin: 'Huasteca y Cítricos',
    description: 'Dorado brillante con fragancia cítrica fresca de flor de naranjo y limón.',
    pricePerKg: 155,
    unitLabel: '$155 MXN / kg',
    presentation: 'Ideal para té y línea gourmet',
    image: honeyAzaharImg,
  },
  {
    id: 'mantequilla',
    name: 'Miel Mantequilla',
    origin: 'Altiplano (Cristalización fina)',
    description: 'Textura cremosa untable sin escurrir, lograda de forma 100% natural.',
    pricePerKg: 165,
    unitLabel: '$165 MXN / kg',
    presentation: 'Textura cremosa para pan y mesa',
    image: honeyMantequillaImg,
  },
  {
    id: 'panal',
    name: 'Miel en Panal',
    origin: 'Colmena Virgen Seleccionada',
    description: 'Corte directo de bastidor con cera virgen masticable sellada por las abejas.',
    pricePerKg: 210,
    unitLabel: '$210 MXN / penca 500g',
    presentation: 'Corte artesanal gourmet',
    image: honeyPanalImg,
  },
  {
    id: 'granel_27kg',
    name: 'Venta a Granel (Cubeta 27 kg)',
    origin: 'Mayoreo Directo de Apiario',
    description: 'Cubeta grado alimenticio con sello hermético de 27 kg lista para envasadores.',
    pricePerKg: 110,
    unitLabel: '$2,970 MXN / cubeta 27 kg',
    presentation: 'Precio por cubeta ($110/kg)',
    isBulkBucket: true,
    bucketPrice: 2970,
    image: honeyGranelImg,
  },
];

export const PACKAGING_OPTIONS: JarPackaging[] = [
  {
    id: 'jar-hexagonal',
    name: 'Tarro Hexagonal',
    material: 'Vidrio Grado Alimenticio',
    minOrder: 12,
    image: cleanJarHexagonalImg,
    description: 'Vidrio facetado de 6 caras con tapa twist-off dorada o negra. El favorito gourmet.',
    idealFor: 'Miel, mermeladas y tiendas especializadas.',
    variants: [
      { label: '250g', capacity: '250 g / 190 ml', capacityKg: 0.25, unitPrice: 11.5, dieCutDimensions: '155 x 48 mm' },
      { label: '350g', capacity: '350 g / 260 ml', capacityKg: 0.35, unitPrice: 13.0, dieCutDimensions: '170 x 55 mm' },
      { label: '500g', capacity: '500 g / 370 ml', capacityKg: 0.5, unitPrice: 14.5, dieCutDimensions: '190 x 62 mm' },
    ],
  },
  {
    id: 'jar-mielero',
    name: 'Tarro Mielero Clásico',
    material: 'Vidrio Grado Alimenticio',
    minOrder: 12,
    image: cleanJarMieleroImg,
    description: 'Frasco tradicional de boca ancha y vidrio grueso para consumo familiar.',
    idealFor: 'Venta directa, familias y conservas.',
    variants: [
      { label: '1.3 kg', capacity: '1.3 kg / 1,000 ml', capacityKg: 1.3, unitPrice: 22.0, dieCutDimensions: '220 x 85 mm' },
    ],
  },
  {
    id: 'jar-cilindrico',
    name: 'Frasco Cilíndrico Twist-Off',
    material: 'Vidrio Grado Alimenticio',
    minOrder: 12,
    image: cleanJarCylindricalImg,
    description: 'Cuerpo recto liso ideal para etiqueta envolvente sin curvaturas ni arrugas.',
    idealFor: 'Miel, mantequillas vegetales y conservas.',
    variants: [
      { label: '250g', capacity: '250 g / 210 ml', capacityKg: 0.25, unitPrice: 11.2, dieCutDimensions: '185 x 58 mm' },
      { label: '500g', capacity: '500 g / 410 ml', capacityKg: 0.5, unitPrice: 14.2, dieCutDimensions: '215 x 78 mm' },
    ],
  },
  {
    id: 'jar-salsero',
    name: 'Frasco Salsero / Gourmet',
    material: 'Vidrio Grado Alimenticio',
    minOrder: 12,
    image: cleanJarSalsaImg,
    description: 'Frasco compacto de vidrio cristalino con tapa metálica negra hermética.',
    idealFor: 'Salsas machas, aderezos y chimichurri.',
    variants: [
      { label: '150ml', capacity: '150 ml', capacityKg: 0.18, unitPrice: 10.4, dieCutDimensions: '165 x 46 mm' },
      { label: '250ml', capacity: '250 ml', capacityKg: 0.3, unitPrice: 12.2, dieCutDimensions: '190 x 60 mm' },
    ],
  },
  {
    id: 'jar-osito',
    name: 'Envase Osito PET',
    material: 'PET Virgen Libre de BPA',
    minOrder: 24,
    image: cleanJarOsitoImg,
    description: 'Botella flexible irrompible con tapa flip-top amarilla antigoteo.',
    idealFor: 'Desayunos, familias y cafeterías.',
    variants: [
      { label: '300g', capacity: '300 g / 220 ml', capacityKg: 0.3, unitPrice: 9.5, dieCutDimensions: '58 x 48 mm' },
      { label: '500g', capacity: '500 g / 370 ml', capacityKg: 0.5, unitPrice: 11.8, dieCutDimensions: '68 x 58 mm' },
    ],
  },
  {
    id: 'jar-gotero',
    name: 'Gotero Ámbar',
    material: 'Vidrio Ámbar Farmacéutico',
    minOrder: 24,
    image: cleanDropperAmberImg,
    description: 'Vidrio ámbar con protección UV, pipeta de vidrio y tapa rosca de seguridad.',
    idealFor: 'Propóleo, extractos, aceites y cosmética.',
    variants: [
      { label: '30ml', capacity: '30 ml', capacityKg: 0.04, unitPrice: 13.5, dieCutDimensions: '95 x 38 mm' },
      { label: '60ml', capacity: '60 ml', capacityKg: 0.08, unitPrice: 16.0, dieCutDimensions: '115 x 48 mm' },
    ],
  },
  {
    id: 'no-jar',
    name: 'Envase Propio del Cliente',
    material: 'Envase Propio del Cliente',
    minOrder: 1,
    image: cleanLabelMaterialsImg,
    description: 'Ya cuentas con tus propios frascos, bolsas o botellas; solo cotizas diseño o etiquetas.',
    idealFor: 'Solo diseño de identidad, NOM-051 o etiquetas.',
    isOwnContainer: true,
    variants: [
      { label: 'A medida', capacity: 'Medidas del cliente', capacityKg: 0, unitPrice: 0, dieCutDimensions: 'A la medida del cliente' },
    ],
  },
];

export const LABEL_FINISH_CARDS: Array<{
  id: LabelFinishType;
  shortName: string;
  tagline: string;
  description: string;
  bestFor: string;
  modalKey: string;
}> = [
  {
    id: 'Plástico impermeable (resistente al agua y miel)',
    shortName: 'Plástico Resistente al Agua',
    tagline: 'No se despega, no se mancha',
    description:
      'Película plástica BOPP mate. Si escurre miel, aceite o refrigeras el envase, la tinta no se corre.',
    bestFor: 'Miel, salsas, goteros y cosmética.',
    modalKey: 'material_plastic',
  },
  {
    id: 'Papel Kraft rústico (artesanal y ecológico)',
    shortName: 'Papel Kraft Rústico',
    tagline: 'Aspecto 100% natural',
    description:
      'Papel color tierra con textura de fibra natural para proyectar origen campirano y ecológico.',
    bestFor: 'Café de grano, miel cruda y jabones.',
    modalKey: 'material_kraft',
  },
  {
    id: 'Papel brillante con barniz (colores vivos)',
    shortName: 'Papel Brillante con Barniz',
    tagline: 'Colores intensos y nítidos',
    description:
      'Papel blanco cubierto con barniz protector que hace resaltar fotografías y textos pequeños.',
    bestFor: 'Mermeladas, botanas y anaquel iluminado.',
    modalKey: 'material_gloss',
  },
];

export const HELP_MODALS: Record<string, HelpModalContent> = {
  material_plastic: {
    id: 'material_plastic',
    title: 'Plástico Impermeable (BOPP Resistente al Agua y Aceites)',
    subtitle: 'El sustrato más duradero para alimentos y cosmética',
    image: cleanLabelMaterialsImg,
    description:
      'Película plástica autoadhesiva de alta resistencia. A diferencia del papel común, soporta humedad, refrigeración, lavado superficial y contacto con miel o aceites sin arrugarse.',
    recommendation: 'Recomendado para miel, salsas machas, cosmética líquida y goteros.',
    highlights: [
      'No se despega con agua ni grasa',
      'Resistente al rasgado',
      'Tinta sellada que no se despinta',
    ],
  },
  material_kraft: {
    id: 'material_kraft',
    title: 'Papel Kraft Rústico Ecológico',
    subtitle: 'Textura cálida de fibra natural',
    image: cleanLabelMaterialsImg,
    description:
      'Papel elaborado con fibras naturales tono kraft. Transmite cercanía artesanal y origen natural desde el primer vistazo.',
    recommendation: 'Ideal para bolsas de café, jabones sólidos y productos secos.',
    highlights: [
      'Aspecto orgánico y artesanal',
      'Excelente contraste con tinta negra y ocre',
      'Adhesivo de alto agarre en vidrio y cartón',
    ],
  },
  material_gloss: {
    id: 'material_gloss',
    title: 'Papel Brillante con Barniz Protector',
    subtitle: 'Máximo contraste de color y nitidez',
    image: cleanLabelMaterialsImg,
    description:
      'Papel blanco recubierto con barniz UV que protege la impresión y realza colores vibrantes e ingredientes pequeños.',
    recommendation: 'Recomendado para mermeladas, conservas y venta en supermercado.',
    highlights: [
      'Acabado brillante tipo imprenta comercial',
      'Lectura nítida en tipografía legal NOM-051',
      'Excelente relación costo-beneficio',
    ],
  },
  jar_catalog: {
    id: 'jar_catalog',
    title: 'Catálogo de Envases Melixa',
    subtitle: 'Vidrio grado alimenticio, PET virgen y vidrio ámbar',
    image: cleanJarHexagonalImg,
    description:
      'Todos nuestros frascos se entregan sanitizados y con tapa incluida (twist-off dorada o negra, flip-top antigoteo o pipeta de vidrio según el modelo).',
    recommendation:
      'Si ya tienes tus propios frascos, selecciona "Envase Propio del Cliente" u omite la Etapa 2.',
    highlights: [
      'Venta desde 12 piezas en vidrio y 24 en PET/gotero',
      'Descuentos automáticos por volumen (hasta -25%)',
      'Medidas exactas de troquel ya listas en Estudio Hexagonal',
    ],
  },
};

export const INITIAL_BRIEFING: BriefingData = {
  brandName: '',
  producerName: '',
  phoneWhatsapp: '',
  originState: 'San Luis Potosí',
  productType: 'Miel de Abeja',
  storyHeritage: 'Producto artesanal elaborado con ingredientes locales de alta calidad.',
  preferredSymbols: ['Abeja reina grabada', 'Panal hexagonal'],
  typographicStyle: 'Rústico & Botánico',
  colorPalette: 'Oro Ámbar & Negro',
  futureVisionMarket: 'Tiendas gourmet y orgánicas',
  additionalNotes: '',
};

export const WORKFLOW_STAGES = [
  {
    id: 1 as const,
    shortTitle: 'Tu Negocio y Giro',
    title: 'Tu Negocio y Giro',
    headerSummary: 'Paso 1 de 4: Tu Negocio y Giro',
  },
  {
    id: 2 as const,
    shortTitle: 'Miel y Envases (Opcional)',
    title: 'Miel y Envases (Opcional)',
    headerSummary: 'Paso 2 de 4: Miel y Envases (Opcional)',
  },
  {
    id: 3 as const,
    shortTitle: 'Diseño y Norma NOM-051',
    title: 'Diseño de Marca y Norma NOM-051',
    headerSummary: 'Paso 3 de 4: Diseño de Marca y Norma NOM-051',
  },
  {
    id: 4 as const,
    shortTitle: 'Resumen y WhatsApp',
    title: 'Resumen y Envío por WhatsApp',
    headerSummary: 'Paso 4 de 4: Resumen y Envío por WhatsApp',
  },
];

export const DESIGN_IDENTITY_PRICE = 1450;
export const NOM051_COMPLIANCE_PRICE = 650;
export const PHYSICAL_LABEL_UNIT_PRICE = 4.5;

export function calculateQuoteTotals(quote: QuoteConfig): QuoteTotals {
  const jar = PACKAGING_OPTIONS.find((j) => j.id === quote.selectedJarId) || PACKAGING_OPTIONS[0];
  const isOwnOrSkipped = !quote.includeContainers || Boolean(jar.isOwnContainer) || quote.selectedJarId === 'no-jar';

  const variant =
    jar.variants.find((v) => v.label === quote.selectedJarVariantLabel) || jar.variants[0];

  const jarsSubtotal = isOwnOrSkipped ? 0 : variant.unitPrice * quote.quantity;

  let discountPercent = 0;
  if (!isOwnOrSkipped) {
    if (quote.quantity >= 120) discountPercent = 0.25;
    else if (quote.quantity >= 48) discountPercent = 0.15;
    else if (quote.quantity >= 24) discountPercent = 0.1;
    else if (quote.quantity >= 12) discountPercent = 0.05;
  }

  const packagingDiscount = jarsSubtotal * discountPercent;

  const honeyOpt =
    HONEY_OPTIONS.find((h) => h.id === quote.selectedHoneyId) || HONEY_OPTIONS[0];

  let honeySubtotal = 0;
  if (quote.includePureHoney) {
    if (honeyOpt.isBulkBucket) {
      honeySubtotal = (honeyOpt.bucketPrice || 2970) * Math.max(1, quote.bulkBuckets || 1);
    } else if (!isOwnOrSkipped && variant.capacityKg > 0) {
      honeySubtotal = honeyOpt.pricePerKg * variant.capacityKg * quote.quantity;
    } else {
      // Standalone honey without containers: default 10 kg lot estimate
      honeySubtotal = honeyOpt.pricePerKg * 10;
    }
  }

  const designFee = quote.includeLabelDesign ? DESIGN_IDENTITY_PRICE : 0;
  const nom051Fee = quote.includeNom051 ? NOM051_COMPLIANCE_PRICE : 0;
  const physicalLabelsSubtotal = quote.includePhysicalLabels
    ? PHYSICAL_LABEL_UNIT_PRICE * Math.max(50, quote.labelQuantity || 100)
    : 0;

  const hasPhysicalGoods =
    !isOwnOrSkipped || quote.includePureHoney || quote.includePhysicalLabels;

  const isDigitalOnly = !hasPhysicalGoods;

  const shippingFee = isDigitalOnly
    ? 0
    : quote.deliveryMode === 'workshop_slp'
    ? 0
    : quote.quantity > 100 || quote.bulkBuckets > 1
    ? 550
    : 380;

  const subtotalBeforeTax =
    jarsSubtotal -
    packagingDiscount +
    honeySubtotal +
    designFee +
    nom051Fee +
    physicalLabelsSubtotal;

  const estimatedTax = subtotalBeforeTax * 0.16;
  const totalAmount = subtotalBeforeTax + estimatedTax + shippingFee;

  return {
    jarsSubtotal,
    packagingDiscount,
    discountPercent,
    honeySubtotal,
    designFee,
    nom051Fee,
    physicalLabelsSubtotal,
    shippingFee,
    isDigitalOnly,
    subtotalBeforeTax,
    estimatedTax,
    totalAmount,
  };
}

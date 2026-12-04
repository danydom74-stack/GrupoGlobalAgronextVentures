export type WorkflowStageId = 1 | 2 | 3 | 4;

export type EntryOption =
  | 'wholesale_honey'
  | 'jars_packaging'
  | 'full_pack'
  | 'artisan_custom_product'
  | 'label_design';

export type ProductCategory =
  | 'miel'
  | 'salsas'
  | 'mermeladas'
  | 'cosmetica'
  | 'cafe'
  | 'mezcal'
  | 'otro';

export type HoneyVarietyId =
  | 'mezquite'
  | 'multifloral'
  | 'azahar'
  | 'mantequilla'
  | 'panal'
  | 'granel_27kg';

export interface HoneyOption {
  id: HoneyVarietyId;
  name: string;
  origin: string;
  description: string;
  pricePerKg: number; // MXN per kg (or unit for panal)
  unitLabel: string;
  presentation: string;
  isBulkBucket?: boolean;
  bucketPrice?: number;
  image: string;
}

export interface JarVariant {
  label: string;
  capacity: string;
  capacityKg: number;
  unitPrice: number; // MXN
  dieCutDimensions: string;
}

export interface JarPackaging {
  id: string;
  name: string;
  material:
    | 'Vidrio Grado Alimenticio'
    | 'PET Virgen Libre de BPA'
    | 'Vidrio Ámbar Farmacéutico'
    | 'Envase Propio del Cliente';
  minOrder: number;
  image: string;
  description: string;
  idealFor: string;
  isOwnContainer?: boolean;
  variants: JarVariant[];
}

export type LabelFinishType =
  | 'Plástico impermeable (resistente al agua y miel)'
  | 'Papel Kraft rústico (artesanal y ecológico)'
  | 'Papel brillante con barniz (colores vivos)';

export interface QuoteConfig {
  productCategory: ProductCategory;
  // Stage 2 (Optional: Honey & Containers)
  includePureHoney: boolean;
  selectedHoneyId: HoneyVarietyId;
  bulkBuckets: number;
  includeContainers: boolean;
  selectedJarId: string;
  selectedJarVariantLabel: string;
  quantity: number;
  // Stage 3 (Independent Graphic Design vs NOM-051)
  includeLabelDesign: boolean;
  includeNom051: boolean;
  includePhysicalLabels: boolean;
  labelQuantity: number;
  printMaterial: LabelFinishType;
  deliveryMode: 'shipping' | 'workshop_slp';
}

export interface QuoteTotals {
  jarsSubtotal: number;
  packagingDiscount: number;
  discountPercent: number;
  honeySubtotal: number;
  designFee: number;
  nom051Fee: number;
  physicalLabelsSubtotal: number;
  shippingFee: number;
  isDigitalOnly: boolean;
  subtotalBeforeTax: number;
  estimatedTax: number;
  totalAmount: number;
}

export interface BriefingData {
  brandName: string;
  producerName: string;
  phoneWhatsapp: string;
  originState: string;
  productType: string;
  storyHeritage: string;
  preferredSymbols: string[];
  typographicStyle:
    | 'Clásico & Serif'
    | 'Rústico & Botánico'
    | 'Moderno & Minimalista'
    | 'Heráldico Tradicional';
  colorPalette:
    | 'Oro Ámbar & Negro'
    | 'Kraft Orgánico & Miel'
    | 'Verde Botánico & Ocre'
    | 'Terracota Cálido & Crema';
  futureVisionMarket:
    | 'Mercados locales y ferias artesanales'
    | 'Tiendas gourmet y orgánicas'
    | 'Supermercados nacionales (Walmart, HEB, Chedraui)';
  additionalNotes: string;
}

export interface AiConceptReport {
  tagline: string;
  conceptJustification: string;
  typographyRationale: string;
  paletteRationale: string;
  nom051Compliance: string;
  promptEngineering: Array<{
    title: string;
    prompt: string;
  }>;
  technicalSpecs: {
    dimensionsMm: string;
    resolution: string;
    substrate: string;
    printMethod: string;
    specialFinishes: string;
  };
}

export interface HelpModalContent {
  id: string;
  title: string;
  subtitle?: string;
  image?: string;
  description: string;
  recommendation?: string;
  highlights?: string[];
}

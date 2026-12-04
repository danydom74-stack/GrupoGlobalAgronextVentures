import { useState } from 'react';
import { Header } from './components/Header';
import { StageProgressBar } from './components/StageProgressBar';
import { HomeLanding } from './components/stages/HomeLanding';
import { Stage1Business } from './components/stages/Stage1Business';
import { Stage2HoneyPackaging } from './components/stages/Stage2HoneyPackaging';
import { Stage3DesignNom051 } from './components/stages/Stage3DesignNom051';
import { Stage4SummaryWhatsApp } from './components/stages/Stage4SummaryWhatsApp';
import { HelpModal } from './components/HelpModal';
import { SocialLinks } from './components/SocialLinks';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import { INITIAL_BRIEFING } from './data/mockData';
import {
  WorkflowStageId,
  QuoteConfig,
  BriefingData,
  HoneyVarietyId,
} from './types/workflow';

export default function App() {
  const [activeView, setActiveView] = useState<'home' | 'quoter'>('home');
  const [currentStage, setCurrentStage] = useState<WorkflowStageId>(1);
  const [completedStages, setCompletedStages] = useState<number[]>([]);
  const [helpModalKey, setHelpModalKey] = useState<string | null>(null);

  const [quote, setQuote] = useState<QuoteConfig>({
    productCategory: 'miel',
    includePureHoney: false,
    selectedHoneyId: 'mezquite',
    bulkBuckets: 1,
    includeContainers: true,
    selectedJarId: 'jar-hexagonal',
    selectedJarVariantLabel: '500g',
    quantity: 48,
    includeLabelDesign: true,
    includeNom051: true,
    includePhysicalLabels: false,
    labelQuantity: 250,
    printMaterial: 'Plástico impermeable (resistente al agua y miel)',
    deliveryMode: 'shipping',
  });

  const [briefing, setBriefing] = useState<BriefingData>(INITIAL_BRIEFING);

  const markCompleted = (stageId: number) => {
    setCompletedStages((prev) => (prev.includes(stageId) ? prev : [...prev, stageId]));
  };

  const goHome = () => {
    setActiveView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goToStage = (stageId: WorkflowStageId) => {
    setActiveView('quoter');
    setCurrentStage(stageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartLabelOnly = () => {
    setQuote((prev) => ({
      ...prev,
      includePureHoney: false,
      includeContainers: false,
      selectedJarId: 'no-jar',
      selectedJarVariantLabel: 'A medida',
      includeLabelDesign: true,
      includeNom051: true,
    }));
    markCompleted(2);
    goToStage(3);
  };

  const handleQuickSelectHoney = (honeyId: HoneyVarietyId) => {
    setQuote((prev) => ({
      ...prev,
      productCategory: 'miel',
      includePureHoney: true,
      selectedHoneyId: honeyId,
      includeContainers: honeyId === 'granel_27kg' ? false : prev.includeContainers,
    }));
    setBriefing((prev) => ({ ...prev, productType: 'Miel de Abeja' }));
    goToStage(2);
  };

  const handleQuickSelectJar = (jarId: string, variantLabel: string) => {
    const isOwn = jarId === 'no-jar';
    setQuote((prev) => ({
      ...prev,
      includeContainers: !isOwn,
      selectedJarId: jarId,
      selectedJarVariantLabel: variantLabel,
    }));
    goToStage(isOwn ? 3 : 2);
  };

  const handleSkipStage2 = () => {
    setQuote((prev) => ({
      ...prev,
      includePureHoney: false,
      includeContainers: false,
      selectedJarId: 'no-jar',
      selectedJarVariantLabel: 'A medida',
    }));
    markCompleted(2);
    goToStage(3);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#faf9f5] text-stone-900 antialiased">
      {/* Encabezado fijo con logotipo oficial e indicador de progreso */}
      <Header
        activeView={activeView}
        currentStage={currentStage}
        onGoHome={goHome}
        onGoToStage={goToStage}
      />

      {/* Barra de progreso visual con flechas Chevron (4 etapas) */}
      <StageProgressBar
        activeView={activeView}
        currentStage={currentStage}
        completedStages={completedStages}
        onSelectStage={goToStage}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 pb-24">
        {activeView === 'home' ? (
          <HomeLanding
            onStartQuoter={() => goToStage(1)}
            onStartLabelOnly={handleStartLabelOnly}
            onQuickSelectHoney={handleQuickSelectHoney}
            onQuickSelectJar={handleQuickSelectJar}
            onOpenHelp={setHelpModalKey}
          />
        ) : (
          <div>
            {currentStage === 1 && (
              <Stage1Business
                quote={quote}
                briefing={briefing}
                onChangeQuote={(updated) => setQuote((prev) => ({ ...prev, ...updated }))}
                onChangeBriefing={(updated) => setBriefing((prev) => ({ ...prev, ...updated }))}
                onNext={() => {
                  markCompleted(1);
                  goToStage(2);
                }}
                onSkipToDesign={() => {
                  markCompleted(1);
                  handleSkipStage2();
                }}
                onBackHome={goHome}
              />
            )}

            {currentStage === 2 && (
              <Stage2HoneyPackaging
                quote={quote}
                onChangeQuote={(updated) => setQuote((prev) => ({ ...prev, ...updated }))}
                onOpenHelp={setHelpModalKey}
                onNext={() => {
                  markCompleted(2);
                  goToStage(3);
                }}
                onSkipStage2={handleSkipStage2}
                onBack={() => goToStage(1)}
              />
            )}

            {currentStage === 3 && (
              <Stage3DesignNom051
                quote={quote}
                briefing={briefing}
                onChangeQuote={(updated) => setQuote((prev) => ({ ...prev, ...updated }))}
                onChangeBriefing={(updated) => setBriefing((prev) => ({ ...prev, ...updated }))}
                onOpenHelp={setHelpModalKey}
                onNext={() => {
                  markCompleted(3);
                  goToStage(4);
                }}
                onBack={() => goToStage(2)}
              />
            )}

            {currentStage === 4 && (
              <Stage4SummaryWhatsApp
                quote={quote}
                briefing={briefing}
                onChangeQuote={(updated) => setQuote((prev) => ({ ...prev, ...updated }))}
                onBack={() => goToStage(3)}
                onEditStage2={() => goToStage(2)}
              />
            )}
          </div>
        )}
      </main>

      {/* Pie de página discreto con ecosistema completo y redes sociales */}
      <footer className="border-t border-stone-200 bg-white py-8 px-4 sm:px-6 text-xs text-stone-500">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
              <span className="font-bold text-stone-900">Ecosistema Grupo Global Agronext Ventures</span>
              <span aria-hidden="true">·</span>
              <span>Central de Mieles Mexicanas</span>
              <span aria-hidden="true">·</span>
              <span>Envases Melixa</span>
              <span aria-hidden="true">·</span>
              <span>Estudio Hexagonal</span>
              <span aria-hidden="true">·</span>
              <span>Trashumante</span>
            </div>
            <div>San Luis Potosí, S.L.P. · Cumplimiento NOM-051-SCFI/SSA1-2010</div>
          </div>

          <SocialLinks variant="footer" />
        </div>
      </footer>

      {/* Modal interactivo de ayuda (?) */}
      <HelpModal
        modalKey={helpModalKey}
        onClose={() => setHelpModalKey(null)}
      />

      {/* Botón flotante permanente de WhatsApp */}
      <WhatsAppFloatingButton />
    </div>
  );
}

import React from 'react';
import { Check } from 'lucide-react';
import { WORKFLOW_STAGES } from '../data/mockData';
import { WorkflowStageId } from '../types/workflow';

interface StageProgressBarProps {
  activeView: 'home' | 'quoter';
  currentStage: WorkflowStageId;
  completedStages: number[];
  onSelectStage: (stage: WorkflowStageId) => void;
}

export const StageProgressBar: React.FC<StageProgressBarProps> = ({
  activeView,
  currentStage,
  completedStages,
  onSelectStage,
}) => {
  return (
    <section
      aria-label="Progreso de cotización en 4 etapas"
      className="w-full bg-[#faf9f5] border-b border-stone-200/80 py-4 px-4 sm:px-6"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-2.5 md:gap-1 items-stretch">
          {WORKFLOW_STAGES.map((stage, idx) => {
            const isActive = activeView === 'quoter' && stage.id === currentStage;
            const isCompleted = completedStages.includes(stage.id) && !isActive;

            const chevronClass =
              idx === 0
                ? 'chevron-step-first'
                : idx === WORKFLOW_STAGES.length - 1
                ? 'chevron-step-last'
                : 'chevron-step-middle';

            const stateClasses = isActive
              ? 'bg-[#b85a1c] text-white shadow-sm'
              : isCompleted
              ? 'bg-emerald-700 hover:bg-emerald-600 text-white'
              : 'bg-stone-200 hover:bg-stone-300/90 text-stone-700';

            const badgeClasses = isActive
              ? 'bg-white/20 text-white'
              : isCompleted
              ? 'bg-emerald-900/40 text-white'
              : 'bg-stone-300/80 text-stone-700';

            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => onSelectStage(stage.id as WorkflowStageId)}
                aria-current={isActive ? 'step' : undefined}
                className={`relative min-h-[52px] px-4 md:px-5 py-3 flex items-center gap-2.5 text-left transition-colors cursor-pointer rounded-xl md:rounded-none ${chevronClass} ${stateClasses} ${
                  idx > 0 ? 'md:-ml-2.5 md:pl-7' : ''
                } focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900`}
              >
                <span
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold tabular-nums shrink-0 ${badgeClasses}`}
                >
                  {isCompleted ? (
                    <Check className="w-4 h-4 stroke-[3]" aria-hidden="true" />
                  ) : (
                    stage.id
                  )}
                </span>

                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-semibold opacity-85 leading-none mb-1 whitespace-nowrap">
                    Etapa {stage.id} {isCompleted ? '· Lista' : ''}
                  </div>
                  <div className="text-xs sm:text-sm font-bold leading-tight truncate">
                    {stage.shortTitle}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

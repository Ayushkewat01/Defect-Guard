import React from 'react';
import { ChecklistTemplate } from '../../types/checklist';
import { 
  Code2, 
  Terminal, 
  Coffee, 
  Cpu, 
  CreditCard, 
  Server, 
  Layers,
  Sparkles,
  Plus
} from 'lucide-react';

interface StackSelectorProps {
  templates: ChecklistTemplate[];
  activeTemplateId: string;
  onSelect: (id: string) => void;
  onCreateNew: () => void;
}

export const StackSelector: React.FC<StackSelectorProps> = ({
  templates,
  activeTemplateId,
  onSelect,
  onCreateNew,
}) => {
  const getStackIcon = (stack: string) => {
    switch (stack) {
      case 'typescript':
        return <Code2 className="w-4 h-4 text-blue-400" />;
      case 'python':
        return <Terminal className="w-4 h-4 text-yellow-400" />;
      case 'java':
        return <Coffee className="w-4 h-4 text-orange-400" />;
      case 'go':
        return <Cpu className="w-4 h-4 text-cyan-400" />;
      case 'fintech':
        return <CreditCard className="w-4 h-4 text-emerald-400" />;
      case 'devops':
        return <Server className="w-4 h-4 text-purple-400" />;
      default:
        return <Layers className="w-4 h-4 text-brand-400" />;
    }
  };

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-2">
      <div className="flex items-center space-x-2 overflow-x-auto max-w-full pb-2 sm:pb-0 scrollbar-thin">
        {templates.map(tpl => {
          const isActive = tpl.id === activeTemplateId;
          return (
            <button
              key={tpl.id}
              type="button"
              onClick={() => onSelect(tpl.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 shrink-0 border transition-all ${
                isActive
                  ? 'bg-slate-900 text-white border-brand-500 shadow-md shadow-brand-500/10 ring-1 ring-brand-500'
                  : 'bg-slate-900/50 text-slate-400 border-slate-800 hover:text-slate-200 hover:bg-slate-800/80 hover:border-slate-700'
              }`}
            >
              {getStackIcon(tpl.stack)}
              <span>{tpl.name}</span>
              {tpl.isCustom && (
                <span className="px-1.5 py-0.2 bg-brand-500/20 text-brand-300 text-[10px] rounded font-mono">
                  Custom
                </span>
              )}
            </button>
          );
        })}

        <button
          type="button"
          onClick={onCreateNew}
          className="px-3 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-brand-300 bg-slate-900/30 hover:bg-slate-800/60 border border-dashed border-slate-700 transition flex items-center space-x-1.5 shrink-0"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>New Template</span>
        </button>
      </div>

      <div className="hidden lg:flex items-center text-xs text-slate-400 space-x-2">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        <span>Auto-detection active: Matching repo patterns</span>
      </div>
    </div>
  );
};

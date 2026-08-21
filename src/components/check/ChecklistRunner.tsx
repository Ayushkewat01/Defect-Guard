import React, { useState, useMemo } from 'react';
import { useChecklist } from '../../context/ChecklistContext';
import { StackSelector } from './StackSelector';
import { QualityScoreGauge } from './QualityScoreGauge';
import { ChecklistItemCard } from './ChecklistItemCard';
import { SkipReasonModal } from './SkipReasonModal';
import { ChecklistItem } from '../../types/checklist';
import { 
  Search, 
  Filter, 
  Shield, 
  AlertCircle, 
  CheckCircle2, 
  Sparkles,
  SlidersHorizontal,
  Flame
} from 'lucide-react';

interface ChecklistRunnerProps {
  onNavigateToPr: () => void;
  onNavigateToBuilder: () => void;
}

const CATEGORIES = [
  { id: 'all', label: 'All Categories' },
  { id: 'security', label: 'Security & Secrets' },
  { id: 'error_handling', label: 'Error Handling' },
  { id: 'testing', label: 'Testing & QA' },
  { id: 'performance', label: 'Performance & Leaks' },
  { id: 'observability', label: 'Observability' },
  { id: 'compatibility', label: 'Migrations & DB' },
  { id: 'architecture', label: 'Architecture' },
];

export const ChecklistRunner: React.FC<ChecklistRunnerProps> = ({
  onNavigateToPr,
  onNavigateToBuilder,
}) => {
  const {
    templates,
    activeTemplate,
    activeItems,
    selectTemplate,
    updateItemStatus,
    resetAllItems,
    quickPassAllRemaining,
    filterCategory,
    setFilterCategory,
    searchQuery,
    setSearchQuery,
    qualityScore,
    blockerAlert,
    submitCheckRun,
  } = useChecklist();

  const [skipModalItem, setSkipModalItem] = useState<ChecklistItem | null>(null);
  const [severityFilter, setSeverityFilter] = useState<string>('all');

  // Stats calculation
  const total = activeItems.length;
  const passed = activeItems.filter(i => i.status === 'passed').length;
  const skipped = activeItems.filter(i => i.status === 'skipped').length;
  const failed = activeItems.filter(i => i.status === 'failed').length;
  const pending = activeItems.filter(i => i.status === 'pending').length;
  const hasBlockers = activeItems.some(i => i.severity === 'blocker' && (i.status === 'failed' || i.status === 'pending'));

  // Filtered items
  const filteredItems = useMemo(() => {
    return activeItems.filter(item => {
      // Category filter
      if (filterCategory !== 'all' && item.category !== filterCategory) {
        return false;
      }
      // Severity filter
      if (severityFilter !== 'all' && item.severity !== severityFilter) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitle = item.title.toLowerCase().includes(q);
        const matchDesc = item.description.toLowerCase().includes(q);
        const matchTags = item.tags?.some(t => t.toLowerCase().includes(q));
        const matchIncident = item.incidentRef?.id.toLowerCase().includes(q) || item.incidentRef?.title.toLowerCase().includes(q);
        return matchTitle || matchDesc || matchTags || matchIncident;
      }
      return true;
    });
  }, [activeItems, filterCategory, severityFilter, searchQuery]);

  const handleGenerateReport = () => {
    submitCheckRun();
    onNavigateToPr();
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto animate-fade-in">
      {/* Template Switcher Bar */}
      <StackSelector
        templates={templates}
        activeTemplateId={activeTemplate.id}
        onSelect={selectTemplate}
        onCreateNew={onNavigateToBuilder}
      />

      {/* Quality Score & Progress Hero */}
      <QualityScoreGauge
        score={qualityScore}
        total={total}
        passed={passed}
        skipped={skipped}
        failed={failed}
        pending={pending}
        hasBlockers={hasBlockers}
        onQuickPassRemaining={quickPassAllRemaining}
        onReset={resetAllItems}
        onGenerateReport={handleGenerateReport}
      />

      {/* Filter and Search Controls */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-4 space-y-3">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          {/* Search Box */}
          <div className="relative w-full sm:w-96">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search rules, tags, incident IDs (e.g. INC-892)..."
              className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-brand-500"
            />
          </div>

          {/* Severity Quick Filter */}
          <div className="flex items-center space-x-1.5 self-end sm:self-center overflow-x-auto">
            <span className="text-xs text-slate-400 font-medium mr-1 flex items-center">
              <SlidersHorizontal className="w-3.5 h-3.5 mr-1" />
              Severity:
            </span>
            {['all', 'blocker', 'critical', 'major'].map(sev => (
              <button
                key={sev}
                type="button"
                onClick={() => setSeverityFilter(sev)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold uppercase transition ${
                  severityFilter === sev
                    ? 'bg-slate-800 text-white border border-slate-600'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                {sev}
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 scrollbar-thin">
          {CATEGORIES.map(cat => {
            const isSelected = filterCategory === cat.id;
            const count = cat.id === 'all' 
              ? activeItems.length 
              : activeItems.filter(i => i.category === cat.id).length;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setFilterCategory(cat.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium shrink-0 flex items-center space-x-1.5 transition ${
                  isSelected
                    ? 'bg-brand-500/20 text-brand-200 border border-brand-500/40 font-semibold'
                    : 'bg-slate-950/40 text-slate-400 hover:text-slate-200 border border-slate-800 hover:border-slate-700'
                }`}
              >
                <span>{cat.label}</span>
                <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${
                  isSelected ? 'bg-brand-500/30 text-brand-100' : 'bg-slate-800 text-slate-500'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Rules List */}
      <div className="space-y-3.5">
        {filteredItems.length > 0 ? (
          filteredItems.map(item => (
            <ChecklistItemCard
              key={item.id}
              item={item}
              onPass={() => updateItemStatus(item.id, 'passed')}
              onFail={() => updateItemStatus(item.id, 'failed')}
              onSkipRequest={() => setSkipModalItem(item)}
              onUpdateNotes={notes => updateItemStatus(item.id, item.status, undefined, notes)}
            />
          ))
        ) : (
          <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-12 text-center">
            <div className="w-12 h-12 rounded-2xl bg-slate-800 text-slate-400 flex items-center justify-center mx-auto mb-3">
              <Search className="w-6 h-6" />
            </div>
            <h4 className="text-base font-semibold text-slate-200">No Checklist Rules Match Filters</h4>
            <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
              Try clearing search queries or selecting "All Categories".
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setFilterCategory('all');
                setSeverityFilter('all');
              }}
              className="mt-4 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Skip Justification Modal */}
      <SkipReasonModal
        item={skipModalItem}
        isOpen={Boolean(skipModalItem)}
        onClose={() => setSkipModalItem(null)}
        onConfirm={(reason, category) => {
          if (skipModalItem) {
            updateItemStatus(skipModalItem.id, 'skipped', { reason, category });
          }
        }}
      />
    </div>
  );
};

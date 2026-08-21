import React, { useState } from 'react';
import { ChecklistItem, ItemSeverity } from '../../types/checklist';
import { 
  CheckCircle2, 
  XCircle, 
  SkipForward, 
  ChevronDown, 
  ChevronUp, 
  AlertTriangle, 
  Flame, 
  BookOpen, 
  FileText, 
  Bot,
  Copy,
  Check,
  Code2
} from 'lucide-react';

interface ChecklistItemCardProps {
  item: ChecklistItem;
  onPass: () => void;
  onFail: () => void;
  onSkipRequest: () => void;
  onUpdateNotes: (notes: string) => void;
}

export const ChecklistItemCard: React.FC<ChecklistItemCardProps> = ({
  item,
  onPass,
  onFail,
  onSkipRequest,
  onUpdateNotes,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isEditingNote, setIsEditingNote] = useState(false);
  const [noteText, setNoteText] = useState(item.notes || '');
  const [copiedSnippet, setCopiedSnippet] = useState(false);

  const getSeverityBadge = (severity: ItemSeverity) => {
    switch (severity) {
      case 'blocker':
        return (
          <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold font-mono bg-red-500/10 text-red-400 border border-red-500/30">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping mr-1" />
            <span>BLOCKER</span>
          </span>
        );
      case 'critical':
        return (
          <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold font-mono bg-[#ffb596]/15 text-[#ffb596] border border-[#ffb596]/30">
            <Flame className="w-3 h-3 mr-0.5 text-[#ffb596]" />
            <span>CRITICAL</span>
          </span>
        );
      case 'major':
        return (
          <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold font-mono bg-amber-500/10 text-amber-300 border border-amber-500/30">
            <span>MAJOR</span>
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold font-mono bg-slate-800 text-slate-400 border border-slate-700">
            <span>MINOR</span>
          </span>
        );
    }
  };

  const getCategoryBadge = (category: string) => {
    const map: Record<string, { label: string; color: string }> = {
      security: { label: 'Security & Secrets', color: 'text-rose-400 border-rose-500/30 bg-rose-500/10' },
      error_handling: { label: 'Error Handling', color: 'text-amber-400 border-amber-500/30 bg-amber-500/10' },
      testing: { label: 'Testing & QA', color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10' },
      performance: { label: 'Performance', color: 'text-[#aec6ff] border-[#0070f3]/30 bg-[#0070f3]/10' },
      observability: { label: 'Observability', color: 'text-purple-400 border-purple-500/30 bg-purple-500/10' },
      compatibility: { label: 'Migrations & DB', color: 'text-pink-400 border-pink-500/30 bg-pink-500/10' },
      architecture: { label: 'Architecture', color: 'text-[#00dfd8] border-[#00dfd8]/30 bg-[#00dfd8]/10' },
    };
    const c = map[category] || { label: category, color: 'text-slate-400 border-slate-700 bg-slate-800' };
    return (
      <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-mono font-semibold border ${c.color}`}>
        {c.label}
      </span>
    );
  };

  const handleCopyGoodCode = () => {
    if (!item.codeGuidance?.good) return;
    navigator.clipboard.writeText(item.codeGuidance.good);
    setCopiedSnippet(true);
    setTimeout(() => setCopiedSnippet(false), 2000);
  };

  const handleSaveNotes = () => {
    onUpdateNotes(noteText);
    setIsEditingNote(false);
  };

  return (
    <div 
      className={`rounded-2xl transition-all duration-200 overflow-hidden border ${
        item.status === 'passed'
          ? 'bg-[#0c101a]/90 border-[#00dfd8]/40 shadow-lg shadow-[#00dfd8]/5'
          : item.status === 'failed'
          ? 'bg-[#150e12]/90 border-[#ffb4ab]/50 shadow-lg shadow-red-950/20'
          : item.status === 'skipped'
          ? 'bg-[#15120c]/90 border-[#ffb596]/40'
          : 'bg-[#0f131c]/80 border-white/[0.08] hover:border-white/20'
      }`}
    >
      {/* Top Header Card Row */}
      <div className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Left Side: Status Icon, Title, Badges */}
        <div className="flex items-start space-x-3.5 flex-1 min-w-0">
          <div className="mt-0.5 shrink-0">
            {item.status === 'passed' && (
              <div className="w-8 h-8 rounded-xl bg-[#00dfd8]/15 border border-[#00dfd8]/40 flex items-center justify-center text-[#00dfd8] shadow-sm">
                <CheckCircle2 className="w-4 h-4" />
              </div>
            )}
            {item.status === 'failed' && (
              <div className="w-8 h-8 rounded-xl bg-[#ffb4ab]/15 border border-[#ffb4ab]/40 flex items-center justify-center text-[#ffb4ab] shadow-sm">
                <XCircle className="w-4 h-4" />
              </div>
            )}
            {item.status === 'skipped' && (
              <div className="w-8 h-8 rounded-xl bg-[#ffb596]/15 border border-[#ffb596]/40 flex items-center justify-center text-[#ffb596] shadow-sm">
                <SkipForward className="w-4 h-4" />
              </div>
            )}
            {item.status === 'pending' && (
              <div className="w-8 h-8 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-slate-500">
                <div className="w-2 h-2 rounded-full bg-slate-600" />
              </div>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              {getSeverityBadge(item.severity)}
              {getCategoryBadge(item.category)}
              
              {item.autoVerifiable && (
                <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-md text-[10px] font-mono bg-[#00dfd8]/10 text-[#00dfd8] border border-[#00dfd8]/30">
                  <Bot className="w-3 h-3 mr-1" />
                  <span>CI Auto-Detectable</span>
                </span>
              )}

              {item.incidentRef && (
                <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-md text-[10px] font-mono bg-rose-500/15 text-rose-300 border border-rose-500/30">
                  <AlertTriangle className="w-3 h-3 mr-1 text-rose-400" />
                  <span>Postmortem {item.incidentRef.id}</span>
                </span>
              )}
            </div>

            <h4 className="text-sm sm:text-base font-semibold text-white leading-snug">
              {item.title}
            </h4>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              {item.description}
            </p>

            {/* Skip Justification Box */}
            {item.status === 'skipped' && item.skipReason && (
              <div className="mt-3 p-2.5 rounded-xl bg-[#ffb596]/10 border border-[#ffb596]/30 flex items-start space-x-2 text-xs text-[#ffdbcd]">
                <SkipForward className="w-3.5 h-3.5 text-[#ffb596] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-[#ffb596]">Author Justification ({item.skipCategory}): </span>
                  <span>{item.skipReason}</span>
                </div>
              </div>
            )}

            {/* Notes Box */}
            {item.notes && item.status !== 'skipped' && (
              <div className="mt-3 p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-start space-x-2 text-xs text-slate-300">
                <FileText className="w-3.5 h-3.5 text-[#0070f3] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-white">Reviewer Note: </span>
                  <span>{item.notes}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Action Buttons */}
        <div className="flex items-center space-x-2 shrink-0 self-end md:self-center">
          <button
            type="button"
            onClick={onPass}
            title="Mark as Checked / Passed"
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition ${
              item.status === 'passed'
                ? 'bg-[#00dfd8] text-black font-bold shadow-lg shadow-[#00dfd8]/30 ring-2 ring-[#00dfd8]/50'
                : 'bg-[#0c101a] text-slate-300 hover:bg-[#00dfd8]/20 hover:text-[#00dfd8] hover:border-[#00dfd8]/40 border border-white/[0.08]'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Pass</span>
          </button>

          <button
            type="button"
            onClick={onFail}
            title="Flag as Failed / Needs Fix"
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition ${
              item.status === 'failed'
                ? 'bg-[#ffb4ab] text-black font-bold shadow-lg shadow-[#ffb4ab]/30 ring-2 ring-[#ffb4ab]/50'
                : 'bg-[#0c101a] text-slate-300 hover:bg-[#ffb4ab]/20 hover:text-[#ffb4ab] hover:border-[#ffb4ab]/40 border border-white/[0.08]'
            }`}
          >
            <XCircle className="w-3.5 h-3.5" />
            <span>To Fix</span>
          </button>

          <button
            type="button"
            onClick={onSkipRequest}
            title="Skip with required justification"
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition ${
              item.status === 'skipped'
                ? 'bg-[#ffb596] text-black font-bold shadow-lg shadow-[#ffb596]/30 ring-2 ring-[#ffb596]/50'
                : 'bg-[#0c101a] text-slate-300 hover:bg-[#ffb596]/20 hover:text-[#ffb596] hover:border-[#ffb596]/40 border border-white/[0.08]'
            }`}
          >
            <SkipForward className="w-3.5 h-3.5" />
            <span>Skip / N/A</span>
          </button>

          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className={`p-2 rounded-xl border text-xs font-medium transition ${
              isExpanded 
                ? 'bg-[#0070f3]/20 text-[#aec6ff] border-[#0070f3]/50' 
                : 'bg-[#0c101a] text-slate-400 border-white/[0.08] hover:text-white'
            }`}
            title="Show Code Guidance & Examples"
          >
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Expandable Guidance Drawer */}
      {isExpanded && (
        <div className="border-t border-white/[0.06] bg-black/40 p-5 space-y-4 animate-fade-in">
          {/* Postmortem Incident Context */}
          {item.incidentRef && (
            <div className="p-3.5 rounded-xl bg-rose-950/30 border border-rose-500/30 flex items-start space-x-3 text-xs">
              <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <div className="font-semibold text-rose-200">
                  Historical Outage Context: [{item.incidentRef.id}] {item.incidentRef.title}
                </div>
                <p className="text-slate-300 leading-relaxed">{item.incidentRef.summary}</p>
              </div>
            </div>
          )}

          {/* Code Guidance & Diffs */}
          {item.codeGuidance ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-300 flex items-center space-x-1.5 uppercase tracking-wider font-mono">
                  <Code2 className="w-3.5 h-3.5 text-[#0070f3]" />
                  <span>Pattern Guidance & Code Remediation ({item.codeGuidance.language})</span>
                </span>
                <button
                  onClick={handleCopyGoodCode}
                  className="text-[11px] font-mono text-slate-400 hover:text-[#00dfd8] flex items-center space-x-1 transition"
                >
                  {copiedSnippet ? <Check className="w-3.5 h-3.5 text-[#00dfd8]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedSnippet ? 'Copied Good Code' : 'Copy Solution'}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 font-mono text-xs">
                {/* Bad pattern */}
                <div className="bg-[#180d10] border border-rose-500/30 rounded-xl overflow-hidden shadow-inner">
                  <div className="px-3.5 py-2 bg-rose-500/10 border-b border-rose-500/20 text-rose-400 font-semibold flex items-center space-x-1.5 text-[11px]">
                    <span>❌ Anti-Pattern (Vulnerable / Defect Risk)</span>
                  </div>
                  <pre className="p-3.5 text-rose-200 overflow-x-auto whitespace-pre leading-relaxed text-[11px]">
                    {item.codeGuidance.bad}
                  </pre>
                </div>

                {/* Good pattern */}
                <div className="bg-[#0b1816] border border-[#00dfd8]/30 rounded-xl overflow-hidden shadow-inner">
                  <div className="px-3.5 py-2 bg-[#00dfd8]/10 border-b border-[#00dfd8]/20 text-[#00dfd8] font-semibold flex items-center space-x-1.5 text-[11px]">
                    <span>✅ Prevention Pattern (Recommended)</span>
                  </div>
                  <pre className="p-3.5 text-[#00dfd8] overflow-x-auto whitespace-pre leading-relaxed text-[11px]">
                    {item.codeGuidance.good}
                  </pre>
                </div>
              </div>

              <p className="text-xs text-slate-300 bg-[#0c101a] p-3 rounded-xl border border-white/[0.08] leading-relaxed">
                <strong className="text-white">Why this matters: </strong>
                {item.codeGuidance.explanation}
              </p>
            </div>
          ) : (
            <p className="text-xs text-slate-400 italic">
              General architecture rule. Follow repository design invariants.
            </p>
          )}

          {/* Quick Note Input */}
          <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between gap-3">
            {isEditingNote ? (
              <div className="flex-1 flex items-center space-x-2">
                <input
                  type="text"
                  value={noteText}
                  onChange={e => setNoteText(e.target.value)}
                  placeholder="Add custom note for reviewers on this item..."
                  className="flex-1 bg-[#0c101a] border border-white/[0.08] rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-[#0070f3]"
                />
                <button
                  onClick={handleSaveNotes}
                  className="px-3 py-1.5 bg-[#0070f3] hover:bg-[#0059c5] text-white rounded-lg text-xs font-semibold"
                >
                  Save
                </button>
                <button
                  onClick={() => setIsEditingNote(false)}
                  className="px-2 py-1.5 text-slate-400 hover:text-white text-xs"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                onClick={() => setIsEditingNote(true)}
                className="text-xs text-slate-400 hover:text-[#aec6ff] flex items-center space-x-1.5 transition"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>{item.notes ? 'Edit note for this item' : '+ Add reviewer note to this rule'}</span>
              </button>
            )}

            {item.autoVerifyHint && (
              <span className="text-[11px] text-[#00dfd8] font-mono">
                Hint: {item.autoVerifyHint}
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

import React, { useState } from 'react';
import { useChecklist } from '../../context/ChecklistContext';
import { IncidentRecord } from '../../types/checklist';
import { 
  AlertTriangle, 
  Flame, 
  CheckCircle2, 
  Plus, 
  Sparkles, 
  ArrowRight, 
  BookOpen, 
  ShieldAlert,
  Search,
  ExternalLink
} from 'lucide-react';

export const IncidentCodifier: React.FC<{ onNavigateToChecklist: () => void }> = ({ onNavigateToChecklist }) => {
  const { incidents, activeTemplate, templates, convertIncidentToRule } = useChecklist();
  const [selectedIncident, setSelectedIncident] = useState<IncidentRecord | null>(incidents[0] || null);
  const [targetTemplateId, setTargetTemplateId] = useState<string>(activeTemplate.id);
  const [filterQuery, setFilterQuery] = useState('');
  const [successToast, setSuccessToast] = useState('');

  const filteredIncidents = incidents.filter(inc => {
    if (!filterQuery) return true;
    const q = filterQuery.toLowerCase();
    return (
      inc.id.toLowerCase().includes(q) ||
      inc.title.toLowerCase().includes(q) ||
      inc.service.toLowerCase().includes(q) ||
      inc.rootCause.toLowerCase().includes(q)
    );
  });

  const handleCodify = (inc: IncidentRecord) => {
    convertIncidentToRule(inc.id, targetTemplateId);
    setSuccessToast(`Successfully codified ${inc.id} into "${templates.find(t => t.id === targetTemplateId)?.name}"!`);
    setTimeout(() => setSuccessToast(''), 4000);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto animate-fade-in">
      {/* Success Toast */}
      {successToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-600 text-white px-4 py-2.5 rounded-xl shadow-xl flex items-center space-x-2 text-xs font-semibold animate-slide-up">
          <CheckCircle2 className="w-4 h-4" />
          <span>{successToast}</span>
        </div>
      )}

      {/* Header Banner */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 shadow-xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-3 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-400">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-100 flex items-center space-x-2">
                <span>Institutional Memory & Incident Codifier</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-rose-500/20 text-rose-300 border border-rose-500/30">
                  Postmortem-to-Rule Engine
                </span>
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Codify past production postmortems into permanent pre-PR checklist items so repeat incidents never happen again.
              </p>
            </div>
          </div>

          {/* Quick Target Template Selector */}
          <div className="flex items-center space-x-2 text-xs">
            <span className="text-slate-400 font-medium">Target Template:</span>
            <select
              value={targetTemplateId}
              onChange={e => setTargetTemplateId(e.target.value)}
              className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-1.5 text-slate-200 focus:outline-none focus:border-brand-500"
            >
              {templates.map(t => (
                <option key={t.id} value={t.id}>{t.name}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Two Column Layout: Incident Catalog & Deep Dive Synthesizer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Postmortems List */}
        <div className="lg:col-span-5 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={filterQuery}
              onChange={e => setFilterQuery(e.target.value)}
              placeholder="Filter postmortems by service or bug..."
              className="w-full bg-slate-950/80 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-brand-500"
            />
          </div>

          <div className="space-y-2.5">
            {filteredIncidents.map(inc => {
              const isSelected = selectedIncident?.id === inc.id;
              return (
                <div
                  key={inc.id}
                  onClick={() => setSelectedIncident(inc)}
                  className={`p-4 rounded-2xl border transition cursor-pointer ${
                    isSelected
                      ? 'bg-slate-900 border-rose-500/60 shadow-lg shadow-rose-950/20'
                      : 'bg-slate-900/40 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold font-mono ${
                        inc.severity === 'SEV-1' ? 'bg-red-500/10 text-red-400 border border-red-500/30' : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                      }`}>
                        {inc.severity}
                      </span>
                      <span className="font-mono text-xs font-semibold text-slate-300">{inc.id}</span>
                    </div>
                    {inc.convertedToRule ? (
                      <span className="text-[10px] text-emerald-400 flex items-center space-x-1 font-semibold">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Codified</span>
                      </span>
                    ) : (
                      <span className="text-[10px] text-slate-500 font-medium">Uncodified</span>
                    )}
                  </div>

                  <h5 className="text-xs font-bold text-slate-200 leading-snug">{inc.title}</h5>
                  <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">{inc.rootCause}</p>

                  <div className="mt-2 text-[10px] text-slate-500 flex items-center justify-between">
                    <span>{inc.service}</span>
                    <span>{inc.date}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Incident Synthesizer & Rule Preview */}
        <div className="lg:col-span-7">
          {selectedIncident ? (
            <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-5">
              {/* Incident Header */}
              <div className="border-b border-slate-800 pb-4 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold font-mono bg-red-500/20 text-red-300 border border-red-500/40">
                      {selectedIncident.severity}
                    </span>
                    <span className="font-mono text-xs text-slate-400">{selectedIncident.id} • {selectedIncident.date}</span>
                  </div>

                  <button
                    onClick={() => handleCodify(selectedIncident)}
                    className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-rose-600/20 transition flex items-center space-x-1.5"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Codify into Checklist Rule</span>
                  </button>
                </div>

                <h3 className="text-base font-bold text-slate-100">{selectedIncident.title}</h3>
                <div className="text-xs text-slate-400">
                  <strong className="text-slate-300">Affected Service:</strong> {selectedIncident.service}
                </div>
              </div>

              {/* Impact & Root Cause */}
              <div className="space-y-3 text-xs">
                <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 space-y-1">
                  <span className="font-bold text-rose-400 uppercase tracking-wider text-[10px]">Outage Impact:</span>
                  <p className="text-slate-300 leading-relaxed">{selectedIncident.impact}</p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 space-y-1">
                  <span className="font-bold text-amber-400 uppercase tracking-wider text-[10px]">Root Cause Summary:</span>
                  <p className="text-slate-300 leading-relaxed">{selectedIncident.rootCause}</p>
                </div>
              </div>

              {/* Proposed Checklist Rule Synthesis */}
              <div className="p-4 rounded-2xl bg-brand-950/20 border border-brand-500/30 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand-300 uppercase tracking-wider flex items-center space-x-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Synthesized Defect Prevention Rule</span>
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] bg-brand-500/20 text-brand-200 font-mono">
                    {selectedIncident.suggestedChecklistItem.category} • {selectedIncident.suggestedChecklistItem.severity}
                  </span>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-slate-100">
                    {selectedIncident.suggestedChecklistItem.title}
                  </h4>
                  <p className="text-xs text-slate-300 mt-1">
                    {selectedIncident.suggestedChecklistItem.description}
                  </p>
                </div>

                {/* Code Guidance Preview */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono pt-2">
                  <div className="bg-rose-950/30 border border-rose-500/30 rounded-xl p-3">
                    <span className="text-[10px] text-rose-400 font-semibold block mb-1">❌ Anti-Pattern</span>
                    <pre className="text-rose-200 overflow-x-auto text-[11px]">
                      {selectedIncident.suggestedChecklistItem.guidanceBad}
                    </pre>
                  </div>

                  <div className="bg-emerald-950/30 border border-emerald-500/30 rounded-xl p-3">
                    <span className="text-[10px] text-emerald-400 font-semibold block mb-1">✅ Prevention Rule</span>
                    <pre className="text-emerald-200 overflow-x-auto text-[11px]">
                      {selectedIncident.suggestedChecklistItem.guidanceGood}
                    </pre>
                  </div>
                </div>
              </div>

              {/* Action */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-800">
                <span className="text-xs text-slate-400">
                  Target template: <strong className="text-slate-200">{templates.find(t => t.id === targetTemplateId)?.name}</strong>
                </span>
                <button
                  onClick={onNavigateToChecklist}
                  className="text-xs text-brand-400 hover:text-brand-300 font-semibold flex items-center space-x-1"
                >
                  <span>Go to Live Checklist</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-12 text-center text-xs text-slate-400">
              Select an incident from the left to view root cause analysis and codify into a quality rule.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

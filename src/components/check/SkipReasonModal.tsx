import React, { useState } from 'react';
import { ChecklistItem } from '../../types/checklist';
import { AlertCircle, Check, X, ShieldAlert } from 'lucide-react';

interface SkipReasonModalProps {
  item: ChecklistItem | null;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (reason: string, category: ChecklistItem['skipCategory']) => void;
}

const PRESET_REASONS: { category: ChecklistItem['skipCategory']; label: string; defaultText: string }[] = [
  {
    category: 'handled_upstream',
    label: 'Handled in Upstream Gateway / Middleware',
    defaultText: 'Validated and sanitized at the API Gateway / Auth proxy layer before reaching this service.'
  },
  {
    category: 'no_db_changes',
    label: 'No Database / Schema Modifications',
    defaultText: 'This PR only contains frontend presentation logic or static asset updates; no DB queries executed.'
  },
  {
    category: 'covered_by_e2e',
    label: 'Covered by Nightly E2E Test Suite',
    defaultText: 'Verified via Playwright/Cypress end-to-end integration test coverage.'
  },
  {
    category: 'infra_managed',
    label: 'Managed by Infrastructure / Cloud Provider',
    defaultText: 'Connection timeouts and retries are enforced by AWS ALB / Envoy service mesh sidecar.'
  },
  {
    category: 'prototype_exempt',
    label: 'Experimental Feature Flag / Internal Prototype',
    defaultText: 'Gated behind dark launch feature flag `ff_experimental_v2` for internal testing only.'
  },
  {
    category: 'other',
    label: 'Other Custom Justification',
    defaultText: ''
  }
];

export const SkipReasonModal: React.FC<SkipReasonModalProps> = ({
  item,
  isOpen,
  onClose,
  onConfirm
}) => {
  const [selectedCategory, setSelectedCategory] = useState<ChecklistItem['skipCategory']>('handled_upstream');
  const [customReason, setCustomReason] = useState('');
  const [error, setError] = useState('');

  if (!isOpen || !item) return null;

  const handleSelectPreset = (cat: ChecklistItem['skipCategory'], text: string) => {
    setSelectedCategory(cat);
    if (text) {
      setCustomReason(text);
      setError('');
    }
  };

  const handleSave = () => {
    const finalReason = customReason.trim();
    if (!finalReason) {
      setError('Skip justification is required by team quality policy.');
      return;
    }
    onConfirm(finalReason, selectedCategory);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl w-full max-w-xl shadow-2xl shadow-black/80 overflow-hidden">
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-800 bg-slate-850/50 flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-100">Skip Reason & Justification</h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Defect prevention audit policy requires explicit justification for skipped items.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-200 p-1.5 rounded-lg hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5">
          {/* Target Rule Summary */}
          <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800">
            <span className="text-xs font-mono uppercase tracking-wider text-brand-400 font-semibold">
              Rule to Skip:
            </span>
            <div className="text-sm font-medium text-slate-200 mt-1">{item.title}</div>
            <div className="text-xs text-slate-400 mt-0.5">{item.description}</div>
          </div>

          {/* Quick Justification Presets */}
          <div>
            <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-2">
              Select Justification Category
            </label>
            <div className="grid grid-cols-1 gap-2">
              {PRESET_REASONS.map(preset => {
                const isSelected = selectedCategory === preset.category;
                return (
                  <button
                    key={preset.category}
                    type="button"
                    onClick={() => handleSelectPreset(preset.category, preset.defaultText)}
                    className={`flex items-center justify-between p-3 rounded-xl text-left border text-xs font-medium transition ${
                      isSelected
                        ? 'border-brand-500 bg-brand-500/10 text-brand-200'
                        : 'border-slate-800 bg-slate-850/60 hover:bg-slate-800 text-slate-300'
                    }`}
                  >
                    <span>{preset.label}</span>
                    {isSelected && <Check className="w-4 h-4 text-brand-400 shrink-0 ml-2" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Detailed Reason Field */}
          <div>
            <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-1.5">
              Detailed Reason / Evidence (will be posted to PR audit comment)
            </label>
            <textarea
              rows={3}
              value={customReason}
              onChange={e => {
                setCustomReason(e.target.value);
                if (e.target.value.trim()) setError('');
              }}
              placeholder="Explain why this rule does not apply to this specific PR..."
              className="w-full bg-slate-950 border border-slate-700/80 rounded-xl p-3 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 font-sans"
            />
            {error && (
              <div className="flex items-center space-x-1.5 text-xs text-red-400 mt-1.5">
                <AlertCircle className="w-4 h-4" />
                <span>{error}</span>
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-850/40 flex items-center justify-end space-x-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-slate-400 hover:text-slate-200 rounded-xl hover:bg-slate-800 transition"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="px-5 py-2 text-sm font-semibold text-white bg-amber-600 hover:bg-amber-500 rounded-xl shadow-lg shadow-amber-600/20 transition flex items-center space-x-2"
          >
            <span>Confirm & Mark as Skipped</span>
          </button>
        </div>
      </div>
    </div>
  );
};

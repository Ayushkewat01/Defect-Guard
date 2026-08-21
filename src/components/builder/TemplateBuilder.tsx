import React, { useState } from 'react';
import { useChecklist } from '../../context/ChecklistContext';
import { ChecklistTemplate, ChecklistItem, ChecklistCategory, ItemSeverity } from '../../types/checklist';
import { exportTemplateToYaml } from '../../utils/yamlParser';
import { 
  Plus, 
  Trash2, 
  Edit3, 
  Copy, 
  Download, 
  Save, 
  Sparkles, 
  Check, 
  AlertCircle, 
  FileCode, 
  BookOpen, 
  Flame, 
  Code,
  CheckCircle2
} from 'lucide-react';

export const TemplateBuilder: React.FC<{ onOpenYamlEditor: () => void }> = ({ onOpenYamlEditor }) => {
  const { 
    templates, 
    activeTemplate, 
    selectTemplate, 
    saveCustomTemplate, 
    deleteTemplate, 
    cloneTemplate 
  } = useChecklist();

  const [selectedTplId, setSelectedTplId] = useState<string>(activeTemplate.id);
  const currentTemplate = templates.find(t => t.id === selectedTplId) || activeTemplate;

  // Editing state for an item
  const [editingItem, setEditingItem] = useState<ChecklistItem | null>(null);
  const [isNewItemModalOpen, setIsNewItemModalOpen] = useState(false);
  const [successToast, setSuccessToast] = useState('');

  // New item draft state
  const [draftTitle, setDraftTitle] = useState('');
  const [draftDesc, setDraftDesc] = useState('');
  const [draftCategory, setDraftCategory] = useState<ChecklistCategory>('security');
  const [draftSeverity, setDraftSeverity] = useState<ItemSeverity>('critical');
  const [draftTags, setDraftTags] = useState('');
  const [draftBadCode, setDraftBadCode] = useState('');
  const [draftGoodCode, setDraftGoodCode] = useState('');
  const [draftLang, setDraftLang] = useState('typescript');
  const [draftExplanation, setDraftExplanation] = useState('');

  const showToast = (msg: string) => {
    setSuccessToast(msg);
    setTimeout(() => setSuccessToast(''), 3000);
  };

  const handleOpenAddRule = () => {
    setEditingItem(null);
    setDraftTitle('');
    setDraftDesc('');
    setDraftCategory('security');
    setDraftSeverity('critical');
    setDraftTags('');
    setDraftBadCode('');
    setDraftGoodCode('');
    setDraftLang('typescript');
    setDraftExplanation('');
    setIsNewItemModalOpen(true);
  };

  const handleOpenEditRule = (item: ChecklistItem) => {
    setEditingItem(item);
    setDraftTitle(item.title);
    setDraftDesc(item.description);
    setDraftCategory(item.category);
    setDraftSeverity(item.severity);
    setDraftTags(item.tags?.join(', ') || '');
    setDraftBadCode(item.codeGuidance?.bad || '');
    setDraftGoodCode(item.codeGuidance?.good || '');
    setDraftLang(item.codeGuidance?.language || 'typescript');
    setDraftExplanation(item.codeGuidance?.explanation || '');
    setIsNewItemModalOpen(true);
  };

  const handleSaveRule = () => {
    if (!draftTitle.trim()) return;

    const newItem: ChecklistItem = {
      id: editingItem ? editingItem.id : `rule-${Date.now()}`,
      title: draftTitle.trim(),
      description: draftDesc.trim(),
      category: draftCategory,
      severity: draftSeverity,
      status: 'pending',
      tags: draftTags.split(',').map(s => s.trim()).filter(Boolean),
      codeGuidance: (draftBadCode || draftGoodCode) ? {
        language: draftLang,
        bad: draftBadCode,
        good: draftGoodCode,
        explanation: draftExplanation,
      } : undefined,
    };

    let updatedItems: ChecklistItem[];
    if (editingItem) {
      updatedItems = currentTemplate.items.map(i => i.id === editingItem.id ? newItem : i);
    } else {
      updatedItems = [newItem, ...currentTemplate.items];
    }

    const updatedTemplate: ChecklistTemplate = {
      ...currentTemplate,
      items: updatedItems,
      updatedAt: new Date().toISOString(),
      isCustom: true,
    };

    saveCustomTemplate(updatedTemplate);
    setIsNewItemModalOpen(false);
    showToast(editingItem ? 'Rule updated successfully!' : 'New rule added to template!');
  };

  const handleDeleteRule = (itemId: string) => {
    const updatedTemplate: ChecklistTemplate = {
      ...currentTemplate,
      items: currentTemplate.items.filter(i => i.id !== itemId),
      updatedAt: new Date().toISOString(),
    };
    saveCustomTemplate(updatedTemplate);
    showToast('Rule deleted from template.');
  };

  const handleCreateNewTemplate = () => {
    const newTpl: ChecklistTemplate = {
      id: `custom-tpl-${Date.now()}`,
      name: 'Custom Service Checklist',
      description: 'Customized quality gates tailored for microservice repository.',
      stack: 'custom',
      icon: 'layers',
      version: '1.0.0',
      isCustom: true,
      repoPattern: 'my-service-*',
      targetBranch: 'main',
      createdAt: new Date().toISOString(),
      items: [
        {
          id: `rule-${Date.now()}-1`,
          title: 'Ensure All Secrets Loaded via SecretManager Vault',
          description: 'No plaintext credentials or staging tokens committed.',
          category: 'security',
          severity: 'blocker',
          status: 'pending',
          tags: ['security', 'vault'],
        }
      ]
    };
    saveCustomTemplate(newTpl);
    setSelectedTplId(newTpl.id);
    selectTemplate(newTpl.id);
    showToast('Created new custom template!');
  };

  const handleDownloadYaml = () => {
    const yamlStr = exportTemplateToYaml(currentTemplate);
    const blob = new Blob([yamlStr], { type: 'text/yaml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `.defectcheck.yml`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Downloaded .defectcheck.yml');
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto animate-fade-in">
      {/* Toast */}
      {successToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-600 text-white px-4 py-2.5 rounded-xl shadow-xl flex items-center space-x-2 text-xs font-semibold animate-slide-up">
          <CheckCircle2 className="w-4 h-4" />
          <span>{successToast}</span>
        </div>
      )}

      {/* Header Bar */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-5 mb-5">
          <div>
            <h3 className="text-lg font-bold text-slate-100 flex items-center space-x-2">
              <span>Custom Checklist Template Builder</span>
              {currentTemplate.isCustom && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-brand-500/20 text-brand-300 border border-brand-500/30">
                  Custom
                </span>
              )}
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Define, customize, and version-control team-specific defect prevention quality gates.
            </p>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCreateNewTemplate}
              className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition flex items-center space-x-1.5"
            >
              <Plus className="w-4 h-4 text-brand-400" />
              <span>New Template</span>
            </button>

            <button
              type="button"
              onClick={() => {
                cloneTemplate(currentTemplate.id);
                showToast(`Cloned ${currentTemplate.name}`);
              }}
              className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition flex items-center space-x-1.5"
            >
              <Copy className="w-4 h-4 text-slate-400" />
              <span>Clone</span>
            </button>

            <button
              type="button"
              onClick={onOpenYamlEditor}
              className="px-3.5 py-2 bg-brand-600/20 hover:bg-brand-600/30 text-brand-300 border border-brand-500/40 text-xs font-semibold rounded-xl transition flex items-center space-x-1.5"
            >
              <FileCode className="w-4 h-4" />
              <span>Edit Raw YAML</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadYaml}
              className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-xl transition flex items-center space-x-1.5 shadow"
            >
              <Download className="w-4 h-4" />
              <span>Export .defectcheck.yml</span>
            </button>
          </div>
        </div>

        {/* Template Selector & Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div>
            <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
              Select Active Template to Edit
            </label>
            <select
              value={selectedTplId}
              onChange={e => {
                setSelectedTplId(e.target.value);
                selectTemplate(e.target.value);
              }}
              className="w-full bg-slate-950 border border-slate-700/80 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-brand-500"
            >
              {templates.map(t => (
                <option key={t.id} value={t.id}>
                  {t.name} ({t.items.length} rules) {t.isCustom ? '★ Custom' : ''}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
              Repo Matching Pattern
            </label>
            <input
              type="text"
              value={currentTemplate.repoPattern || '*'}
              onChange={e => {
                saveCustomTemplate({ ...currentTemplate, repoPattern: e.target.value, isCustom: true });
              }}
              className="w-full bg-slate-950 border border-slate-700/80 rounded-xl px-3 py-2 text-slate-200 font-mono focus:outline-none focus:border-brand-500"
              placeholder="e.g. service-*, frontend-*"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
              Target Branch
            </label>
            <input
              type="text"
              value={currentTemplate.targetBranch || 'main'}
              onChange={e => {
                saveCustomTemplate({ ...currentTemplate, targetBranch: e.target.value, isCustom: true });
              }}
              className="w-full bg-slate-950 border border-slate-700/80 rounded-xl px-3 py-2 text-slate-200 font-mono focus:outline-none focus:border-brand-500"
              placeholder="main"
            />
          </div>
        </div>
      </div>

      {/* Rules Manager List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-bold text-slate-200 flex items-center space-x-2">
            <span>Configured Quality Rules ({currentTemplate.items.length})</span>
          </h4>
          <button
            type="button"
            onClick={handleOpenAddRule}
            className="px-3.5 py-2 bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold rounded-xl shadow-md shadow-brand-600/20 transition flex items-center space-x-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Add Custom Rule</span>
          </button>
        </div>

        <div className="space-y-3">
          {currentTemplate.items.map((item, idx) => (
            <div
              key={item.id}
              className="bg-slate-900/60 border border-slate-800 rounded-2xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3 hover:border-slate-700 transition"
            >
              <div className="space-y-1 flex-1">
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-mono text-slate-500">#{idx + 1}</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase font-mono ${
                    item.severity === 'blocker' ? 'bg-red-500/10 text-red-400 border border-red-500/30' :
                    item.severity === 'critical' ? 'bg-orange-500/10 text-orange-400 border border-orange-500/30' :
                    'bg-slate-800 text-slate-300'
                  }`}>
                    {item.severity}
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] bg-slate-800 text-slate-400 font-mono">
                    {item.category}
                  </span>
                  {item.incidentRef && (
                    <span className="px-2 py-0.5 rounded text-[10px] bg-rose-500/10 text-rose-300 border border-rose-500/30 font-mono">
                      Postmortem {item.incidentRef.id}
                    </span>
                  )}
                </div>
                <h5 className="text-sm font-semibold text-slate-200">{item.title}</h5>
                <p className="text-xs text-slate-400">{item.description}</p>
              </div>

              <div className="flex items-center space-x-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleOpenEditRule(item)}
                  className="p-2 text-slate-400 hover:text-slate-200 bg-slate-800/80 hover:bg-slate-700 rounded-lg transition"
                  title="Edit Rule"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteRule(item.id)}
                  className="p-2 text-red-400 hover:text-red-300 bg-red-500/10 hover:bg-red-500/20 rounded-lg transition"
                  title="Delete Rule"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add / Edit Rule Modal */}
      {isNewItemModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in overflow-y-auto">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden my-8">
            <div className="p-5 border-b border-slate-800 bg-slate-850/50 flex justify-between items-center">
              <h3 className="text-base font-bold text-slate-100">
                {editingItem ? 'Edit Checklist Quality Rule' : 'Create New Checklist Quality Rule'}
              </h3>
              <button
                onClick={() => setIsNewItemModalOpen(false)}
                className="text-slate-400 hover:text-slate-200"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs max-h-[75vh] overflow-y-auto">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Rule Title *</label>
                <input
                  type="text"
                  value={draftTitle}
                  onChange={e => setDraftTitle(e.target.value)}
                  placeholder="e.g. Strict Null / Undefined Guards on User Payloads"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-slate-200 focus:outline-none focus:border-brand-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Description / Guidance</label>
                <textarea
                  rows={2}
                  value={draftDesc}
                  onChange={e => setDraftDesc(e.target.value)}
                  placeholder="Explain what developers must verify before marking checked..."
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-slate-200 focus:outline-none focus:border-brand-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Category</label>
                  <select
                    value={draftCategory}
                    onChange={e => setDraftCategory(e.target.value as ChecklistCategory)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2 text-slate-200"
                  >
                    <option value="security">Security & Secrets</option>
                    <option value="error_handling">Error Handling & Nulls</option>
                    <option value="testing">Testing & QA</option>
                    <option value="performance">Performance & Leaks</option>
                    <option value="observability">Observability & Logging</option>
                    <option value="compatibility">Backward Compatibility</option>
                    <option value="architecture">Architecture</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Severity Gate</label>
                  <select
                    value={draftSeverity}
                    onChange={e => setDraftSeverity(e.target.value as ItemSeverity)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2 text-slate-200"
                  >
                    <option value="blocker">🔴 Blocker (Prevents Merge)</option>
                    <option value="critical">🟠 Critical</option>
                    <option value="major">🟡 Major</option>
                    <option value="minor">⚪ Minor</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Tags (comma separated)</label>
                <input
                  type="text"
                  value={draftTags}
                  onChange={e => setDraftTags(e.target.value)}
                  placeholder="e.g. security, postgres, zero-downtime"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2 text-slate-200"
                />
              </div>

              {/* Code Diffs */}
              <div className="border-t border-slate-800 pt-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-300">Code Snippet Guidance (Optional)</span>
                  <input
                    type="text"
                    value={draftLang}
                    onChange={e => setDraftLang(e.target.value)}
                    placeholder="Language (e.g. typescript, python, java)"
                    className="bg-slate-950 border border-slate-700 rounded px-2 py-1 text-[11px] text-slate-300 w-32 font-mono"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-red-400 font-semibold mb-1">❌ Anti-Pattern (Bad Code)</label>
                    <textarea
                      rows={4}
                      value={draftBadCode}
                      onChange={e => setDraftBadCode(e.target.value)}
                      placeholder="// ❌ What NOT to do"
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2 font-mono text-[11px] text-red-300"
                    />
                  </div>
                  <div>
                    <label className="block text-emerald-400 font-semibold mb-1">✅ Prevention Pattern (Good Code)</label>
                    <textarea
                      rows={4}
                      value={draftGoodCode}
                      onChange={e => setDraftGoodCode(e.target.value)}
                      placeholder="// ✅ Recommended pattern"
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2 font-mono text-[11px] text-emerald-300"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Why this matters (Explanation)</label>
                  <input
                    type="text"
                    value={draftExplanation}
                    onChange={e => setDraftExplanation(e.target.value)}
                    placeholder="Brief explanation for developers..."
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2 text-slate-200"
                  />
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-slate-800 bg-slate-850/40 flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => setIsNewItemModalOpen(false)}
                className="px-4 py-2 text-slate-400 hover:text-slate-200 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveRule}
                disabled={!draftTitle.trim()}
                className="px-5 py-2 bg-brand-600 hover:bg-brand-500 disabled:opacity-50 text-white text-xs font-semibold rounded-xl shadow"
              >
                {editingItem ? 'Save Changes' : 'Add Rule'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

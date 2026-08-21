import React, { useState, useEffect } from 'react';
import { useChecklist } from '../../context/ChecklistContext';
import { exportTemplateToYaml, parseYamlToTemplate } from '../../utils/yamlParser';
import { ChecklistTemplate } from '../../types/checklist';
import { 
  FileCode, 
  Check, 
  AlertCircle, 
  Download, 
  Upload, 
  RotateCcw, 
  Save, 
  Sparkles, 
  ArrowLeft,
  CheckCircle2
} from 'lucide-react';

interface YamlConfigEditorProps {
  onBackToBuilder: () => void;
}

export const YamlConfigEditor: React.FC<YamlConfigEditorProps> = ({ onBackToBuilder }) => {
  const { activeTemplate, saveCustomTemplate, selectTemplate } = useChecklist();
  
  const [yamlText, setYamlText] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Initialize with active template YAML
  useEffect(() => {
    try {
      const generated = exportTemplateToYaml(activeTemplate);
      setYamlText(generated);
      setValidationError(null);
    } catch (e: any) {
      setValidationError(e.message);
    }
  }, [activeTemplate]);

  const handleYamlChange = (val: string) => {
    setYamlText(val);
    setSaveSuccess(false);
    try {
      parseYamlToTemplate(val);
      setValidationError(null);
    } catch (err: any) {
      setValidationError(err.message);
    }
  };

  const handleApplyChanges = () => {
    try {
      const parsed = parseYamlToTemplate(yamlText);
      const updated: ChecklistTemplate = {
        ...activeTemplate,
        name: parsed.name || activeTemplate.name,
        description: parsed.description || activeTemplate.description,
        repoPattern: parsed.repoPattern || activeTemplate.repoPattern,
        targetBranch: parsed.targetBranch || activeTemplate.targetBranch,
        version: parsed.version || activeTemplate.version,
        isCustom: true,
        items: parsed.items && parsed.items.length > 0 ? parsed.items : activeTemplate.items,
        updatedAt: new Date().toISOString(),
      };

      saveCustomTemplate(updated);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err: any) {
      setValidationError(`Cannot apply changes: ${err.message}`);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([yamlText], { type: 'text/yaml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `.defectcheck.yml`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = evt => {
      const content = evt.target?.result as string;
      if (content) {
        handleYamlChange(content);
      }
    };
    reader.readAsText(file);
  };

  const handleResetToDefault = () => {
    const originalYaml = exportTemplateToYaml(activeTemplate);
    setYamlText(originalYaml);
    setValidationError(null);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto animate-fade-in">
      {/* Top Header */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <button
            onClick={onBackToBuilder}
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl transition"
            title="Back to Visual Builder"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h3 className="text-lg font-bold text-slate-100 flex items-center space-x-2">
              <FileCode className="w-5 h-5 text-brand-400" />
              <span>.defectcheck.yml Studio</span>
            </h3>
            <p className="text-xs text-slate-400">
              Version-control checklist schema directly in your Git repository root.
            </p>
          </div>
        </div>

        {/* Action Toolbar */}
        <div className="flex flex-wrap items-center gap-2">
          <label className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-xl border border-slate-700 transition flex items-center space-x-1.5 cursor-pointer">
            <Upload className="w-4 h-4 text-slate-400" />
            <span>Upload YAML</span>
            <input type="file" accept=".yml,.yaml" onChange={handleFileUpload} className="hidden" />
          </label>

          <button
            onClick={handleDownload}
            className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-xl border border-slate-700 transition flex items-center space-x-1.5"
          >
            <Download className="w-4 h-4 text-slate-400" />
            <span>Download</span>
          </button>

          <button
            onClick={handleResetToDefault}
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 rounded-xl border border-slate-700 transition"
            title="Reset to Template YAML"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            onClick={handleApplyChanges}
            disabled={Boolean(validationError)}
            className="px-5 py-2 bg-brand-600 hover:bg-brand-500 disabled:opacity-50 text-white text-xs font-bold rounded-xl shadow-lg shadow-brand-600/30 transition flex items-center space-x-2"
          >
            {saveSuccess ? <Check className="w-4 h-4 text-emerald-300" /> : <Save className="w-4 h-4" />}
            <span>{saveSuccess ? 'Changes Applied & Saved!' : 'Validate & Apply'}</span>
          </button>
        </div>
      </div>

      {/* Validation Status Banner */}
      {validationError ? (
        <div className="p-3.5 rounded-2xl bg-red-500/10 border border-red-500/30 flex items-start space-x-2.5 text-xs text-red-300">
          <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold">YAML Schema Error: </span>
            <span>{validationError}</span>
          </div>
        </div>
      ) : (
        <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center space-x-2 text-xs text-emerald-300 font-semibold">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Valid YAML Schema • Ready for repository check-in (`.defectcheck.yml`)</span>
        </div>
      )}

      {/* Editor & Guide Container */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monaco-like Code Editor */}
        <div className="lg:col-span-2 bg-slate-950 border border-slate-800 rounded-3xl p-4 shadow-2xl font-mono text-xs flex flex-col min-h-[500px]">
          <div className="flex items-center justify-between text-slate-500 border-b border-slate-800 pb-2.5 mb-3">
            <span className="text-slate-300 font-semibold flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-500 inline-block" />
              <span>.defectcheck.yml</span>
            </span>
            <span className="text-[11px]">{yamlText.split('\n').length} lines</span>
          </div>

          <textarea
            value={yamlText}
            onChange={e => handleYamlChange(e.target.value)}
            spellCheck={false}
            className="flex-1 w-full bg-transparent text-slate-200 resize-none font-mono text-xs leading-relaxed focus:outline-none selection:bg-brand-500 selection:text-white"
          />
        </div>

        {/* Schema Guide Sidebar */}
        <div className="space-y-4">
          <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-5 space-y-3 text-xs">
            <h4 className="font-bold text-slate-200 flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-brand-400" />
              <span>Schema Specification</span>
            </h4>
            <p className="text-slate-400 leading-relaxed">
              Teams can store this file in their repository root to automatically configure CI/CD quality gates.
            </p>

            <div className="space-y-2 pt-2 border-t border-slate-800 font-mono text-[11px]">
              <div className="p-2 rounded-lg bg-slate-950/60 border border-slate-800">
                <span className="text-brand-300 font-semibold">severity:</span>
                <span className="text-slate-400 block mt-0.5">blocker | critical | major | minor</span>
              </div>
              <div className="p-2 rounded-lg bg-slate-950/60 border border-slate-800">
                <span className="text-brand-300 font-semibold">category:</span>
                <span className="text-slate-400 block mt-0.5">security | error_handling | testing | performance | observability | compatibility</span>
              </div>
              <div className="p-2 rounded-lg bg-slate-950/60 border border-slate-800">
                <span className="text-brand-300 font-semibold">auto_verifiable:</span>
                <span className="text-slate-400 block mt-0.5">true | false (CI auto-check)</span>
              </div>
            </div>
          </div>

          {/* Quick CLI tip */}
          <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-5 space-y-2 text-xs">
            <div className="font-semibold text-slate-200">Testing in Local Terminal</div>
            <p className="text-slate-400 text-[11px]">
              Run this command in any terminal with this config:
            </p>
            <div className="p-2.5 rounded-xl bg-slate-950 font-mono text-[11px] text-brand-300 border border-slate-800">
              $ defect-check lint .defectcheck.yml
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

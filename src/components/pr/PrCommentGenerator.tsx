import React, { useState } from 'react';
import { useChecklist } from '../../context/ChecklistContext';
import { generatePrCommentMarkdown } from '../../utils/markdownFormatter';
import { SimulatedGithubPr } from './SimulatedGithubPr';
import { 
  Copy, 
  Check, 
  Download, 
  GitPullRequest, 
  FileCode, 
  ExternalLink, 
  Sparkles,
  Send,
  Eye,
  Code
} from 'lucide-react';

export const PrCommentGenerator: React.FC = () => {
  const { activeTemplate, activeItems, prMetadata, setPrMetadata } = useChecklist();
  const [copied, setCopied] = useState(false);
  const [viewMode, setViewMode] = useState<'markdown' | 'simulated_pr'>('simulated_pr');
  const [isSimulatingPost, setIsSimulatingPost] = useState(false);
  const [postSuccess, setPostSuccess] = useState(false);

  const markdownContent = generatePrCommentMarkdown(activeTemplate, activeItems, {
    title: prMetadata.prTitle,
    branch: prMetadata.branch,
    repo: prMetadata.repo,
    author: prMetadata.author,
  });

  const handleCopy = () => {
    navigator.clipboard.writeText(markdownContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadMarkdown = () => {
    const blob = new Blob([markdownContent], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `DEFECT_PREVENTION_CHECKLIST_PR_${prMetadata.prNumber || 'DRAFT'}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadJson = () => {
    const reportData = {
      template: activeTemplate.name,
      templateVersion: activeTemplate.version,
      timestamp: new Date().toISOString(),
      metadata: prMetadata,
      summary: {
        total: activeItems.length,
        passed: activeItems.filter(i => i.status === 'passed').length,
        skipped: activeItems.filter(i => i.status === 'skipped').length,
        failed: activeItems.filter(i => i.status === 'failed').length,
        pending: activeItems.filter(i => i.status === 'pending').length,
      },
      auditTrail: activeItems.map(i => ({
        id: i.id,
        title: i.title,
        category: i.category,
        severity: i.severity,
        status: i.status,
        skipCategory: i.skipCategory,
        skipReason: i.skipReason,
        notes: i.notes,
      }))
    };

    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `defectguard_audit_report_${prMetadata.prNumber || 'run'}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSimulateWebhook = () => {
    setIsSimulatingPost(true);
    setPostSuccess(false);
    setTimeout(() => {
      setIsSimulatingPost(false);
      setPostSuccess(true);
      setTimeout(() => setPostSuccess(false), 4000);
    }, 1200);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto animate-fade-in">
      {/* PR Metadata Config Bar */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5 mb-5">
          <div className="flex items-center space-x-3">
            <div className="p-3 rounded-2xl bg-brand-500/10 border border-brand-500/20 text-brand-400">
              <GitPullRequest className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-100">PR Integration Studio</h3>
              <p className="text-xs text-slate-400">
                Generate formatted audit reports and auto-post verification comments to GitHub / GitLab PRs.
              </p>
            </div>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center space-x-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => setViewMode('simulated_pr')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition ${
                viewMode === 'simulated_pr'
                  ? 'bg-brand-600 text-white shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Simulated PR View</span>
            </button>
            <button
              onClick={() => setViewMode('markdown')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition ${
                viewMode === 'markdown'
                  ? 'bg-brand-600 text-white shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Code className="w-3.5 h-3.5" />
              <span>Raw Markdown</span>
            </button>
          </div>
        </div>

        {/* PR Inputs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div>
            <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
              Repository
            </label>
            <input
              type="text"
              value={prMetadata.repo}
              onChange={e => setPrMetadata({ repo: e.target.value })}
              className="w-full bg-slate-950 border border-slate-700/80 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-brand-500 font-mono"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
              Branch Name
            </label>
            <input
              type="text"
              value={prMetadata.branch}
              onChange={e => setPrMetadata({ branch: e.target.value })}
              className="w-full bg-slate-950 border border-slate-700/80 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-brand-500 font-mono"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
              PR #
            </label>
            <input
              type="text"
              value={prMetadata.prNumber}
              onChange={e => setPrMetadata({ prNumber: e.target.value })}
              className="w-full bg-slate-950 border border-slate-700/80 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-brand-500 font-mono"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
              Author
            </label>
            <input
              type="text"
              value={prMetadata.author}
              onChange={e => setPrMetadata({ author: e.target.value })}
              className="w-full bg-slate-950 border border-slate-700/80 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-brand-500 font-mono"
            />
          </div>
        </div>
      </div>

      {/* Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/60 border border-slate-800 rounded-2xl p-4">
        <div className="flex items-center space-x-2">
          <button
            onClick={handleCopy}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition flex items-center space-x-2 shadow-sm"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-brand-400" />}
            <span>{copied ? 'Copied to Clipboard!' : 'Copy PR Markdown'}</span>
          </button>

          <button
            onClick={handleDownloadMarkdown}
            className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium rounded-xl border border-slate-700 transition flex items-center space-x-1.5"
            title="Download .md file"
          >
            <Download className="w-3.5 h-3.5" />
            <span>.MD</span>
          </button>

          <button
            onClick={handleDownloadJson}
            className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium rounded-xl border border-slate-700 transition flex items-center space-x-1.5"
            title="Download JSON audit report"
          >
            <FileCode className="w-3.5 h-3.5" />
            <span>JSON Audit</span>
          </button>
        </div>

        {/* Webhook Post Simulation */}
        <div className="flex items-center space-x-2">
          {postSuccess && (
            <span className="text-xs text-emerald-400 flex items-center space-x-1 font-semibold animate-fade-in">
              <Check className="w-4 h-4" />
              <span>Comment posted to GitHub PR #{prMetadata.prNumber}!</span>
            </span>
          )}

          <button
            onClick={handleSimulateWebhook}
            disabled={isSimulatingPost}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-xs font-bold rounded-xl shadow-lg shadow-emerald-600/20 transition flex items-center space-x-2"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{isSimulatingPost ? 'Posting Comment via Webhook...' : 'Post to PR (Simulate)'}</span>
          </button>
        </div>
      </div>

      {/* Main View Area */}
      {viewMode === 'simulated_pr' ? (
        <SimulatedGithubPr
          markdown={markdownContent}
          repo={prMetadata.repo}
          prNumber={prMetadata.prNumber}
          prTitle={prMetadata.prTitle}
          branch={prMetadata.branch}
          author={prMetadata.author}
          items={activeItems}
        />
      ) : (
        <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 shadow-2xl font-mono text-xs">
          <div className="flex items-center justify-between text-slate-400 border-b border-slate-800 pb-3 mb-4">
            <span className="font-semibold text-slate-300">Generated Markdown Output</span>
            <span>{markdownContent.length} bytes</span>
          </div>
          <pre className="text-slate-300 whitespace-pre-wrap leading-relaxed overflow-x-auto selection:bg-brand-500 selection:text-white">
            {markdownContent}
          </pre>
        </div>
      )}
    </div>
  );
};

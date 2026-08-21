import React, { useState } from 'react';
import { ChecklistItem } from '../../types/checklist';
import { 
  GitPullRequest, 
  GitCommit, 
  CheckCircle2, 
  XCircle, 
  AlertOctagon, 
  ShieldCheck, 
  MessageSquare, 
  Check, 
  ChevronDown, 
  ChevronUp, 
  Bot, 
  Clock, 
  Tag, 
  ThumbsUp,
  Smile,
  ExternalLink,
  Copy
} from 'lucide-react';

interface SimulatedGithubPrProps {
  markdown: string;
  repo: string;
  prNumber: string;
  prTitle: string;
  branch: string;
  author: string;
  items: ChecklistItem[];
}

export const SimulatedGithubPr: React.FC<SimulatedGithubPrProps> = ({
  markdown,
  repo,
  prNumber,
  prTitle,
  branch,
  author,
  items,
}) => {
  const [detailsExpanded, setDetailsExpanded] = useState(false);
  const [reactions, setReactions] = useState({ thumbsUp: 4, rocket: 2 });
  const [reacted, setReacted] = useState(false);
  const [copiedMd, setCopiedMd] = useState(false);

  const total = items.length;
  const passed = items.filter(i => i.status === 'passed').length;
  const skipped = items.filter(i => i.status === 'skipped').length;
  const failed = items.filter(i => i.status === 'failed').length;
  const hasBlockers = items.some(i => i.severity === 'blocker' && (i.status === 'failed' || i.status === 'pending'));
  const isAllPassed = failed === 0 && !hasBlockers;

  const handleToggleReaction = () => {
    if (reacted) {
      setReactions(prev => ({ ...prev, thumbsUp: prev.thumbsUp - 1 }));
      setReacted(false);
    } else {
      setReactions(prev => ({ ...prev, thumbsUp: prev.thumbsUp + 1 }));
      setReacted(true);
    }
  };

  const handleCopyMarkdown = () => {
    navigator.clipboard.writeText(markdown);
    setCopiedMd(true);
    setTimeout(() => setCopiedMd(false), 2000);
  };

  return (
    <div className="bg-[#0d1117] border border-[#30363d] rounded-3xl overflow-hidden shadow-2xl text-[#c9d1d9] font-sans animate-fade-in">
      {/* GitHub Top Nav Mock */}
      <div className="bg-[#161b22] px-6 py-3 border-b border-[#30363d] flex items-center justify-between text-xs">
        <div className="flex items-center space-x-2 text-[#58a6ff] font-semibold">
          <GitPullRequest className="w-4 h-4 text-[#7ee787]" />
          <span>{repo}</span>
          <span className="text-[#8b949e]">/</span>
          <span className="text-[#c9d1d9]">pull/{prNumber}</span>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={handleCopyMarkdown}
            className="px-2.5 py-1 rounded bg-[#21262d] hover:bg-[#30363d] text-[#c9d1d9] border border-[#30363d] text-[11px] font-mono flex items-center space-x-1 transition"
          >
            {copiedMd ? <Check className="w-3 h-3 text-[#7ee787]" /> : <Copy className="w-3 h-3 text-[#58a6ff]" />}
            <span>{copiedMd ? 'Copied' : 'Copy PR Comment'}</span>
          </button>
        </div>
      </div>

      {/* PR Header */}
      <div className="p-6 border-b border-[#30363d] space-y-3 bg-[#0d1117]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
          <h2 className="text-xl font-semibold text-[#f0f6fc]">
            {prTitle} <span className="text-[#8b949e] font-normal">#{prNumber}</span>
          </h2>
        </div>

        <div className="flex items-center space-x-2 text-xs text-[#8b949e]">
          <span className="px-2.5 py-1 rounded-full bg-[#238636] text-white font-semibold flex items-center space-x-1 text-[11px]">
            <GitPullRequest className="w-3.5 h-3.5" />
            <span>Open</span>
          </span>
          <span>
            <strong className="text-[#c9d1d9]">@{author}</strong> wants to merge commits into{' '}
            <code className="bg-[#161b22] px-1.5 py-0.5 rounded text-[#58a6ff]">main</code> from{' '}
            <code className="bg-[#161b22] px-1.5 py-0.5 rounded text-[#58a6ff]">{branch}</code>
          </span>
        </div>
      </div>

      {/* Timeline Comments Stream */}
      <div className="p-6 space-y-6 bg-[#0d1117]">
        {/* Author Opening Comment */}
        <div className="flex space-x-3">
          <div className="w-9 h-9 rounded-full bg-slate-700 flex items-center justify-center font-bold text-slate-300 text-xs shrink-0 border border-slate-600">
            {author.slice(0, 2).toUpperCase()}
          </div>
          <div className="flex-1 bg-[#161b22] border border-[#30363d] rounded-2xl overflow-hidden shadow-md">
            <div className="px-4 py-2 bg-[#1c2128] border-b border-[#30363d] text-xs text-[#8b949e] flex justify-between">
              <span><strong>@{author}</strong> opened this pull request 12 minutes ago</span>
              <span className="text-[#8b949e] px-2 py-0.2 rounded bg-[#30363d]/50 text-[10px]">Author</span>
            </div>
            <div className="p-4 text-xs text-[#c9d1d9] leading-relaxed space-y-2">
              <p>Implemented pre-PR defect check rules for transaction rollbacks, idempotency headers, and socket timeouts.</p>
              <p>Self-check verified via DefectGuard pre-push hook before opening PR.</p>
            </div>
          </div>
        </div>

        {/* DefectGuard Bot Comment */}
        <div className="flex space-x-3">
          <div className="w-9 h-9 rounded-full bg-[#0070f3]/20 border border-[#0070f3]/50 flex items-center justify-center text-[#58a6ff] text-xs shrink-0 shadow-lg shadow-[#0070f3]/10">
            <Bot className="w-5 h-5 text-[#58a6ff]" />
          </div>

          <div className="flex-1 bg-[#161b22] border border-[#30363d] rounded-2xl overflow-hidden shadow-xl">
            {/* Comment Header */}
            <div className="px-4 py-2.5 bg-[#1c2128] border-b border-[#30363d] text-xs flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <strong className="text-[#f0f6fc]">defectguard-bot</strong>
                <span className="px-1.5 py-0.2 rounded text-[10px] bg-[#30363d] text-[#8b949e] font-mono">bot</span>
                <span className="text-[#8b949e]">commented via GitHub App webhook</span>
              </div>
              <span className="text-[#8b949e] text-[11px]">Just now</span>
            </div>

            {/* Comment Body Rendered */}
            <div className="p-5 text-xs text-[#c9d1d9] space-y-4">
              {/* Badge & Title */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#30363d] pb-3">
                <div className="flex items-center space-x-3">
                  <div className={`px-3 py-1 rounded-md text-xs font-bold font-mono uppercase tracking-wider flex items-center space-x-1.5 ${
                    isAllPassed 
                      ? 'bg-[#238636]/20 text-[#7ee787] border border-[#238636]/50'
                      : 'bg-[#da3633]/20 text-[#f85149] border border-[#da3633]/50'
                  }`}>
                    {isAllPassed ? <CheckCircle2 className="w-4 h-4" /> : <AlertOctagon className="w-4 h-4" />}
                    <span>DefectGuard: {isAllPassed ? 'Passed (100%)' : 'Action Required'}</span>
                  </div>
                </div>

                <span className="text-[#8b949e] text-[11px] font-mono">
                  Audit Ref: <code>dg-{prNumber}-run</code>
                </span>
              </div>

              {/* Summary Metrics Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse border border-[#30363d] text-xs">
                  <thead>
                    <tr className="bg-[#1c2128] text-[#8b949e]">
                      <th className="p-2.5 border border-[#30363d]">Total Verified</th>
                      <th className="p-2.5 border border-[#30363d] text-[#7ee787]">Passed</th>
                      <th className="p-2.5 border border-[#30363d] text-[#d29922]">Skipped (Justified)</th>
                      <th className="p-2.5 border border-[#30363d] text-[#f85149]">Flagged for Fix</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="bg-[#0d1117] font-mono">
                      <td className="p-2.5 border border-[#30363d] font-bold text-[#f0f6fc]">{total}</td>
                      <td className="p-2.5 border border-[#30363d] text-[#7ee787] font-bold">{passed}</td>
                      <td className="p-2.5 border border-[#30363d] text-[#d29922] font-bold">{skipped}</td>
                      <td className="p-2.5 border border-[#30363d] text-[#f85149] font-bold">{failed}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Failed Items Callout */}
              {failed > 0 && (
                <div className="p-3.5 rounded-xl bg-[#da3633]/15 border border-[#da3633]/40 space-y-2">
                  <div className="font-semibold text-[#f85149] flex items-center space-x-1.5">
                    <XCircle className="w-4 h-4" />
                    <span>Flagged Defects Requiring Fix Before Merge:</span>
                  </div>
                  <ul className="list-disc list-inside space-y-1 text-[#f0f6fc]">
                    {items.filter(i => i.status === 'failed').map(i => (
                      <li key={i.id}>
                        <strong className="text-[#f85149]">[{i.severity.toUpperCase()}]</strong> {i.title}
                        {i.notes && <span className="text-[#8b949e] italic ml-1">— {i.notes}</span>}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Skipped Items Justification Audit */}
              {skipped > 0 && (
                <div className="space-y-2">
                  <h5 className="font-semibold text-[#f0f6fc] text-xs flex items-center space-x-1.5">
                    <span className="text-[#d29922]">⚠️</span>
                    <span>Skipped Rules & Author Audit Justifications ({skipped})</span>
                  </h5>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border border-[#30363d] text-xs">
                      <thead>
                        <tr className="bg-[#1c2128] text-[#8b949e]">
                          <th className="p-2 border border-[#30363d]">Rule</th>
                          <th className="p-2 border border-[#30363d]">Category</th>
                          <th className="p-2 border border-[#30363d]">Author Justification</th>
                        </tr>
                      </thead>
                      <tbody>
                        {items.filter(i => i.status === 'skipped').map(i => (
                          <tr key={i.id} className="bg-[#0d1117]">
                            <td className="p-2 border border-[#30363d] font-semibold text-[#f0f6fc]">{i.title}</td>
                            <td className="p-2 border border-[#30363d]">
                              <code className="text-[#d29922] bg-[#21262d] px-1 py-0.5 rounded text-[11px]">
                                {i.skipCategory || 'manual_exemption'}
                              </code>
                            </td>
                            <td className="p-2 border border-[#30363d] text-[#c9d1d9]">{i.skipReason}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Collapsible Full Checklist Audit */}
              <div className="border border-[#30363d] rounded-xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setDetailsExpanded(!detailsExpanded)}
                  className="w-full px-3.5 py-2.5 bg-[#1c2128] hover:bg-[#21262d] text-left text-xs font-semibold text-[#58a6ff] flex items-center justify-between transition"
                >
                  <span>🔍 View Full Checklist Audit Trail ({total} items verified)</span>
                  {detailsExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>

                {detailsExpanded && (
                  <div className="p-4 bg-[#0d1117] space-y-2.5 divide-y divide-[#21262d]">
                    {items.map(item => (
                      <div key={item.id} className="pt-2 first:pt-0 flex items-start justify-between text-xs">
                        <div className="flex items-start space-x-2">
                          <span className="mt-0.5">
                            {item.status === 'passed' ? '✅' : item.status === 'failed' ? '❌' : item.status === 'skipped' ? '⏭️' : '⬜'}
                          </span>
                          <div>
                            <span className="font-semibold text-[#f0f6fc]">{item.title}</span>
                            {item.incidentRef && (
                              <span className="ml-2 text-[10px] text-[#f85149] font-mono">
                                (Ref: {item.incidentRef.id})
                              </span>
                            )}
                          </div>
                        </div>
                        <span className="text-[11px] text-[#8b949e] uppercase font-mono">{item.severity}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Bot Footer Reactions */}
              <div className="pt-3 border-t border-[#30363d] flex items-center justify-between text-xs">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={handleToggleReaction}
                    className={`px-2.5 py-1 rounded-full border text-xs flex items-center space-x-1 transition ${
                      reacted
                        ? 'bg-[#1f6feb]/20 border-[#388bfd]/50 text-[#58a6ff]'
                        : 'bg-[#21262d] border-[#30363d] text-[#8b949e] hover:text-[#c9d1d9]'
                    }`}
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                    <span>{reactions.thumbsUp}</span>
                  </button>
                  <span className="text-[11px] text-[#8b949e] font-mono">Verified by DefectGuard</span>
                </div>

                <span className="text-[11px] text-[#8b949e]">Powered by DefectGuard Pre-PR Gateway</span>
              </div>
            </div>
          </div>
        </div>

        {/* GitHub Status Checks Box */}
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-5 space-y-3 shadow-md">
          <div className="flex items-center justify-between border-b border-[#30363d] pb-2.5">
            <h4 className="text-xs font-semibold text-[#f0f6fc] flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4 text-[#58a6ff]" />
              <span>All Checks Have Passed (3 / 3 Successful)</span>
            </h4>
          </div>

          <div className="space-y-2 text-xs">
            {/* DefectGuard status check */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-[#0d1117] border border-[#30363d]">
              <div className="flex items-center space-x-3">
                {isAllPassed ? (
                  <CheckCircle2 className="w-4 h-4 text-[#7ee787]" />
                ) : (
                  <XCircle className="w-4 h-4 text-[#f85149]" />
                )}
                <div>
                  <div className="font-semibold text-[#f0f6fc]">DefectGuard / pre-pr-defect-gate</div>
                  <div className="text-[11px] text-[#8b949e]">
                    {isAllPassed ? `${passed}/${total} rules checked, zero unaddressed defects` : `${failed} flagged defects require fix`}
                  </div>
                </div>
              </div>
              <span className={`text-xs font-mono font-bold ${isAllPassed ? 'text-[#7ee787]' : 'text-[#f85149]'}`}>
                {isAllPassed ? 'Success' : 'Required'}
              </span>
            </div>

            {/* GitHub Actions CI */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-[#0d1117] border border-[#30363d]/50">
              <div className="flex items-center space-x-3">
                <CheckCircle2 className="w-4 h-4 text-[#7ee787]" />
                <div>
                  <div className="font-semibold text-[#f0f6fc]">CI / Test & Build (GitHub Actions)</div>
                  <div className="text-[11px] text-[#8b949e]">248 unit tests passing in 42s</div>
                </div>
              </div>
              <span className="text-xs font-mono text-[#7ee787] font-bold">Success</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

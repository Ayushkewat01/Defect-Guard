import React, { useState } from 'react';
import { useChecklist } from '../../context/ChecklistContext';
import { 
  Plus, 
  CheckSquare, 
  TrendingUp, 
  ShieldAlert, 
  ArrowRight, 
  Folder, 
  GitBranch, 
  CheckCircle2, 
  XCircle, 
  MinusCircle, 
  Clock, 
  Layers,
  Sparkles,
  Zap,
  Activity,
  ShieldCheck,
  Search,
  Filter,
  Flame,
  FileCheck
} from 'lucide-react';

interface DashboardOverviewProps {
  onStartNewRun: () => void;
  onNavigateToAnalytics: () => void;
  onNavigateToTemplates: () => void;
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({
  onStartNewRun,
  onNavigateToAnalytics,
  onNavigateToTemplates,
}) => {
  const { submissions, activeTemplate, activeItems, qualityScore } = useChecklist();
  const [filterStatus, setFilterStatus] = useState<'all' | 'passed' | 'failed' | 'skipped'>('all');
  const [searchFilter, setSearchFilter] = useState('');

  const recentRuns = [
    {
      id: 'run-1',
      repo: 'acme-corp/checkout-api',
      branch: 'feat/SEQA-492-idempotency-guards',
      author: 'alex-dev',
      passed: 6,
      skipped: 1,
      failed: 0,
      timestamp: 'Just now',
      status: 'Passed' as const,
      qualityScore: 92,
      stack: 'FinTech / Go'
    },
    {
      id: 'run-2',
      repo: 'acme-corp/web-customer-portal',
      branch: 'fix/stripe-key-leak-guard',
      author: 'sarah-ui',
      passed: 15,
      skipped: 2,
      failed: 0,
      timestamp: '18 mins ago',
      status: 'Passed' as const,
      qualityScore: 94,
      stack: 'TypeScript / React'
    },
    {
      id: 'run-3',
      repo: 'acme-corp/order-processing-api',
      branch: 'feat/fastapi-pool-limits',
      author: 'david-eng',
      passed: 5,
      skipped: 0,
      failed: 1,
      timestamp: '42 mins ago',
      status: 'Failed' as const,
      qualityScore: 68,
      stack: 'Python / FastAPI'
    },
    {
      id: 'run-4',
      repo: 'acme-corp/cloud-infrastructure',
      branch: 'chore/terraform-state-lock',
      author: 'devops-bot',
      passed: 4,
      skipped: 4,
      failed: 0,
      timestamp: '2 hrs ago',
      status: 'Skipped' as const,
      qualityScore: 85,
      stack: 'Terraform / K8s'
    },
    {
      id: 'run-5',
      repo: 'acme-corp/auth-microservice',
      branch: 'feat/circuit-breaker-timeouts',
      author: 'elena-sec',
      passed: 7,
      skipped: 0,
      failed: 0,
      timestamp: '5 hrs ago',
      status: 'Passed' as const,
      qualityScore: 100,
      stack: 'Java / Spring'
    }
  ];

  const filteredRuns = recentRuns.filter(r => {
    if (filterStatus !== 'all') {
      if (filterStatus === 'passed' && r.status !== 'Passed') return false;
      if (filterStatus === 'failed' && r.status !== 'Failed') return false;
      if (filterStatus === 'skipped' && r.status !== 'Skipped') return false;
    }
    if (searchFilter.trim()) {
      const q = searchFilter.toLowerCase();
      return r.repo.toLowerCase().includes(q) || r.branch.toLowerCase().includes(q) || r.author.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <div className="space-y-8 max-w-7xl mx-auto animate-fade-in text-slate-100 font-sans">
      {/* Hero Welcome Banner with glowing gradient background */}
      <div className="relative rounded-3xl p-8 overflow-hidden glass-panel border border-white/[0.08] shadow-2xl">
        {/* Ambient Gradient Blobs */}
        <div className="absolute -right-20 -top-20 w-96 h-96 bg-[#0070f3]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-[#00dfd8]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#0070f3]/15 border border-[#0070f3]/30 text-xs text-[#aec6ff] font-mono">
              <Zap className="w-3.5 h-3.5 text-[#00dfd8]" />
              <span>Active Quality Gateway • Ready for Pre-PR Verification</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Defect Prevention <span className="bg-gradient-to-r from-white via-slate-200 to-[#aec6ff] bg-clip-text text-transparent">Command Center</span>
            </h1>
            <p className="text-sm text-slate-400 leading-relaxed">
              Verify common coding mistakes, connection leaks, and security oversights <strong className="text-slate-200">before peer code review</strong>. Catch defects at the last mile.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onStartNewRun}
              className="px-6 py-3.5 bg-gradient-to-r from-[#0070f3] to-[#0059c5] hover:from-[#0059c5] hover:to-[#004397] text-white text-xs font-bold rounded-xl shadow-xl shadow-[#0070f3]/30 hover:shadow-[#0070f3]/50 transition-all transform hover:-translate-y-0.5 flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>Start Interactive Self-Check</span>
            </button>

            <button
              type="button"
              onClick={onNavigateToTemplates}
              className="px-4 py-3.5 bg-[#0c101a] hover:bg-[#161f30] text-slate-300 text-xs font-semibold rounded-xl border border-white/[0.08] hover:border-white/20 transition flex items-center space-x-2"
            >
              <Layers className="w-4 h-4 text-[#00dfd8]" />
              <span>Templates</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        {/* Metric 1: Checked Volume */}
        <div className="glass-panel p-6 rounded-2xl glass-panel-hover flex flex-col justify-between relative overflow-hidden group">
          <div className="flex items-center justify-between text-slate-400 mb-4">
            <span className="text-xs uppercase font-mono tracking-wider font-semibold">Weekly Volume</span>
            <div className="p-2 rounded-xl bg-[#0070f3]/10 text-[#0070f3]">
              <CheckSquare className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-4xl font-extrabold text-white tracking-tight">18 <span className="text-xs font-normal text-slate-400 font-mono">PRs</span></div>
            <div className="text-xs text-slate-400 mt-2 flex items-center justify-between">
              <span>Verified pre-submission</span>
              <span className="text-[#00dfd8] font-mono text-[11px] font-semibold">+24% vs last week</span>
            </div>
          </div>
        </div>

        {/* Metric 2: Completion Rate */}
        <div className="glass-panel p-6 rounded-2xl glass-panel-hover flex flex-col justify-between relative overflow-hidden group">
          <div className="flex items-center justify-between text-slate-400 mb-4">
            <span className="text-xs uppercase font-mono tracking-wider font-semibold">Readiness Quality</span>
            <div className="p-2 rounded-xl bg-[#00dfd8]/10 text-[#00dfd8]">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-4xl font-extrabold text-[#00dfd8] tracking-tight">94.2%</div>
            <div className="text-xs text-slate-400 mt-2 flex items-center justify-between">
              <span>Self-Check Completion</span>
              <span className="text-slate-400 font-mono text-[11px]">Goal &gt;70%</span>
            </div>
          </div>
        </div>

        {/* Metric 3: Intercepted Defects */}
        <div className="glass-panel p-6 rounded-2xl glass-panel-hover flex flex-col justify-between relative overflow-hidden group">
          <div className="flex items-center justify-between text-slate-400 mb-4">
            <span className="text-xs uppercase font-mono tracking-wider font-semibold">Defects Intercepted</span>
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-4xl font-extrabold text-emerald-400 tracking-tight">384</div>
            <div className="text-xs text-slate-400 mt-2 flex items-center justify-between">
              <span>Bugs caught pre-merge</span>
              <span className="text-emerald-300 font-mono text-[11px] font-semibold">-34% review churn</span>
            </div>
          </div>
        </div>

        {/* Metric 4: Attention Item */}
        <div className="glass-panel p-6 rounded-2xl glass-panel-hover flex flex-col justify-between relative overflow-hidden group">
          <div className="flex items-center justify-between text-slate-400 mb-4">
            <span className="text-xs uppercase font-mono tracking-wider font-semibold">Top Attention</span>
            <div className="p-2 rounded-xl bg-[#ffb596]/10 text-[#ffb596]">
              <ShieldAlert className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white tracking-tight">Connection Leaks</div>
            <div className="text-xs text-slate-400 mt-2 flex items-center justify-between">
              <span>Most skipped check</span>
              <span className="text-[#ffb596] font-mono text-[11px] font-semibold">INC-892 postmortem</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Checklist Runs Section */}
      <div className="glass-panel rounded-3xl p-6 border border-white/[0.08] shadow-2xl space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.06] pb-4">
          <div>
            <h2 className="text-base font-bold text-white flex items-center space-x-2">
              <Activity className="w-4 h-4 text-[#0070f3]" />
              <span>Recent Pull Request Checkpoints</span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Live audit trail of pre-PR checklist runs executed across your engineering teams.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center space-x-2">
            {/* Search Box */}
            <div className="relative w-48 sm:w-60">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchFilter}
                onChange={e => setSearchFilter(e.target.value)}
                placeholder="Filter repos..."
                className="w-full bg-[#0c101a] border border-white/[0.08] rounded-xl pl-8 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-[#0070f3]"
              />
            </div>

            {/* Status Filter */}
            <div className="flex items-center bg-[#0c101a] p-1 rounded-xl border border-white/[0.08] text-xs">
              {(['all', 'passed', 'failed', 'skipped'] as const).map(st => (
                <button
                  key={st}
                  onClick={() => setFilterStatus(st)}
                  className={`px-2.5 py-1 rounded-lg capitalize font-medium transition ${
                    filterStatus === st
                      ? 'bg-[#0070f3] text-white shadow'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Runs Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-white/[0.06] bg-black/20 font-mono text-slate-400 uppercase text-[11px]">
                <th className="px-5 py-3 font-semibold">Repository & Stack</th>
                <th className="px-5 py-3 font-semibold">Branch & Author</th>
                <th className="px-5 py-3 font-semibold">Pass / Skip / Fix</th>
                <th className="px-5 py-3 font-semibold">Readiness</th>
                <th className="px-5 py-3 font-semibold hidden md:table-cell">Timestamp</th>
                <th className="px-5 py-3 font-semibold text-right">Status Gate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04] font-mono text-slate-200">
              {filteredRuns.map(run => (
                <tr
                  key={run.id}
                  onClick={onStartNewRun}
                  className="hover:bg-white/[0.02] transition-colors cursor-pointer group"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center space-x-2.5">
                      <div className="w-7 h-7 rounded-lg bg-[#0070f3]/10 border border-[#0070f3]/20 flex items-center justify-center text-[#0070f3] group-hover:border-[#0070f3]/50 transition">
                        <Folder className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <div className="font-semibold text-white font-sans text-xs group-hover:text-[#aec6ff] transition">
                          {run.repo}
                        </div>
                        <div className="text-[10px] text-slate-400 font-mono">{run.stack}</div>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-slate-300">
                    <div className="inline-flex items-center space-x-1.5 bg-[#0c101a] border border-white/[0.08] px-2.5 py-1 rounded-md text-[11px] group-hover:border-white/20 transition">
                      <GitBranch className="w-3 h-3 text-[#00dfd8]" />
                      <span>{run.branch}</span>
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5">@{run.author}</div>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center space-x-1.5 text-xs">
                      <span className="text-[#00dfd8] font-bold">{run.passed}</span>
                      <span className="text-slate-600">/</span>
                      <span className="text-[#ffb596] font-bold">{run.skipped}</span>
                      <span className="text-slate-600">/</span>
                      <span className="text-[#ffb4ab] font-bold">{run.failed}</span>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-bold text-white">{run.qualityScore}%</span>
                      <div className="w-16 bg-black/40 h-1.5 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            run.qualityScore >= 90 ? 'bg-[#00dfd8]' : run.qualityScore >= 70 ? 'bg-[#0070f3]' : 'bg-[#ffb4ab]'
                          }`}
                          style={{ width: `${run.qualityScore}%` }}
                        />
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-slate-400 hidden md:table-cell text-[11px]">
                    {run.timestamp}
                  </td>

                  <td className="px-5 py-4 text-right">
                    {run.status === 'Passed' && (
                      <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-[#00dfd8]/10 border border-[#00dfd8]/30 text-[#00dfd8] text-[11px] font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Passed</span>
                      </span>
                    )}
                    {run.status === 'Failed' && (
                      <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-[#ffb4ab]/10 border border-[#ffb4ab]/30 text-[#ffb4ab] text-[11px] font-semibold">
                        <XCircle className="w-3.5 h-3.5" />
                        <span>Action Req</span>
                      </span>
                    )}
                    {run.status === 'Skipped' && (
                      <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-[#ffb596]/10 border border-[#ffb596]/30 text-[#ffb596] text-[11px] font-semibold">
                        <MinusCircle className="w-3.5 h-3.5" />
                        <span>Justified</span>
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

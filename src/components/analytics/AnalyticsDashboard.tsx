import React, { useState } from 'react';
import { SAMPLE_ANALYTICS, AnalyticsSummary } from '../../data/sampleAnalytics';
import { 
  TrendingDown, 
  TrendingUp, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  ShieldCheck, 
  Users, 
  Flame, 
  Filter, 
  BarChart3,
  Sparkles,
  ArrowUpRight,
  GitPullRequest,
  Activity,
  Zap,
  Target
} from 'lucide-react';

export const AnalyticsDashboard: React.FC = () => {
  const [data] = useState<AnalyticsSummary>(SAMPLE_ANALYTICS);
  const [timeRange, setTimeRange] = useState<'6w' | '3m' | '6m'>('6w');
  const [activeCategoryHover, setActiveCategoryHover] = useState<string | null>(null);

  return (
    <div className="space-y-8 max-w-7xl mx-auto animate-fade-in text-slate-100 font-sans">
      {/* Top Banner Header */}
      <div className="relative rounded-3xl p-8 overflow-hidden glass-panel border border-white/[0.08] shadow-2xl">
        <div className="absolute -right-20 -top-20 w-96 h-96 bg-[#0070f3]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#0070f3]/15 border border-[#0070f3]/30 text-xs text-[#aec6ff] font-mono">
              <BarChart3 className="w-3.5 h-3.5 text-[#00dfd8]" />
              <span>Engineering Quality Intelligence</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Defect Prevention <span className="bg-gradient-to-r from-white via-slate-200 to-[#00dfd8] bg-clip-text text-transparent">Impact Dashboard</span>
            </h2>
            <p className="text-xs text-slate-400 max-w-xl">
              Measuring PR review churn reduction, pre-PR adoption rates, and escaped defect correlation across all repositories.
            </p>
          </div>

          {/* Time Range Selector */}
          <div className="flex items-center space-x-1.5 bg-[#0c101a] p-1.5 rounded-xl border border-white/[0.08] text-xs self-start md:self-auto">
            {(['6w', '3m', '6m'] as const).map(range => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-3.5 py-1.5 rounded-lg font-semibold transition ${
                  timeRange === range
                    ? 'bg-[#0070f3] text-white shadow-md shadow-[#0070f3]/30'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {range === '6w' ? 'Last 6 Weeks' : range === '3m' ? 'Last Quarter' : 'Last 6 Months'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* KPI Cards Grid matching PRD Section 9 Success Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Metric 1: Review Churn Reduction */}
        <div className="glass-panel p-6 rounded-2xl glass-panel-hover space-y-3 relative overflow-hidden group">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider font-mono">Review Churn</span>
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
              <TrendingDown className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-extrabold text-emerald-400 font-mono tracking-tight">-{data.reviewChurnReduction}%</span>
              <span className="text-xs text-slate-400 font-mono">Target -{data.reviewChurnTarget}%</span>
            </div>
            <div className="flex items-center space-x-1.5 text-[11px] text-emerald-300 font-medium mt-2">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Goal exceeded by +4.2%</span>
            </div>
          </div>
        </div>

        {/* Metric 2: Completion Rate */}
        <div className="glass-panel p-6 rounded-2xl glass-panel-hover space-y-3 relative overflow-hidden group">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider font-mono">Pre-PR Completion</span>
            <div className="p-2 rounded-xl bg-[#0070f3]/10 text-[#0070f3]">
              <ShieldCheck className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-extrabold text-[#aec6ff] font-mono tracking-tight">{data.completionRate}%</span>
              <span className="text-xs text-slate-400 font-mono">Target &gt;{data.completionRateTarget}%</span>
            </div>
            <div className="flex items-center space-x-1.5 text-[11px] text-[#00dfd8] font-medium mt-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>1,420 total PRs self-verified</span>
            </div>
          </div>
        </div>

        {/* Metric 3: Time Added */}
        <div className="glass-panel p-6 rounded-2xl glass-panel-hover space-y-3 relative overflow-hidden group">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider font-mono">Time Added / PR</span>
            <div className="p-2 rounded-xl bg-[#00dfd8]/10 text-[#00dfd8]">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-extrabold text-[#00dfd8] font-mono tracking-tight">{data.timeAddedMinutes} min</span>
              <span className="text-xs text-slate-400 font-mono">Target &lt;{data.timeAddedTarget} min</span>
            </div>
            <div className="flex items-center space-x-1.5 text-[11px] text-[#00dfd8] font-medium mt-2">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Negligible dev workflow cost</span>
            </div>
          </div>
        </div>

        {/* Metric 4: Defect Escape Reduction */}
        <div className="glass-panel p-6 rounded-2xl glass-panel-hover space-y-3 relative overflow-hidden group">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider font-mono">Defect Escape Rate</span>
            <div className="p-2 rounded-xl bg-rose-500/10 text-rose-400">
              <TrendingDown className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-extrabold text-rose-400 font-mono tracking-tight">-{data.defectEscapeReduction}%</span>
              <span className="text-xs text-slate-400 font-mono">Target -{data.defectEscapeTarget}%</span>
            </div>
            <div className="flex items-center space-x-1.5 text-[11px] text-rose-300 font-medium mt-2">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>384 defects intercepted</span>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section: Weekly Trend Graph & Category Interception Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Weekly Trend Chart Card */}
        <div className="lg:col-span-7 glass-panel p-6 rounded-3xl space-y-5 border border-white/[0.08] shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
            <div>
              <h4 className="text-base font-bold text-white flex items-center space-x-2">
                <Activity className="w-4 h-4 text-[#0070f3]" />
                <span>Checklist Adoption vs Repeat Review Comments</span>
              </h4>
              <p className="text-xs text-slate-400 mt-0.5">
                Correlation between pre-PR self check completion and drop in repeat review churn.
              </p>
            </div>
            <span className="text-xs font-mono text-[#00dfd8] font-bold">+159% volume growth</span>
          </div>

          {/* Interactive SVG Area Chart */}
          <div className="space-y-4 pt-2">
            <div className="h-44 w-full relative">
              <svg className="w-full h-full overflow-visible" viewBox="0 0 500 150" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="gradientAdoption" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0070f3" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#0070f3" stopOpacity="0.0" />
                  </linearGradient>
                  <linearGradient id="gradientComments" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00dfd8" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#00dfd8" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Grid Lines */}
                <line x1="0" y1="30" x2="500" y2="30" stroke="rgba(255,255,255,0.05)" strokeDasharray="4 4" />
                <line x1="0" y1="75" x2="500" y2="75" stroke="rgba(255,255,255,0.05)" strokeDasharray="4 4" />
                <line x1="0" y1="120" x2="500" y2="120" stroke="rgba(255,255,255,0.05)" strokeDasharray="4 4" />

                {/* Submissions Filled Area */}
                <path
                  d="M 0,110 Q 100,80 200,60 T 400,30 T 500,15 L 500,150 L 0,150 Z"
                  fill="url(#gradientAdoption)"
                />
                <path
                  d="M 0,110 Q 100,80 200,60 T 400,30 T 500,15"
                  fill="none"
                  stroke="#0070f3"
                  strokeWidth="3"
                />

                {/* Review Comments Curve (dropping) */}
                <path
                  d="M 0,20 Q 100,40 200,75 T 400,110 T 500,130"
                  fill="none"
                  stroke="#00dfd8"
                  strokeWidth="3"
                  strokeDasharray="5 5"
                />
              </svg>
            </div>

            {/* Chart Legend */}
            <div className="flex items-center justify-between text-xs text-slate-400 font-mono pt-2 border-t border-white/[0.06]">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-[#0070f3]" />
                  <span>Checklist Runs (Up 159%)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-1.5 rounded-full bg-[#00dfd8]" />
                  <span>Review Churn Comments (Down 50%)</span>
                </div>
              </div>
              <span>Week 1 ─── Week 6</span>
            </div>
          </div>
        </div>

        {/* Category Interception Breakdown Card */}
        <div className="lg:col-span-5 glass-panel p-6 rounded-3xl space-y-4 border border-white/[0.08] shadow-2xl">
          <div className="border-b border-white/[0.06] pb-3">
            <h4 className="text-base font-bold text-white">Defects Intercepted by Category</h4>
            <p className="text-xs text-slate-400 mt-0.5">Where issues were caught before PR opening.</p>
          </div>

          <div className="space-y-3.5 pt-1">
            {data.categoryBreakdown.map(cat => {
              const totalCat = cat.passed + cat.skipped + cat.failed;
              return (
                <div 
                  key={cat.category} 
                  onMouseEnter={() => setActiveCategoryHover(cat.category)}
                  onMouseLeave={() => setActiveCategoryHover(null)}
                  className="space-y-1.5 text-xs p-2 rounded-xl transition hover:bg-white/[0.03]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-200">{cat.label}</span>
                    <span className="text-[11px] text-slate-400 font-mono">
                      <span className="text-[#00dfd8] font-bold">{cat.passed}P</span> •{' '}
                      <span className="text-[#ffb596] font-bold">{cat.skipped}S</span> •{' '}
                      <span className="text-[#ffb4ab] font-bold">{cat.failed}F</span>
                    </span>
                  </div>
                  <div className="w-full bg-black/40 h-2.5 rounded-full overflow-hidden flex">
                    <div style={{ width: `${(cat.passed / totalCat) * 100}%` }} className="bg-[#00dfd8] h-full" />
                    <div style={{ width: `${(cat.skipped / totalCat) * 100}%` }} className="bg-[#ffb596] h-full" />
                    <div style={{ width: `${(cat.failed / totalCat) * 100}%` }} className="bg-[#ffb4ab] h-full" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Most Frequently Skipped Rules Heatmap */}
      <div className="glass-panel rounded-3xl p-6 border border-white/[0.08] shadow-2xl space-y-4">
        <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
          <div>
            <h4 className="text-base font-bold text-white flex items-center space-x-2">
              <AlertTriangle className="w-4 h-4 text-[#ffb596]" />
              <span>Most Frequently Skipped Checklist Rules & Justification Audit</span>
            </h4>
            <p className="text-xs text-slate-400 mt-0.5">
              Identifies candidate rules for team review, refactoring, or developer education.
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-white/[0.06] text-slate-400 font-mono text-[11px]">
                <th className="py-3 px-4">Checklist Rule</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Skips</th>
                <th className="py-3 px-4">Primary Author Justification</th>
                <th className="py-3 px-4">Risk Level</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04] text-slate-200">
              {data.topSkippedItems.map((item, i) => (
                <tr key={i} className="hover:bg-white/[0.02] transition">
                  <td className="py-3 px-4 font-semibold text-white">{item.title}</td>
                  <td className="py-3 px-4">
                    <span className="px-2.5 py-0.5 rounded text-[10px] bg-white/[0.06] text-slate-300 font-mono">
                      {item.category}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-bold font-mono text-[#ffb596]">{item.skipCount}</td>
                  <td className="py-3 px-4 text-slate-300 italic text-[11px]">{item.topReason}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold font-mono uppercase ${
                      item.riskLevel === 'high' ? 'bg-red-500/15 text-red-400 border border-red-500/30' :
                      item.riskLevel === 'medium' ? 'bg-[#ffb596]/15 text-[#ffb596] border border-[#ffb596]/30' :
                      'bg-[#00dfd8]/15 text-[#00dfd8] border border-[#00dfd8]/30'
                    }`}>
                      {item.riskLevel}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Repo Adoption Leaderboard */}
      <div className="glass-panel rounded-3xl p-6 border border-white/[0.08] shadow-2xl space-y-4">
        <div className="border-b border-white/[0.06] pb-3">
          <h4 className="text-base font-bold text-white flex items-center space-x-2">
            <Users className="w-4 h-4 text-[#0070f3]" />
            <span>Repository & Engineering Team Adoption Leaderboard</span>
          </h4>
          <p className="text-xs text-slate-400 mt-0.5">
            Adoption coverage across active repositories in the engineering organization.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {data.repoAdoption.map(repo => (
            <div
              key={repo.repo}
              className="bg-[#0c101a] border border-white/[0.08] rounded-2xl p-5 space-y-3 hover:border-white/20 transition group"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs text-white font-mono group-hover:text-[#00dfd8] transition">{repo.repo}</span>
                <span className="text-[10px] text-slate-500 font-mono">{repo.lastActive}</span>
              </div>
              <div className="text-xs text-slate-400">
                Team: <strong className="text-slate-200">{repo.team}</strong> ({repo.language})
              </div>

              <div className="space-y-1.5 pt-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400">Pre-PR Adoption</span>
                  <span className="font-bold font-mono text-[#00dfd8]">{repo.adoptionRate}%</span>
                </div>
                <div className="w-full bg-black/40 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-[#0070f3] to-[#00dfd8] h-full rounded-full"
                    style={{ width: `${repo.adoptionRate}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

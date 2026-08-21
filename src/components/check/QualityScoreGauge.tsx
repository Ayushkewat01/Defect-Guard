import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  CheckCircle2, 
  XCircle, 
  SkipForward, 
  Clock, 
  ShieldCheck, 
  AlertOctagon, 
  RotateCcw,
  Sparkles,
  Bot,
  Zap,
  Flame
} from 'lucide-react';

interface QualityScoreGaugeProps {
  score: number;
  total: number;
  passed: number;
  skipped: number;
  failed: number;
  pending: number;
  hasBlockers: boolean;
  onQuickPassRemaining: () => void;
  onReset: () => void;
  onGenerateReport: () => void;
}

export const QualityScoreGauge: React.FC<QualityScoreGaugeProps> = ({
  score,
  total,
  passed,
  skipped,
  failed,
  pending,
  hasBlockers,
  onQuickPassRemaining,
  onReset,
  onGenerateReport,
}) => {
  const [isSimulatingCi, setIsSimulatingCi] = useState(false);

  // Trigger celebration confetti on 100% score with no fails
  useEffect(() => {
    if (score === 100 && failed === 0 && total > 0 && pending === 0) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#0070f3', '#00dfd8', '#38bdf8', '#a855f7']
      });
    }
  }, [score, failed, total, pending]);

  // Circular gauge circumference math
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const handleSimulateCi = () => {
    setIsSimulatingCi(true);
    setTimeout(() => {
      onQuickPassRemaining();
      setIsSimulatingCi(false);
    }, 800);
  };

  return (
    <div className="relative rounded-3xl p-6 glass-panel border border-white/[0.08] shadow-2xl overflow-hidden text-slate-100">
      {/* Background Accent Glows */}
      <div className="absolute -right-16 -top-16 w-80 h-80 bg-[#0070f3]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -left-16 -bottom-16 w-60 h-60 bg-[#00dfd8]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6">
        {/* Left: Circular Gauge & Title */}
        <div className="flex items-center space-x-6 w-full lg:w-auto">
          {/* Glowing Animated Circular Gauge */}
          <div className="relative flex items-center justify-center w-24 h-24 shrink-0">
            <svg className="w-24 h-24 -rotate-90 transform" viewBox="0 0 96 96">
              <circle
                cx="48"
                cy="48"
                r={radius}
                className="text-white/[0.06]"
                strokeWidth="7"
                stroke="currentColor"
                fill="transparent"
              />
              <circle
                cx="48"
                cy="48"
                r={radius}
                className={`transition-all duration-700 ease-out ${
                  failed > 0 || hasBlockers
                    ? 'text-[#ffb4ab]'
                    : score === 100
                    ? 'text-[#00dfd8] drop-shadow-[0_0_8px_rgba(0,223,216,0.8)]'
                    : 'text-[#0070f3] drop-shadow-[0_0_8px_rgba(0,112,243,0.8)]'
                }`}
                strokeWidth="7"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                stroke="currentColor"
                fill="transparent"
              />
            </svg>
            <div className="absolute flex flex-col items-center justify-center">
              <span className="text-2xl font-black tracking-tight text-white font-mono">
                {score}%
              </span>
              <span className="text-[9px] uppercase font-mono tracking-wider text-slate-400 font-bold">
                Readiness
              </span>
            </div>
          </div>

          <div>
            <div className="flex items-center space-x-2">
              <h3 className="text-lg font-bold text-white tracking-tight">Pre-PR Quality Gate</h3>
              {score === 100 && failed === 0 && (
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#00dfd8]/15 text-[#00dfd8] border border-[#00dfd8]/30 font-mono">
                  <Sparkles className="w-3 h-3 mr-1" />
                  Passed
                </span>
              )}
            </div>
            <p className="text-xs text-slate-400 mt-1 max-w-md leading-relaxed">
              {failed > 0 
                ? 'Flagged defects must be fixed before opening pull request.'
                : hasBlockers 
                ? 'Mandatory blocker rules pending verification.'
                : pending > 0
                ? `${pending} checkpoints remaining for 100% verification.`
                : 'All defect prevention quality gates verified and ready for PR attachment.'}
            </p>
          </div>
        </div>

        {/* Center: Stat Badges */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full lg:w-auto">
          {/* Passed */}
          <div className="bg-[#0c101a] border border-white/[0.08] rounded-xl p-3 flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-[#00dfd8]/10 text-[#00dfd8]">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <div>
              <div className="text-base font-bold text-white font-mono">{passed}</div>
              <div className="text-[10px] text-slate-400 uppercase font-mono">Passed</div>
            </div>
          </div>

          {/* Skipped */}
          <div className="bg-[#0c101a] border border-white/[0.08] rounded-xl p-3 flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-[#ffb596]/10 text-[#ffb596]">
              <SkipForward className="w-4 h-4" />
            </div>
            <div>
              <div className="text-base font-bold text-white font-mono">{skipped}</div>
              <div className="text-[10px] text-slate-400 uppercase font-mono">Skipped</div>
            </div>
          </div>

          {/* Flagged / Failed */}
          <div className="bg-[#0c101a] border border-white/[0.08] rounded-xl p-3 flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-[#ffb4ab]/10 text-[#ffb4ab]">
              <XCircle className="w-4 h-4" />
            </div>
            <div>
              <div className="text-base font-bold text-white font-mono">{failed}</div>
              <div className="text-[10px] text-slate-400 uppercase font-mono">To Fix</div>
            </div>
          </div>

          {/* Pending */}
          <div className="bg-[#0c101a] border border-white/[0.08] rounded-xl p-3 flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-white/[0.06] text-slate-400">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <div className="text-base font-bold text-white font-mono">{pending}</div>
              <div className="text-[10px] text-slate-400 uppercase font-mono">Pending</div>
            </div>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex flex-wrap items-center space-x-2 w-full lg:w-auto justify-end">
          {pending > 0 && (
            <button
              type="button"
              onClick={handleSimulateCi}
              disabled={isSimulatingCi}
              className="px-3.5 py-2.5 bg-[#0c101a] hover:bg-[#161f30] text-slate-200 text-xs font-semibold rounded-xl border border-white/[0.08] hover:border-white/20 transition flex items-center space-x-1.5 shadow-sm"
              title="Simulate CI Static Analysis auto-verification"
            >
              <Bot className="w-3.5 h-3.5 text-[#00dfd8]" />
              <span>{isSimulatingCi ? 'Scanning Diff...' : 'Auto-Verify via CI'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onReset}
            className="p-2.5 bg-[#0c101a] hover:bg-[#161f30] text-slate-400 hover:text-slate-200 rounded-xl border border-white/[0.08] transition"
            title="Reset All Checklist Items"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onGenerateReport}
            className="px-5 py-2.5 bg-[#0070f3] hover:bg-[#0059c5] text-white text-xs font-bold rounded-xl shadow-lg shadow-[#0070f3]/30 hover:shadow-[#0070f3]/50 transition flex items-center space-x-2"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Generate PR Report</span>
          </button>
        </div>
      </div>

      {/* Blocker Alert Banner */}
      {hasBlockers && (
        <div className="mt-4 p-3.5 rounded-2xl bg-[#ffb4ab]/10 border border-[#ffb4ab]/30 flex items-center space-x-3 text-xs text-[#ffb4ab] animate-pulse">
          <AlertOctagon className="w-4 h-4 shrink-0 text-[#ffb4ab]" />
          <span>
            <strong>Mandatory Quality Policy:</strong> Outstanding zero-defect blocker rules must be addressed before this branch is eligible for merge.
          </span>
        </div>
      )}
    </div>
  );
};

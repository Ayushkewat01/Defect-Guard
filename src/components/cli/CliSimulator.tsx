import React, { useState, useRef, useEffect } from 'react';
import { useChecklist } from '../../context/ChecklistContext';
import { 
  Terminal as TerminalIcon, 
  Play, 
  Copy, 
  Check, 
  HelpCircle, 
  Sparkles, 
  RotateCcw, 
  ShieldCheck,
  Code,
  Zap,
  CornerDownLeft
} from 'lucide-react';

export const CliSimulator: React.FC = () => {
  const { activeTemplate, activeItems, prMetadata } = useChecklist();
  const [commandInput, setCommandInput] = useState('');
  const [copiedHook, setCopiedHook] = useState(false);
  const [history, setHistory] = useState<{ type: 'input' | 'output' | 'error' | 'success'; text: string }[]>([
    { type: 'output', text: 'DefectGuard CLI v1.4.0 — Software Defect Prevention Engine' },
    { type: 'output', text: 'Type "defect-check run", "defect-check lint", "defect-check status", or "help".\n' },
  ]);

  const terminalEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const runCommand = (cmdStr: string) => {
    const cmd = cmdStr.trim();
    if (!cmd) return;

    setHistory(prev => [...prev, { type: 'input', text: `alex@macbook-pro:~/projects/checkout-api $ ${cmd}` }]);

    const lower = cmd.toLowerCase();

    if (lower === 'clear') {
      setHistory([]);
      return;
    }

    if (lower === 'help' || lower === 'defect-check --help' || lower === 'defect-check -h') {
      setHistory(prev => [
        ...prev,
        {
          type: 'output',
          text: `DefectGuard CLI - Catch Preventable Defects Before Peer Review

USAGE:
  defect-check <command> [flags]

COMMANDS:
  run             Execute interactive pre-PR quality checklist in terminal
  lint            Validate local .defectcheck.yml configuration schema
  status          Show current readiness score and blocker status
  hook install    Generate and install Git pre-push hook in .git/hooks/
  export-pr       Output formatted Markdown PR comment to stdout
  templates       List available stack templates

FLAGS:
  --strict        Block PR push if any blocker or failed item is detected
  --json          Output results as JSON object
  --help, -h      Show help text`
        }
      ]);
      return;
    }

    if (lower === 'defect-check run') {
      const total = activeItems.length;
      const passed = activeItems.filter(i => i.status === 'passed').length;
      const skipped = activeItems.filter(i => i.status === 'skipped').length;
      const failed = activeItems.filter(i => i.status === 'failed').length;
      const pending = activeItems.filter(i => i.status === 'pending').length;

      let report = `\n🔍 Running DefectGuard Pre-PR Check on [${prMetadata.branch}]...\n`;
      report += `📦 Loaded Template: ${activeTemplate.name} v${activeTemplate.version}\n`;
      report += `───────────────────────────────────────────────────────────────────\n`;

      activeItems.forEach((item) => {
        const icon = item.status === 'passed' ? '✔ PASS' : item.status === 'failed' ? '✖ FAIL' : item.status === 'skipped' ? '⤼ SKIP' : '○ PEND';
        const color = item.status === 'passed' ? '[SUCCESS]' : item.status === 'failed' ? '[FAILED]' : item.status === 'skipped' ? '[SKIPPED]' : '[PENDING]';
        report += `${color} ${icon} (${item.severity.toUpperCase()}) ${item.title}\n`;
      });

      report += `───────────────────────────────────────────────────────────────────\n`;
      report += `Summary: ${passed} Passed | ${skipped} Skipped | ${failed} Failed | ${pending} Pending (Total: ${total})\n`;
      report += `Quality Readiness Score: ${Math.round(((passed + skipped * 0.85) / total) * 100)}%\n`;

      if (failed > 0) {
        report += `\n🚨 Action Required: ${failed} flagged defects must be fixed before opening PR.`;
      } else {
        report += `\n✨ All quality gates verified! Ready to commit and open PR.`;
      }

      setHistory(prev => [...prev, { type: failed > 0 ? 'error' : 'success', text: report }]);
      return;
    }

    if (lower === 'defect-check lint' || lower === 'defect-check validate') {
      setHistory(prev => [
        ...prev,
        {
          type: 'success',
          text: `✔ Validating .defectcheck.yml...
✔ Schema version: 1.0
✔ Total Rules Defined: ${activeTemplate.items.length}
✔ Category validations: PASSED
✔ Severity gates: PASSED
✔ Syntax is 100% valid! No configuration errors found.`
        }
      ]);
      return;
    }

    if (lower === 'defect-check status') {
      const passed = activeItems.filter(i => i.status === 'passed').length;
      const total = activeItems.length;
      const score = Math.round(((passed + (activeItems.filter(i => i.status === 'skipped').length * 0.85)) / total) * 100);
      setHistory(prev => [
        ...prev,
        {
          type: 'output',
          text: `Branch: ${prMetadata.branch}\nReadiness Score: ${score}%\nActive Template: ${activeTemplate.name}`
        }
      ]);
      return;
    }

    if (lower === 'defect-check hook install') {
      setHistory(prev => [
        ...prev,
        {
          type: 'success',
          text: `✔ Installed .git/hooks/pre-push script!
DefectGuard will now automatically run before git push to prevent unverified PR submissions.`
        }
      ]);
      return;
    }

    if (lower === 'defect-check templates') {
      setHistory(prev => [
        ...prev,
        {
          type: 'output',
          text: `AVAILABLE TEMPLATES:
- ts-fullstack (TypeScript / React & Node.js)
- python-backend (Python / FastAPI & Django)
- java-spring (Java / Spring Boot)
- go-microservices (Go / Cloud Native)
- fintech-payments (Payments & FinTech)
- devops-infra (DevOps & IaC)`
        }
      ]);
      return;
    }

    setHistory(prev => [
      ...prev,
      {
        type: 'error',
        text: `zsh: command not found: ${cmd}. Type "help" to see available DefectGuard CLI commands.`
      }
    ]);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commandInput.trim()) return;
    runCommand(commandInput);
    setCommandInput('');
  };

  const gitHookScript = `#!/usr/bin/env bash
# .git/hooks/pre-push — DefectGuard Pre-Push Quality Gate
echo "🛡️ Running DefectGuard Pre-PR Defect Prevention Check..."

if command -v defect-check &> /dev/null; then
  defect-check run --strict
  EXIT_CODE=$?
  if [ $EXIT_CODE -ne 0 ]; then
    echo "❌ DefectGuard Pre-PR Check Failed! Resolve flagged defects before pushing."
    exit 1
  fi
fi

exit 0`;

  const handleCopyHook = () => {
    navigator.clipboard.writeText(gitHookScript);
    setCopiedHook(true);
    setTimeout(() => setCopiedHook(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto animate-fade-in text-slate-100 font-sans">
      {/* Top Banner */}
      <div className="relative rounded-3xl p-6 glass-panel border border-white/[0.08] shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 overflow-hidden">
        <div className="absolute -right-16 -top-16 w-80 h-80 bg-[#0070f3]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-center space-x-3.5 relative z-10">
          <div className="p-3 rounded-2xl bg-[#0070f3]/10 border border-[#0070f3]/20 text-[#0070f3]">
            <TerminalIcon className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white flex items-center space-x-2">
              <span>Developer CLI & Git Pre-Push Hook Studio</span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-[#0070f3]/20 text-[#aec6ff] border border-[#0070f3]/30 font-semibold">
                CLI Engine
              </span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Terminal-based self checks and automatic Git pre-push hooks for developer workflows.
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2 relative z-10">
          <button
            onClick={() => runCommand('defect-check run')}
            className="px-4 py-2.5 bg-[#0070f3] hover:bg-[#0059c5] text-white text-xs font-bold rounded-xl shadow-lg shadow-[#0070f3]/30 transition flex items-center space-x-1.5"
          >
            <Play className="w-3.5 h-3.5" />
            <span>Run `defect-check run`</span>
          </button>
        </div>
      </div>

      {/* Terminal & Git Hook Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Terminal Window */}
        <div className="lg:col-span-8 bg-[#070a10] border border-white/[0.08] rounded-3xl overflow-hidden shadow-2xl flex flex-col min-h-[480px]">
          {/* Terminal Titlebar */}
          <div className="bg-[#0c101a] px-4 py-3 border-b border-white/[0.06] flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
              <span className="text-xs text-slate-400 font-mono ml-2">defect-check ~ zsh</span>
            </div>

            {/* Shortcut Buttons */}
            <div className="flex items-center space-x-1.5 font-mono text-[11px]">
              <button
                onClick={() => runCommand('defect-check lint')}
                className="px-2 py-0.5 bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 rounded border border-white/[0.08]"
              >
                lint
              </button>
              <button
                onClick={() => runCommand('defect-check status')}
                className="px-2 py-0.5 bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 rounded border border-white/[0.08]"
              >
                status
              </button>
              <button
                onClick={() => runCommand('clear')}
                className="px-2 py-0.5 bg-white/[0.04] hover:bg-white/[0.08] text-slate-400 rounded border border-white/[0.08]"
              >
                clear
              </button>
            </div>
          </div>

          {/* Terminal Body */}
          <div className="flex-1 p-5 font-mono text-xs overflow-y-auto space-y-2 selection:bg-[#0070f3] selection:text-white">
            {history.map((entry, idx) => (
              <div
                key={idx}
                className={`whitespace-pre-wrap leading-relaxed ${
                  entry.type === 'input'
                    ? 'text-[#aec6ff] font-semibold pt-1'
                    : entry.type === 'error'
                    ? 'text-[#ffb4ab]'
                    : entry.type === 'success'
                    ? 'text-[#00dfd8]'
                    : 'text-slate-300'
                }`}
              >
                {entry.text}
              </div>
            ))}
            <div ref={terminalEndRef} />
          </div>

          {/* Terminal Form Input */}
          <form onSubmit={handleFormSubmit} className="bg-[#0c101a] border-t border-white/[0.06] p-3 flex items-center space-x-2">
            <span className="text-xs font-mono text-[#00dfd8] select-none pl-2">$</span>
            <input
              type="text"
              value={commandInput}
              onChange={e => setCommandInput(e.target.value)}
              placeholder="Type command (e.g. defect-check run, lint, help)..."
              className="flex-1 bg-transparent border-none text-xs font-mono text-white focus:outline-none placeholder-slate-600"
            />
            <button
              type="submit"
              className="px-3 py-1.5 bg-[#0070f3] hover:bg-[#0059c5] text-white text-xs font-mono rounded-lg transition flex items-center space-x-1"
            >
              <span>Run</span>
              <CornerDownLeft className="w-3 h-3" />
            </button>
          </form>
        </div>

        {/* Git Pre-Push Hook Script */}
        <div className="lg:col-span-4 space-y-4">
          <div className="glass-panel rounded-3xl p-5 border border-white/[0.08] shadow-xl space-y-3 text-xs">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-white flex items-center space-x-2">
                <Code className="w-4 h-4 text-[#0070f3]" />
                <span>Git Pre-Push Hook</span>
              </h4>
              <button
                onClick={handleCopyHook}
                className="text-xs text-[#0070f3] hover:text-[#00dfd8] font-semibold flex items-center space-x-1 transition"
              >
                {copiedHook ? <Check className="w-3.5 h-3.5 text-[#00dfd8]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedHook ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <p className="text-slate-400 leading-relaxed text-[11px]">
              Automatically runs checklist verification before `git push origin` executes.
            </p>

            <div className="bg-[#070a10] p-3.5 rounded-2xl border border-white/[0.08] font-mono text-[11px] text-slate-300 overflow-x-auto whitespace-pre shadow-inner">
              {gitHookScript}
            </div>

            <div className="pt-2 text-[11px] text-slate-400 space-y-1">
              <strong className="text-white">Installation:</strong>
              <div className="p-2 rounded-lg bg-[#070a10] font-mono text-[10px] text-[#00dfd8] border border-white/[0.06]">
                $ chmod +x .git/hooks/pre-push
              </div>
            </div>
          </div>

          <div className="glass-panel rounded-3xl p-5 border border-white/[0.08] text-xs space-y-2">
            <h5 className="font-bold text-white flex items-center space-x-1.5">
              <Zap className="w-3.5 h-3.5 text-[#00dfd8]" />
              <span>CI/CD Automation Tip</span>
            </h5>
            <p className="text-slate-400 text-[11px] leading-relaxed">
              Add `defect-check run --strict` into GitHub Actions or GitLab CI to block PR merging if blocker rules fail.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

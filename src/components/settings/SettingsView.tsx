import React, { useState } from 'react';
import { 
  Settings as SettingsIcon, 
  Shield, 
  Key, 
  Bell, 
  GitBranch, 
  Check, 
  Save, 
  Sparkles,
  ToggleLeft,
  ToggleRight,
  AlertCircle,
  Copy,
  Terminal,
  Layers,
  CheckCircle2
} from 'lucide-react';

export const SettingsView: React.FC = () => {
  const [blockingMode, setBlockingMode] = useState(false);
  const [requireSkipJustification, setRequireSkipJustification] = useState(true);
  const [autoDetectStack, setAutoDetectStack] = useState(true);
  const [slackNotifications, setSlackNotifications] = useState(true);
  const [apiKeyCopied, setApiKeyCopied] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const mockApiKey = 'dg_live_948f20b8e71c48e89472ba1850129';

  const handleCopyApiKey = () => {
    navigator.clipboard.writeText(mockApiKey);
    setApiKeyCopied(true);
    setTimeout(() => setApiKeyCopied(false), 2000);
  };

  const handleSaveSettings = () => {
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-fade-in text-xs font-sans">
      {/* Save Toast */}
      {savedSuccess && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#0070f3] text-white px-4 py-2.5 rounded-md shadow-xl flex items-center space-x-2 text-xs font-semibold animate-slide-up">
          <CheckCircle2 className="w-4 h-4 text-[#00dfd8]" />
          <span>Organization settings saved successfully!</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#333333] pb-4">
        <div>
          <h2 className="text-xl font-bold text-[#e5e2e1] flex items-center space-x-2">
            <SettingsIcon className="w-5 h-5 text-[#0070f3]" />
            <span>Organization & Quality Gate Settings</span>
          </h2>
          <p className="text-xs text-[#8b90a0] mt-0.5">
            Configure PR platform integrations, CI enforcement gates, and developer notification policies.
          </p>
        </div>

        <button
          onClick={handleSaveSettings}
          className="px-4 py-2 bg-[#0070f3] hover:bg-[#0059c5] text-white font-semibold rounded-md shadow flex items-center space-x-1.5 self-start md:self-auto transition"
        >
          <Save className="w-4 h-4" />
          <span>Save Changes</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Section 1: Quality Gate Enforcement */}
        <div className="bg-[#111111] border border-[#333333] rounded-lg p-5 space-y-4">
          <div className="flex items-center space-x-2 border-b border-[#333333] pb-3">
            <Shield className="w-4 h-4 text-[#00dfd8]" />
            <h3 className="font-bold text-[#e5e2e1] uppercase tracking-wider text-[11px]">Quality Gate Enforcement</h3>
          </div>

          <div className="space-y-3">
            {/* Blocking mode toggle */}
            <div className="flex items-start justify-between gap-3 p-3 rounded bg-[#0a0a0a] border border-[#333333]">
              <div>
                <div className="font-semibold text-[#e5e2e1]">Strict CI Blocking Mode</div>
                <div className="text-[#8b90a0] mt-0.5 leading-relaxed">
                  Block PR merges if any Blocker or unaddressed defect is detected. When disabled, portal acts in advisory mode.
                </div>
              </div>
              <button
                type="button"
                onClick={() => setBlockingMode(!blockingMode)}
                className={`text-2xl transition ${blockingMode ? 'text-[#0070f3]' : 'text-[#71717a]'}`}
              >
                {blockingMode ? <ToggleRight className="w-8 h-8" /> : <ToggleLeft className="w-8 h-8" />}
              </button>
            </div>

            {/* Skip reason mandatory */}
            <div className="flex items-start justify-between gap-3 p-3 rounded bg-[#0a0a0a] border border-[#333333]">
              <div>
                <div className="font-semibold text-[#e5e2e1]">Enforce Skip Justifications (P1 Policy)</div>
                <div className="text-[#8b90a0] mt-0.5 leading-relaxed">
                  Require developers to select a justification reason and note before marking any rule as N/A.
                </div>
              </div>
              <button
                type="button"
                onClick={() => setRequireSkipJustification(!requireSkipJustification)}
                className={`text-2xl transition ${requireSkipJustification ? 'text-[#0070f3]' : 'text-[#71717a]'}`}
              >
                {requireSkipJustification ? <ToggleRight className="w-8 h-8" /> : <ToggleLeft className="w-8 h-8" />}
              </button>
            </div>

            {/* Auto stack detection */}
            <div className="flex items-start justify-between gap-3 p-3 rounded bg-[#0a0a0a] border border-[#333333]">
              <div>
                <div className="font-semibold text-[#e5e2e1]">Auto-Detect Repo Stack & Language</div>
                <div className="text-[#8b90a0] mt-0.5 leading-relaxed">
                  Automatically select the appropriate checklist template based on repo pattern matching.
                </div>
              </div>
              <button
                type="button"
                onClick={() => setAutoDetectStack(!autoDetectStack)}
                className={`text-2xl transition ${autoDetectStack ? 'text-[#0070f3]' : 'text-[#71717a]'}`}
              >
                {autoDetectStack ? <ToggleRight className="w-8 h-8" /> : <ToggleLeft className="w-8 h-8" />}
              </button>
            </div>
          </div>
        </div>

        {/* Section 2: Integrations & API Credentials */}
        <div className="bg-[#111111] border border-[#333333] rounded-lg p-5 space-y-4">
          <div className="flex items-center space-x-2 border-b border-[#333333] pb-3">
            <Key className="w-4 h-4 text-[#0070f3]" />
            <h3 className="font-bold text-[#e5e2e1] uppercase tracking-wider text-[11px]">Integrations & API Tokens</h3>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-[#8b90a0] font-semibold uppercase tracking-wider text-[10px] mb-1">
                CLI Access Key (for `defect-check` terminal auth)
              </label>
              <div className="flex items-center space-x-2">
                <input
                  type="password"
                  value={mockApiKey}
                  readOnly
                  className="flex-1 bg-[#0a0a0a] border border-[#333333] rounded px-3 py-2 text-[#e5e2e1] font-mono text-[11px]"
                />
                <button
                  onClick={handleCopyApiKey}
                  className="px-3 py-2 bg-[#1a1a1a] hover:bg-[#252525] border border-[#333333] text-[#e5e2e1] font-semibold rounded flex items-center space-x-1"
                >
                  {apiKeyCopied ? <Check className="w-3.5 h-3.5 text-[#00dfd8]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{apiKeyCopied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            <div>
              <label className="block text-[#8b90a0] font-semibold uppercase tracking-wider text-[10px] mb-1">
                GitHub App Installation ID
              </label>
              <input
                type="text"
                defaultValue="gh-app-installed-49021"
                className="w-full bg-[#0a0a0a] border border-[#333333] rounded px-3 py-2 text-[#e5e2e1] font-mono text-[11px]"
              />
            </div>

            <div>
              <label className="block text-[#8b90a0] font-semibold uppercase tracking-wider text-[10px] mb-1">
                Slack / MS Teams Notification Webhook
              </label>
              <input
                type="text"
                defaultValue="https://hooks.slack.com/services/T00/B00/XXXXXX"
                className="w-full bg-[#0a0a0a] border border-[#333333] rounded px-3 py-2 text-[#e5e2e1] font-mono text-[11px]"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

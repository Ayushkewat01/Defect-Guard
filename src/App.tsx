import React, { useState } from 'react';
import { ChecklistProvider } from './context/ChecklistContext';
import { Navbar, NavTab } from './components/layout/Navbar';
import { DashboardOverview } from './components/dashboard/DashboardOverview';
import { ChecklistRunner } from './components/check/ChecklistRunner';
import { PrCommentGenerator } from './components/pr/PrCommentGenerator';
import { TemplateBuilder } from './components/builder/TemplateBuilder';
import { YamlConfigEditor } from './components/builder/YamlConfigEditor';
import { IncidentCodifier } from './components/incidents/IncidentCodifier';
import { AnalyticsDashboard } from './components/analytics/AnalyticsDashboard';
import { CliSimulator } from './components/cli/CliSimulator';
import { SettingsView } from './components/settings/SettingsView';
import { ShieldCheck } from 'lucide-react';

const AppContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#e5e2e1] flex flex-col font-sans selection:bg-[#0070f3] selection:text-white">
      {/* Top Navigation */}
      <Navbar activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Main App Canvas */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'dashboard' && (
          <DashboardOverview
            onStartNewRun={() => setActiveTab('check')}
            onNavigateToAnalytics={() => setActiveTab('analytics')}
            onNavigateToTemplates={() => setActiveTab('builder')}
          />
        )}

        {activeTab === 'check' && (
          <ChecklistRunner
            onNavigateToPr={() => setActiveTab('pr')}
            onNavigateToBuilder={() => setActiveTab('builder')}
          />
        )}

        {activeTab === 'pr' && <PrCommentGenerator />}

        {activeTab === 'builder' && (
          <TemplateBuilder onOpenYamlEditor={() => setActiveTab('yaml')} />
        )}

        {activeTab === 'yaml' && (
          <YamlConfigEditor onBackToBuilder={() => setActiveTab('builder')} />
        )}

        {activeTab === 'incidents' && (
          <IncidentCodifier onNavigateToChecklist={() => setActiveTab('check')} />
        )}

        {activeTab === 'analytics' && <AnalyticsDashboard />}

        {activeTab === 'cli' && <CliSimulator />}

        {activeTab === 'settings' && <SettingsView />}
      </main>

      {/* Footer matching Stitch system */}
      <footer className="border-t border-[#333333] bg-[#0a0a0a] py-6 px-4 sm:px-6 lg:px-8 text-xs text-[#8b90a0] mt-12">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-[#0070f3]" />
            <span className="font-semibold text-[#e5e2e1]">DefectCheck Portal</span>
            <span>• Technical Precision Defect Prevention System</span>
          </div>

          <div className="flex items-center space-x-4 text-[11px] font-mono">
            <button onClick={() => setActiveTab('dashboard')} className="hover:text-[#e5e2e1]">
              Dashboard
            </button>
            <button onClick={() => setActiveTab('check')} className="hover:text-[#e5e2e1]">
              Checklists
            </button>
            <button onClick={() => setActiveTab('pr')} className="hover:text-[#e5e2e1]">
              PR Studio
            </button>
            <button onClick={() => setActiveTab('incidents')} className="hover:text-[#e5e2e1]">
              Postmortems
            </button>
            <button onClick={() => setActiveTab('analytics')} className="hover:text-[#e5e2e1]">
              Analytics
            </button>
            <button onClick={() => setActiveTab('settings')} className="hover:text-[#e5e2e1]">
              Settings
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <ChecklistProvider>
      <AppContent />
    </ChecklistProvider>
  );
};

export default App;

import React from 'react';
import { useChecklist } from '../../context/ChecklistContext';
import { 
  ShieldCheck, 
  LayoutDashboard,
  CheckSquare, 
  GitPullRequest, 
  Sliders, 
  AlertTriangle, 
  BarChart3, 
  Terminal, 
  Settings,
  Search,
  Sparkles,
  Zap,
  Flame,
  GitBranch
} from 'lucide-react';

export type NavTab = 'dashboard' | 'check' | 'pr' | 'builder' | 'yaml' | 'incidents' | 'analytics' | 'cli' | 'settings';

interface NavbarProps {
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
  onOpenQuickSearch?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, onTabChange }) => {
  const { activeItems, qualityScore, prMetadata } = useChecklist();

  const total = activeItems.length;
  const passed = activeItems.filter(i => i.status === 'passed').length;
  const failed = activeItems.filter(i => i.status === 'failed').length;

  const navItems = [
    { id: 'dashboard' as NavTab, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'check' as NavTab, label: 'Checklists', icon: CheckSquare, badge: `${passed}/${total}` },
    { id: 'pr' as NavTab, label: 'PR Studio', icon: GitPullRequest },
    { id: 'builder' as NavTab, label: 'Templates & YAML', icon: Sliders },
    { id: 'incidents' as NavTab, label: 'Postmortems', icon: AlertTriangle, hasAlert: true },
    { id: 'analytics' as NavTab, label: 'Analytics', icon: BarChart3 },
    { id: 'cli' as NavTab, label: 'CLI Tool', icon: Terminal },
    { id: 'settings' as NavTab, label: 'Settings', icon: Settings },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#090c14]/90 backdrop-blur-xl border-b border-white/[0.08] shadow-2xl shadow-black/60">
      {/* Ambient Top Glow Line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#0070f3] to-transparent opacity-80" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo with Glow */}
          <div 
            className="flex items-center space-x-3 cursor-pointer group" 
            onClick={() => onTabChange('dashboard')}
          >
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-[#0070f3] to-[#00dfd8] rounded-xl blur-sm opacity-60 group-hover:opacity-100 transition duration-300" />
              <div className="relative w-9 h-9 rounded-lg bg-[#0c101a] border border-white/10 flex items-center justify-center text-[#00dfd8] shadow-inner">
                <ShieldCheck className="w-5 h-5 text-[#0070f3] group-hover:text-[#00dfd8] transition-colors" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-extrabold text-base tracking-tight text-white font-sans">
                  Defect<span className="text-[#0070f3] drop-shadow-[0_0_12px_rgba(0,112,243,0.6)]">Guard</span>
                </span>
                <span className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-[#0070f3]/10 text-[#aec6ff] border border-[#0070f3]/30 font-semibold">
                  PRO
                </span>
              </div>
              <p className="text-[10px] text-slate-400 hidden sm:block -mt-0.5">Pre-PR Defect Prevention</p>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center space-x-1 bg-[#0c101a]/80 p-1 rounded-xl border border-white/[0.06] shadow-inner">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id || (item.id === 'builder' && activeTab === 'yaml');
              return (
                <button
                  key={item.id}
                  onClick={() => onTabChange(item.id)}
                  className={`relative px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition-all duration-200 ${
                    isActive
                      ? 'bg-[#0070f3] text-white shadow-lg shadow-[#0070f3]/30'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-white/[0.04]'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : item.hasAlert ? 'text-[#ffb596]' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${
                      isActive ? 'bg-black/30 text-white' : 'bg-white/[0.08] text-slate-400'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Status / Quality Gate Widget */}
          <div className="flex items-center space-x-3">
            {/* Active branch indicator */}
            <div className="hidden sm:flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-[#0c101a] border border-white/[0.08] text-[11px] font-mono text-slate-300">
              <GitBranch className="w-3.5 h-3.5 text-[#00dfd8]" />
              <span className="max-w-[140px] truncate">{prMetadata.branch.replace('feat/', '')}</span>
            </div>

            {/* Quality Score Pill */}
            <div 
              onClick={() => onTabChange('check')}
              className={`cursor-pointer px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold flex items-center space-x-2 border transition-all duration-300 shadow-md ${
                failed > 0 
                  ? 'bg-[#ffb4ab]/10 text-[#ffb4ab] border-[#ffb4ab]/40 hover:bg-[#ffb4ab]/20' 
                  : qualityScore === 100 
                  ? 'bg-[#00dfd8]/10 text-[#00dfd8] border-[#00dfd8]/40 shadow-[0_0_15px_rgba(0,223,216,0.2)] hover:bg-[#00dfd8]/20' 
                  : 'bg-[#0070f3]/10 text-[#aec6ff] border-[#0070f3]/40 hover:bg-[#0070f3]/20'
              }`}
            >
              <div className={`w-2 h-2 rounded-full ${
                failed > 0 ? 'bg-[#ffb4ab] animate-ping' : qualityScore === 100 ? 'bg-[#00dfd8]' : 'bg-[#0070f3]'
              }`} />
              <span>Gate: {qualityScore}%</span>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Scrollbar */}
        <div className="lg:hidden flex items-center space-x-1 overflow-x-auto py-2.5 border-t border-white/[0.06] scrollbar-none text-xs">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id || (item.id === 'builder' && activeTab === 'yaml');
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`px-3 py-1.5 rounded-md shrink-0 font-medium flex items-center space-x-1.5 transition ${
                  isActive
                    ? 'bg-[#0070f3] text-white shadow'
                    : 'text-slate-400 hover:text-slate-200 bg-white/[0.02]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};

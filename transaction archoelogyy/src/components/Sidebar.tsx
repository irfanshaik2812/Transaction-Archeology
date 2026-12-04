import React from 'react';
import {
  LayoutDashboard,
  ArrowLeftRight,
  Wallet,
  Code2,
  GitMerge,
  Network,
  TrendingDown,
  ShieldAlert,
  Sliders,
  Bot,
  FileText,
  Settings,
  ChevronLeft,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { NavigationTab } from '../types';

interface SidebarProps {
  currentTab: NavigationTab;
  onSelectTab: (tab: NavigationTab) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  onSelectTab,
  collapsed,
  onToggleCollapse,
}) => {
  const navItems: { id: NavigationTab; label: string; icon: React.ReactNode; badge?: string }[] = [
    { id: 'overview', label: 'Overview', icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'transactions', label: 'Transaction Explorer', icon: <ArrowLeftRight className="w-5 h-5" />, badge: 'Demo' },
    { id: 'wallets', label: 'Wallet Intelligence', icon: <Wallet className="w-5 h-5" /> },
    { id: 'projects', label: 'Project Scanner', icon: <Code2 className="w-5 h-5" /> },
    { id: 'dependencies', label: 'Dependency Intelligence', icon: <GitMerge className="w-5 h-5" />, badge: '42 Crit' },
    { id: 'economic-flow', label: 'Economic Flow Graph', icon: <Network className="w-5 h-5" /> },
    { id: 'funding-gap', label: 'Funding Gap Analyzer', icon: <TrendingDown className="w-5 h-5" /> },
    { id: 'maintenance-risk', label: 'Maintenance Risk Analyzer', icon: <ShieldAlert className="w-5 h-5" /> },
    { id: 'simulator', label: 'Funding Simulator', icon: <Sliders className="w-5 h-5" /> },
    { id: 'ai-investigator', label: 'Research & Analysis', icon: <Bot className="w-5 h-5" />, badge: 'Research' },
    { id: 'reports', label: 'Investigation Reports', icon: <FileText className="w-5 h-5" /> },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-5 h-5" /> },
  ];

  return (
    <aside
      className={`relative flex flex-col border-r border-slate-200 bg-white transition-all duration-300 z-20 shadow-sm ${
        collapsed ? 'w-20' : 'w-72'
      }`}
    >
      {/* Brand Header */}
      <div className="flex items-center justify-between px-5 h-20 border-b border-slate-100">
        {!collapsed && (
          <div className="flex items-center space-x-3 overflow-hidden">
            <div className="w-10 h-10 rounded-lg bg-[#244b73] flex items-center justify-center shadow-md shadow-blue-500/20 shrink-0">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-extrabold text-slate-900 tracking-tight text-sm truncate">OSS INTELLIGENCE</h1>
              <p className="text-[10px] text-blue-600 font-mono tracking-wider uppercase font-semibold">Transaction Archaeology</p>
            </div>
          </div>
        )}
        {collapsed && (
          <div className="mx-auto w-10 h-10 rounded-lg bg-[#244b73] flex items-center justify-center shadow-md shadow-blue-500/20">
            <ShieldCheck className="w-5 h-5 text-white" />
          </div>
        )}
        <button
          onClick={onToggleCollapse}
          className="absolute -right-3 top-7 bg-white text-slate-600 hover:text-slate-900 p-1.5 rounded-full border border-slate-200 shadow-md transition-colors"
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1.5 scrollbar-thin scrollbar-thumb-slate-200">
        {navItems.map((item) => {
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              className={`w-full flex items-center px-3.5 py-3 rounded-lg transition-colors group relative ${
                isActive
                  ? 'bg-slate-100 text-slate-900 font-semibold border-l-2 border-[#315f8b]'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 font-medium'
              }`}
              title={collapsed ? item.label : undefined}
            >
              <div className={`shrink-0 ${isActive ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-700'}`}>
                {item.icon}
              </div>

              {!collapsed && (
                <span className="ml-3 text-xs text-left truncate flex-1">
                  {item.label}
                </span>
              )}

              {!collapsed && item.badge && (
                <span className={`text-[10px] px-2 py-0.5 rounded-md font-medium ${
                  item.badge === 'Demo' ? 'bg-slate-100 text-slate-600 border border-slate-200' :
                  item.badge === 'Research' ? 'bg-blue-50 text-blue-700 border border-blue-100' :
                  'bg-amber-100 text-amber-700 border border-amber-200'
                }`}>
                  {item.badge}
                </span>
              )}

              {collapsed && item.badge && (
                <span className="absolute right-1 top-1 w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer Info */}
      {!collapsed && (
        <div className="p-4 border-t border-slate-100 bg-slate-50/50">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Network data</span>
            <span className="flex items-center space-x-1.5 text-emerald-600 font-mono font-medium">
              <span className="w-2 h-2 rounded-full bg-slate-400" />
              <span>Sample dataset</span>
            </span>
          </div>
          <p className="mt-2 text-[11px] text-slate-400 leading-relaxed">
            Illustrative data shown where live sources are not connected.
          </p>
        </div>
      )}
    </aside>
  );
};

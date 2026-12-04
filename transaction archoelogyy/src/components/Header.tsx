import React, { useState } from 'react';
import { Search, Bell, Calendar, Shield, ExternalLink, CheckCircle2, AlertTriangle, X } from 'lucide-react';
import { NavigationTab } from '../types';

interface HeaderProps {
  currentTab: NavigationTab;
  onSelectTab: (tab: NavigationTab) => void;
  onGlobalSearch: (query: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentTab, onSelectTab, onGlobalSearch }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [dateRange, setDateRange] = useState('Last 90 Days');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onGlobalSearch(searchQuery);
    }
  };

  const notifications = [
    { id: 1, title: 'Critical Risk Alert', desc: 'left-pad dependency flagged with zero funding & 23k dependents', time: '10m ago', type: 'critical' },
    { id: 2, title: 'New On-Chain Grant', desc: '$1,250,000 disbursed from Ethereum Foundation to Protocol Guild', time: '2h ago', type: 'success' },
    { id: 3, title: 'Dependency Risk Updated', desc: 'lodash maintainer concentration index increased to 85%', time: '1d ago', type: 'warning' },
  ];

  return (
    <header className="h-16 border-b border-slate-200 bg-white px-6 flex items-center justify-between sticky top-0 z-10 shadow-sm">
      {/* Search Bar */}
      <form onSubmit={handleSearchSubmit} className="relative w-96 max-w-sm">
        <span className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-slate-400">
          <Search className="w-4 h-4" />
        </span>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search wallet, project, tx hash, or dependency..."
          className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-11 pr-4 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all "
        />
      </form>

      {/* Right Controls */}
      <div className="flex items-center space-x-5">
        {/* Date Filter */}
        <div className="hidden md:flex items-center space-x-2 bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2 text-xs text-slate-700 shadow-sm">
          <Calendar className="w-4 h-4 text-blue-600" />
          <select 
            value={dateRange} 
            onChange={(e) => setDateRange(e.target.value)}
            className="bg-transparent border-none focus:outline-none text-slate-700 font-medium cursor-pointer"
          >
            <option value="Last 30 Days" className="bg-white">Last 30 Days</option>
            <option value="Last 90 Days" className="bg-white">Last 90 Days</option>
            <option value="Year to Date" className="bg-white">Year to Date</option>
            <option value="All Time" className="bg-white">All Time</option>
          </select>
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2.5 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300 transition-all shadow-sm"
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-blue-600 " />
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-blue-600" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-3 w-80 bg-white border border-slate-200 rounded-lg shadow-lg p-5 z-50 animate-fadeIn">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <span className="font-bold text-xs text-slate-900 uppercase tracking-wider">Notifications</span>
                <button onClick={() => setShowNotifications(false)} className="text-slate-400 hover:text-slate-700 p-1 rounded-lg">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="divide-y divide-slate-100 max-h-72 overflow-y-auto mt-2">
                {notifications.map((n) => (
                  <div key={n.id} className="py-3.5 first:pt-2 last:pb-1">
                    <div className="flex items-start space-x-3">
                      {n.type === 'critical' ? (
                        <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                      ) : n.type === 'success' ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      ) : (
                        <Shield className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                      )}
                      <div>
                        <p className="text-xs font-bold text-slate-900">{n.title}</p>
                        <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">{n.desc}</p>
                        <span className="text-[10px] text-slate-400 font-mono mt-1 inline-block">{n.time}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Profile */}
        <div className="flex items-center space-x-3 pl-3 border-l border-slate-200">
          <div className="w-10 h-10 rounded-lg bg-[#244b73] flex items-center justify-center font-bold text-white text-xs shadow-md shadow-blue-500/20">
            OI
          </div>
          <div className="hidden lg:block text-left">
            <p className="text-xs font-bold text-slate-900">Workspace</p>
            <p className="text-[10px] text-emerald-600 font-mono font-semibold">OSS Intelligence</p>
          </div>
        </div>
      </div>
    </header>
  );
};

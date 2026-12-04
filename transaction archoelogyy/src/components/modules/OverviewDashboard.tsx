import React from 'react';
import {
  DollarSign,
  Wallet,
  Code2,
  ArrowLeftRight,
  GitMerge,
  TrendingDown,
  ShieldAlert,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Activity,
  Layers
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { MOCK_SUMMARY_KPIS, MOCK_TRANSACTIONS, MOCK_PROJECTS } from '../../services/mockData';
import { NavigationTab } from '../../types';

interface OverviewDashboardProps {
  onNavigate: (tab: NavigationTab) => void;
}

export const OverviewDashboard: React.FC<OverviewDashboardProps> = ({ onNavigate }) => {
  const activityData = [
    { month: 'Jun', funding: 18, transactions: 1200 },
    { month: 'Jul', funding: 24, transactions: 1540 },
    { month: 'Aug', funding: 32, transactions: 1890 },
    { month: 'Sep', funding: 28, transactions: 1650 },
    { month: 'Oct', funding: 42, transactions: 2400 },
    { month: 'Nov', funding: 48, transactions: 3100 },
  ];

  const fundingDistribution = [
    { name: 'Core Infrastructure', value: 65, color: '#2563eb' },
    { name: 'Developer Tooling', value: 25, color: '#4f46e5' },
    { name: 'Libraries & Utilities', value: 10, color: '#06b6d4' },
  ];

  return (
    <div className="space-y-6 pb-10 animate-fadeIn max-w-7xl mx-auto">
      <div className="text-[11px] text-slate-500 border-b border-slate-200 pb-3">Dataset: illustrative demo data. Connect verified data sources before treating figures as live results.</div>
      {/* Banner */}
      <div className="hero-panel relative overflow-hidden rounded-xl p-7 md:p-8">
        
        <div className="relative z-10 max-w-3xl">
          <div className="hero-eyebrow inline-flex items-center space-x-2 text-[11px] font-semibold tracking-wide mb-3">
            <span className="w-2 h-2 rounded-full bg-slate-500" />
            <span>OPEN-SOURCE FUNDING & DEPENDENCY RESEARCH</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-slate-900">
            Trace funding. Understand dependencies. Identify maintenance risk.
          </h2>
          <p className="mt-3 text-sm md:text-base text-slate-600 leading-relaxed">
            OSS Intelligence traces blockchain capital allocations, evaluates developer activity, maps critical software dependencies, and exposes underfunded maintenance risks across the open-source stack.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <button
              onClick={() => onNavigate('economic-flow')}
              className="px-5 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-semibold transition-colors flex items-center space-x-2"
            >
              <span>View funding flows</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('ai-investigator')}
              className="px-5 py-3 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-lg text-xs font-semibold transition-colors flex items-center space-x-2"
            >
              <span>Open Research & Analysis</span>
              <Activity className="w-4 h-4 text-cyan-400" />
            </button>
          </div>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Funding Traced</span>
            <div className="p-3 rounded-lg bg-slate-100 text-blue-600">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-slate-900 font-mono">
              ${(MOCK_SUMMARY_KPIS.totalFundingTracedUsd / 1000000).toFixed(1)}M
            </span>
            <span className="text-xs text-emerald-600 font-mono font-bold flex items-center">
              +14.2% <span className="text-slate-400 ml-1 font-normal">vs last quarter</span>
            </span>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Wallets Analyzed</span>
            <div className="p-3 rounded-lg bg-slate-100 text-indigo-600">
              <Wallet className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-slate-900 font-mono">
              {MOCK_SUMMARY_KPIS.walletsAnalyzed.toLocaleString()}
            </span>
            <span className="text-xs text-blue-600 font-mono font-semibold">5 EVM Networks</span>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Projects Tracked</span>
            <div className="p-3 rounded-lg bg-slate-100 text-cyan-600">
              <Code2 className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-slate-900 font-mono">
              {MOCK_SUMMARY_KPIS.projectsTracked}
            </span>
            <span className="text-xs text-emerald-600 font-mono font-semibold">GitHub & Registry</span>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Transactions Analyzed</span>
            <div className="p-3 rounded-lg bg-slate-100 text-purple-600">
              <ArrowLeftRight className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-slate-900 font-mono">
              {MOCK_SUMMARY_KPIS.transactionsAnalyzed.toLocaleString()}
            </span>
            <span className="text-xs text-slate-500 font-mono">Illustrative sample</span>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-all cursor-pointer group" onClick={() => onNavigate('dependencies')}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Critical Dependencies</span>
            <div className="p-3 rounded-lg bg-slate-100 text-rose-600 group-hover:bg-rose-100 transition-colors">
              <GitMerge className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-rose-600 font-mono">
              {MOCK_SUMMARY_KPIS.criticalDependencies}
            </span>
            <span className="text-xs text-rose-600 font-mono font-bold flex items-center">
              Requires Audit <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
            </span>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-all cursor-pointer group" onClick={() => onNavigate('funding-gap')}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Potentially Underfunded</span>
            <div className="p-3 rounded-lg bg-slate-100 text-amber-600 group-hover:bg-amber-100 transition-colors">
              <TrendingDown className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-amber-600 font-mono">
              {MOCK_SUMMARY_KPIS.underfundedProjectsCount}
            </span>
            <span className="text-xs text-amber-600 font-mono font-bold flex items-center">
              View Gaps <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
            </span>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Funding Activity Chart */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-5 md:p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">Funding & Transaction Activity Volume</h3>
              <p className="text-xs text-slate-500">Monthly capital disbursement across traced foundations</p>
            </div>
            <span className="text-xs px-3 py-1.5 rounded-xl bg-blue-50 text-blue-700 font-mono font-bold">USD Millions</span>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={activityData}>
                <defs>
                  <linearGradient id="colorFunding" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '16px', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                  labelStyle={{ color: '#0f172a', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="funding" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorFunding)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Funding Distribution */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 md:p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-base font-extrabold text-slate-900">Allocation Distribution</h3>
            <p className="text-xs text-slate-500">Capital breakdown by ecosystem tier</p>
          </div>
          <div className="h-48 w-full my-auto flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={fundingDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {fundingDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '16px', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-3 pt-4 border-t border-slate-100">
            {fundingDistribution.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between text-xs">
                <div className="flex items-center space-x-2.5">
                  <span className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: item.color }} />
                  <span className="text-slate-700 font-medium">{item.name}</span>
                </div>
                <span className="font-mono font-bold text-slate-900">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Transactions & Risk Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Transactions */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 md:p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">Recent On-Chain Transactions</h3>
              <p className="text-xs text-slate-500">Real-time verified grant and treasury movements</p>
            </div>
            <button
              onClick={() => onNavigate('transactions')}
              className="text-xs text-blue-600 hover:text-blue-700 font-bold flex items-center space-x-1"
            >
              <span>View All</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-3">
            {MOCK_TRANSACTIONS.slice(0, 4).map((tx) => (
              <div key={tx.id} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-slate-200 transition-all">
                <div className="flex items-center space-x-3.5 truncate">
                  <div className="p-2.5 rounded-xl bg-blue-100 text-blue-600 shrink-0">
                    <ArrowLeftRight className="w-4 h-4" />
                  </div>
                  <div className="truncate">
                    <p className="text-xs font-bold text-slate-900 truncate">{tx.senderName} to {tx.receiverName}</p>
                    <p className="text-[10px] text-slate-400 font-mono truncate">{tx.hash}</p>
                  </div>
                </div>
                <div className="text-right shrink-0 ml-3">
                  <p className="text-xs font-mono font-extrabold text-emerald-600">${tx.usdValue.toLocaleString()}</p>
                  <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-mono font-bold">
                    {tx.provenance}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* High Risk Projects Preview */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 md:p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">Project Maintenance Health</h3>
              <p className="text-xs text-slate-500">Repositories requiring immediate ecosystem support</p>
            </div>
            <button
              onClick={() => onNavigate('maintenance-risk')}
              className="text-xs text-blue-600 hover:text-blue-700 font-bold flex items-center space-x-1"
            >
              <span>Risk Analyzer</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-3">
            {MOCK_PROJECTS.slice(0, 4).map((proj) => (
              <div key={proj.id} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-slate-200 transition-all">
                <div className="flex items-center space-x-3.5 truncate">
                  <div className={`p-2.5 rounded-xl shrink-0 ${
                    proj.riskCategory === 'Critical' ? 'bg-rose-100 text-rose-600' :
                    proj.riskCategory === 'High' ? 'bg-amber-100 text-amber-600' :
                    'bg-emerald-100 text-emerald-600'
                  }`}>
                    <ShieldAlert className="w-4 h-4" />
                  </div>
                  <div className="truncate">
                    <p className="text-xs font-bold text-slate-900 truncate">{proj.name}</p>
                    <p className="text-[10px] text-slate-500 truncate">{proj.description}</p>
                  </div>
                </div>
                <div className="text-right shrink-0 ml-3">
                  <span className={`text-[10px] px-3 py-1 rounded-full font-mono uppercase font-bold ${
                    proj.riskCategory === 'Critical' ? 'bg-rose-100 text-rose-700 border border-rose-200' :
                    proj.riskCategory === 'High' ? 'bg-amber-100 text-amber-700 border border-amber-200' :
                    'bg-emerald-100 text-emerald-700 border border-emerald-200'
                  }`}>
                    {proj.riskCategory} Risk
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

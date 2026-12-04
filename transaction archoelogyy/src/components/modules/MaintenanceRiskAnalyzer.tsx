import React, { useState } from 'react';
import { ShieldAlert, ShieldCheck, Activity, Search, Layers } from 'lucide-react';
import { MOCK_RISK_ITEMS } from '../../services/mockData';
import { RiskAnalysisItem } from '../../types';

export const MaintenanceRiskAnalyzer: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredRisks = MOCK_RISK_ITEMS.filter((item) =>
    item.projectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.explanation.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 pb-12 animate-fadeIn max-w-7xl mx-auto">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900">Maintenance Risk Analyzer & Scoring Model</h2>
        <p className="text-xs text-slate-500 mt-1">Deterministic weighted risk evaluation combining dependency centrality, maintainer concentration, and activity metrics.</p>
      </div>

      {/* Search Bar */}
      <div className="bg-white border border-slate-200 rounded-3xl p-5 flex items-center justify-between shadow-sm">
        <div className="relative w-full max-w-md">
          <span className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-slate-400">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search risk evaluations..."
            className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-11 pr-4 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500"
          />
        </div>
        <span className="text-xs text-slate-500 font-mono font-bold hidden md:inline">
          {filteredRisks.length} Risk Profiles Evaluated
        </span>
      </div>

      {/* Risk Cards */}
      <div className="space-y-5">
        {filteredRisks.map((item) => (
          <div key={item.id} className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
              <div className="flex items-center space-x-4">
                <div className={`p-3.5 rounded-2xl ${
                  item.riskCategory === 'Critical' ? 'bg-rose-100 text-rose-600' :
                  item.riskCategory === 'High' ? 'bg-amber-100 text-amber-600' :
                  'bg-emerald-100 text-emerald-600'
                }`}>
                  <ShieldAlert className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-slate-900">{item.projectName}</h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">{item.explanation}</p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-[10px] uppercase font-bold font-mono text-slate-400 block">Overall Risk Score</span>
                <div className="flex items-baseline space-x-2.5 mt-1 justify-end">
                  <span className={`text-3xl font-extrabold font-mono ${
                    item.overallRiskScore >= 80 ? 'text-rose-600' :
                    item.overallRiskScore >= 50 ? 'text-amber-600' : 'text-emerald-600'
                  }`}>
                    {item.overallRiskScore}/100
                  </span>
                  <span className={`text-xs px-3.5 py-1.5 rounded-full font-mono uppercase font-bold ${
                    item.riskCategory === 'Critical' ? 'bg-rose-100 text-rose-800 border border-rose-200' :
                    item.riskCategory === 'High' ? 'bg-amber-100 text-amber-800 border border-amber-200' :
                    'bg-emerald-100 text-emerald-800 border border-emerald-200'
                  }`}>
                    {item.riskCategory}
                  </span>
                </div>
              </div>
            </div>

            {/* Contributing Factor Breakdown */}
            <div className="grid grid-cols-2 sm:grid-cols-6 gap-4 text-xs">
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <span className="text-slate-400 block text-[10px] uppercase font-bold font-mono">Centrality</span>
                <span className="font-mono font-extrabold text-blue-600 mt-1.5 block text-sm">{item.dependencyCentrality}%</span>
              </div>
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <span className="text-slate-400 block text-[10px] uppercase font-bold font-mono">Maintainer Conc.</span>
                <span className="font-mono font-extrabold text-amber-600 mt-1.5 block text-sm">{item.maintainerConcentration}%</span>
              </div>
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <span className="text-slate-400 block text-[10px] uppercase font-bold font-mono">Commit Activity</span>
                <span className="font-mono font-extrabold text-slate-900 mt-1.5 block text-sm">{item.commitActivityScore}%</span>
              </div>
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <span className="text-slate-400 block text-[10px] uppercase font-bold font-mono">Release Freq.</span>
                <span className="font-mono font-extrabold text-slate-900 mt-1.5 block text-sm">{item.releaseFrequencyScore}%</span>
              </div>
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <span className="text-slate-400 block text-[10px] uppercase font-bold font-mono">Issue Resolution</span>
                <span className="font-mono font-extrabold text-slate-900 mt-1.5 block text-sm">{item.issueResolutionScore}%</span>
              </div>
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <span className="text-slate-400 block text-[10px] uppercase font-bold font-mono">Funding Evidence</span>
                <span className="font-mono font-extrabold text-emerald-600 mt-1.5 block text-sm">{item.fundingEvidenceScore}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

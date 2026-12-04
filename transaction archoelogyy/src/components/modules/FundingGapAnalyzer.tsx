import React, { useState } from 'react';
import { TrendingDown, ShieldAlert, DollarSign, Users, Search, ArrowUpRight } from 'lucide-react';
import { MOCK_FUNDING_GAPS } from '../../services/mockData';
import { FundingGapRecord } from '../../types';

export const FundingGapAnalyzer: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredGaps = MOCK_FUNDING_GAPS.filter((gap) =>
    gap.projectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    gap.fundingEvidence.toLowerCase().includes(searchTerm.toLowerCase()) ||
    gap.maintenanceIndicators.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 pb-12 animate-fadeIn max-w-7xl mx-auto">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900">Funding Gap & Underfunded Project Analyzer</h2>
        <p className="text-xs text-slate-500 mt-1">Identify critical open-source libraries with extreme downstream exposure and minimal financial support.</p>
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
            placeholder="Search projects or funding gaps..."
            className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-11 pr-4 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500"
          />
        </div>
        <span className="text-xs text-amber-600 font-mono font-bold hidden md:inline">
          {filteredGaps.length} Underfunded Projects Detected
        </span>
      </div>

      {/* Funding Gap Table */}
      <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/75 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="py-4 px-6">Project Name</th>
                <th className="py-4 px-6">Dependency Importance</th>
                <th className="py-4 px-6">Active Maintainers</th>
                <th className="py-4 px-6">Funding Evidence</th>
                <th className="py-4 px-6">Maintenance Indicators</th>
                <th className="py-4 px-6 text-right">Est. Annual Need</th>
                <th className="py-4 px-6 text-right">Risk</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredGaps.map((gap) => (
                <tr key={gap.projectId} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-4 px-6 font-extrabold text-slate-900">
                    {gap.projectName}
                  </td>
                  <td className="py-4 px-6 font-mono font-bold text-blue-600">
                    {gap.dependencyImportanceScore}/100
                  </td>
                  <td className="py-4 px-6">
                    <span className={`font-mono font-bold ${gap.activeMaintainerCount <= 1 ? 'text-rose-600' : 'text-amber-600'}`}>
                      {gap.activeMaintainerCount} Maintainer{gap.activeMaintainerCount === 1 ? '' : 's'}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-slate-700 font-mono text-[11px] font-medium">
                    {gap.fundingEvidence}
                  </td>
                  <td className="py-4 px-6 text-slate-500 max-w-xs truncate font-medium">
                    {gap.maintenanceIndicators}
                  </td>
                  <td className="py-4 px-6 text-right font-mono font-extrabold text-emerald-600">
                    ${gap.estimatedAnnualNeedUsd.toLocaleString()}
                  </td>
                  <td className="py-4 px-6 text-right">
                    <span className={`text-[10px] px-3.5 py-1 rounded-full font-mono uppercase font-bold ${
                      gap.riskClassification === 'Critical' ? 'bg-rose-100 text-rose-800 border border-rose-200' :
                      gap.riskClassification === 'High' ? 'bg-amber-100 text-amber-800 border border-amber-200' :
                      'bg-emerald-100 text-emerald-800 border border-emerald-200'
                    }`}>
                      {gap.riskClassification}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { GitMerge, Search, ShieldAlert, ShieldCheck, ExternalLink, Layers, X, Users, DollarSign } from 'lucide-react';
import { MOCK_DEPENDENCIES } from '../../services/mockData';
import { DependencyNode } from '../../types';

export const DependencyIntelligence: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDep, setSelectedDep] = useState<DependencyNode | null>(null);

  const filteredDependencies = MOCK_DEPENDENCIES.filter((dep) =>
    dep.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    dep.ecosystem.toLowerCase().includes(searchTerm.toLowerCase()) ||
    dep.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 pb-12 animate-fadeIn max-w-7xl mx-auto">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900">Dependency Intelligence & Ecosystem Risk</h2>
        <p className="text-xs text-slate-500 mt-1">Audit software packages, transitive libraries, maintainer distribution, and downstream exposure.</p>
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
            placeholder="Search dependency name, ecosystem, or keywords..."
            className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-11 pr-4 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500"
          />
        </div>
        <span className="text-xs text-slate-500 font-mono font-bold hidden md:inline">
          {filteredDependencies.length} Packages Tracked
        </span>
      </div>

      {/* Dependency Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDependencies.map((dep) => (
          <div
            key={dep.id}
            onClick={() => setSelectedDep(dep)}
            className="bg-white border border-slate-200 hover:border-slate-300 rounded-3xl p-6 cursor-pointer transition-all flex flex-col justify-between space-y-5 shadow-sm hover:shadow-md group"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <span className="font-extrabold text-slate-900 text-base group-hover:text-blue-600 transition-colors">
                    {dep.name}
                  </span>
                  <span className="text-[10px] px-2.5 py-0.5 rounded-lg bg-slate-100 text-slate-700 font-mono font-bold">
                    v{dep.version}
                  </span>
                </div>
                <span className={`text-[10px] px-3 py-1 rounded-full font-mono uppercase font-bold ${
                  dep.riskCategory === 'Critical' ? 'bg-rose-100 text-rose-800 border border-rose-200' :
                  dep.riskCategory === 'High' ? 'bg-amber-100 text-amber-800 border border-amber-200' :
                  'bg-emerald-100 text-emerald-800 border border-emerald-200'
                }`}>
                  {dep.riskCategory} Risk
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-2.5 line-clamp-2 leading-relaxed">{dep.description}</p>
            </div>

            <div className="space-y-3 pt-4 border-t border-slate-100">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400 font-medium">Ecosystem:</span>
                <span className="font-mono text-slate-900 font-bold uppercase">{dep.ecosystem}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400 font-medium">Active Maintainers:</span>
                <span className={`font-mono font-bold ${dep.maintainersCount <= 2 ? 'text-rose-600' : 'text-emerald-600'}`}>
                  {dep.maintainersCount} {dep.maintainersCount <= 2 ? '(Bottleneck)' : ''}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400 font-medium">Downstream Dependents:</span>
                <span className="font-mono font-extrabold text-blue-600">{dep.dependentRepositories.toLocaleString()}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Dependency Detail Drawer / Modal */}
      {selectedDep && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white border border-slate-200 rounded-3xl max-w-lg w-full p-8 shadow-2xl relative">
            <button
              onClick={() => setSelectedDep(null)}
              className="absolute top-6 right-6 text-slate-400 hover:text-slate-700 p-2 rounded-2xl bg-slate-100 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="flex items-center space-x-4 mb-6">
              <div className="p-3 rounded-2xl bg-blue-50 text-blue-600">
                <GitMerge className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-slate-900 text-lg">{selectedDep.name} <span className="text-xs text-slate-400 font-mono font-normal">v{selectedDep.version}</span></h3>
                <p className="text-xs text-blue-600 font-mono font-semibold mt-0.5">Ecosystem: {selectedDep.ecosystem.toUpperCase()}</p>
              </div>
            </div>

            <div className="space-y-5 pt-4 border-t border-slate-100 text-xs">
              <p className="text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-200">{selectedDep.description}</p>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                  <span className="text-slate-400 block text-[10px] uppercase font-bold font-mono">Maintainer Count</span>
                  <span className={`text-lg font-extrabold font-mono mt-1 block ${selectedDep.maintainersCount <= 2 ? 'text-rose-600' : 'text-emerald-600'}`}>
                    {selectedDep.maintainersCount} Maintainer{selectedDep.maintainersCount === 1 ? '' : 's'}
                  </span>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                  <span className="text-slate-400 block text-[10px] uppercase font-bold font-mono">Downstream Exposure</span>
                  <span className="text-lg font-extrabold text-blue-600 font-mono mt-1 block">
                    {selectedDep.dependentRepositories.toLocaleString()} Repos
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                  <span className="text-slate-400 block text-[10px] uppercase font-bold font-mono">Funding Evidence</span>
                  <span className="text-lg font-extrabold text-emerald-600 font-mono mt-1 block">
                    ${selectedDep.fundingEvidenceUsd.toLocaleString()}
                  </span>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                  <span className="text-slate-400 block text-[10px] uppercase font-bold font-mono">Risk Score</span>
                  <span className={`text-lg font-extrabold font-mono mt-1 block ${selectedDep.riskScore >= 70 ? 'text-rose-600' : 'text-emerald-600'}`}>
                    {selectedDep.riskScore}/100 ({selectedDep.riskCategory})
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4">
                <span className="text-xs text-slate-400 font-mono font-medium">Last Registry Publish: {selectedDep.lastPublishDate}</span>
                <button
                  onClick={() => setSelectedDep(null)}
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl text-xs font-bold transition-all shadow-md shadow-blue-600/20"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

import React, { useState } from 'react';
import { Sliders, DollarSign, ShieldAlert, ShieldCheck, ArrowRight, RefreshCw } from 'lucide-react';
import { MOCK_PROJECTS } from '../../services/mockData';

export const FundingSimulator: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState(MOCK_PROJECTS[1]); // lodash
  const [hypotheticalFunding, setHypotheticalFunding] = useState(150000);
  const [maintainerHires, setMaintainerHires] = useState(2);
  const [strategy, setStrategy] = useState<'equal' | 'critical' | 'shortage' | 'activity'>('critical');

  const initialRisk = selectedProject.riskCategory === 'Critical' ? 92 : selectedProject.riskCategory === 'High' ? 78 : 35;
  const riskReduction = Math.min(Math.floor((hypotheticalFunding / 20000) + (maintainerHires * 12)), initialRisk - 10);
  const simulatedRisk = Math.max(5, initialRisk - riskReduction);

  return (
    <div className="space-y-6 pb-12 animate-fadeIn max-w-7xl mx-auto">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900">Counterfactual Funding Simulator</h2>
        <p className="text-xs text-slate-500 mt-1">Simulate how foundation grant allocations and maintainer recruitment impact ecosystem risk scores.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls Panel */}
        <div className="bg-white border border-slate-200 rounded-3xl p-8 space-y-6 shadow-sm">
          <h3 className="text-base font-extrabold text-slate-955">Simulation Parameters</h3>

          <div className="space-y-2">
            <label className="text-xs text-slate-500 block font-bold">Select Target Project / Dependency</label>
            <select
              value={selectedProject.id}
              onChange={(e) => {
                const found = MOCK_PROJECTS.find(p => p.id === e.target.value);
                if (found) setSelectedProject(found);
              }}
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-xs text-slate-900 font-bold focus:outline-none focus:border-blue-500"
            >
              {MOCK_PROJECTS.map((p) => (
                <option key={p.id} value={p.id}>{p.name} ({p.riskCategory} Risk)</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-slate-500 font-bold">Hypothetical Grant Funding</span>
              <span className="font-mono font-extrabold text-emerald-600">${hypotheticalFunding.toLocaleString()}</span>
            </div>
            <input
              type="range"
              min="10000"
              max="1000000"
              step="10000"
              value={hypotheticalFunding}
              onChange={(e) => setHypotheticalFunding(Number(e.target.value))}
              className="w-full accent-blue-600 cursor-pointer"
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-slate-500 font-bold">Maintainer Hires / Recruitment</span>
              <span className="font-mono font-extrabold text-blue-600">+{maintainerHires} Maintainers</span>
            </div>
            <input
              type="range"
              min="0"
              max="10"
              step="1"
              value={maintainerHires}
              onChange={(e) => setMaintainerHires(Number(e.target.value))}
              className="w-full accent-blue-600 cursor-pointer"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs text-slate-500 block font-bold">Allocation Strategy</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setStrategy('critical')}
                className={`p-3 rounded-2xl border text-xs text-left font-bold transition-all ${
                  strategy === 'critical' ? 'bg-blue-50 border-blue-300 text-blue-700 shadow-sm' : 'bg-slate-50 border-slate-200 text-slate-600'
                }`}
              >
                Critical Priority
              </button>
              <button
                onClick={() => setStrategy('shortage')}
                className={`p-3 rounded-2xl border text-xs text-left font-bold transition-all ${
                  strategy === 'shortage' ? 'bg-blue-50 border-blue-300 text-blue-700 shadow-sm' : 'bg-slate-50 border-slate-200 text-slate-600'
                }`}
              >
                Shortage Priority
              </button>
              <button
                onClick={() => setStrategy('equal')}
                className={`p-3 rounded-2xl border text-xs text-left font-bold transition-all ${
                  strategy === 'equal' ? 'bg-blue-50 border-blue-300 text-blue-700 shadow-sm' : 'bg-slate-50 border-slate-200 text-slate-600'
                }`}
              >
                Equal Distribution
              </button>
              <button
                onClick={() => setStrategy('activity')}
                className={`p-3 rounded-2xl border text-xs text-left font-bold transition-all ${
                  strategy === 'activity' ? 'bg-blue-50 border-blue-300 text-blue-700 shadow-sm' : 'bg-slate-50 border-slate-200 text-slate-600'
                }`}
              >
                Activity Priority
              </button>
            </div>
          </div>
        </div>

        {/* Results & Comparison */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-3xl p-8 space-y-8 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-base font-extrabold text-slate-900 mb-6">Counterfactual Impact Analysis</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-slate-50 border border-slate-200 p-6 rounded-3xl text-center space-y-2">
                <span className="text-xs text-slate-400 uppercase font-bold font-mono">Current Risk Score</span>
                <p className="text-4xl font-extrabold font-mono text-amber-600">{initialRisk}/100</p>
                <p className="text-xs text-slate-500 font-medium">Baseline without simulated grant</p>
              </div>

              <div className="bg-blue-50/50 border border-blue-200 p-6 rounded-3xl text-center space-y-2 shadow-md shadow-blue-500/5">
                <span className="text-xs text-blue-600 uppercase font-bold font-mono">Simulated Risk Score</span>
                <p className="text-4xl font-extrabold font-mono text-emerald-600">{simulatedRisk}/100</p>
                <p className="text-xs text-emerald-700 font-bold">-{riskReduction} Points Ecosystem Risk Reduction</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 p-6 rounded-3xl space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">Simulation Assumptions & Projected Outcomes</h4>
            <ul className="space-y-2.5 text-xs text-slate-700">
              <li className="flex items-center space-x-3">
                <span className="w-2 h-2 rounded-full bg-blue-600 shrink-0" />
                <span>Injecting <strong className="text-emerald-600 font-mono font-bold">${hypotheticalFunding.toLocaleString()}</strong> resolves immediate security audit backlogs.</span>
              </li>
              <li className="flex items-center space-x-3">
                <span className="w-2 h-2 rounded-full bg-blue-600 shrink-0" />
                <span>Onboarding <strong className="text-blue-600 font-mono font-bold">+{maintainerHires} maintainers</strong> reduces single point of failure concentration.</span>
              </li>
              <li className="flex items-center space-x-3">
                <span className="w-2 h-2 rounded-full bg-blue-600 shrink-0" />
                <span>Project health score estimated to improve by +24% within 180 days.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

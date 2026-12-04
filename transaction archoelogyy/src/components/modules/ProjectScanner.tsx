import React, { useState } from 'react';
import { Code2, Search, Star, GitFork, Users, GitCommit, AlertCircle, CheckCircle2, ShieldAlert, ExternalLink, RefreshCw } from 'lucide-react';
import { MOCK_PROJECTS } from '../../services/mockData';
import { ProjectData } from '../../types';

export const ProjectScanner: React.FC = () => {
  const [repoInput, setRepoInput] = useState('https://github.com/ethers-io/ethers.js');
  const [currentProject, setCurrentProject] = useState<ProjectData>(MOCK_PROJECTS[0]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAnalyzing(true);
    setTimeout(() => {
      const found = MOCK_PROJECTS.find(p => p.repoUrl.toLowerCase().includes(repoInput.toLowerCase().trim())) || {
        ...MOCK_PROJECTS[0],
        name: repoInput.split('/').pop() || 'custom-repo',
        repoUrl: repoInput,
      };
      setCurrentProject(found);
      setIsAnalyzing(false);
    }, 800);
  };

  return (
    <div className="space-y-6 pb-12 animate-fadeIn max-w-7xl mx-auto">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900">Project Scanner & GitHub Health Analysis</h2>
        <p className="text-xs text-slate-500 mt-1">Inspect repository activity, maintainer health indicators, commit cadence, and funding status.</p>
      </div>

      {/* Input Form */}
      <form onSubmit={handleAnalyze} className="bg-white border border-slate-200 rounded-3xl p-5 flex flex-col md:flex-row gap-4 shadow-sm">
        <div className="relative flex-1">
          <span className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-slate-400">
            <Code2 className="w-4 h-4" />
          </span>
          <input
            type="text"
            value={repoInput}
            onChange={(e) => setRepoInput(e.target.value)}
            placeholder="Enter GitHub repository URL (e.g., https://github.com/lodash/lodash)..."
            className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-11 pr-4 py-3 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500"
          />
        </div>
        <button
          type="submit"
          disabled={isAnalyzing}
          className="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl text-xs font-bold transition-all shadow-lg shadow-blue-600/20 flex items-center justify-center space-x-2 shrink-0 disabled:opacity-50"
        >
          {isAnalyzing ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>Analyzing...</span>
            </>
          ) : (
            <>
              <Search className="w-4 h-4" />
              <span>ANALYZE PROJECT</span>
            </>
          )}
        </button>
      </form>

      {/* Quick Select Presets */}
      <div className="flex items-center space-x-3 overflow-x-auto pb-2">
        <span className="text-xs text-slate-400 font-bold uppercase tracking-wider shrink-0">Presets:</span>
        {MOCK_PROJECTS.map((p) => (
          <button
            key={p.id}
            onClick={() => {
              setRepoInput(p.repoUrl);
              setCurrentProject(p);
            }}
            className={`px-4 py-2 rounded-2xl border text-xs font-mono font-bold shrink-0 transition-all ${
              currentProject.id === p.id
                ? 'bg-blue-50 border-blue-300 text-blue-700 shadow-sm'
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {p.name}
          </button>
        ))}
      </div>

      {/* Project Report Card */}
      <div className="bg-white border border-slate-200 rounded-3xl p-8 space-y-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div>
            <div className="flex items-center space-x-3">
              <h3 className="text-2xl font-extrabold text-slate-900">{currentProject.name}</h3>
              <a
                href={currentProject.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="text-slate-500 hover:text-blue-600 flex items-center space-x-1 text-xs font-mono font-bold"
              >
                <span>{currentProject.owner}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <p className="text-xs text-slate-500 mt-2 max-w-2xl leading-relaxed">{currentProject.description}</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <span className="text-[10px] uppercase font-bold font-mono text-slate-400 block">Health Score</span>
              <span className={`text-3xl font-extrabold font-mono ${
                currentProject.healthScore >= 80 ? 'text-emerald-600' :
                currentProject.healthScore >= 50 ? 'text-amber-600' : 'text-rose-600'
              }`}>
                {currentProject.healthScore}/100
              </span>
            </div>
            <span className={`text-xs px-3.5 py-1.5 rounded-full font-mono uppercase font-bold ${
              currentProject.riskCategory === 'Critical' ? 'bg-rose-100 text-rose-800 border border-rose-200' :
              currentProject.riskCategory === 'High' ? 'bg-amber-100 text-amber-800 border border-amber-200' :
              'bg-emerald-100 text-emerald-800 border border-emerald-200'
            }`}>
              {currentProject.riskCategory} Risk
            </span>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
          <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl">
            <div className="flex items-center space-x-2 text-slate-500 text-xs font-bold mb-1.5">
              <Star className="w-4 h-4 text-amber-500" />
              <span>GitHub Stars</span>
            </div>
            <span className="text-xl font-extrabold text-slate-900 font-mono">{currentProject.stars.toLocaleString()}</span>
          </div>
          <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl">
            <div className="flex items-center space-x-2 text-slate-500 text-xs font-bold mb-1.5">
              <GitFork className="w-4 h-4 text-blue-500" />
              <span>Forks</span>
            </div>
            <span className="text-xl font-extrabold text-slate-900 font-mono">{currentProject.forks.toLocaleString()}</span>
          </div>
          <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl">
            <div className="flex items-center space-x-2 text-slate-500 text-xs font-bold mb-1.5">
              <Users className="w-4 h-4 text-purple-500" />
              <span>Contributors</span>
            </div>
            <span className="text-xl font-extrabold text-slate-900 font-mono">{currentProject.contributorsCount}</span>
          </div>
          <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl">
            <div className="flex items-center space-x-2 text-slate-500 text-xs font-bold mb-1.5">
              <GitCommit className="w-4 h-4 text-emerald-500" />
              <span>Commits (30d)</span>
            </div>
            <span className="text-xl font-extrabold text-slate-900 font-mono">{currentProject.commitsLastMonth}</span>
          </div>
        </div>

        {/* Secondary Indicators */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-2">
          <div className="bg-slate-50/75 p-5 rounded-2xl border border-slate-200">
            <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">Open Issues / PRs</span>
            <div className="flex items-baseline space-x-2 mt-2">
              <span className="text-lg font-extrabold text-amber-600 font-mono">{currentProject.openIssues}</span>
              <span className="text-xs text-slate-500">issues</span>
              <span className="text-lg font-extrabold text-blue-600 font-mono ml-3">{currentProject.pullRequestsOpen}</span>
              <span className="text-xs text-slate-500">PRs</span>
            </div>
          </div>
          <div className="bg-slate-50/75 p-5 rounded-2xl border border-slate-200">
            <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">Primary Language</span>
            <p className="text-lg font-extrabold text-slate-900 font-mono mt-2">{currentProject.primaryLanguage}</p>
          </div>
          <div className="bg-slate-50/75 p-5 rounded-2xl border border-slate-200">
            <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">Documented Funding</span>
            <p className="text-lg font-extrabold text-emerald-600 font-mono mt-2">${currentProject.fundingReceivedUsd.toLocaleString()}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

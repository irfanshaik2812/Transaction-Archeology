import React, { useState } from 'react';
import { Settings, Shield, Key, Database, RefreshCw, CheckCircle2 } from 'lucide-react';

export const SettingsView: React.FC = () => {
  const [rpcUrl, setRpcUrl] = useState('https://eth-mainnet.g.alchemy.com/v2/demo');
  const [githubToken, setGithubToken] = useState('ghp_demo_token_configured');
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-6 pb-12 animate-fadeIn max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900">Platform Settings & API Configurations</h2>
        <p className="text-xs text-slate-500 mt-1">Configure EVM RPC provider nodes, GitHub API integration keys, and database synchronization.</p>
      </div>

      <form onSubmit={handleSave} className="bg-white border border-slate-200 rounded-3xl p-8 space-y-6 shadow-sm">
        <div className="space-y-3">
          <h3 className="text-sm font-extrabold text-slate-900 flex items-center space-x-2.5">
            <Database className="w-4 h-4 text-blue-600" />
            <span>Blockchain RPC Provider Endpoints</span>
          </h3>
          <div>
            <label className="text-xs text-slate-500 block mb-1.5 font-bold">EVM Mainnet RPC URL (Ethereum, Optimism, Arbitrum)</label>
            <input
              type="text"
              value={rpcUrl}
              onChange={(e) => setRpcUrl(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-xs text-slate-900 font-mono font-semibold focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div className="space-y-3 pt-6 border-t border-slate-100">
          <h3 className="text-sm font-extrabold text-slate-900 flex items-center space-x-2.5">
            <Key className="w-4 h-4 text-purple-600" />
            <span>GitHub API Integration Key</span>
          </h3>
          <div>
            <label className="text-xs text-slate-500 block mb-1.5 font-bold">GitHub Personal Access Token (for deeper repository scans)</label>
            <input
              type="password"
              value={githubToken}
              onChange={(e) => setGithubToken(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-xs text-slate-900 font-mono font-semibold focus:outline-none focus:border-purple-500"
            />
          </div>
        </div>

        <div className="flex items-center justify-between pt-6 border-t border-slate-100">
          {saved ? (
            <div className="flex items-center space-x-2 text-emerald-600 text-xs font-bold">
              <CheckCircle2 className="w-4 h-4" />
              <span>Settings saved successfully!</span>
            </div>
          ) : <span />}
          <button
            type="submit"
            className="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl text-xs font-bold transition-all shadow-lg shadow-blue-600/20"
          >
            Save Configurations
          </button>
        </div>
      </form>
    </div>
  );
};

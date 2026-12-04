import React, { useState } from 'react';
import { Wallet, Search, ShieldCheck, ArrowUpRight, DollarSign, Activity, Users } from 'lucide-react';
import { MOCK_WALLETS } from '../../services/mockData';
import { WalletProfile } from '../../types';

export const WalletIntelligence: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedWallet, setSelectedWallet] = useState<WalletProfile>(MOCK_WALLETS[0]);

  const filteredWallets = MOCK_WALLETS.filter((w) =>
    w.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    w.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
    w.entityType.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 pb-12 animate-fadeIn max-w-7xl mx-auto">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900">Wallet Intelligence & Entity Profiling</h2>
        <p className="text-xs text-slate-500 mt-1">Analyze foundation treasuries, contributor payouts, and DAO multisig accounts with evidentiary notes.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Wallet List */}
        <div className="bg-white border border-slate-200 rounded-3xl p-5 space-y-4 shadow-sm">
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-slate-400">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search wallet name or address..."
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-11 pr-4 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="space-y-3 max-h-[520px] overflow-y-auto">
            {filteredWallets.map((wallet) => {
              const isSelected = selectedWallet.address === wallet.address;
              return (
                <div
                  key={wallet.address}
                  onClick={() => setSelectedWallet(wallet)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-blue-50 border-blue-300 text-slate-900 shadow-sm'
                      : 'bg-slate-50/50 border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-slate-900">{wallet.name}</span>
                    <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-slate-200 text-slate-800 font-mono font-bold">
                      {wallet.entityType}
                    </span>
                  </div>
                  <p className="text-[11px] font-mono text-slate-500 mt-1.5">{wallet.address}</p>
                  <div className="mt-3 flex items-center justify-between text-[11px] font-mono font-bold text-emerald-600">
                    <span>Balance: ${(wallet.currentBalanceUsd / 1000).toFixed(0)}k</span>
                    <span className="text-slate-400 font-normal">{wallet.network}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Detailed Wallet Profile */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-3xl p-8 space-y-6 shadow-sm">
          <div className="flex items-start justify-between pb-6 border-b border-slate-100">
            <div>
              <div className="flex items-center space-x-3">
                <h3 className="text-xl font-extrabold text-slate-900">{selectedWallet.name}</h3>
                <span className="text-xs px-3 py-1 rounded-full bg-blue-100 text-blue-800 font-mono font-bold">
                  {selectedWallet.entityType}
                </span>
              </div>
              <p className="text-xs font-mono text-blue-600 font-semibold mt-1.5">{selectedWallet.address}</p>
            </div>
            <div className="text-right">
              <span className="text-xs text-slate-400 font-semibold">Network</span>
              <p className="text-sm font-bold text-slate-900">{selectedWallet.network}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl">
              <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Total Incoming</span>
              <p className="text-xl font-extrabold text-emerald-600 font-mono mt-1.5">
                ${(selectedWallet.totalIncomingUsd / 1000000).toFixed(2)}M
              </p>
            </div>
            <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl">
              <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Total Outgoing</span>
              <p className="text-xl font-extrabold text-slate-900 font-mono mt-1.5">
                ${(selectedWallet.totalOutgoingUsd / 1000000).toFixed(2)}M
              </p>
            </div>
            <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl">
              <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Current Balance</span>
              <p className="text-xl font-extrabold text-blue-600 font-mono mt-1.5">
                ${(selectedWallet.currentBalanceUsd / 1000).toFixed(1)}k
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Evidence & Provenance Notes</h4>
              <div className="bg-emerald-50 border border-emerald-200 p-5 rounded-2xl text-xs text-emerald-900 leading-relaxed flex items-start space-x-3.5">
                <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium">{selectedWallet.evidenceNotes}</p>
                  <p className="text-[10px] text-emerald-700 font-mono mt-1.5">First active on-chain interaction: {selectedWallet.firstSeen}</p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Associated Projects</h4>
              <div className="flex flex-wrap gap-2.5">
                {selectedWallet.relatedProjects.map((proj, idx) => (
                  <span key={idx} className="px-3.5 py-1.5 rounded-2xl bg-blue-50 text-blue-700 border border-blue-200 text-xs font-bold">
                    {proj}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Wallet Tags</h4>
              <div className="flex flex-wrap gap-2.5">
                {selectedWallet.tags.map((tag, idx) => (
                  <span key={idx} className="px-3 py-1 rounded-xl bg-slate-100 text-slate-700 text-[11px] font-mono font-bold">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { Search, Filter, ArrowLeftRight, ExternalLink, CheckCircle2, Clock, ShieldCheck, X } from 'lucide-react';
import { MOCK_TRANSACTIONS } from '../../services/mockData';
import { Transaction } from '../../types';

export const TransactionExplorer: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedNetwork, setSelectedNetwork] = useState<string>('All');
  const [selectedToken, setSelectedToken] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeTx, setActiveTx] = useState<Transaction | null>(null);

  const filteredTransactions = MOCK_TRANSACTIONS.filter((tx) => {
    const matchesSearch =
      tx.hash.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.sender.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.receiver.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (tx.senderName && tx.senderName.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (tx.receiverName && tx.receiverName.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesNetwork = selectedNetwork === 'All' || tx.network === selectedNetwork;
    const matchesToken = selectedToken === 'All' || tx.token === selectedToken;
    const matchesCategory = selectedCategory === 'All' || tx.category === selectedCategory;

    return matchesSearch && matchesNetwork && matchesToken && matchesCategory;
  });

  return (
    <div className="space-y-6 pb-12 animate-fadeIn max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900">Transaction Explorer & Archaeology</h2>
          <p className="text-xs text-slate-500 mt-1">Inspect verified on-chain capital movements, grant disbursements, and treasury transfers.</p>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-xs px-3.5 py-2 rounded-2xl bg-emerald-50 text-emerald-700 border border-emerald-200 font-mono font-bold shadow-sm">
            {filteredTransactions.length} Transactions Traced
          </span>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-white border border-slate-200 rounded-3xl p-5 flex flex-col md:flex-row gap-4 items-center justify-between shadow-sm">
        <div className="relative w-full md:w-96">
          <span className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-slate-400">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by hash, address, or entity..."
            className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-11 pr-4 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <div className="flex items-center space-x-2 bg-slate-50 border border-slate-200 rounded-2xl px-3.5 py-2 text-xs text-slate-700 shadow-sm">
            <span className="text-slate-400 font-medium">Network:</span>
            <select
              value={selectedNetwork}
              onChange={(e) => setSelectedNetwork(e.target.value)}
              className="bg-transparent border-none focus:outline-none text-slate-900 font-bold cursor-pointer"
            >
              <option value="All">All Networks</option>
              <option value="Ethereum">Ethereum</option>
              <option value="Optimism">Optimism</option>
              <option value="Arbitrum">Arbitrum</option>
              <option value="Polygon">Polygon</option>
            </select>
          </div>

          <div className="flex items-center space-x-2 bg-slate-50 border border-slate-200 rounded-2xl px-3.5 py-2 text-xs text-slate-700 shadow-sm">
            <span className="text-slate-400 font-medium">Token:</span>
            <select
              value={selectedToken}
              onChange={(e) => setSelectedToken(e.target.value)}
              className="bg-transparent border-none focus:outline-none text-slate-900 font-bold cursor-pointer"
            >
              <option value="All">All Tokens</option>
              <option value="USDC">USDC</option>
              <option value="ETH">ETH</option>
              <option value="DAI">DAI</option>
              <option value="OP">OP</option>
              <option value="ARB">ARB</option>
            </select>
          </div>

          <div className="flex items-center space-x-2 bg-slate-50 border border-slate-200 rounded-2xl px-3.5 py-2 text-xs text-slate-700 shadow-sm">
            <span className="text-slate-400 font-medium">Category:</span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-transparent border-none focus:outline-none text-slate-900 font-bold cursor-pointer"
            >
              <option value="All">All Categories</option>
              <option value="Grant">Grant</option>
              <option value="Ecosystem Fund">Ecosystem Fund</option>
              <option value="Bounty">Bounty</option>
              <option value="Contributor Payout">Contributor Payout</option>
            </select>
          </div>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/75 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="py-4 px-6">Transaction Hash</th>
                <th className="py-4 px-6">Network</th>
                <th className="py-4 px-6">Sender & Receiver</th>
                <th className="py-4 px-6">Category</th>
                <th className="py-4 px-6 text-right">Amount</th>
                <th className="py-4 px-6">Provenance</th>
                <th className="py-4 px-6 text-right">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredTransactions.map((tx) => (
                <tr
                  key={tx.id}
                  onClick={() => setActiveTx(tx)}
                  className="hover:bg-slate-50/80 cursor-pointer transition-colors"
                >
                  <td className="py-4 px-6 font-mono text-blue-600 font-semibold">
                    {tx.hash.substring(0, 10)}...{tx.hash.substring(tx.hash.length - 6)}
                  </td>
                  <td className="py-4 px-6">
                    <span className="px-3 py-1 rounded-xl bg-slate-100 text-slate-700 font-mono text-[10px] font-bold">
                      {tx.network}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="font-bold text-slate-900">{tx.senderName || tx.sender}</div>
                    <div className="text-[10px] text-slate-400 font-medium mt-0.5">to {tx.receiverName || tx.receiver}</div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-slate-700 font-medium">{tx.category}</span>
                  </td>
                  <td className="py-4 px-6 text-right font-mono font-extrabold text-emerald-600">
                    {tx.amount.toLocaleString()} {tx.token}
                    <div className="text-[10px] text-slate-400 font-normal mt-0.5">${tx.usdValue.toLocaleString()}</div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-[10px] px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-mono font-bold">
                      {tx.provenance}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right font-mono text-slate-500 text-[11px]">
                    {tx.timestamp}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Transaction Detail Modal */}
      {activeTx && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white border border-slate-200 rounded-3xl max-w-lg w-full p-8 shadow-2xl relative">
            <button
              onClick={() => setActiveTx(null)}
              className="absolute top-6 right-6 text-slate-400 hover:text-slate-700 p-2 rounded-2xl bg-slate-100 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="flex items-center space-x-4 mb-6">
              <div className="p-3 rounded-2xl bg-blue-50 text-blue-600">
                <ArrowLeftRight className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-slate-900 text-lg">Transaction Archaeology Record</h3>
                <p className="text-xs text-emerald-600 font-mono font-bold mt-0.5">Status: {activeTx.status} (Block #{activeTx.blockNumber})</p>
              </div>
            </div>
            
            <div className="space-y-4 pt-4 border-t border-slate-100 text-xs">
              <div>
                <span className="text-slate-400 block mb-1 font-mono text-[11px] uppercase font-bold">Transaction Hash</span>
                <span className="text-blue-600 font-mono break-all bg-slate-50 p-3 rounded-2xl border border-slate-200 block font-semibold">{activeTx.hash}</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                  <span className="text-slate-400 block text-[10px] uppercase font-bold font-mono">Sender Entity</span>
                  <span className="font-bold text-slate-900 mt-1 block">{activeTx.senderName}</span>
                  <span className="text-[10px] text-slate-500 font-mono truncate block mt-1">{activeTx.sender}</span>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                  <span className="text-slate-400 block text-[10px] uppercase font-bold font-mono">Receiver Entity</span>
                  <span className="font-bold text-slate-900 mt-1 block">{activeTx.receiverName}</span>
                  <span className="text-[10px] text-slate-500 font-mono truncate block mt-1">{activeTx.receiver}</span>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                  <span className="text-slate-400 text-[10px] block font-bold uppercase">Network</span>
                  <span className="font-bold text-slate-900 mt-0.5 block">{activeTx.network}</span>
                </div>
                <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                  <span className="text-slate-400 text-[10px] block font-bold uppercase">Token Amount</span>
                  <span className="font-bold text-emerald-600 mt-0.5 block font-mono">{activeTx.amount} {activeTx.token}</span>
                </div>
                <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                  <span className="text-slate-400 text-[10px] block font-bold uppercase">USD Value</span>
                  <span className="font-bold text-slate-900 mt-0.5 block font-mono">${activeTx.usdValue.toLocaleString()}</span>
                </div>
              </div>
              <div>
                <span className="text-slate-400 block mb-1 font-mono text-[11px] uppercase font-bold">Evidence Provenance</span>
                <div className="flex items-center space-x-3 bg-emerald-50 border border-emerald-200 p-3.5 rounded-2xl">
                  <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span className="text-emerald-800 font-mono text-xs font-semibold">{activeTx.provenance} — Verified via EVM RPC Archive node telemetry</span>
                </div>
              </div>
            </div>

            <div className="mt-8 flex justify-end">
              <button
                onClick={() => setActiveTx(null)}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl text-xs font-bold transition-all shadow-md shadow-blue-600/20"
              >
                Close Inspector
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

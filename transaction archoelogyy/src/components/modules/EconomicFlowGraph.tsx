import React, { useState } from 'react';
import { Network, ShieldCheck, ArrowRight, ExternalLink, Filter, Shield, Info, X } from 'lucide-react';
import { MOCK_ECONOMIC_EDGES } from '../../services/mockData';
import { EconomicEdge, ProvenanceType } from '../../types';

export const EconomicFlowGraph: React.FC = () => {
  const [selectedProvenance, setSelectedProvenance] = useState<string>('All');
  const [activeEdge, setActiveEdge] = useState<EconomicEdge | null>(null);

  const filteredEdges = MOCK_ECONOMIC_EDGES.filter((edge) =>
    selectedProvenance === 'All' || edge.provenance === selectedProvenance
  );

  return (
    <div className="space-y-6 pb-12 animate-fadeIn max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900">Economic Flow Graph & Provenance Mapping</h2>
          <p className="text-xs text-slate-500 mt-1">Trace capital routes from foundations to project treasuries, contributors, and software dependencies.</p>
        </div>
        <div className="flex items-center space-x-3 bg-white border border-slate-200 rounded-2xl px-4 py-2 text-xs shadow-sm">
          <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px]">Provenance Filter:</span>
          <select
            value={selectedProvenance}
            onChange={(e) => setSelectedProvenance(e.target.value)}
            className="bg-transparent border-none focus:outline-none text-slate-900 font-bold cursor-pointer font-mono"
          >
            <option value="All">All Provenance Types</option>
            <option value="ON-CHAIN VERIFIED">ON-CHAIN VERIFIED</option>
            <option value="SOURCE VERIFIED">SOURCE VERIFIED</option>
            <option value="INFERRED">INFERRED</option>
          </select>
        </div>
      </div>

      {/* Visual Flow Representation Banner */}
      <div className="bg-white border border-slate-200 rounded-3xl p-8 relative overflow-hidden shadow-sm">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
        <h3 className="text-base font-extrabold text-slate-900 mb-6 flex items-center space-x-2.5">
          <Network className="w-5 h-5 text-blue-600" />
          <span>Interactive Economic Flow Nodes & Edges</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl text-center space-y-2">
            <span className="text-[10px] uppercase font-bold font-mono text-slate-400 block">Source Foundations</span>
            <p className="text-base font-extrabold text-slate-900">Ethereum Foundation & L2s</p>
            <span className="text-xs text-blue-600 font-mono font-bold inline-block">$485M+ Disbursed</span>
          </div>
          <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl text-center space-y-2">
            <span className="text-[10px] uppercase font-bold font-mono text-slate-400 block">Intermediate Treasuries</span>
            <p className="text-base font-extrabold text-slate-900">Protocol Guild & Core Multisigs</p>
            <span className="text-xs text-indigo-600 font-mono font-bold inline-block">94 Connected Wallets</span>
          </div>
          <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl text-center space-y-2">
            <span className="text-[10px] uppercase font-bold font-mono text-slate-400 block">Target Packages</span>
            <p className="text-base font-extrabold text-slate-900">Ethers.js, Lodash, Tokio</p>
            <span className="text-xs text-emerald-600 font-mono font-bold inline-block">Direct & Transitive</span>
          </div>
        </div>
      </div>

      {/* Edges Table with Provenance */}
      <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
        <div className="p-5 border-b border-slate-200 bg-slate-50/75 flex items-center justify-between">
          <span className="text-xs font-extrabold text-slate-700 uppercase tracking-wider">Verified Relationship Edges</span>
          <span className="text-xs text-slate-500 font-mono font-bold">{filteredEdges.length} Edges Shown</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider bg-slate-50/50">
                <th className="py-4 px-6">Source Entity</th>
                <th className="py-4 px-6">Relationship Description</th>
                <th className="py-4 px-6">Target Entity</th>
                <th className="py-4 px-6 text-right">Capital Amount</th>
                <th className="py-4 px-6">Provenance Classification</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredEdges.map((edge) => (
                <tr
                  key={edge.id}
                  onClick={() => setActiveEdge(edge)}
                  className="hover:bg-slate-50/80 cursor-pointer transition-colors"
                >
                  <td className="py-4 px-6 font-bold text-slate-900">
                    {edge.sourceName}
                    <div className="text-[10px] font-mono text-slate-400 mt-0.5">{edge.sourceId}</div>
                  </td>
                  <td className="py-4 px-6 text-slate-700 font-medium">
                    <div className="flex items-center space-x-2">
                      <span>{edge.relationshipDescription}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    </div>
                  </td>
                  <td className="py-4 px-6 font-bold text-slate-900">
                    {edge.targetName}
                    <div className="text-[10px] font-mono text-slate-400 mt-0.5">{edge.targetId}</div>
                  </td>
                  <td className="py-4 px-6 text-right font-mono font-extrabold text-emerald-600">
                    {edge.amountUsd > 0 ? `$${edge.amountUsd.toLocaleString()}` : '—'}
                  </td>
                  <td className="py-4 px-6">
                    <span className={`text-[10px] px-3 py-1 rounded-full font-mono font-bold inline-block ${
                      edge.provenance === 'ON-CHAIN VERIFIED' ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' :
                      edge.provenance === 'SOURCE VERIFIED' ? 'bg-blue-100 text-blue-800 border border-blue-200' :
                      'bg-amber-100 text-amber-800 border border-amber-200'
                    }`}>
                      {edge.provenance}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edge Inspection Modal */}
      {activeEdge && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white border border-slate-200 rounded-3xl max-w-lg w-full p-8 shadow-2xl relative">
            <button
              onClick={() => setActiveEdge(null)}
              className="absolute top-6 right-6 text-slate-400 hover:text-slate-700 p-2 rounded-2xl bg-slate-100 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="flex items-center space-x-4 mb-6">
              <div className="p-3 rounded-2xl bg-blue-50 text-blue-600">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-slate-900 text-lg">Economic Edge Provenance Audit</h3>
                <p className="text-xs text-blue-600 font-mono font-semibold mt-0.5">Timestamp: {activeEdge.timestamp}</p>
              </div>
            </div>

            <div className="space-y-5 pt-4 border-t border-slate-100 text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                  <span className="text-slate-400 text-[10px] uppercase font-bold font-mono block">Source Node</span>
                  <span className="font-extrabold text-slate-900 mt-1 block">{activeEdge.sourceName}</span>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                  <span className="text-slate-400 text-[10px] uppercase font-bold font-mono block">Target Node</span>
                  <span className="font-extrabold text-slate-900 mt-1 block">{activeEdge.targetName}</span>
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <span className="text-slate-400 text-[10px] uppercase font-bold font-mono block mb-1.5">Relationship Description</span>
                <p className="text-slate-900 font-bold">{activeEdge.relationshipDescription}</p>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <span className="text-slate-400 text-[10px] uppercase font-bold font-mono block mb-1.5">Evidence Reference (Tx Hash / Source URL)</span>
                <span className="font-mono text-blue-600 break-all font-semibold">{activeEdge.evidenceRef}</span>
              </div>

              <div className="flex items-center justify-between pt-4">
                <span className={`text-[10px] px-3.5 py-1.5 rounded-full font-mono font-bold ${
                  activeEdge.provenance === 'ON-CHAIN VERIFIED' ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' :
                  'bg-blue-100 text-blue-800 border border-blue-200'
                }`}>
                  Classification: {activeEdge.provenance}
                </span>
                <button
                  onClick={() => setActiveEdge(null)}
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl text-xs font-bold transition-all shadow-md shadow-blue-600/20"
                >
                  Close Inspector
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

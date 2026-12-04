import React, { useState } from 'react';
import { Bot, Send, Sparkles, ShieldCheck, FileText, Download, Printer, Search, ArrowRight, RefreshCw, Layers } from 'lucide-react';
import { MOCK_SUMMARY_KPIS, MOCK_TRANSACTIONS, MOCK_PROJECTS, MOCK_WALLETS } from '../../services/mockData';
import { exportService } from '../../services/exportService';

export const GeminiInvestigator: React.FC = () => {
  const [investigationType, setInvestigationType] = useState<'Transaction' | 'Repository' | 'Wallet' | 'Ecosystem'>('Transaction');
  const [targetQuery, setTargetQuery] = useState('0x8f3c9e2a1b7d6f5c4e3b2a1f0e9d8c7b6a5f4e3d2c1b0a9f8e7d6c5b4a3f2e10');
  const [reportResult, setReportResult] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [followUpMsg, setFollowUpMsg] = useState('');
  const [chatHistory, setChatHistory] = useState<{ sender: 'user' | 'ai'; text: string }[]>([]);

  const handleRunInvestigation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetQuery.trim() || isAnalyzing) return;

    setIsAnalyzing(true);
    setReportResult('');
    try {
      const context = {
        kpis: MOCK_SUMMARY_KPIS,
        transactions: MOCK_TRANSACTIONS,
        projects: MOCK_PROJECTS,
        wallets: MOCK_WALLETS
      };

      const res = await fetch('/api/gemini-investigate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          investigationType,
          targetQuery,
          contextData: context
        })
      });
      const data = await res.json();
      setReportResult(data.result || 'Investigation complete.');
      setChatHistory([
        { sender: 'ai', text: `Investigation initialized for ${investigationType}: "${targetQuery}". Review the generated intelligence report below or ask follow-up questions.` }
      ]);
    } catch (err: any) {
      setReportResult('Error connecting to Gemini Investigator backend service.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleFollowUp = async () => {
    if (!followUpMsg.trim() || isAnalyzing) return;

    const userQ = followUpMsg;
    setFollowUpMsg('');
    const updatedChat = [...chatHistory, { sender: 'user' as const, text: userQ }];
    setChatHistory(updatedChat);
    setIsAnalyzing(true);

    try {
      const res = await fetch('/api/gemini-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `Follow-up on investigation (${investigationType}: ${targetQuery}): ${userQ}`,
          currentTab: 'ai-investigator',
          pageContext: { reportResult }
        })
      });
      const data = await res.json();
      setChatHistory([...updatedChat, { sender: 'ai', text: data.reply || 'No response.' }]);
    } catch (err) {
      setChatHistory([...updatedChat, { sender: 'ai', text: 'Error processing follow-up question.' }]);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleExportPdf = () => {
    if (!reportResult) return;
    exportService.exportReportDocument({
      id: 'gemini-inv-' + Date.now(),
      title: `Gemini Investigation: ${investigationType} Audit`,
      targetEntity: targetQuery,
      author: 'OSS Intelligence Research Desk',
      createdAt: new Date().toISOString().split('T')[0],
      summary: reportResult.substring(0, 300) + '...',
      findings: [reportResult],
      riskSummary: 'Evaluated via Gemini multi-modal telemetry and on-chain inspection.',
      status: 'Published'
    });
  };

  return (
    <div className="space-y-6 pb-12 animate-fadeIn max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 flex items-center space-x-2.5">
            <Sparkles className="w-6 h-6 text-blue-600" />
            <span>GEMINI INVESTIGATOR</span>
          </h2>
          <p className="text-xs text-slate-500 mt-1">Review funding activity, trace relationships, and prepare evidence-based research notes.</p>
        </div>
        {reportResult && (
          <button
            onClick={handleExportPdf}
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl text-xs font-bold transition-all shadow-lg shadow-blue-600/20 flex items-center space-x-2"
          >
            <Printer className="w-4 h-4" />
            <span>Download Investigation Report (PDF)</span>
          </button>
        )}
      </div>

      {/* Investigation Setup Form */}
      <form onSubmit={handleRunInvestigation} className="bg-white border border-slate-200 rounded-3xl p-6 space-y-5 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="text-xs text-slate-500 block font-bold mb-1.5">Investigation Type</label>
            <select
              value={investigationType}
              onChange={(e: any) => setInvestigationType(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-xs text-slate-900 font-bold focus:outline-none focus:border-blue-500"
            >
              <option value="Transaction">Transaction Hash / Archaeology</option>
              <option value="Repository">GitHub Repository Audit</option>
              <option value="Wallet">Wallet Intelligence & Fund Flow</option>
              <option value="Ecosystem">Ecosystem Dependency Risk</option>
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="text-xs text-slate-500 block font-bold mb-1.5">Target Identifier (Tx Hash, Wallet Address, or Repo URL)</label>
            <div className="flex gap-3">
              <input
                type="text"
                value={targetQuery}
                onChange={(e) => setTargetQuery(e.target.value)}
                placeholder="Enter transaction hash, wallet address, or repository..."
                className="flex-1 bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-xs text-slate-900 font-mono font-semibold focus:outline-none focus:border-blue-500"
              />
              <button
                type="submit"
                disabled={isAnalyzing}
                className="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl text-xs font-bold transition-all shadow-lg shadow-blue-600/20 flex items-center justify-center space-x-2 shrink-0 disabled:opacity-50"
              >
                {isAnalyzing ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Investigating...</span>
                  </>
                ) : (
                  <>
                    <Search className="w-4 h-4" />
                    <span>RUN INVESTIGATION</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </form>

      {/* Investigation Results & Report */}
      {reportResult && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white border border-slate-200 rounded-3xl p-8 space-y-6 shadow-sm">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 rounded-2xl bg-blue-50 text-blue-600">
                  FileText
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900">Intelligence Investigation Report</h3>
                  <p className="text-xs text-blue-600 font-mono font-bold">Target: {targetQuery.substring(0, 24)}...</p>
                </div>
              </div>
              <span className="text-xs px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-800 font-mono font-bold">Verified Audit</span>
            </div>

            <div className="prose prose-slate max-w-none text-xs leading-relaxed text-slate-700 whitespace-pre-wrap bg-slate-50 p-6 rounded-2xl border border-slate-200 font-medium">
              {reportResult}
            </div>
          </div>

          {/* Follow-up Chat Sidebar */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 flex flex-col justify-between shadow-sm h-[600px]">
            <div>
              <h3 className="text-sm font-extrabold text-slate-900 mb-2">Interactive Follow-Up</h3>
              <p className="text-xs text-slate-500 mb-4">Ask follow-up questions about the current investigation.</p>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 pr-1 my-2">
              {chatHistory.map((m, idx) => (
                <div key={idx} className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}>
                  <div className={`max-w-xs rounded-2xl p-3.5 text-xs font-medium shadow-sm ${
                    m.sender === 'user' ? 'bg-blue-600 text-white rounded-br-none' : 'bg-slate-50 border border-slate-200 text-slate-800 rounded-bl-none'
                  }`}>
                    {m.text}
                  </div>
                </div>
              ))}
              {isAnalyzing && (
                <div className="bg-slate-50 border border-slate-200 text-slate-500 rounded-2xl p-3 text-xs italic">
                  Preparing analysis...
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center space-x-2">
              <input
                type="text"
                value={followUpMsg}
                onChange={(e) => setFollowUpMsg(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleFollowUp()}
                placeholder="Ask follow-up question..."
                className="flex-1 bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500"
              />
              <button
                onClick={handleFollowUp}
                disabled={isAnalyzing}
                className="p-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl shadow-md transition-all disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

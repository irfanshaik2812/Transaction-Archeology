import React, { useState } from 'react';
import { FileText, Download, CheckCircle2, ShieldCheck, ExternalLink, FileSpreadsheet, Printer } from 'lucide-react';
import { MOCK_REPORTS } from '../../services/mockData';
import { InvestigationReport } from '../../types';
import { exportService } from '../../services/exportService';

export const InvestigationReports: React.FC = () => {
  const [selectedReport, setSelectedReport] = useState<InvestigationReport>(MOCK_REPORTS[0]);

  return (
    <div className="space-y-6 pb-12 animate-fadeIn max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900">Professional Investigation Reports & Data Export</h2>
          <p className="text-xs text-slate-500 mt-1">Generate, export, and download audit reports, telemetry CSVs, and formatted PDF documents.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => exportService.exportKpisCsv()}
            className="px-4 py-2.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-2xl text-xs font-bold transition-all shadow-sm flex items-center space-x-2"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
            <span>Export KPIs CSV</span>
          </button>
          <button
            onClick={() => exportService.exportTransactionsCsv()}
            className="px-4 py-2.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-2xl text-xs font-bold transition-all shadow-sm flex items-center space-x-2"
          >
            <FileSpreadsheet className="w-4 h-4 text-blue-600" />
            <span>Export Transactions CSV</span>
          </button>
          <button
            onClick={() => exportService.exportReportDocument(selectedReport)}
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl text-xs font-bold transition-all shadow-lg shadow-blue-600/20 flex items-center space-x-2"
          >
            <Printer className="w-4 h-4" />
            <span>Download / Print Report (PDF)</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Reports List */}
        <div className="bg-white border border-slate-200 rounded-3xl p-5 space-y-3 shadow-sm">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 px-2">Published Audits</h3>
          {MOCK_REPORTS.map((rep) => {
            const isSelected = selectedReport.id === rep.id;
            return (
              <div
                key={rep.id}
                onClick={() => setSelectedReport(rep)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                  isSelected
                    ? 'bg-blue-50 border-blue-300 text-slate-900 shadow-sm'
                    : 'bg-slate-50/50 border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-slate-900 truncate">{rep.title}</span>
                  <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-mono font-bold shrink-0">
                    {rep.status}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 mt-1.5 truncate font-medium">{rep.targetEntity}</p>
                <span className="text-[10px] text-slate-400 font-mono mt-2 inline-block font-semibold">Author: {rep.author}</span>
              </div>
            );
          })}
        </div>

        {/* Report Preview */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-3xl p-8 space-y-6 shadow-sm">
          <div className="flex items-start justify-between pb-6 border-b border-slate-100">
            <div>
              <div className="flex items-center space-x-3">
                <span className="text-xs px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-mono font-bold">
                  {selectedReport.status}
                </span>
                <span className="text-xs text-slate-400 font-mono font-semibold">Date: {selectedReport.createdAt}</span>
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900 mt-3">{selectedReport.title}</h3>
              <p className="text-xs text-blue-600 font-mono font-bold mt-1">Target Entity: {selectedReport.targetEntity}</p>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Investigation Summary</h4>
              <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-5 rounded-2xl border border-slate-200 font-medium">
                {selectedReport.summary}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Key Findings & Telemetry</h4>
              <ul className="space-y-3">
                {selectedReport.findings.map((f, idx) => (
                  <li key={idx} className="flex items-start space-x-3 bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs text-slate-800 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Risk Summary</h4>
              <div className="bg-amber-50 border border-amber-200 p-5 rounded-2xl text-xs text-amber-900 flex items-start space-x-3.5">
                <ShieldCheck className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <p className="font-semibold">{selectedReport.riskSummary}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

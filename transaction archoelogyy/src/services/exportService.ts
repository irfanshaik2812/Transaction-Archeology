import { Transaction, InvestigationReport } from '../types';
import { MOCK_SUMMARY_KPIS, MOCK_TRANSACTIONS } from './mockData';

export const exportService = {
  downloadCsv(filename: string, rows: object[]) {
    if (!rows || !rows.length) {
      return;
    }
    const separator = ',';
    const keys = Object.keys(rows[0]);
    const csvContent =
      [
        keys.join(separator),
        ...rows.map(row =>
          keys
            .map(k => {
              let cell = (row as any)[k] === null || (row as any)[k] === undefined ? '' : (row as any)[k];
              cell = cell instanceof Date ? cell.toISOString() : cerealToString(cell);
              cell = cell.replace(/"/g, '""');
              if (cell.search(/("|,|\n)/g) >= 0) {
                cell = `"${cell}"`;
              }
              return cell;
            })
            .join(separator)
        )
      ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  },

  exportTransactionsCsv(transactions: Transaction[] = MOCK_TRANSACTIONS) {
    const formatted = transactions.map(tx => ({
      ID: tx.id,
      Hash: tx.hash,
      Network: tx.network,
      Sender: tx.senderName || tx.sender,
      Receiver: tx.receiverName || tx.receiver,
      Amount: tx.amount,
      Token: tx.token,
      UsdValue: tx.usdValue,
      Timestamp: tx.timestamp,
      Status: tx.status,
      Provenance: tx.provenance,
      Category: tx.category,
    }));
    this.downloadCsv(`oss_intelligence_transactions_${Date.now()}.csv`, formatted);
  },

  exportKpisCsv() {
    const kpiData = [
      { Metric: 'Total Funding Traced (USD)', Value: MOCK_SUMMARY_KPIS.totalFundingTracedUsd },
      { Metric: 'Wallets Analyzed', Value: MOCK_SUMMARY_KPIS.walletsAnalyzed },
      { Metric: 'Projects Tracked', Value: MOCK_SUMMARY_KPIS.projectsTracked },
      { Metric: 'Transactions Analyzed', Value: MOCK_SUMMARY_KPIS.transactionsAnalyzed },
      { Metric: 'Critical Dependencies', Value: MOCK_SUMMARY_KPIS.criticalDependencies },
      { Metric: 'Potentially Underfunded Projects', Value: MOCK_SUMMARY_KPIS.underfundedProjectsCount },
    ];
    this.downloadCsv(`oss_intelligence_kpis_${Date.now()}.csv`, kpiData);
  },

  exportReportDocument(report: InvestigationReport) {
    const reportHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>${report.title} - OSS Intelligence Audit</title>
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #1e293b; max-width: 800px; margin: 40px auto; padding: 20px; }
            h1 { font-size: 24px; color: #0f172a; border-bottom: 2px solid #e2e8f0; padding-bottom: 12px; }
            .meta { background: #f8fafc; padding: 12px 16px; border-radius: 8px; margin-bottom: 20px; font-size: 13px; color: #475569; }
            .section { margin-bottom: 24px; }
            h3 { font-size: 16px; color: #334155; margin-bottom: 8px; }
            ul { padding-left: 20px; }
            li { margin-bottom: 6px; font-size: 14px; }
            .risk { background: #fef2f2; border: 1px solid #fecaca; color: #991b1b; padding: 12px; border-radius: 8px; font-weight: 500; }
          </style>
        </head>
        <body>
          <h1>${report.title}</h1>
          <div class="meta">
            <strong>Target Entity:</strong> ${report.targetEntity}<br/>
            <strong>Author:</strong> ${report.author}<br/>
            <strong>Date:</strong> ${report.createdAt}<br/>
            <strong>Status:</strong> ${report.status}
          </div>
          <div class="section">
            <h3>Investigation Summary</h3>
            <p>${report.summary}</p>
          </div>
          <div class="section">
            <h3>Key Findings & Telemetry</h3>
            <ul>
              ${report.findings.map(f => `<li>${f}</li>`).join('')}
            </ul>
          </div>
          <div class="section">
            <h3>Risk Assessment</h3>
            <div class="risk">${report.riskSummary}</div>
          </div>
          <script>
            window.onload = function() { window.print(); }
          </script>
        </body>
      </html>
    `;
    const blob = new Blob([reportHtml], { type: 'text/html;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const win = window.open(url, '_blank');
    if (win) {
      win.focus();
    }
  }
};

function cerealToString(val: any): string {
  if (typeof val === 'object') {
    return JSON.stringify(val);
  }
  return String(val);
}

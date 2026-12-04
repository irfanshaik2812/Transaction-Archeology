import React, { useState } from 'react';
import { NavigationTab } from './types';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { FloatingAssistant } from './components/FloatingAssistant';
import { OverviewDashboard } from './components/modules/OverviewDashboard';
import { TransactionExplorer } from './components/modules/TransactionExplorer';
import { WalletIntelligence } from './components/modules/WalletIntelligence';
import { ProjectScanner } from './components/modules/ProjectScanner';
import { DependencyIntelligence } from './components/modules/DependencyIntelligence';
import { EconomicFlowGraph } from './components/modules/EconomicFlowGraph';
import { FundingGapAnalyzer } from './components/modules/FundingGapAnalyzer';
import { MaintenanceRiskAnalyzer } from './components/modules/MaintenanceRiskAnalyzer';
import { FundingSimulator } from './components/modules/FundingSimulator';
import { GeminiInvestigator } from './components/modules/GeminiInvestigator';
import { InvestigationReports } from './components/modules/InvestigationReports';
import { SettingsView } from './components/modules/SettingsView';

export default function App() {
  const [currentTab, setCurrentTab] = useState<NavigationTab>('overview');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleGlobalSearch = (query: string) => {
    const q = query.toLowerCase();
    if (q.includes('tx') || q.includes('0x8') || q.includes('0x1')) {
      setCurrentTab('transactions');
    } else if (q.includes('wallet') || q.includes('0xd8')) {
      setCurrentTab('wallets');
    } else if (q.includes('lodash') || q.includes('ethers') || q.includes('tokio')) {
      setCurrentTab('dependencies');
    } else {
      setCurrentTab('projects');
    }
  };

  const renderModule = () => {
    switch (currentTab) {
      case 'overview':
        return <OverviewDashboard onNavigate={setCurrentTab} />;
      case 'transactions':
        return <TransactionExplorer />;
      case 'wallets':
        return <WalletIntelligence />;
      case 'projects':
        return <ProjectScanner />;
      case 'dependencies':
        return <DependencyIntelligence />;
      case 'economic-flow':
        return <EconomicFlowGraph />;
      case 'funding-gap':
        return <FundingGapAnalyzer />;
      case 'maintenance-risk':
        return <MaintenanceRiskAnalyzer />;
      case 'simulator':
        return <FundingSimulator />;
      case 'ai-investigator':
        return <GeminiInvestigator />;
      case 'reports':
        return <InvestigationReports />;
      case 'settings':
        return <SettingsView />;
      default:
        return <OverviewDashboard onNavigate={setCurrentTab} />;
    }
  };

  return (
    <div className="flex h-screen bg-[#f5f7fa] text-slate-900 overflow-hidden font-sans relative">
      <Sidebar
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header
          currentTab={currentTab}
          onSelectTab={setCurrentTab}
          onGlobalSearch={handleGlobalSearch}
        />
        <main className="flex-1 overflow-y-auto p-5 lg:p-6 scrollbar-thin scrollbar-thumb-slate-200">
          {renderModule()}
        </main>
      </div>
      <FloatingAssistant currentTab={currentTab} onNavigate={setCurrentTab} />
    </div>
  );
}

export type NavigationTab = 
  | 'overview'
  | 'transactions'
  | 'wallets'
  | 'projects'
  | 'dependencies'
  | 'economic-flow'
  | 'funding-gap'
  | 'maintenance-risk'
  | 'simulator'
  | 'ai-investigator'
  | 'reports'
  | 'settings';

export type ProvenanceType = 'ON-CHAIN VERIFIED' | 'SOURCE VERIFIED' | 'INFERRED';

export interface Transaction {
  id: string;
  hash: string;
  network: 'Ethereum' | 'Optimism' | 'Arbitrum' | 'Polygon' | 'Base';
  sender: string;
  senderName?: string;
  receiver: string;
  receiverName?: string;
  amount: number;
  token: 'USDC' | 'ETH' | 'DAI' | 'OP' | 'ARB';
  usdValue: number;
  timestamp: string;
  status: 'Confirmed' | 'Pending' | 'Failed';
  blockNumber: number;
  provenance: ProvenanceType;
  category: 'Grant' | 'Treasury Transfer' | 'Bounty' | 'Ecosystem Fund' | 'Contributor Payout';
}

export interface WalletProfile {
  address: string;
  name: string;
  entityType: 'Foundation' | 'Project Treasury' | 'Contributor' | 'DAO Multisig' | 'VC / Fund';
  network: string;
  totalIncomingUsd: number;
  totalOutgoingUsd: number;
  currentBalanceUsd: number;
  txCount: number;
  connectedWalletsCount: number;
  relatedProjects: string[];
  evidenceNotes: string;
  firstSeen: string;
  tags: string[];
}

export interface ProjectData {
  id: string;
  name: string;
  owner: string;
  repoUrl: string;
  description: string;
  stars: number;
  forks: number;
  contributorsCount: number;
  commitsLastMonth: number;
  openIssues: number;
  pullRequestsOpen: number;
  releasesCount: number;
  healthScore: number; // 0-100
  fundingReceivedUsd: number;
  riskCategory: 'Low' | 'Moderate' | 'High' | 'Critical';
  primaryLanguage: string;
  dependenciesCount: number;
  dependentCount: number;
}

export interface DependencyNode {
  id: string;
  name: string;
  version: string;
  ecosystem: 'npm' | 'crates.io' | 'PyPI' | 'Go' | 'Maven';
  isRoot: boolean;
  maintainersCount: number;
  dependentRepositories: number;
  fundingEvidenceUsd: number;
  riskScore: number; // 0-100
  riskCategory: 'Low' | 'Moderate' | 'High' | 'Critical';
  lastPublishDate: string;
  description: string;
}

export interface EconomicEdge {
  id: string;
  sourceId: string;
  sourceName: string;
  targetId: string;
  targetName: string;
  amountUsd: number;
  provenance: ProvenanceType;
  relationshipDescription: string;
  evidenceRef: string; // Tx hash or URL
  timestamp: string;
}

export interface FundingGapRecord {
  projectId: string;
  projectName: string;
  dependencyImportanceScore: number; // 0-100
  activeMaintainerCount: number;
  fundingEvidence: string;
  maintenanceIndicators: string;
  riskClassification: 'Low' | 'Moderate' | 'High' | 'Critical';
  estimatedAnnualNeedUsd: number;
}

export interface RiskAnalysisItem {
  id: string;
  projectName: string;
  dependencyCentrality: number; // 0-100
  maintainerConcentration: number; // 0-100
  commitActivityScore: number; // 0-100
  releaseFrequencyScore: number; // 0-100
  issueResolutionScore: number; // 0-100
  fundingEvidenceScore: number; // 0-100
  overallRiskScore: number; // 0-100
  riskCategory: 'Low' | 'Moderate' | 'High' | 'Critical';
  explanation: string;
}

export interface SimulationScenario {
  id: string;
  targetName: string;
  initialFundingUsd: number;
  simulatedFundingUsd: number;
  maintainerHiresAdded: number;
  initialRiskScore: number;
  simulatedRiskScore: number;
  riskReductionPercentage: number;
  strategy: 'equal' | 'critical' | 'shortage' | 'activity';
  notes: string;
}

export interface InvestigationReport {
  id: string;
  title: string;
  targetEntity: string;
  author: string;
  createdAt: string;
  summary: string;
  findings: string[];
  riskSummary: string;
  status: 'Draft' | 'Published' | 'Archived';
}

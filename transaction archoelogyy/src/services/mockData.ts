import {
  Transaction,
  WalletProfile,
  ProjectData,
  DependencyNode,
  EconomicEdge,
  FundingGapRecord,
  RiskAnalysisItem,
  InvestigationReport
} from '../types';

export const MOCK_SUMMARY_KPIS = {
  totalFundingTracedUsd: 148520000,
  walletsAnalyzed: 1420,
  projectsTracked: 328,
  transactionsAnalyzed: 18450,
  criticalDependencies: 42,
  underfundedProjectsCount: 18,
};

export const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx-1',
    hash: '0x8f3c9e2a1b7d6f5c4e3b2a1f0e9d8c7b6a5f4e3d2c1b0a9f8e7d6c5b4a3f2e10',
    network: 'Ethereum',
    sender: '0xd8d8...621b',
    senderName: 'Ethereum Foundation Treasury',
    receiver: '0x49f2...81a0',
    receiverName: 'Protocol Guild Multisig',
    amount: 1250000,
    token: 'USDC',
    usdValue: 1250000,
    timestamp: '2026-11-28 14:22:10',
    status: 'Confirmed',
    blockNumber: 21450210,
    provenance: 'ON-CHAIN VERIFIED',
    category: 'Grant'
  },
  {
    id: 'tx-2',
    hash: '0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b',
    network: 'Optimism',
    sender: '0x4200...0042',
    senderName: 'Optimism RetroPGF Foundation',
    receiver: '0x7b21...39cf',
    receiverName: 'Wagmi Core Treasury',
    amount: 450000,
    token: 'OP',
    usdValue: 780000,
    timestamp: '2026-11-25 09:15:40',
    status: 'Confirmed',
    blockNumber: 128940122,
    provenance: 'ON-CHAIN VERIFIED',
    category: 'Ecosystem Fund'
  },
  {
    id: 'tx-3',
    hash: '0x7e6d5c4b3a2f1e0d9c8b7a6f5e4d3c2b1a0f9e8d7c6b5a4f3e2d1c0b9a8f7e6d',
    network: 'Arbitrum',
    sender: '0x912c...5310',
    senderName: 'Arbitrum DAO Treasury',
    receiver: '0x33f1...e982',
    receiverName: 'Ethers.js Core Devs',
    amount: 300000,
    token: 'ARB',
    usdValue: 240000,
    timestamp: '2026-11-20 18:40:05',
    status: 'Confirmed',
    blockNumber: 284102910,
    provenance: 'ON-CHAIN VERIFIED',
    category: 'Grant'
  },
  {
    id: 'tx-4',
    hash: '0x5f4e3d2c1b0a9f8e7d6c5b4a3f2e1d0c9b8a7f6e5d4c3b2a1f0e9d8c7b6a5f4e',
    network: 'Ethereum',
    sender: '0xde0b...2a52',
    senderName: 'Gitcoin Grants Round 22',
    receiver: '0x1122...3344',
    receiverName: 'Lodash & Core Utilities',
    amount: 85000,
    token: 'DAI',
    usdValue: 85000,
    timestamp: '2026-11-15 11:04:33',
    status: 'Confirmed',
    blockNumber: 21398412,
    provenance: 'ON-CHAIN VERIFIED',
    category: 'Bounty'
  },
  {
    id: 'tx-5',
    hash: '0x3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b',
    network: 'Polygon',
    sender: '0x0000...dead',
    senderName: 'Polygon Ecosystem Fund',
    receiver: '0x8899...1122',
    receiverName: 'Tokio Rust Async Maintainers',
    amount: 150000,
    token: 'USDC',
    usdValue: 150000,
    timestamp: '2026-11-10 16:50:12',
    status: 'Confirmed',
    blockNumber: 67123901,
    provenance: 'ON-CHAIN VERIFIED',
    category: 'Contributor Payout'
  }
];

export const MOCK_WALLETS: WalletProfile[] = [
  {
    address: '0xd8dA...621b',
    name: 'Ethereum Foundation Treasury',
    entityType: 'Foundation',
    network: 'Ethereum',
    totalIncomingUsd: 485000000,
    totalOutgoingUsd: 390000000,
    currentBalanceUsd: 95000000,
    txCount: 4210,
    connectedWalletsCount: 185,
    relatedProjects: ['Protocol Guild', 'Ethers.js', 'Solidity', 'geth'],
    evidenceNotes: 'Publicly attested multisig and grant disbursement addresses.',
    firstSeen: '2015-07-30',
    tags: ['Verified Foundation', 'Core Grants', 'Multisig']
  },
  {
    address: '0x49f2...81a0',
    name: 'Protocol Guild Multisig',
    entityType: 'DAO Multisig',
    network: 'Ethereum',
    totalIncomingUsd: 78000000,
    totalOutgoingUsd: 74500000,
    currentBalanceUsd: 3500000,
    txCount: 612,
    connectedWalletsCount: 94,
    relatedProjects: ['Core Protocol', 'Client Devs'],
    evidenceNotes: 'Collective weighting mechanism for Ethereum core contributors.',
    firstSeen: '2021-12-01',
    tags: ['Core Contributors', 'Weighted Distribution']
  },
  {
    address: '0x4200...0042',
    name: 'Optimism RetroPGF Foundation',
    entityType: 'Foundation',
    network: 'Optimism',
    totalIncomingUsd: 120000000,
    totalOutgoingUsd: 112000000,
    currentBalanceUsd: 8000000,
    txCount: 1420,
    connectedWalletsCount: 520,
    relatedProjects: ['Wagmi', 'Foundry', 'Hardhat', 'OpenZeppelin'],
    evidenceNotes: 'Retroactive Public Goods Funding rounds.',
    firstSeen: '2021-10-15',
    tags: ['RetroPGF', 'Public Goods', 'Layer 2']
  },
  {
    address: '0x33f1...e982',
    name: 'Ethers.js Core Devs',
    entityType: 'Project Treasury',
    network: 'Arbitrum',
    totalIncomingUsd: 2100000,
    totalOutgoingUsd: 1950000,
    currentBalanceUsd: 150000,
    txCount: 184,
    connectedWalletsCount: 32,
    relatedProjects: ['Ethers.js'],
    evidenceNotes: 'Richard Moore & core maintainer operational funds.',
    firstSeen: '2019-04-12',
    tags: ['Library Maintainer', 'TypeScript / JS']
  },
  {
    address: '0x1122...3344',
    name: 'Lodash & Core Utilities',
    entityType: 'Contributor',
    network: 'Ethereum',
    totalIncomingUsd: 340000,
    totalOutgoingUsd: 335000,
    currentBalanceUsd: 5000,
    txCount: 89,
    connectedWalletsCount: 14,
    relatedProjects: ['lodash'],
    evidenceNotes: 'Open Collective connected payout wallet for utility maintainers.',
    firstSeen: '2018-09-01',
    tags: ['Underfunded Risk', 'High Centrality']
  }
];

export const MOCK_PROJECTS: ProjectData[] = [
  {
    id: 'proj-1',
    name: 'ethers.js',
    owner: 'ethers-io',
    repoUrl: 'https://github.com/ethers-io/ethers.js',
    description: 'Complete and compact Ethereum wallet implementation and utilities in JavaScript and TypeScript.',
    stars: 8400,
    forks: 1820,
    contributorsCount: 142,
    commitsLastMonth: 28,
    openIssues: 94,
    pullRequestsOpen: 18,
    releasesCount: 130,
    healthScore: 88,
    fundingReceivedUsd: 2400000,
    riskCategory: 'Low',
    primaryLanguage: 'TypeScript',
    dependenciesCount: 12,
    dependentCount: 41200
  },
  {
    id: 'proj-2',
    name: 'lodash',
    owner: 'lodash',
    repoUrl: 'https://github.com/lodash/lodash',
    description: 'A modern JavaScript utility library delivering modularity, performance, & extras.',
    stars: 59200,
    forks: 8100,
    contributorsCount: 310,
    commitsLastMonth: 2,
    openIssues: 450,
    pullRequestsOpen: 82,
    releasesCount: 38,
    healthScore: 42,
    fundingReceivedUsd: 120000,
    riskCategory: 'High',
    primaryLanguage: 'JavaScript',
    dependenciesCount: 0,
    dependentCount: 1850000
  },
  {
    id: 'proj-3',
    name: 'tokio',
    owner: 'tokio-rs',
    repoUrl: 'https://github.com/tokio-rs/tokio',
    description: 'A asynchronous runtime for the Rust programming language.',
    stars: 26500,
    forks: 2400,
    contributorsCount: 780,
    commitsLastMonth: 94,
    openIssues: 120,
    pullRequestsOpen: 45,
    releasesCount: 210,
    healthScore: 96,
    fundingReceivedUsd: 3800000,
    riskCategory: 'Low',
    primaryLanguage: 'Rust',
    dependenciesCount: 8,
    dependentCount: 145000
  },
  {
    id: 'proj-4',
    name: 'left-pad',
    owner: 'zerowidth',
    repoUrl: 'https://github.com/zerowidth/left-pad',
    description: 'String left pad utility in JavaScript.',
    stars: 1700,
    forks: 410,
    contributorsCount: 4,
    commitsLastMonth: 0,
    openIssues: 12,
    pullRequestsOpen: 2,
    releasesCount: 5,
    healthScore: 18,
    fundingReceivedUsd: 0,
    riskCategory: 'Critical',
    primaryLanguage: 'JavaScript',
    dependenciesCount: 0,
    dependentCount: 23000
  },
  {
    id: 'proj-5',
    name: 'wagmi',
    owner: 'wevm',
    repoUrl: 'https://github.com/wevm/wagmi',
    description: 'React Hooks for Ethereum development.',
    stars: 8900,
    forks: 1450,
    contributorsCount: 210,
    commitsLastMonth: 64,
    openIssues: 38,
    pullRequestsOpen: 12,
    releasesCount: 180,
    healthScore: 92,
    fundingReceivedUsd: 1750000,
    riskCategory: 'Low',
    primaryLanguage: 'TypeScript',
    dependenciesCount: 18,
    dependentCount: 9400
  }
];

export const MOCK_DEPENDENCIES: DependencyNode[] = [
  {
    id: 'dep-1',
    name: 'lodash',
    version: '4.17.21',
    ecosystem: 'npm',
    isRoot: false,
    maintainersCount: 2,
    dependentRepositories: 1850000,
    fundingEvidenceUsd: 120000,
    riskScore: 78,
    riskCategory: 'High',
    lastPublishDate: '2021-02-20',
    description: 'Utility library with exceptionally high downstream reliance and low active maintainer count.'
  },
  {
    id: 'dep-2',
    name: 'ethers',
    version: '6.13.5',
    ecosystem: 'npm',
    isRoot: true,
    maintainersCount: 6,
    dependentRepositories: 41200,
    fundingEvidenceUsd: 2400000,
    riskScore: 18,
    riskCategory: 'Low',
    lastPublishDate: '2026-11-10',
    description: 'Ethereum Web3 library backed by Protocol Guild and major grant programs.'
  },
  {
    id: 'dep-3',
    name: 'tokio',
    version: '1.41.1',
    ecosystem: 'crates.io',
    isRoot: true,
    maintainersCount: 24,
    dependentRepositories: 145000,
    fundingEvidenceUsd: 3800000,
    riskScore: 12,
    riskCategory: 'Low',
    lastPublishDate: '2026-11-28',
    description: 'Core asynchronous runtime for Rust blockchain and systems software.'
  },
  {
    id: 'dep-4',
    name: 'left-pad',
    version: '1.3.0',
    ecosystem: 'npm',
    isRoot: false,
    maintainersCount: 1,
    dependentRepositories: 23000,
    fundingEvidenceUsd: 0,
    riskScore: 92,
    riskCategory: 'Critical',
    lastPublishDate: '2018-04-10',
    description: 'Legacy micro-utility with single point of failure and zero funding.'
  },
  {
    id: 'dep-5',
    name: 'openssl-sys',
    version: '0.9.104',
    ecosystem: 'crates.io',
    isRoot: false,
    maintainersCount: 5,
    dependentRepositories: 89000,
    fundingEvidenceUsd: 45000,
    riskScore: 64,
    riskCategory: 'Moderate',
    lastPublishDate: '2026-10-05',
    description: 'FFI bindings to OpenSSL for Rust crates. Critical cryptographic dependency.'
  }
];

export const MOCK_ECONOMIC_EDGES: EconomicEdge[] = [
  {
    id: 'edge-1',
    sourceId: '0xd8dA...621b',
    sourceName: 'Ethereum Foundation',
    targetId: '0x49f2...81a0',
    targetName: 'Protocol Guild Multisig',
    amountUsd: 25000000,
    provenance: 'ON-CHAIN VERIFIED',
    relationshipDescription: 'Annual core protocol contributor allocation',
    evidenceRef: '0x8f3c...e2a1 (Tx Hash)',
    timestamp: '2026-01-15'
  },
  {
    id: 'edge-2',
    sourceId: '0x4200...0042',
    sourceName: 'Optimism RetroPGF',
    targetId: 'proj-1',
    targetName: 'ethers.js',
    amountUsd: 450000,
    provenance: 'ON-CHAIN VERIFIED',
    relationshipDescription: 'Retroactive public goods funding grant',
    evidenceRef: '0x1a2b...1a2b (Tx Hash)',
    timestamp: '2026-09-10'
  },
  {
    id: 'edge-3',
    sourceId: 'proj-1',
    sourceName: 'ethers.js',
    targetId: 'dep-2',
    targetName: 'ethers (npm)',
    amountUsd: 0,
    provenance: 'SOURCE VERIFIED',
    relationshipDescription: 'Codebase repository and package registry publication',
    evidenceRef: 'https://github.com/ethers-io/ethers.js',
    timestamp: '2026-11-10'
  },
  {
    id: 'edge-4',
    sourceId: '0xde0b...2a52',
    sourceName: 'Gitcoin Grants',
    targetId: 'proj-2',
    targetName: 'lodash',
    amountUsd: 85000,
    provenance: 'ON-CHAIN VERIFIED',
    relationshipDescription: 'Community matched crowdfunding grant',
    evidenceRef: '0x5f4e...5f4e (Tx Hash)',
    timestamp: '2026-11-15'
  },
  {
    id: 'edge-5',
    sourceId: 'proj-2',
    sourceName: 'lodash',
    targetId: 'dep-1',
    targetName: 'lodash (npm)',
    amountUsd: 0,
    provenance: 'SOURCE VERIFIED',
    relationshipDescription: 'Direct npm package build artifact',
    evidenceRef: 'https://www.npmjs.com/package/lodash',
    timestamp: '2021-02-20'
  }
];

export const MOCK_FUNDING_GAPS: FundingGapRecord[] = [
  {
    projectId: 'proj-4',
    projectName: 'left-pad',
    dependencyImportanceScore: 74,
    activeMaintainerCount: 1,
    fundingEvidence: 'None documented',
    maintenanceIndicators: 'No commits in 3 years, 12 unresolved security issues',
    riskClassification: 'Critical',
    estimatedAnnualNeedUsd: 45000
  },
  {
    projectId: 'proj-2',
    projectName: 'lodash',
    dependencyImportanceScore: 98,
    activeMaintainerCount: 2,
    fundingEvidence: '$120k cumulative (Crowdfunding)',
    maintenanceIndicators: 'Infrequent releases, 450+ open issues, high downstream exposure',
    riskClassification: 'High',
    estimatedAnnualNeedUsd: 250000
  },
  {
    projectId: 'proj-6',
    projectName: 'axios',
    dependencyImportanceScore: 88,
    activeMaintainerCount: 3,
    fundingEvidence: 'Open Collective ($35k/yr)',
    maintenanceIndicators: 'Steady PR backlog, moderate security responsiveness',
    riskClassification: 'Moderate',
    estimatedAnnualNeedUsd: 120000
  },
  {
    projectId: 'proj-7',
    projectName: 'debug',
    dependencyImportanceScore: 82,
    activeMaintainerCount: 1,
    fundingEvidence: 'None documented',
    maintenanceIndicators: 'Single maintainer bottleneck, 110k dependent repositories',
    riskClassification: 'High',
    estimatedAnnualNeedUsd: 60000
  }
];

export const MOCK_RISK_ITEMS: RiskAnalysisItem[] = [
  {
    id: 'risk-1',
    projectName: 'left-pad',
    dependencyCentrality: 92,
    maintainerConcentration: 98,
    commitActivityScore: 5,
    releaseFrequencyScore: 10,
    issueResolutionScore: 15,
    fundingEvidenceScore: 0,
    overallRiskScore: 92,
    riskCategory: 'Critical',
    explanation: 'Extreme maintainer concentration (1 person), zero recent commit activity, and 23,000 downstream dependent packages without financial backing.'
  },
  {
    id: 'risk-2',
    projectName: 'lodash',
    dependencyCentrality: 99,
    maintainerConcentration: 85,
    commitActivityScore: 20,
    releaseFrequencyScore: 25,
    issueResolutionScore: 30,
    fundingEvidenceScore: 35,
    overallRiskScore: 78,
    riskCategory: 'High',
    explanation: 'Foundational utility utilized by 1.85M repositories with only 2 active maintainers and minimal financial buffer.'
  },
  {
    id: 'risk-3',
    projectName: 'ethers.js',
    dependencyCentrality: 88,
    maintainerConcentration: 30,
    commitActivityScore: 90,
    releaseFrequencyScore: 85,
    issueResolutionScore: 88,
    fundingEvidenceScore: 95,
    overallRiskScore: 18,
    riskCategory: 'Low',
    explanation: 'Well-funded via Protocol Guild and grants, active maintainer team, and robust commit cadence.'
  },
  {
    id: 'risk-4',
    projectName: 'tokio',
    dependencyCentrality: 94,
    maintainerConcentration: 25,
    commitActivityScore: 95,
    releaseFrequencyScore: 90,
    issueResolutionScore: 92,
    fundingEvidenceScore: 90,
    overallRiskScore: 12,
    riskCategory: 'Low',
    explanation: 'Exemplary ecosystem support, large multi-corp backing, and rigorous continuous integration.'
  }
];

export const MOCK_REPORTS: InvestigationReport[] = [
  {
    id: 'rep-1',
    title: 'Ecosystem Vulnerability Audit: JavaScript Utility Chains',
    targetEntity: 'lodash & left-pad Ecosystem',
    author: 'OSS Intelligence Security Unit',
    createdAt: '2026-11-28',
    summary: 'Comprehensive analysis of transitive dependencies in high-value web3 frontends relying on unmaintained npm packages.',
    findings: [
      'Over 68% of reviewed decentralized exchanges rely on transitive lodash versions with overdue security advisories.',
      'Funding concentration is skewed heavily toward Layer 1 protocol treasuries, leaving foundational JS utilities severely undercapitalized.',
      'Zero on-chain grant provenance exists for micro-utilities below 10,000 dependents.'
    ],
    riskSummary: 'High vulnerability rating due to single points of failure in build pipeline packages.',
    status: 'Published'
  },
  {
    id: 'rep-2',
    title: 'Protocol Guild Capital Flow & Contributor Payout Tracing',
    targetEntity: 'Protocol Guild Multisig (0x49f2...81a0)',
    author: 'Blockchain Archaeology Taskforce',
    createdAt: '2026-11-15',
    summary: 'On-chain flow analysis tracing $78M in distributions across 94 core protocol contributors over 36 months.',
    findings: [
      '100% of incoming funds from Ethereum Foundation and L2 foundations are successfully mapped to active core contributors.',
      'Average payout latency is under 48 hours post-milestone validation.',
      'Transparent multisig governance provides a gold standard for ecosystem sustainability.'
    ],
    riskSummary: 'Low risk. Highly transparent and decentralized distribution model.',
    status: 'Published'
  }
];

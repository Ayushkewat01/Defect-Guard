export interface AnalyticsSummary {
  completionRate: number;
  completionRateTarget: number;
  reviewChurnReduction: number;
  reviewChurnTarget: number;
  timeAddedMinutes: number;
  timeAddedTarget: number;
  defectEscapeReduction: number;
  defectEscapeTarget: number;
  totalSubmissions: number;
  totalPreventedDefects: number;
  weeklyTrends: {
    week: string;
    submissions: number;
    completionRate: number;
    churnComments: number;
    escapedBugs: number;
  }[];
  categoryBreakdown: {
    category: string;
    label: string;
    passed: number;
    skipped: number;
    failed: number;
    color: string;
  }[];
  topSkippedItems: {
    title: string;
    category: string;
    skipCount: number;
    topReason: string;
    riskLevel: 'high' | 'medium' | 'low';
  }[];
  repoAdoption: {
    repo: string;
    team: string;
    language: string;
    adoptionRate: number;
    lastActive: string;
    complianceScore: number;
  }[];
}

export const SAMPLE_ANALYTICS: AnalyticsSummary = {
  completionRate: 78.4,
  completionRateTarget: 70.0,
  reviewChurnReduction: 34.2,
  reviewChurnTarget: 30.0,
  timeAddedMinutes: 2.3,
  timeAddedTarget: 5.0,
  defectEscapeReduction: 22.8,
  defectEscapeTarget: 20.0,
  totalSubmissions: 1420,
  totalPreventedDefects: 384,
  weeklyTrends: [
    { week: 'Week 1', submissions: 110, completionRate: 52, churnComments: 145, escapedBugs: 14 },
    { week: 'Week 2', submissions: 145, completionRate: 59, churnComments: 130, escapedBugs: 12 },
    { week: 'Week 3', submissions: 180, completionRate: 66, churnComments: 112, escapedBugs: 9 },
    { week: 'Week 4', submissions: 215, completionRate: 71, churnComments: 98, escapedBugs: 8 },
    { week: 'Week 5', submissions: 250, completionRate: 74, churnComments: 84, escapedBugs: 6 },
    { week: 'Week 6', submissions: 285, completionRate: 78, churnComments: 72, escapedBugs: 4 },
  ],
  categoryBreakdown: [
    { category: 'security', label: 'Security & Secrets', passed: 420, skipped: 18, failed: 24, color: '#ef4444' },
    { category: 'error_handling', label: 'Error Handling & Nulls', passed: 390, skipped: 32, failed: 40, color: '#f59e0b' },
    { category: 'testing', label: 'Testing & Edge Cases', passed: 350, skipped: 68, failed: 44, color: '#10b981' },
    { category: 'performance', label: 'Performance & Resource Cleanup', passed: 310, skipped: 42, failed: 18, color: '#6366f1' },
    { category: 'observability', label: 'Observability & Logging', passed: 295, skipped: 54, failed: 12, color: '#8b5cf6' },
    { category: 'compatibility', label: 'Backward Compatibility', passed: 260, skipped: 78, failed: 8, color: '#ec4899' },
  ],
  topSkippedItems: [
    {
      title: 'Backward-Compatible API Contract & DB Schema',
      category: 'compatibility',
      skipCount: 78,
      topReason: 'No database or public API changes in this PR (pure UI tweak)',
      riskLevel: 'low'
    },
    {
      title: 'Integration Tests with Testcontainers (DB & Kafka)',
      category: 'testing',
      skipCount: 68,
      topReason: 'Covered by existing nightly end-to-end regression suite',
      riskLevel: 'medium'
    },
    {
      title: 'Structured Logging with Context & Correlation ID',
      category: 'observability',
      skipCount: 54,
      topReason: 'Pure client-side utility refactoring',
      riskLevel: 'low'
    },
    {
      title: 'Async Cleanup in useEffect & AbortController',
      category: 'performance',
      skipCount: 42,
      topReason: 'Component does not execute asynchronous fetches',
      riskLevel: 'medium'
    }
  ],
  repoAdoption: [
    { repo: 'payments-service', team: 'Core Checkout', language: 'Go / FinTech', adoptionRate: 94, lastActive: '12m ago', complianceScore: 98 },
    { repo: 'web-customer-portal', team: 'Frontend Core', language: 'TypeScript / React', adoptionRate: 88, lastActive: '35m ago', complianceScore: 92 },
    { repo: 'auth-microservice', team: 'Platform Security', language: 'Java / Spring', adoptionRate: 86, lastActive: '2h ago', complianceScore: 95 },
    { repo: 'order-processing-api', team: 'Commerce Engine', language: 'Python / FastAPI', adoptionRate: 82, lastActive: '3h ago', complianceScore: 89 },
    { repo: 'cloud-infrastructure', team: 'Site Reliability', language: 'Terraform / K8s', adoptionRate: 79, lastActive: '5h ago', complianceScore: 87 },
    { repo: 'legacy-analytics-worker', team: 'Data Engineering', language: 'Python', adoptionRate: 58, lastActive: '2d ago', complianceScore: 71 },
  ]
};

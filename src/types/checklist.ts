export type ChecklistCategory = 
  | 'security'
  | 'error_handling'
  | 'testing'
  | 'observability'
  | 'performance'
  | 'compatibility'
  | 'architecture';

export type ItemSeverity = 'blocker' | 'critical' | 'major' | 'minor';

export type ItemStatus = 'pending' | 'passed' | 'failed' | 'skipped';

export interface CodeGuidance {
  bad: string;
  good: string;
  language: string;
  explanation: string;
}

export interface IncidentRef {
  id: string;
  title: string;
  date?: string;
  summary: string;
  postmortemUrl?: string;
}

export interface ChecklistItem {
  id: string;
  title: string;
  description: string;
  category: ChecklistCategory;
  severity: ItemSeverity;
  status: ItemStatus;
  skipReason?: string;
  skipCategory?: 'handled_upstream' | 'no_db_changes' | 'covered_by_e2e' | 'infra_managed' | 'prototype_exempt' | 'other';
  notes?: string;
  incidentRef?: IncidentRef;
  codeGuidance?: CodeGuidance;
  autoVerifiable?: boolean;
  autoVerifyHint?: string;
  tags?: string[];
}

export interface ChecklistTemplate {
  id: string;
  name: string;
  description: string;
  stack: 'typescript' | 'python' | 'java' | 'go' | 'fintech' | 'devops' | 'general' | 'custom';
  icon: string;
  version: string;
  isCustom?: boolean;
  repoPattern?: string;
  targetBranch?: string;
  items: ChecklistItem[];
  createdAt?: string;
  updatedAt?: string;
}

export interface IncidentRecord {
  id: string;
  title: string;
  date: string;
  severity: 'SEV-1' | 'SEV-2' | 'SEV-3';
  service: string;
  impact: string;
  rootCause: string;
  actionItem: string;
  suggestedChecklistItem: {
    title: string;
    description: string;
    category: ChecklistCategory;
    severity: ItemSeverity;
    guidanceBad: string;
    guidanceGood: string;
    language: string;
    explanation: string;
  };
  convertedToRule?: boolean;
}

export interface CheckRunSubmission {
  id: string;
  templateId: string;
  templateName: string;
  repo: string;
  branch: string;
  prNumber?: string;
  prTitle?: string;
  author: string;
  timestamp: string;
  passCount: number;
  failCount: number;
  skipCount: number;
  totalCount: number;
  qualityScore: number;
  status: 'PASSED' | 'WARNINGS' | 'FAILED';
  items: ChecklistItem[];
}

import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  ChecklistTemplate, 
  ChecklistItem, 
  IncidentRecord, 
  CheckRunSubmission,
  ItemStatus
} from '../types/checklist';
import { DEFAULT_TEMPLATES } from '../data/defaultTemplates';
import { SAMPLE_INCIDENTS } from '../data/sampleIncidents';

interface ChecklistContextType {
  templates: ChecklistTemplate[];
  activeTemplate: ChecklistTemplate;
  activeItems: ChecklistItem[];
  incidents: IncidentRecord[];
  submissions: CheckRunSubmission[];
  prMetadata: {
    repo: string;
    branch: string;
    prNumber: string;
    prTitle: string;
    author: string;
  };
  filterCategory: string;
  searchQuery: string;
  qualityScore: number;
  blockerAlert: boolean;
  
  // Actions
  selectTemplate: (templateId: string) => void;
  updateItemStatus: (itemId: string, status: ItemStatus, skipDetails?: { reason: string; category: any }, notes?: string) => void;
  resetAllItems: () => void;
  quickPassAllRemaining: () => void;
  setFilterCategory: (cat: string) => void;
  setSearchQuery: (query: string) => void;
  setPrMetadata: (data: Partial<ChecklistContextType['prMetadata']>) => void;
  saveCustomTemplate: (template: ChecklistTemplate) => void;
  deleteTemplate: (templateId: string) => void;
  cloneTemplate: (templateId: string) => void;
  convertIncidentToRule: (incidentId: string, targetTemplateId?: string) => void;
  submitCheckRun: () => CheckRunSubmission;
}

const ChecklistContext = createContext<ChecklistContextType | null>(null);

const STORAGE_KEYS = {
  TEMPLATES: 'defectguard_templates_v1',
  ACTIVE_TEMPLATE_ID: 'defectguard_active_tpl_v1',
  ACTIVE_ITEMS: 'defectguard_active_items_v1',
  INCIDENTS: 'defectguard_incidents_v1',
  SUBMISSIONS: 'defectguard_submissions_v1',
  PR_META: 'defectguard_pr_meta_v1',
};

export const ChecklistProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [templates, setTemplates] = useState<ChecklistTemplate[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.TEMPLATES);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return DEFAULT_TEMPLATES;
  });

  const [activeTemplateId, setActiveTemplateId] = useState<string>(() => {
    return localStorage.getItem(STORAGE_KEYS.ACTIVE_TEMPLATE_ID) || DEFAULT_TEMPLATES[0].id;
  });

  const activeTemplate = templates.find(t => t.id === activeTemplateId) || templates[0] || DEFAULT_TEMPLATES[0];

  const [activeItems, setActiveItems] = useState<ChecklistItem[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEYS.ACTIVE_ITEMS}_${activeTemplateId}`);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return activeTemplate ? activeTemplate.items : [];
  });

  const [incidents, setIncidents] = useState<IncidentRecord[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.INCIDENTS);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return SAMPLE_INCIDENTS;
  });

  const [submissions, setSubmissions] = useState<CheckRunSubmission[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.SUBMISSIONS);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return [];
  });

  const [prMetadata, setPrMetadataState] = useState({
    repo: 'acme-corp/checkout-api',
    branch: 'feat/SEQA-492-idempotency-guards',
    prNumber: '842',
    prTitle: 'feat: Add distributed idempotency key validation to payment routes',
    author: 'alex-dev',
  });

  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Persist templates and incidents
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.TEMPLATES, JSON.stringify(templates));
  }, [templates]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.INCIDENTS, JSON.stringify(incidents));
  }, [incidents]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SUBMISSIONS, JSON.stringify(submissions));
  }, [submissions]);

  // When active template changes, load its items
  const selectTemplate = (templateId: string) => {
    const target = templates.find(t => t.id === templateId);
    if (!target) return;
    setActiveTemplateId(templateId);
    localStorage.setItem(STORAGE_KEYS.ACTIVE_TEMPLATE_ID, templateId);

    const saved = localStorage.getItem(`${STORAGE_KEYS.ACTIVE_ITEMS}_${templateId}`);
    if (saved) {
      try {
        setActiveItems(JSON.parse(saved));
        return;
      } catch (e) {}
    }
    setActiveItems(target.items.map(i => ({ ...i, status: 'pending' })));
  };

  // Sync active items to local storage
  useEffect(() => {
    if (activeTemplateId && activeItems.length > 0) {
      localStorage.setItem(`${STORAGE_KEYS.ACTIVE_ITEMS}_${activeTemplateId}`, JSON.stringify(activeItems));
    }
  }, [activeItems, activeTemplateId]);

  const updateItemStatus = (
    itemId: string, 
    status: ItemStatus, 
    skipDetails?: { reason: string; category: any }, 
    notes?: string
  ) => {
    setActiveItems(prev => prev.map(item => {
      if (item.id !== itemId) return item;
      return {
        ...item,
        status,
        skipReason: status === 'skipped' ? (skipDetails?.reason || item.skipReason) : undefined,
        skipCategory: status === 'skipped' ? (skipDetails?.category || item.skipCategory) : undefined,
        notes: notes !== undefined ? notes : item.notes,
      };
    }));
  };

  const resetAllItems = () => {
    setActiveItems(prev => prev.map(item => ({
      ...item,
      status: 'pending',
      skipReason: undefined,
      skipCategory: undefined,
      notes: undefined,
    })));
  };

  const quickPassAllRemaining = () => {
    setActiveItems(prev => prev.map(item => {
      if (item.status === 'pending') {
        return { ...item, status: 'passed' };
      }
      return item;
    }));
  };

  const setPrMetadata = (data: Partial<typeof prMetadata>) => {
    setPrMetadataState(prev => ({ ...prev, ...data }));
  };

  const saveCustomTemplate = (newTemplate: ChecklistTemplate) => {
    setTemplates(prev => {
      const idx = prev.findIndex(t => t.id === newTemplate.id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = newTemplate;
        return copy;
      }
      return [...prev, newTemplate];
    });
    if (newTemplate.id === activeTemplateId) {
      setActiveItems(newTemplate.items);
    }
  };

  const deleteTemplate = (templateId: string) => {
    setTemplates(prev => prev.filter(t => t.id !== templateId));
    if (activeTemplateId === templateId) {
      const remaining = templates.filter(t => t.id !== templateId);
      if (remaining.length > 0) {
        selectTemplate(remaining[0].id);
      }
    }
  };

  const cloneTemplate = (templateId: string) => {
    const source = templates.find(t => t.id === templateId);
    if (!source) return;
    const cloned: ChecklistTemplate = {
      ...source,
      id: `custom-${Date.now()}`,
      name: `${source.name} (Custom Copy)`,
      isCustom: true,
      createdAt: new Date().toISOString(),
      items: source.items.map(i => ({ ...i, id: `${i.id}-${Date.now().toString().slice(-4)}` }))
    };
    setTemplates(prev => [...prev, cloned]);
    selectTemplate(cloned.id);
  };

  const convertIncidentToRule = (incidentId: string, targetTemplateId?: string) => {
    const inc = incidents.find(i => i.id === incidentId);
    if (!inc) return;

    const newItem: ChecklistItem = {
      id: `rule-inc-${inc.id.toLowerCase()}`,
      title: inc.suggestedChecklistItem.title,
      description: inc.suggestedChecklistItem.description,
      category: inc.suggestedChecklistItem.category,
      severity: inc.suggestedChecklistItem.severity,
      status: 'pending',
      tags: ['postmortem-rule', inc.service.split(' ')[0]],
      incidentRef: {
        id: inc.id,
        title: inc.title,
        date: inc.date,
        summary: inc.rootCause,
      },
      codeGuidance: {
        bad: inc.suggestedChecklistItem.guidanceBad,
        good: inc.suggestedChecklistItem.guidanceGood,
        language: inc.suggestedChecklistItem.language,
        explanation: inc.suggestedChecklistItem.explanation,
      }
    };

    const targetTplId = targetTemplateId || activeTemplateId;
    setTemplates(prev => prev.map(t => {
      if (t.id === targetTplId) {
        // avoid duplicate
        if (t.items.some(it => it.id === newItem.id)) return t;
        return {
          ...t,
          items: [newItem, ...t.items]
        };
      }
      return t;
    }));

    if (targetTplId === activeTemplateId) {
      setActiveItems(prev => {
        if (prev.some(it => it.id === newItem.id)) return prev;
        return [newItem, ...prev];
      });
    }

    setIncidents(prev => prev.map(i => i.id === incidentId ? { ...i, convertedToRule: true } : i));
  };

  // Quality score calculation
  const total = activeItems.length;
  const passed = activeItems.filter(i => i.status === 'passed').length;
  const skipped = activeItems.filter(i => i.status === 'skipped').length;
  const failed = activeItems.filter(i => i.status === 'failed').length;

  // Skipped with valid reason counts as handled (80% weight), Passed = 100%, Failed = 0%
  const effectivePassed = passed + (skipped * 0.85);
  const qualityScore = total > 0 ? Math.min(100, Math.round((effectivePassed / total) * 100)) : 0;
  const blockerAlert = activeItems.some(i => i.severity === 'blocker' && (i.status === 'failed' || i.status === 'pending'));

  const submitCheckRun = (): CheckRunSubmission => {
    const submission: CheckRunSubmission = {
      id: `run-${Date.now()}`,
      templateId: activeTemplate.id,
      templateName: activeTemplate.name,
      repo: prMetadata.repo,
      branch: prMetadata.branch,
      prNumber: prMetadata.prNumber,
      prTitle: prMetadata.prTitle,
      author: prMetadata.author,
      timestamp: new Date().toISOString(),
      passCount: passed,
      failCount: failed,
      skipCount: skipped,
      totalCount: total,
      qualityScore,
      status: failed > 0 ? 'FAILED' : blockerAlert ? 'WARNINGS' : 'PASSED',
      items: [...activeItems]
    };

    setSubmissions(prev => [submission, ...prev]);
    return submission;
  };

  return (
    <ChecklistContext.Provider
      value={{
        templates,
        activeTemplate,
        activeItems,
        incidents,
        submissions,
        prMetadata,
        filterCategory,
        searchQuery,
        qualityScore,
        blockerAlert,
        selectTemplate,
        updateItemStatus,
        resetAllItems,
        quickPassAllRemaining,
        setFilterCategory,
        setSearchQuery,
        setPrMetadata,
        saveCustomTemplate,
        deleteTemplate,
        cloneTemplate,
        convertIncidentToRule,
        submitCheckRun,
      }}
    >
      {children}
    </ChecklistContext.Provider>
  );
};

export const useChecklist = () => {
  const context = useContext(ChecklistContext);
  if (!context) throw new Error('useChecklist must be used within ChecklistProvider');
  return context;
};

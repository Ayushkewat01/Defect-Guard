import yaml from 'js-yaml';
import { ChecklistTemplate } from '../types/checklist';

export function exportTemplateToYaml(template: ChecklistTemplate): string {
  const data = {
    version: '1.0',
    name: template.name,
    stack: template.stack,
    description: template.description,
    repo_patterns: template.repoPattern?.split(',').map(s => s.trim()) || ['*'],
    target_branch: template.targetBranch || 'main',
    rules: template.items.map(item => ({
      id: item.id,
      title: item.title,
      description: item.description,
      category: item.category,
      severity: item.severity,
      tags: item.tags || [],
      auto_verifiable: item.autoVerifiable || false,
      incident_ref: item.incidentRef ? {
        id: item.incidentRef.id,
        title: item.incidentRef.title,
        summary: item.incidentRef.summary,
      } : undefined,
      code_guidance: item.codeGuidance ? {
        language: item.codeGuidance.language,
        bad: item.codeGuidance.bad,
        good: item.codeGuidance.good,
        explanation: item.codeGuidance.explanation,
      } : undefined,
    }))
  };

  return yaml.dump(data, { indent: 2, lineWidth: 120 });
}

export function parseYamlToTemplate(yamlString: string): Partial<ChecklistTemplate> {
  try {
    const raw = yaml.load(yamlString) as any;
    if (!raw || typeof raw !== 'object') {
      throw new Error('Invalid YAML format: root must be an object.');
    }

    return {
      name: raw.name || 'Imported Custom Template',
      stack: raw.stack || 'custom',
      description: raw.description || 'Imported from .defectcheck.yml',
      repoPattern: Array.isArray(raw.repo_patterns) ? raw.repo_patterns.join(', ') : raw.repo_patterns || '*',
      targetBranch: raw.target_branch || 'main',
      version: raw.version || '1.0.0',
      items: Array.isArray(raw.rules) ? raw.rules.map((r: any, idx: number) => ({
        id: r.id || `custom-rule-${idx + 1}`,
        title: r.title || 'Untitled Rule',
        description: r.description || '',
        category: r.category || 'security',
        severity: r.severity || 'major',
        status: 'pending' as const,
        tags: Array.isArray(r.tags) ? r.tags : [],
        autoVerifiable: Boolean(r.auto_verifiable),
        incidentRef: r.incident_ref ? {
          id: r.incident_ref.id || 'INC-CUSTOM',
          title: r.incident_ref.title || 'Incident',
          summary: r.incident_ref.summary || '',
        } : undefined,
        codeGuidance: r.code_guidance ? {
          language: r.code_guidance.language || 'typescript',
          bad: r.code_guidance.bad || '',
          good: r.code_guidance.good || '',
          explanation: r.code_guidance.explanation || '',
        } : undefined,
      })) : []
    };
  } catch (err: any) {
    throw new Error(`Failed to parse YAML: ${err.message}`);
  }
}

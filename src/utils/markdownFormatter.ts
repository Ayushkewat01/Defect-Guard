import { ChecklistItem, ChecklistTemplate } from '../types/checklist';

export function generatePrCommentMarkdown(
  template: ChecklistTemplate,
  items: ChecklistItem[],
  prDetails: { title: string; branch: string; repo: string; author: string }
): string {
  const total = items.length;
  const passed = items.filter(i => i.status === 'passed').length;
  const skipped = items.filter(i => i.status === 'skipped').length;
  const failed = items.filter(i => i.status === 'failed').length;
  const pending = items.filter(i => i.status === 'pending').length;

  const passedPercent = total > 0 ? Math.round((passed / total) * 100) : 0;
  const isPassed = failed === 0 && pending === 0;
  const hasBlockers = items.some(i => i.severity === 'blocker' && i.status === 'failed');

  let statusBadge = '';
  if (isPassed) {
    statusBadge = `![Checklist Passed](https://img.shields.io/badge/DefectGuard-PASSED_${passedPercent}%25-success?style=for-the-badge&logo=github)`;
  } else if (hasBlockers) {
    statusBadge = `![Checklist Blocked](https://img.shields.io/badge/DefectGuard-BLOCKERS_DETECTED-critical?style=for-the-badge&logo=github)`;
  } else {
    statusBadge = `![Checklist Incomplete](https://img.shields.io/badge/DefectGuard-INCOMPLETE-yellow?style=for-the-badge&logo=github)`;
  }

  const categoryMap: Record<string, ChecklistItem[]> = {};
  items.forEach(item => {
    if (!categoryMap[item.category]) categoryMap[item.category] = [];
    categoryMap[item.category].push(item);
  });

  const categoryNames: Record<string, string> = {
    security: '🛡️ Security & Secrets',
    error_handling: '⚠️ Error Handling & Null Safety',
    testing: '🧪 Testing & Edge Cases',
    performance: '⚡ Performance & Resource Management',
    observability: '📊 Observability & Structured Logging',
    compatibility: '🔄 Backward Compatibility & Migrations',
    architecture: '🏛️ Architecture & Invariants'
  };

  let md = `## 🛡️ Software Defect Prevention Checklist (${template.name})\n\n`;
  md += `${statusBadge}\n\n`;
  md += `**Author:** @${prDetails.author || 'developer'} | **Branch:** \`${prDetails.branch || 'feature-branch'}\` | **Template:** \`${template.name} v${template.version}\`\n\n`;

  md += `| Total Items | Passed | Skipped (with Justification) | Flagged for Fix | Pending |\n`;
  md += `| :---: | :---: | :---: | :---: | :---: |\n`;
  md += `| **${total}** | **${passed}** (${passedPercent}%) | **${skipped}** | **${failed}** | **${pending}** |\n\n`;

  if (failed > 0) {
    md += `### 🚨 Action Required Before Merge (${failed} Flagged Items)\n\n`;
    items.filter(i => i.status === 'failed').forEach(item => {
      const sevBadge = item.severity === 'blocker' ? '🔴 **BLOCKER**' : item.severity === 'critical' ? '🟠 **CRITICAL**' : '🟡 **MAJOR**';
      md += `- ${sevBadge} **${item.title}**: ${item.description}\n`;
      if (item.notes) md += `  - *Author Note:* ${item.notes}\n`;
    });
    md += `\n`;
  }

  const skippedItems = items.filter(i => i.status === 'skipped');
  if (skippedItems.length > 0) {
    md += `### 📝 Skipped Items & Audit Justifications (${skippedItems.length})\n\n`;
    md += `| Category | Rule Checked | Justification Category | Reason / Note |\n`;
    md += `| :--- | :--- | :--- | :--- |\n`;
    skippedItems.forEach(item => {
      const cat = categoryNames[item.category] || item.category;
      const skipCat = item.skipCategory ? `\`${item.skipCategory}\`` : '`manual_exemption`';
      const reason = item.skipReason ? item.skipReason.replace(/\|/g, '\\|') : '*No explanation provided*';
      md += `| ${cat} | **${item.title}** | ${skipCat} | ${reason} |\n`;
    });
    md += `\n`;
  }

  md += `<details>\n<summary><b>🔍 View Full Checklist Audit Trail (${total} items)</b></summary>\n\n`;
  Object.keys(categoryMap).forEach(catKey => {
    const catItems = categoryMap[catKey];
    md += `#### ${categoryNames[catKey] || catKey}\n\n`;
    catItems.forEach(item => {
      let icon = '⬜';
      if (item.status === 'passed') icon = '✅';
      if (item.status === 'failed') icon = '❌';
      if (item.status === 'skipped') icon = '⏭️';
      
      let extra = '';
      if (item.incidentRef) extra += ` *(Ref: [${item.incidentRef.id}] ${item.incidentRef.title})*`;
      md += `- ${icon} **${item.title}** ${extra}\n`;
    });
    md += `\n`;
  });
  md += `</details>\n\n`;

  md += `---\n*Generated automatically by [DefectGuard](https://github.com/druv/defect-guard) • Pre-PR Defect Prevention Portal*`;

  return md;
}

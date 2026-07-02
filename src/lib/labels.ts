export const projectStatusLabels = {
  active: { en: 'Active', zh: '进行中' },
  paused: { en: 'Paused', zh: '暂停' },
  archived: { en: 'Archived', zh: '已归档' },
  experimental: { en: 'Experimental', zh: '实验中' }
} as const;

export const projectTypeLabels = {
  app: { en: 'App', zh: '应用' },
  website: { en: 'Website', zh: '网站' },
  automation: { en: 'Automation', zh: '自动化' },
  library: { en: 'Library', zh: '库' },
  research: { en: 'Research', zh: '研究' },
  other: { en: 'Other', zh: '其他' }
} as const;

export const toolStatusLabels = {
  active: { en: 'Active', zh: '进行中' },
  experimental: { en: 'Experimental', zh: '实验中' },
  deprecated: { en: 'Deprecated', zh: '已弃用' },
  internal: { en: 'Internal', zh: '内部工具' }
} as const;

export const noteStatusLabels = {
  seed: { en: 'Seed', zh: '种子' },
  growing: { en: 'Growing', zh: '生长中' },
  evergreen: { en: 'Evergreen', zh: '常青' }
} as const;

export const toolPurposeLabelZh: Record<string, string> = {
  'development-governance': '开发治理',
  documentation: '文档',
  verification: '验证'
};

type LabelPair = {
  en: string;
  zh: string;
};

export function getProjectStatusLabel(status: keyof typeof projectStatusLabels): LabelPair {
  return projectStatusLabels[status];
}

export function getProjectTypeLabel(type: keyof typeof projectTypeLabels): LabelPair {
  return projectTypeLabels[type];
}

export function getToolStatusLabel(status: keyof typeof toolStatusLabels): LabelPair {
  return toolStatusLabels[status];
}

export function getNoteStatusLabel(status: keyof typeof noteStatusLabels): LabelPair {
  return noteStatusLabels[status];
}

export function getToolPurposeZh(purpose: string): string {
  return toolPurposeLabelZh[purpose] ?? purpose;
}

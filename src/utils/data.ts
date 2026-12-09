export const kpis = [
  { id: 'active', value: '24', label: 'Active Studies', link: 'View all', color: 'blue', icon: 'doc' },
  { id: 'pending', value: '8', label: 'Pending Submission', link: 'View all', color: 'amber', icon: 'clock' },
  { id: 'open', value: '37', label: 'Open Recommendations', link: 'View all', color: 'purple', icon: 'list' },
  { id: 'overdue', value: '12', label: 'Overdue Milestones', link: 'View all', color: 'red', icon: 'alert' },
];

export const programHealth = {
  value: 91,
  segments: [
    { color: '#2fb166', pct: 60 },
    { color: '#fbbf24', pct: 20 },
    { color: '#ef4444', pct: 20 },
  ],
};

export const studiesByType = [
  { label: 'Financial Audit', value: 8, color: '#2f80ed' },
  { label: 'Performance Audit', value: 7, color: '#26a69a' },
  { label: 'Investigation', value: 6, color: '#fbbf24' },
  { label: 'Other', value: 3, color: '#8e4ee0' },
];

export const studiesByCenter = [
  { label: 'CDER', value: 9, color: '#2f80ed' },
  { label: 'CBER', value: 6, color: '#26a69a' },
  { label: 'CDRH', value: 5, color: '#fb923c' },
  { label: 'CFSAN', value: 3, color: '#8e4ee0' },
  { label: 'Other', value: 1, color: '#8a94a6' },
];

export const aging = [
  { label: '< 6 months', value: 12, color: '#2fb166' },
  { label: '6–12 months', value: 10, color: '#fbbf24' },
  { label: '1–2 years', value: 7, color: '#fb923c' },
  { label: '> 2 years', value: 8, color: '#ef4444' },
];

export const alerts = [
  { id: 1, type: 'danger', title: 'Overdue milestone: GAO-2025-001', sub: 'Due 2 days ago – Vaccine Oversight Review', time: '2 days ago' },
  { id: 2, type: 'warning', title: 'Annual update due: OIG-2026-006', sub: 'Due in 3 days – Management Decision', time: '1 day ago' },
  { id: 3, type: 'info', title: 'Pending review: New study intake', sub: 'GAO-2026-015', time: '1 day ago' },
  { id: 4, type: 'success', title: 'Recommendation closed', sub: 'GAO-2024-012', time: '2 days ago' },
  { id: 5, type: 'mail', title: 'New correspondence received', sub: 'From CBER – GAO-2025-003', time: '3 days ago' },
];

export const quickLinks = [
  { id: 'create', label: 'Create Study', icon: 'filePlus', color: '#2f80ed' },
  { id: 'ai', label: 'Generate AI Summary', icon: 'brain', color: '#8e4ee0' },
  { id: 'export', label: 'Export Data', icon: 'download', color: '#2fb166' },
  { id: 'views', label: 'Saved Views', icon: 'bookmark', color: '#2f80ed' },
  { id: 'search', label: 'Search', icon: 'search', color: '#2f80ed' },
  { id: 'help', label: 'Help & FAQ', icon: 'help', color: '#2f80ed' },
];

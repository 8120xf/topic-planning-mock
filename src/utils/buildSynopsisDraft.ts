import type {
  IpAdaptForm,
  IpAdaptPlan,
  SynopsisDraft,
  TopicPlan,
} from '../types';

export function buildSynopsisDraftFromTopic(
  plan: TopicPlan,
): SynopsisDraft {
  const tags = [
    plan.audience,
    ...plan.genre.map((g) => g.split('·')[1] || g),
    ...plan.core_settings,
    ...plan.style_elements.slice(0, 2),
  ].filter(Boolean);

  return {
    taskType: 'topic_planning',
    planIndex: plan.index,
    title: plan.title,
    audience: plan.audience,
    tags,
    highlights: plan.highlights,
    worldview: plan.worldview,
    synopsis: plan.synopsis,
    sourceLabel: '原创选题策划',
  };
}

export function buildSynopsisDraftFromIp(
  plan: IpAdaptPlan,
  form: IpAdaptForm,
): SynopsisDraft {
  const tags = [
    form.ip_name,
    form.ip_type,
    plan.audience,
    ...plan.strategy,
    ...plan.keep_elements.slice(0, 2),
  ].filter((t): t is string => Boolean(t));

  const synopsisBody = [
    plan.mainline,
    '',
    '【开篇与节奏】',
    plan.first_ten_episodes,
  ].join('\n');

  return {
    taskType: 'ip_adaptation',
    planIndex: plan.index,
    title: plan.title,
    audience: plan.audience,
    tags,
    highlights: plan.positioning,
    worldview: plan.core_changes,
    synopsis: synopsisBody,
    positioning: plan.positioning,
    core_changes: plan.core_changes,
    mainline: plan.mainline,
    first_ten_episodes: plan.first_ten_episodes,
    risks: plan.risks,
    sourceLabel: `IP 改编 · ${form.ip_name || '未命名 IP'}`,
  };
}

export function buildSynopsisMarkdown(draft: SynopsisDraft): string {
  const lines = [
    `# 《${draft.title}》`,
    '',
    `- 来源：${draft.sourceLabel}`,
    `- 目标受众：${draft.audience}`,
    `- 标签：${draft.tags.join('、')}`,
    '',
    '## 核心亮点',
    draft.highlights,
    '',
  ];

  if (draft.taskType === 'ip_adaptation') {
    lines.push('## 改编定位', draft.positioning || draft.highlights, '');
    lines.push('## 核心改动', draft.worldview, '');
    if (draft.risks) {
      lines.push('## 风险与取舍', draft.risks, '');
    }
  } else {
    lines.push('## 世界观', draft.worldview, '');
  }

  lines.push('## 故事梗概', draft.synopsis);
  return lines.join('\n');
}

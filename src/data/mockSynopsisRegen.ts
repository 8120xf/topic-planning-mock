import type { SynopsisDraft } from '../types';

export type SynopsisFieldKey =
  | 'highlights'
  | 'worldview'
  | 'synopsis'
  | 'first_ten_episodes'
  | 'risks';

const FIELD_LABELS: Record<SynopsisFieldKey, string> = {
  highlights: '核心亮点',
  worldview: '世界观',
  synopsis: '故事梗概',
  first_ten_episodes: '前 10 集策略',
  risks: '风险与取舍',
};

const IP_FIELD_LABELS: Record<SynopsisFieldKey, string> = {
  highlights: '改编定位',
  worldview: '核心改动',
  synopsis: '故事梗概',
  first_ten_episodes: '前 10 集策略',
  risks: '风险与取舍',
};

function labelFor(field: SynopsisFieldKey, isIp: boolean): string {
  return isIp ? IP_FIELD_LABELS[field] : FIELD_LABELS[field];
}

function variantSuffix(field: SynopsisFieldKey): string {
  const map: Record<SynopsisFieldKey, string> = {
    highlights: '强化商业卖点与差异化钩子，开篇 3 分钟可感知。',
    worldview: '补充力量体系与社会规则，便于主编快速判断可写性。',
    synopsis: '理顺主线节奏，突出主角动机与核心冲突升级路径。',
    first_ten_episodes: '压缩前 3 集立人设，第 5–6 集预埋首个付费点。',
    risks: '补充原著粉与审查双线风险，并给出可执行取舍建议。',
  };
  return map[field];
}

function stripPreviousAiBlocks(text: string): string {
  return text
    .replace(/\n\n【按你的想法[^】]*】[\s\S]*?(?=\n\n【|$)/g, '')
    .replace(/\n\n【AI[^】]*】[^\n]*/g, '')
    .trim();
}

function mockFieldContent(
  draft: SynopsisDraft,
  field: SynopsisFieldKey,
  current: string,
  userPrompt?: string,
): string {
  const isIp = draft.taskType === 'ip_adaptation';
  const name = labelFor(field, isIp);
  const trimmed = userPrompt?.trim();
  const base = stripPreviousAiBlocks(current);

  if (trimmed) {
    return `${base}\n\n【按你的想法 · ${name}】\n${trimmed}\n\n（Mock 演示：已记录你的修改方向；正式环境将据此调用模型重写本段。）`;
  }

  const suffix = variantSuffix(field);
  if (field === 'synopsis' && isIp) {
    return `${base}\n\n【AI 重写主线】${suffix}`;
  }

  return `${base}\n\n【AI 灵感 · ${name}】${suffix}`;
}

function mockFullSynopsis(draft: SynopsisDraft, userPrompt?: string): Partial<SynopsisDraft> {
  const isIp = draft.taskType === 'ip_adaptation';
  const trimmed = userPrompt?.trim();

  const patch: Partial<SynopsisDraft> = {
    highlights: mockFieldContent(draft, 'highlights', draft.highlights, userPrompt),
    worldview: mockFieldContent(draft, 'worldview', draft.worldview, userPrompt),
    synopsis: trimmed
      ? `${stripPreviousAiBlocks(draft.synopsis)}\n\n【按你的想法 · 全文】\n${trimmed}\n\n（Mock：各模块已按此方向同步调整。）`
      : `${stripPreviousAiBlocks(draft.synopsis)}\n\n【AI 全文重写】统一强化冲突梯度与情绪曲线，各模块已对齐。`,
  };

  if (isIp && draft.first_ten_episodes) {
    patch.first_ten_episodes = mockFieldContent(
      draft,
      'first_ten_episodes',
      draft.first_ten_episodes,
      userPrompt,
    );
  }
  if (isIp && draft.risks) {
    patch.risks = mockFieldContent(draft, 'risks', draft.risks, userPrompt);
  }

  return patch;
}

export async function mockRegenerateSynopsisField(
  draft: SynopsisDraft,
  field: SynopsisFieldKey,
  userPrompt?: string,
): Promise<Partial<SynopsisDraft>> {
  await delay(700 + Math.random() * 400);
  const current = draft[field] ?? '';
  return { [field]: mockFieldContent(draft, field, current, userPrompt) };
}

export async function mockRegenerateFullSynopsis(
  draft: SynopsisDraft,
  userPrompt?: string,
): Promise<Partial<SynopsisDraft>> {
  await delay(1200);
  return mockFullSynopsis(draft, userPrompt);
}

function delay(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

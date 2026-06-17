import type { TopicPlanForm, TopicPlan } from '../types';

export function buildPlanMarkdown(plan: TopicPlan): string {
  return [
    `# 《${plan.title}》`,
    '',
    `- 目标受众：${plan.audience}`,
    `- 题材类型：${plan.genre.join('、')}`,
    `- 核心设定：${plan.core_settings.join('、')}`,
    `- 风格元素：${plan.style_elements.join('、')}`,
    '',
    '## 核心亮点',
    plan.highlights,
    '',
    '## 世界观',
    plan.worldview,
    '',
    '## 核心梗概',
    plan.synopsis,
  ].join('\n');
}

const TITLES = [
  '凡人修仙：我靠内卷卷死整个修真界',
  '摆烂剑仙：全宗门以为我是废物',
  '系统让我当反派，我却卷成了团宠',
];

const HIGHLIGHTS = [
  '用 OKR 管理修仙进度，把内卷玩成降维打击；主角以现代项目管理思维重构修真界资源分配。',
  '「摆烂」实为隐藏天赋：越躺越强，反差爽感贯穿前 10 集；宗门大比一战成名。',
  '系统任务与主角价值观冲突，反套路人设 + 群像配角各有高光，适合长线情绪拉扯。',
];

const WORLDVIEWS = [
  '修真界资源垄断严重，宗门等级森严。主角以现代管理工具打破潜规则，引发旧势力反扑。',
  '天行宗以「勤修」为纲，实则内卷严重。主角另辟蹊径，用「摆烂」心法撬动规则漏洞。',
  '穿越者绑定反派系统，每完成恶行任务获得修为，但主角总想用歪路做好事。',
];

const SYNOPSES = [
  '林闲本是外门杂役，意外获得「内卷系统」——别人修炼他开会，别人突破他写周报。同门嘲笑之际，他用 KPI 拆解筑基路径，三个月完成别人十年的积累，震惊全宗。',
  '林闲被逐出外门后偶得古卷，修炼方式与众不同：睡觉、摸鱼即可涨修为。宗门大比前夕，他「摆烂」出战，一招击败天才师兄，揭开天行宗隐藏百年的秘密。',
  '苏清雪穿越成恶毒女配，系统逼她欺负男主。她每次「作恶」都阴差阳错帮了男主，反而收获好感。随着剧情推进，她发现系统背后另有阴谋。',
];

export async function mockGeneratePlans(
  form: TopicPlanForm,
  onPlanReady: (index: number, plan: TopicPlan) => void,
): Promise<TopicPlan[]> {
  const plans: TopicPlan[] = [];

  for (let i = 0; i < 3; i++) {
    await delay(600 + i * 400);
    const plan: TopicPlan = {
      id: `plan-${i + 1}-${Date.now()}`,
      index: i + 1,
      title: TITLES[i],
      audience: form.audience!,
      genre: [...form.genre],
      core_settings: [...form.core_settings],
      style_elements: [...form.style_elements],
      highlights: form.highlights?.trim() || HIGHLIGHTS[i],
      worldview: form.worldview?.trim() || WORLDVIEWS[i],
      synopsis: form.free_idea?.trim()
        ? `${form.free_idea.trim()}\n\n${SYNOPSES[i]}`
        : SYNOPSES[i],
    };
    plans.push(plan);
    onPlanReady(i, plan);
  }

  return plans;
}

export async function mockRegeneratePlan(
  _form: TopicPlanForm,
  index: number,
  existing: TopicPlan,
  userPrompt?: string,
): Promise<TopicPlan> {
  await delay(800);
  const trimmed = userPrompt?.trim();
  const note = trimmed
    ? `【按你的想法】\n${trimmed}\n\n（Mock：已记录修改方向，正式环境将据此重新策划。）`
    : '【再次策划】强化冲突与钩子，开篇 3 分钟立住人设。';
  return {
    ...existing,
    id: `plan-${index}-${Date.now()}`,
    title: trimmed ? `${existing.title}（按你的想法新稿）` : `${existing.title}（新稿）`,
    highlights: `${existing.highlights}\n\n${note}`,
    synopsis: trimmed
      ? `${existing.synopsis}\n\n【梗概调整】已纳入：${trimmed}`
      : `${existing.synopsis}\n\n（本套为再次策划版本，节奏更紧凑。）`,
  };
}

export function mockChatTweak(
  message: string,
  plans: TopicPlan[],
): { reply: string; updatedIndex?: number; updatedPlan?: TopicPlan } {
  const match = message.match(/方案\s*([1-3])/);
  const idx = match ? Number(match[1]) - 1 : -1;

  if (idx >= 0 && idx < plans.length) {
    const plan = plans[idx];
    const updated: TopicPlan = {
      ...plan,
      synopsis: `${plan.synopsis}\n\n【根据你的反馈调整】${message.replace(/方案\s*[1-3]/g, '').trim() || '已优化人设与冲突。'}`,
    };
    return {
      reply: `已根据你的要求更新 **策划 ${idx + 1}**《${plan.title}》，请查看右侧卡片。`,
      updatedIndex: idx,
      updatedPlan: updated,
    };
  }

  return {
    reply: '已记录你的想法。若要修改某一套，可以说「方案 2 男主改成外卖员」这类带编号的话。',
  };
}

function delay(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

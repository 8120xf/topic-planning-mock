import type { IpAdaptForm } from '../types';
import type { IpType } from '../data/ipAdaptationOptions';
import type { IpAdaptPlan } from '../types';

export const MOCK_IP_SUMMARY = [
  '主线：废柴少年意外获得上古传承，从宗门底层逆袭登顶',
  '核心人设：隐忍腹黑男主 + 高冷师姐 + 腹黑师妹三角关系',
  '名场面：宗门大比一战成名、秘境夺宝、师门覆灭复仇',
  '情绪曲线：前期压抑蓄力 → 中期爽感爆发 → 后期虐恋与权谋交织',
  '改编难点：原著篇幅过长，支线繁多，需压缩至 80–100 集体量',
];

export interface MockIpParseResult {
  ip_name: string;
  ip_type: IpType;
  volume: string;
  parsed_summary: string[];
}

/** Mock：从材料解析出 IP 名称、类型、体量与内容摘要 */
export function mockParseIpMaterial(fileName?: string | null): MockIpParseResult {
  const fromFile = fileName?.replace(/\.[^.]+$/, '').trim();
  const ip_name = fromFile && fromFile.length > 0 ? fromFile : '凡人修仙传';

  return {
    ip_name,
    ip_type: '网文',
    volume: '200 万字以上',
    parsed_summary: [...MOCK_IP_SUMMARY],
  };
}

export function applyMockParseToForm(
  fileName?: string | null,
): Pick<IpAdaptForm, 'ip_name' | 'ip_type' | 'volume' | 'parsed_summary'> {
  const result = mockParseIpMaterial(fileName);
  return {
    ip_name: result.ip_name,
    ip_type: result.ip_type,
    volume: result.volume,
    parsed_summary: result.parsed_summary,
  };
}

export function buildIpPlanMarkdown(plan: IpAdaptPlan): string {
  return [
    `# 《${plan.title}》`,
    '',
    `- 改编定位：${plan.positioning}`,
    `- 目标受众：${plan.audience}`,
    `- 改编策略：${plan.strategy.join('、')}`,
    `- 保留 IP 资产：${plan.keep_elements.join('、')}`,
  ].join('\n') + '\n' +
    [
      '',
      '## 核心改动',
      plan.core_changes,
      '',
      '## 短剧化主线',
      plan.mainline,
      '',
      '## 前 10 集策略',
      plan.first_ten_episodes,
      '',
      '## 风险与取舍',
      plan.risks,
    ].join('\n');
}

const IP_TITLES = [
  '废柴逆袭：宗门弃子的复仇短剧',
  '师姐别跑：魔改甜虐版修仙传',
  '只取内核：现代都市赘婿修仙',
];

const POSITIONINGS = [
  '保留男主逆袭主线，压缩修仙世界观为「都市异能 + 宗门秘辛」双层结构',
  '性转 + 甜虐：女主承接原男主逆袭弧光，感情线前置',
  '只取「废柴逆袭 + 师门恩怨」内核，完全置换为现代豪门赘婿语境',
];

const CORE_CHANGES = [
  '删减秘境探险支线，合并为 3 个核心副本；师妹线改为第二季预留',
  '男主改为女主，师姐改为「冷面总裁」式保护者人设；开篇即感情冲突',
  '修仙等级体系简化为「觉醒者等级」；宗门改为家族企业权力斗争',
];

const MAINLINES = [
  '1–20 集：被逐出宗门 → 获得传承 → 宗门大比打脸；21–50 集：秘境与师门阴谋；51–80 集：复仇与真相',
  '1–15 集：穿越/重生立人设 + 感情误会；16–40 集：逆袭与甜虐交替；41–80 集：复仇高潮',
  '1–10 集：赘婿受辱 + 觉醒传承；11–40 集：商战与家族内斗；41–80 集：身份揭露与逆袭',
];

const FIRST_TEN = [
  '第 1 集：被逐 + 传承觉醒（3 分钟钩子）；第 2–3 集：修炼反差爽感；第 4–5 集：大比预告与对手挑衅；第 6–10 集：大比首战 + 首个付费点（隐藏实力半露）',
  '第 1 集：重生/穿越 + 感情误会开场；第 2–5 集：甜虐拉扯建立 CP 张力；第 6–10 集：首次逆袭 + 感情转折点（首个付费点）',
  '第 1 集：赘婿受辱名场面还原；第 2–4 集：觉醒 + 首次打脸；第 5–10 集：商战小胜 + 岳父态度转变（首个付费点）',
];

const RISKS = [
  '原著粉可能对删减支线不满；修仙设定需前端 3 集内讲清规则，避免劝退',
  '性转改编可能流失男频读者，需强化女主独立弧光而非纯恋爱脑',
  '与原著差异大，需靠「赘婿 + 逆袭」标签吸引新受众，避免 IP 粉期待落差',
];

export async function mockGenerateIpPlans(
  form: IpAdaptForm,
  onPlanReady: (index: number, plan: IpAdaptPlan) => void,
): Promise<IpAdaptPlan[]> {
  const plans: IpAdaptPlan[] = [];

  for (let i = 0; i < 3; i++) {
    await delay(600 + i * 400);
    const plan: IpAdaptPlan = {
      id: `ip-plan-${i + 1}-${Date.now()}`,
      index: i + 1,
      title: IP_TITLES[i],
      audience: form.audience!,
      strategy: [...form.strategy],
      keep_elements: [...form.keep_elements],
      positioning: POSITIONINGS[i],
      core_changes: CORE_CHANGES[i],
      mainline: MAINLINES[i],
      first_ten_episodes: FIRST_TEN[i],
      risks: RISKS[i],
    };
    plans.push(plan);
    onPlanReady(i, plan);
  }

  return plans;
}

export async function mockRegenerateIpPlan(
  index: number,
  existing: IpAdaptPlan,
  userPrompt?: string,
): Promise<IpAdaptPlan> {
  await delay(800);
  const trimmed = userPrompt?.trim();
  const note = trimmed
    ? `【按你的想法】\n${trimmed}\n\n（Mock：已记录修改方向，正式环境将据此重新策划。）`
    : '【再次策划】强化前 3 集钩子与首个付费点节奏。';
  return {
    ...existing,
    id: `ip-plan-${index}-${Date.now()}`,
    title: trimmed ? `${existing.title}（按你的想法新稿）` : `${existing.title}（新稿）`,
    mainline: trimmed
      ? `${existing.mainline}\n\n【主线调整】已纳入：${trimmed}`
      : existing.mainline,
    first_ten_episodes: `${existing.first_ten_episodes}\n\n${note}`,
  };
}

function delay(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

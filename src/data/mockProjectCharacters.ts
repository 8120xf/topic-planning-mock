import type { CharacterProfile, ProjectDraft } from '../types';
import type { CharacterFieldKey } from '../constants/projectMentions';

export async function mockGenerateCharacters(
  draft: ProjectDraft,
  userPrompt?: string,
): Promise<CharacterProfile[]> {
  await delay(1200);
  const note = userPrompt?.trim() ? `\n（已纳入：${userPrompt.trim()}）` : '';
  const title = draft.title.replace(/《|》/g, '');

  return [
    {
      id: 'char-1',
      name: '林闲',
      role: '男主',
      archetype: '外门杂役 · 反内卷天才',
      desire: '用最省力的方式完成修仙 KPI，早日脱离底层。',
      fear: '被宗门当成弃子，永远困在外门。',
      relationship: '与苏清雪从互相利用到真心信任；与赵无极敌对。',
      hook: `「别人修炼我开会」——用现代管理思维卷翻修真界。${note}`,
    },
    {
      id: 'char-2',
      name: '苏清雪',
      role: '女主',
      archetype: '冷面内门天才',
      desire: '证明实力不靠背景，打破宗门潜规则。',
      fear: '再次因「不够努力」被否定。',
      relationship: '起初嫌弃林闲摆烂，后被其破局思路折服。',
      hook: '嘴硬心软，是林闲第一个「项目合伙人」。',
    },
    {
      id: 'char-3',
      name: '赵无极',
      role: '反派',
      archetype: '内门首席 · 卷王代表',
      desire: '维护现有秩序，打压一切「不走正道」的外门弟子。',
      fear: '地位被底层弟子颠覆，失去特权。',
      relationship: '处处针对林闲，后期与宗门长老利益绑定。',
      hook: '公开羞辱 + 资源垄断，是前 10 集主要压迫源。',
    },
    {
      id: 'char-4',
      name: '药老残魂',
      role: '导师',
      archetype: '上古丹道残念',
      desire: '找到能继承丹道、打破垄断的传人。',
      fear: '丹道传承彻底断绝。',
      relationship: '暗中引导林闲，与宗门高层形成信息差。',
      hook: '只在林闲「摆烂」时现身，提供关键外挂线索。',
    },
    {
      id: 'char-5',
      name: '周掌柜',
      role: '配角',
      archetype: '坊市中间商',
      desire: '依附强者获利，但更看重长期投资回报。',
      fear: '站错队被清算。',
      relationship: '林闲的第一个「外部资源渠道」。',
      hook: '笑面虎式配角，负责喜剧节奏与情报交易。',
    },
  ].map((c) => ({
    ...c,
    hook: c.hook.replace('林闲', title.includes('林') ? '林闲' : '主角'),
  }));
}

const CHARACTER_FIELD_LABELS: Record<string, string> = {
  archetype: '人设标签',
  desire: '核心欲望',
  fear: '恐惧 / 软肋',
  relationship: '人物关系',
  hook: '记忆点 / 商业钩子',
};

export async function mockRegenerateCharacterField(
  character: CharacterProfile,
  field: CharacterFieldKey,
  userPrompt?: string,
): Promise<CharacterProfile> {
  await delay(600);
  const label = CHARACTER_FIELD_LABELS[field];
  const current = character[field];
  const trimmed = userPrompt?.trim();
  const next = trimmed
    ? `${current}\n\n【按你的想法 · ${label}】${trimmed}`
    : `${current}\n\n【AI 灵感 · ${label}】已优化该维度。`;
  return { ...character, [field]: next };
}

export async function mockRegenerateCharacter(
  character: CharacterProfile,
  userPrompt?: string,
): Promise<CharacterProfile> {
  await delay(800);
  const trimmed = userPrompt?.trim();
  if (!trimmed) {
    return {
      ...character,
      hook: `${character.hook}\n\n【AI 灵感】强化记忆点与商业钩子。`,
    };
  }
  return {
    ...character,
    hook: `${character.hook}\n\n【按你的想法】${trimmed}`,
    desire: `${character.desire}（调整：${trimmed}）`,
  };
}

function delay(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

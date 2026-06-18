import type { EpisodeOutline, ProjectDraft } from '../types';
import type { EpisodeFieldKey } from '../constants/projectMentions';

const EP_TITLES = [
  '外门羞辱',
  '系统觉醒',
  '摆烂心法',
  '宗门大比预告',
  '资源争夺战',
  '首席打压',
  '丹炉奇遇',
  '公开对赌',
  '首胜打脸',
  '付费点：绝境',
];

export async function mockGenerateEpisodes(
  _draft: ProjectDraft,
  userPrompt?: string,
): Promise<EpisodeOutline[]> {
  await delay(1500);
  const note = userPrompt?.trim();

  return Array.from({ length: 10 }, (_, i) => {
    const ep = i + 1;
    const baseNote = note ? `\n\n【调整】${note}` : '';
    return {
      id: `ep-${ep}`,
      episodeNo: ep,
      title: EP_TITLES[i] ?? `第 ${ep} 集`,
      core_event: `第 ${ep} 集：${EP_TITLES[i]}推进主线，林闲以非常规手段化解危机。${baseNote}`,
      opening_method:
        ep === 1
          ? '冷开场：外门弟子当众嘲讽林闲修为垫底。'
          : ep <= 3
            ? '承接上集悬念，快速进入冲突。'
            : '短回顾 + 新矛盾切入。',
      conflict_targets:
        ep <= 4 ? '赵无极、内门弟子群体' : ep <= 7 ? '赵无极 + 宗门长老' : '宗门体制 + 外部势力',
      relationship_change:
        ep === 1
          ? '林闲与苏清雪初次交锋，互相看不顺眼。'
          : ep === 5
            ? '苏清雪开始认可林闲思路，形成同盟。'
            : '林闲与赵无极对立公开化。',
      information_gain:
        ep === 2
          ? '揭示「内卷系统」存在与规则漏洞。'
          : ep === 7
            ? '药老残魂透露上古丹道与宗门黑幕。'
            : `第 ${ep} 集埋下下一集钩子信息。`,
      ending_method:
        ep === 10
          ? '悬崖式：林闲陷入绝境，赵无极亮出底牌。'
          : '小高潮收尾 + 悬念钩子。',
      traffic_clip:
        ep === 1
          ? '「你一个外门杂役也敢顶嘴？」全场哄笑。'
          : ep === 9
            ? '林闲一招击败赵无极跟班，全场鸦雀无声。'
            : `第 ${ep} 集高冲突对白或动作场面，适合切片。`,
    };
  });
}

const EPISODE_FIELD_LABELS: Record<string, string> = {
  core_event: '本集核心事件',
  opening_method: '开头方式',
  conflict_targets: '主要冲突对象',
  relationship_change: '人物关系变化',
  information_gain: '信息增量',
  ending_method: '结尾方式',
  traffic_clip: '投流片段',
};

export async function mockRegenerateEpisodeField(
  episode: EpisodeOutline,
  field: EpisodeFieldKey,
  userPrompt?: string,
): Promise<EpisodeOutline> {
  await delay(600);
  const label = EPISODE_FIELD_LABELS[field];
  const current = episode[field];
  const trimmed = userPrompt?.trim();
  const next = trimmed
    ? `${current}\n\n【按你的想法 · ${label}】${trimmed}`
    : `${current}\n\n【AI 灵感 · ${label}】已优化该维度。`;
  return { ...episode, [field]: next };
}

export async function mockRegenerateEpisode(
  episode: EpisodeOutline,
  userPrompt?: string,
): Promise<EpisodeOutline> {
  await delay(700);
  const trimmed = userPrompt?.trim();
  if (!trimmed) {
    return {
      ...episode,
      core_event: `${episode.core_event}\n\n【AI 灵感】强化本集冲突与情绪峰值。`,
    };
  }
  return {
    ...episode,
    core_event: `${episode.core_event}\n\n【按你的想法】${trimmed}`,
    traffic_clip: `${episode.traffic_clip}（投流向：${trimmed}）`,
  };
}

function delay(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

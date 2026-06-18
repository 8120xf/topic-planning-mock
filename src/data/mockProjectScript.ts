import type { ProjectDraft, ScriptEpisode } from '../types';

export async function mockGenerateScriptEpisode(
  draft: ProjectDraft,
  episodeNo: number,
  userPrompt?: string,
): Promise<ScriptEpisode> {
  await delay(1000);
  const epOutline = draft.episodes.find((e) => e.episodeNo === episodeNo);
  const title = epOutline?.title ?? `第 ${episodeNo} 集`;
  const note = userPrompt?.trim() ? `\n\n（Mock：已纳入 ${userPrompt.trim()}）` : '';

  const scenes = [
    {
      id: `s-${episodeNo}-1`,
      sceneNo: '1',
      heading: `第${episodeNo}集 场1  外门广场  日`,
      content: `△ 外门弟子聚集，议论今日考核。

赵无极（冷笑）：又是你？林闲，垫底三次，还不滚去杂役房？

林闲（淡定）：赵师兄，考核规则写了可以「组队」——我申请和你一组。

众人哗然。

林闲：你负责出力，我负责…写周报。${note}`,
    },
    {
      id: `s-${episodeNo}-2`,
      sceneNo: '2',
      heading: `第${episodeNo}集 场2  外门膳堂  日内`,
      content: `△ 苏清雪独自用餐，林闲端碗坐对面。

苏清雪：外门弟子不得入内门膳堂。

林闲：规则第 47 条，「持任务令者可入内」——这是药老给我的采药令。

苏清雪（微怔）：你认识药老？

林闲：不算认识。他欠我一份…项目结项报告。`,
    },
    {
      id: `s-${episodeNo}-3`,
      sceneNo: '3',
      heading: `第${episodeNo}集 场3  外门广场  夜`,
      content: `△ 月光下，林闲翻开系统面板。

系统音（画外）：任务更新——${title}。

林闲：终于来了，第一个付费点前的 KPI。

他合上面板，望向内门方向，眼神渐冷。`,
    },
  ];

  return {
    episodeNo,
    title,
    scenes,
  };
}

const SCENE_FIELD_LABELS: Record<'heading' | 'content', string> = {
  heading: '场头',
  content: '场次正文',
};

export async function mockRegenerateScriptSceneField(
  scene: ScriptEpisode['scenes'][0],
  field: keyof typeof SCENE_FIELD_LABELS,
  userPrompt?: string,
): Promise<ScriptEpisode['scenes'][0]> {
  await delay(500);
  const label = SCENE_FIELD_LABELS[field];
  const current = scene[field];
  const trimmed = userPrompt?.trim();
  const next = trimmed
    ? `${current}\n\n【按你的想法 · ${label}】${trimmed}`
    : `${current}\n\n【AI 灵感 · ${label}】已优化该维度。`;
  return { ...scene, [field]: next };
}

export async function mockRegenerateScriptScene(
  scene: ScriptEpisode['scenes'][0],
  userPrompt?: string,
): Promise<ScriptEpisode['scenes'][0]> {
  await delay(600);
  const trimmed = userPrompt?.trim();
  if (!trimmed) {
    return {
      ...scene,
      content: `${scene.content}\n\n【AI 灵感】对白更短、冲突更集中。`,
    };
  }
  return {
    ...scene,
    content: `${scene.content}\n\n【按你的想法】${trimmed}`,
  };
}

function delay(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

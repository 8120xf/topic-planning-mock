import { useEffect, useMemo, useState } from 'react';
import type { ProjectDraft, ProjectTab } from '../types';
import { buildSynopsisMarkdown } from '../utils/buildSynopsisDraft';
import {
  mockRegenerateFullSynopsis,
  mockRegenerateSynopsisField,
  type SynopsisFieldKey,
} from '../data/mockSynopsisRegen';
import {
  mockGenerateCharacters,
  mockRegenerateCharacter,
  mockRegenerateCharacterField,
} from '../data/mockProjectCharacters';
import {
  mockGenerateEpisodes,
  mockRegenerateEpisode,
  mockRegenerateEpisodeField,
} from '../data/mockProjectEpisodes';
import {
  mockGenerateScriptEpisode,
  mockRegenerateScriptScene,
  mockRegenerateScriptSceneField,
} from '../data/mockProjectScript';
import {
  CHARACTER_MENTION_FIELDS,
  EPISODE_MENTION_FIELDS,
  SCRIPT_SCENE_MENTION_FIELDS,
} from '../constants/projectMentions';
import type { CharacterFieldKey, EpisodeFieldKey } from '../constants/projectMentions';
import ProjectAiPanel, { type ProjectScopeOption } from '../components/ProjectAiPanel';
import ProjectSynopsisTab from './project/ProjectSynopsisTab';
import ProjectCharactersTab from './project/ProjectCharactersTab';
import ProjectEpisodesTab from './project/ProjectEpisodesTab';
import ProjectScriptTab from './project/ProjectScriptTab';

const PROJECT_TABS: Array<{ id: ProjectTab; label: string }> = [
  { id: 'synopsis', label: '故事梗概' },
  { id: 'characters', label: '人物' },
  { id: 'episodes', label: '分集' },
  { id: 'script', label: '正文' },
];

interface ProjectWorkspaceStepProps {
  draft: ProjectDraft;
  onDraftChange: (patch: Partial<ProjectDraft>) => void;
  onBack: () => void;
  onToast: (text: string) => void;
}

function synopsisFieldLabel(draft: ProjectDraft, key: SynopsisFieldKey): string {
  const isIp = draft.taskType === 'ip_adaptation';
  const map: Record<SynopsisFieldKey, [string, string]> = {
    highlights: ['核心亮点', '改编定位'],
    worldview: ['世界观', '核心改动'],
    synopsis: ['故事梗概', '故事梗概'],
    first_ten_episodes: ['前 10 集策略', '前 10 集策略'],
    risks: ['风险与取舍', '风险与取舍'],
  };
  return isIp ? map[key][1] : map[key][0];
}

export default function ProjectWorkspaceStep({
  draft,
  onDraftChange,
  onBack,
  onToast,
}: ProjectWorkspaceStepProps) {
  const [activeTab, setActiveTab] = useState<ProjectTab>('synopsis');
  const [saving, setSaving] = useState(false);
  const [aiPanelOpen, setAiPanelOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const [synopsisRegen, setSynopsisRegen] = useState<SynopsisFieldKey | 'all' | null>(null);
  const [activeSynopsisField, setActiveSynopsisField] = useState<SynopsisFieldKey | null>(null);

  const [activeCharacterId, setActiveCharacterId] = useState<string | null>(null);
  const [activeEpisodeNo, setActiveEpisodeNo] = useState<number | null>(1);
  const [activeSceneId, setActiveSceneId] = useState<string | null>(null);

  const isIp = draft.taskType === 'ip_adaptation';
  const isBusy = loading || synopsisRegen !== null;

  const synopsisScopeItems = useMemo((): ProjectScopeOption[] => {
    const items: ProjectScopeOption[] = [
      { key: 'highlights', label: isIp ? '改编定位' : '核心亮点' },
      { key: 'worldview', label: isIp ? '核心改动' : '世界观' },
    ];
    if (isIp) {
      items.push(
        { key: 'first_ten_episodes', label: '前 10 集策略' },
        { key: 'risks', label: '风险与取舍' },
      );
    }
    items.push({ key: 'synopsis', label: '故事梗概' });
    return items;
  }, [isIp]);

  const activeSynopsisLabel = activeSynopsisField
    ? synopsisFieldLabel(draft, activeSynopsisField)
    : null;

  const handleSave = async () => {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 500));
    setSaving(false);
    const tabLabel = PROJECT_TABS.find((t) => t.id === activeTab)?.label ?? '项目';
    onToast(`${tabLabel}已保存`);
  };

  const handleCopy = async () => {
    try {
      if (activeTab === 'synopsis') {
        await navigator.clipboard.writeText(buildSynopsisMarkdown(draft));
        onToast('已复制故事梗概');
      } else {
        onToast('复制功能 Mock 未实现');
      }
    } catch {
      onToast('复制失败');
    }
  };

  const handleSynopsisRegen = async (key: SynopsisFieldKey | 'all', userPrompt = '') => {
    setSynopsisRegen(key);
    try {
      if (key === 'all') {
        const patch = await mockRegenerateFullSynopsis(draft, userPrompt);
        onDraftChange(patch);
      } else {
        const patch = await mockRegenerateSynopsisField(draft, key, userPrompt);
        onDraftChange(patch);
      }
    } finally {
      setSynopsisRegen(null);
    }
  };

  const handleGenerateCharacters = async () => {
    setLoading(true);
    try {
      const characters = await mockGenerateCharacters(draft);
      onDraftChange({ characters, charactersReady: true });
      setActiveCharacterId(characters[0]?.id ?? null);
      onToast('人物设定已生成');
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateEpisodes = async () => {
    setLoading(true);
    try {
      const episodes = await mockGenerateEpisodes(draft);
      onDraftChange({ episodes, episodesReady: true });
      setActiveEpisodeNo(1);
      onToast('前 10 集大纲已生成');
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateScriptEpisode = async (episodeNo: number) => {
    setLoading(true);
    try {
      const scriptEp = await mockGenerateScriptEpisode(draft, episodeNo);
      const rest = draft.scriptEpisodes.filter((e) => e.episodeNo !== episodeNo);
      onDraftChange({
        scriptEpisodes: [...rest, scriptEp].sort((a, b) => a.episodeNo - b.episodeNo),
        scriptReady: true,
        activeEpisodeNo: episodeNo,
      });
      setActiveSceneId(scriptEp.scenes[0]?.id ?? null);
      onToast(`第 ${episodeNo} 集正文已生成`);
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmSynopsis = async () => {
    if (isBusy) return;
    onDraftChange({ synopsisConfirmed: true });
    onToast('故事梗概已确认，正在生成人物设定…');
    setActiveTab('characters');
    if (!draft.charactersReady) {
      await handleGenerateCharacters();
    }
  };

  const handleConfirmCharacters = async () => {
    if (isBusy) return;
    if (!draft.charactersReady) {
      onToast('请先生成人物设定');
      return;
    }
    onDraftChange({ charactersConfirmed: true });
    onToast('人物设定已确认，正在生成分集大纲…');
    setActiveTab('episodes');
    if (!draft.episodesReady) {
      await handleGenerateEpisodes();
    }
  };

  const handleConfirmEpisodes = async () => {
    if (isBusy) return;
    if (!draft.episodesReady) {
      onToast('请先生成分集大纲');
      return;
    }
    onDraftChange({ episodesConfirmed: true });
    onToast('分集大纲已确认，正在生成第 1 集正文…');
    setActiveTab('script');
    onDraftChange({ activeEpisodeNo: 1 });
    if (!draft.scriptEpisodes.some((e) => e.episodeNo === 1)) {
      await handleGenerateScriptEpisode(1);
    }
  };

  const handleConfirmScript = () => {
    if (isBusy) return;
    if (!draft.scriptReady) {
      onToast('请先生成至少一集正文');
      return;
    }
    onDraftChange({ scriptConfirmed: true });
    onToast('剧本正文已确认');
  };

  const aiPanelConfig = useMemo(() => {
    if (activeTab === 'synopsis') {
      const opts: ProjectScopeOption[] = [];
      if (activeSynopsisField && activeSynopsisLabel) {
        opts.push({ key: activeSynopsisField, label: `当前 · ${activeSynopsisLabel}` });
      }
      opts.push({ key: 'all', label: '全文' });
      for (const item of synopsisScopeItems) {
        if (item.key !== activeSynopsisField) opts.push(item);
      }
      const synopsisMentions = synopsisScopeItems.map((item) => ({
        key: item.key,
        label: item.label,
      }));
      return {
        welcomeMessage:
          '告诉我你想怎么改梗概，选择范围后发送；输入 @ 可指定段落。例如：冲突再狠一点。',
        scopeOptions: opts,
        activeScopeKey: activeSynopsisField,
        activeScopeLabel: activeSynopsisLabel,
        syncFocusFromEditor: true,
        mentionOptions: synopsisMentions,
        scopeLabel: '优化范围',
        inputPlaceholder: '描述修改想法…',
        onSubmit: async (scopeKey: string, prompt: string, mentionKeys: string[]) => {
          if (mentionKeys.length > 0) {
            setSynopsisRegen(mentionKeys[0] as SynopsisFieldKey);
            try {
              for (const field of mentionKeys) {
                const patch = await mockRegenerateSynopsisField(
                  draft,
                  field as SynopsisFieldKey,
                  prompt,
                );
                onDraftChange(patch);
              }
            } finally {
              setSynopsisRegen(null);
            }
            return;
          }
          await handleSynopsisRegen(scopeKey as SynopsisFieldKey | 'all', prompt);
        },
      };
    }

    if (activeTab === 'characters' && draft.charactersReady) {
      const opts: ProjectScopeOption[] = [
        { key: 'all', label: '全部人物' },
        ...draft.characters.map((c) => ({ key: c.id, label: c.name })),
      ];
      return {
        welcomeMessage:
          '选择人物后，输入 @ 可指定优化维度（如人物关系）。也可直接描述整体调整。',
        scopeOptions: opts,
        syncFocusFromEditor: false,
        mentionOptions: CHARACTER_MENTION_FIELDS,
        scopeLabel: '调整人物',
        inputPlaceholder: '想怎么改这个人？',
        onSubmit: async (scopeKey: string, prompt: string, mentionKeys: string[]) => {
          setLoading(true);
          try {
            if (scopeKey === 'all') {
              const chars = await mockGenerateCharacters(draft, prompt);
              onDraftChange({ characters: chars });
              return;
            }
            const char = draft.characters.find((c) => c.id === scopeKey);
            if (!char) return;

            if (mentionKeys.length > 0) {
              let updated = char;
              for (const field of mentionKeys) {
                updated = await mockRegenerateCharacterField(
                  updated,
                  field as CharacterFieldKey,
                  prompt,
                );
              }
              onDraftChange({
                characters: draft.characters.map((c) =>
                  c.id === scopeKey ? updated : c,
                ),
              });
            } else {
              const updated = await mockRegenerateCharacter(char, prompt);
              onDraftChange({
                characters: draft.characters.map((c) =>
                  c.id === scopeKey ? updated : c,
                ),
              });
            }
          } finally {
            setLoading(false);
          }
        },
      };
    }

    if (activeTab === 'episodes' && draft.episodesReady) {
      const opts: ProjectScopeOption[] = [
        { key: 'all', label: '全部集纲' },
        ...draft.episodes.map((e) => ({
          key: String(e.episodeNo),
          label: `第 ${e.episodeNo} 集`,
        })),
      ];
      return {
        welcomeMessage:
          '选择集数后，输入 @ 可指定字段（如投流片段）；也可描述整集或全部集纲调整。',
        scopeOptions: opts,
        syncFocusFromEditor: false,
        mentionOptions: EPISODE_MENTION_FIELDS,
        scopeLabel: '调整集纲',
        inputPlaceholder: '本集想怎么改？',
        onSubmit: async (scopeKey: string, prompt: string, mentionKeys: string[]) => {
          setLoading(true);
          try {
            if (scopeKey === 'all') {
              const episodes = await mockGenerateEpisodes(draft, prompt);
              onDraftChange({ episodes });
              return;
            }
            const ep = draft.episodes.find((e) => e.episodeNo === Number(scopeKey));
            if (!ep) return;

            if (mentionKeys.length > 0) {
              let updated = ep;
              for (const field of mentionKeys) {
                updated = await mockRegenerateEpisodeField(
                  updated,
                  field as EpisodeFieldKey,
                  prompt,
                );
              }
              onDraftChange({
                episodes: draft.episodes.map((e) =>
                  e.episodeNo === updated.episodeNo ? updated : e,
                ),
              });
            } else {
              const updated = await mockRegenerateEpisode(ep, prompt);
              onDraftChange({
                episodes: draft.episodes.map((e) =>
                  e.episodeNo === updated.episodeNo ? updated : e,
                ),
              });
            }
          } finally {
            setLoading(false);
          }
        },
      };
    }

    if (activeTab === 'script' && draft.episodesReady) {
      const epNo = draft.activeEpisodeNo;
      const scriptEp = draft.scriptEpisodes.find((e) => e.episodeNo === epNo);
      const opts: ProjectScopeOption[] = scriptEp
        ? [
            { key: 'episode', label: `第 ${epNo} 集全文` },
            ...scriptEp.scenes.map((s) => ({
              key: s.id,
              label: `场 ${s.sceneNo}`,
            })),
          ]
        : [{ key: 'episode', label: `第 ${epNo} 集全文` }];
      return {
        welcomeMessage: '选择场次后，输入 @ 可指定场头或正文；也可描述整场或整集调整。',
        scopeOptions: opts,
        syncFocusFromEditor: false,
        mentionOptions: SCRIPT_SCENE_MENTION_FIELDS,
        scopeLabel: '调整正文',
        inputPlaceholder: '这场戏想怎么改？',
        onSubmit: async (scopeKey: string, prompt: string, mentionKeys: string[]) => {
          if (!scriptEp) {
            await handleGenerateScriptEpisode(epNo);
            return;
          }
          setLoading(true);
          try {
            if (scopeKey === 'episode') {
              await handleGenerateScriptEpisode(epNo);
              return;
            }
            const scene = scriptEp.scenes.find((s) => s.id === scopeKey);
            if (!scene) return;

            if (mentionKeys.length > 0) {
              let updated = scene;
              for (const field of mentionKeys) {
                updated = await mockRegenerateScriptSceneField(
                  updated,
                  field as 'heading' | 'content',
                  prompt,
                );
              }
              onDraftChange({
                scriptEpisodes: draft.scriptEpisodes.map((e) =>
                  e.episodeNo === epNo
                    ? {
                        ...e,
                        scenes: e.scenes.map((s) => (s.id === scopeKey ? updated : s)),
                      }
                    : e,
                ),
              });
            } else {
              const updated = await mockRegenerateScriptScene(scene, prompt);
              onDraftChange({
                scriptEpisodes: draft.scriptEpisodes.map((e) =>
                  e.episodeNo === epNo
                    ? {
                        ...e,
                        scenes: e.scenes.map((s) => (s.id === scopeKey ? updated : s)),
                      }
                    : e,
                ),
              });
            }
          } finally {
            setLoading(false);
          }
        },
      };
    }

    return null;
  }, [
    activeTab,
    activeSynopsisField,
    activeSynopsisLabel,
    draft,
    synopsisScopeItems,
  ]);

  useEffect(() => {
    if (!aiPanelConfig) setAiPanelOpen(false);
  }, [aiPanelConfig]);

  const tabHint =
    activeTab === 'synopsis'
      ? '故事梗概 → 人物 → 分集 → 正文，按流水线逐步打磨'
      : activeTab === 'characters'
        ? '生成后可编辑人设，或用 AI 灵感微调'
        : activeTab === 'episodes'
          ? '前 10 集字段对齐观察报告，支持单集展开编辑'
          : '按集生成正文，左侧切换集数';

  return (
    <div className="synopsis-page">
      <header className="synopsis-header">
        <div className="synopsis-header-top">
          <button type="button" className="btn-sm" onClick={onBack}>← 返回策划结果</button>
          <div className="synopsis-header-actions">
            {aiPanelConfig && (
              <button
                type="button"
                className={`btn-ai${isBusy ? ' loading' : ''}${aiPanelOpen ? ' btn-ai-open' : ''}`}
                disabled={isBusy}
                onClick={() => setAiPanelOpen((v) => !v)}
              >
                <span className="btn-ai-icon" aria-hidden="true">✦</span>
                <span className="btn-ai-text">
                  {isBusy ? 'AI 生成中…' : aiPanelOpen ? '灵感中' : 'AI 灵感'}
                </span>
              </button>
            )}
            <button type="button" className="btn-sm" onClick={handleCopy}>复制</button>
            <button
              type="button"
              className="btn-primary btn-sm"
              disabled={saving || isBusy}
              onClick={handleSave}
            >
              {saving ? '保存中…' : '保存'}
            </button>
          </div>
        </div>
        <div className="synopsis-title-row">
          <input
            type="text"
            className="synopsis-title-input"
            value={draft.title}
            onChange={(e) => onDraftChange({ title: e.target.value })}
            aria-label="剧名"
          />
          <span className="synopsis-source-badge">{draft.sourceLabel}</span>
        </div>
        <p className="synopsis-header-hint">
          来自策划 {draft.planIndex} · {tabHint}
        </p>
      </header>

      <nav className="project-tabs" aria-label="项目模块">
        {PROJECT_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`project-tab${activeTab === tab.id ? ' active' : ''}`}
            aria-current={activeTab === tab.id ? 'page' : undefined}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
            {tab.id === 'characters' && draft.charactersReady && (
              <span className={`project-tab-dot${draft.charactersConfirmed ? ' confirmed' : ''}`} aria-label="已生成" />
            )}
            {tab.id === 'episodes' && draft.episodesReady && (
              <span className={`project-tab-dot${draft.episodesConfirmed ? ' confirmed' : ''}`} aria-label="已生成" />
            )}
            {tab.id === 'script' && draft.scriptReady && (
              <span className={`project-tab-dot${draft.scriptConfirmed ? ' confirmed' : ''}`} aria-label="已生成" />
            )}
          </button>
        ))}
      </nav>

      <div className={`synopsis-layout${aiPanelOpen && aiPanelConfig ? ' synopsis-layout-ai' : ''}`}>
        <aside className="synopsis-sidebar">
          <h2 className="synopsis-sidebar-title">项目参数</h2>
          <dl className="synopsis-meta-list">
            <div>
              <dt>目标受众</dt>
              <dd>{draft.audience}</dd>
            </div>
            <div>
              <dt>策划方案</dt>
              <dd>方案 {draft.planIndex}</dd>
            </div>
            <div>
              <dt>流水线</dt>
              <dd className="pipeline-status">
                <span className={draft.synopsisConfirmed ? 'done' : ''}>梗概</span>
                <span className={draft.charactersConfirmed ? 'done' : draft.charactersReady ? 'ready' : ''}>人物</span>
                <span className={draft.episodesConfirmed ? 'done' : draft.episodesReady ? 'ready' : ''}>分集</span>
                <span className={draft.scriptConfirmed ? 'done' : draft.scriptReady ? 'ready' : ''}>正文</span>
              </dd>
            </div>
          </dl>
          <div className="synopsis-tag-list">
            {draft.tags.map((t) => (
              <span key={t} className="result-tag">#{t}</span>
            ))}
          </div>

          {activeTab === 'script' && draft.episodesReady && (
            <div className="script-episode-nav">
              <h3 className="synopsis-sidebar-subtitle">集数</h3>
              <div className="script-episode-nav-list">
                {draft.episodes.map((ep) => (
                  <button
                    key={ep.id}
                    type="button"
                    className={`script-episode-nav-item${draft.activeEpisodeNo === ep.episodeNo ? ' active' : ''}${
                      draft.scriptEpisodes.some((s) => s.episodeNo === ep.episodeNo) ? ' has-script' : ''
                    }`}
                    onClick={() => {
                      onDraftChange({ activeEpisodeNo: ep.episodeNo });
                      setActiveSceneId(null);
                    }}
                  >
                    第 {ep.episodeNo} 集
                  </button>
                ))}
              </div>
            </div>
          )}
        </aside>

        <div className="synopsis-editor-wrap">
          <div className="synopsis-editor">
            {activeTab === 'synopsis' && (
              <ProjectSynopsisTab
                draft={draft}
                isIp={isIp}
                activeField={activeSynopsisField}
                regenerating={synopsisRegen}
                onDraftChange={onDraftChange}
                onFocusField={setActiveSynopsisField}
              />
            )}

            {activeTab === 'characters' && (
              <ProjectCharactersTab
                draft={draft}
                generating={loading}
                activeCharacterId={activeCharacterId}
                onSelectCharacter={setActiveCharacterId}
                onDraftChange={onDraftChange}
                onGenerate={handleGenerateCharacters}
              />
            )}

            {activeTab === 'episodes' && (
              <ProjectEpisodesTab
                draft={draft}
                generating={loading}
                activeEpisodeNo={activeEpisodeNo}
                onSelectEpisode={setActiveEpisodeNo}
                onDraftChange={onDraftChange}
                onGenerate={handleGenerateEpisodes}
              />
            )}

            {activeTab === 'script' && (
              <ProjectScriptTab
                draft={draft}
                generating={loading}
                activeSceneId={activeSceneId}
                onSelectScene={setActiveSceneId}
                onDraftChange={onDraftChange}
                onGenerateEpisode={handleGenerateScriptEpisode}
              />
            )}
          </div>

          <div className="project-confirm-footer">
            {activeTab === 'synopsis' && (
              <>
                <p className="project-confirm-hint">
                  {draft.synopsisConfirmed
                    ? '故事梗概已确认，可继续打磨人物设定'
                    : '确认梗概后将自动生成人物设定'}
                </p>
                <button
                  type="button"
                  className="btn-primary project-confirm-btn"
                  disabled={isBusy || draft.synopsisConfirmed}
                  onClick={handleConfirmSynopsis}
                >
                  {draft.synopsisConfirmed ? '已确认梗概' : isBusy ? '生成中…' : '确认梗概'}
                </button>
              </>
            )}
            {activeTab === 'characters' && (
              <>
                <p className="project-confirm-hint">
                  {draft.charactersConfirmed
                    ? '人物设定已确认，可继续打磨分集大纲'
                    : draft.charactersReady
                      ? '确认后将自动生成前 10 集分集大纲'
                      : '可先 AI 生成人物，或返回梗概确认后自动生成'}
                </p>
                <button
                  type="button"
                  className="btn-primary project-confirm-btn"
                  disabled={isBusy || draft.charactersConfirmed || !draft.charactersReady}
                  onClick={handleConfirmCharacters}
                >
                  {draft.charactersConfirmed ? '已确认人物' : '确认人物'}
                </button>
              </>
            )}
            {activeTab === 'episodes' && (
              <>
                <p className="project-confirm-hint">
                  {draft.episodesConfirmed
                    ? '分集大纲已确认，可继续打磨正文'
                    : draft.episodesReady
                      ? '确认后将自动生成第 1 集正文'
                      : '请先生成分集大纲'}
                </p>
                <button
                  type="button"
                  className="btn-primary project-confirm-btn"
                  disabled={isBusy || draft.episodesConfirmed || !draft.episodesReady}
                  onClick={handleConfirmEpisodes}
                >
                  {draft.episodesConfirmed ? '已确认分集' : '确认分集'}
                </button>
              </>
            )}
            {activeTab === 'script' && (
              <>
                <p className="project-confirm-hint">
                  {draft.scriptConfirmed
                    ? '剧本正文已确认，流水线 Mock 完成'
                    : draft.scriptReady
                      ? '确认本阶段创作，标记正文定稿'
                      : '请先生成至少一集正文'}
                </p>
                <button
                  type="button"
                  className="btn-primary project-confirm-btn"
                  disabled={isBusy || draft.scriptConfirmed || !draft.scriptReady}
                  onClick={handleConfirmScript}
                >
                  {draft.scriptConfirmed ? '已确认正文' : '确认正文'}
                </button>
              </>
            )}
          </div>
        </div>

        {aiPanelOpen && aiPanelConfig && (
          <ProjectAiPanel
            loading={isBusy}
            welcomeMessage={aiPanelConfig.welcomeMessage}
            scopeOptions={aiPanelConfig.scopeOptions}
            activeScopeKey={'activeScopeKey' in aiPanelConfig ? aiPanelConfig.activeScopeKey : null}
            activeScopeLabel={'activeScopeLabel' in aiPanelConfig ? aiPanelConfig.activeScopeLabel : null}
            syncFocusFromEditor={aiPanelConfig.syncFocusFromEditor}
            mentionOptions={aiPanelConfig.mentionOptions}
            scopeLabel={aiPanelConfig.scopeLabel}
            inputPlaceholder={aiPanelConfig.inputPlaceholder}
            onClose={() => setAiPanelOpen(false)}
            onSubmit={aiPanelConfig.onSubmit}
          />
        )}
      </div>
    </div>
  );
}

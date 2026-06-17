import type { ProjectDraft, ScriptScene } from '../../types';

interface ProjectScriptTabProps {
  draft: ProjectDraft;
  generating: boolean;
  activeSceneId: string | null;
  onSelectScene: (id: string | null) => void;
  onDraftChange: (patch: Partial<ProjectDraft>) => void;
  onGenerateEpisode: (episodeNo: number) => void;
}

function updateScene(
  draft: ProjectDraft,
  episodeNo: number,
  sceneId: string,
  patch: Partial<ScriptScene>,
): ProjectDraft['scriptEpisodes'] {
  return draft.scriptEpisodes.map((ep) => {
    if (ep.episodeNo !== episodeNo) return ep;
    return {
      ...ep,
      scenes: ep.scenes.map((s) => (s.id === sceneId ? { ...s, ...patch } : s)),
    };
  });
}

export default function ProjectScriptTab({
  draft,
  generating,
  activeSceneId,
  onSelectScene,
  onDraftChange,
  onGenerateEpisode,
}: ProjectScriptTabProps) {
  const episodeNo = draft.activeEpisodeNo;
  const scriptEp = draft.scriptEpisodes.find((e) => e.episodeNo === episodeNo);
  const outlineEp = draft.episodes.find((e) => e.episodeNo === episodeNo);

  if (!draft.episodesReady) {
    return (
      <div className="project-empty-state">
        <h3>剧本正文</h3>
        <p>请先生成分集大纲，再按集生成场次正文。</p>
      </div>
    );
  }

  if (!scriptEp) {
    return (
      <div className="project-empty-state">
        <h3>第 {episodeNo} 集正文</h3>
        <p>
          {outlineEp
            ? `基于「${outlineEp.title}」集纲生成对白与动作描写。`
            : '选择左侧集数后生成正文。'}
        </p>
        <button
          type="button"
          className="btn-primary"
          disabled={generating}
          onClick={() => onGenerateEpisode(episodeNo)}
        >
          {generating ? 'AI 生成中…' : `✦ AI 生成第 ${episodeNo} 集正文`}
        </button>
      </div>
    );
  }

  return (
    <div className="script-episode-editor">
      <header className="script-episode-head">
        <h3>第 {scriptEp.episodeNo} 集 · {scriptEp.title}</h3>
        <button
          type="button"
          className="btn-sm"
          disabled={generating}
          onClick={() => onGenerateEpisode(episodeNo)}
        >
          重新生成本集
        </button>
      </header>

      <div className="script-scenes">
        {scriptEp.scenes.map((scene) => (
          <section
            key={scene.id}
            className={`script-scene${activeSceneId === scene.id ? ' active' : ''}`}
            onClick={() => onSelectScene(scene.id)}
          >
            <div className="script-scene-head">
              <span className="script-scene-no">场 {scene.sceneNo}</span>
              <input
                type="text"
                className="script-scene-heading"
                value={scene.heading}
                onChange={(e) =>
                  onDraftChange({
                    scriptEpisodes: updateScene(draft, episodeNo, scene.id, {
                      heading: e.target.value,
                    }),
                  })
                }
                onClick={(e) => e.stopPropagation()}
              />
            </div>
            <textarea
              className="pure-form-textarea script-scene-body"
              rows={8}
              value={scene.content}
              onChange={(e) =>
                onDraftChange({
                  scriptEpisodes: updateScene(draft, episodeNo, scene.id, {
                    content: e.target.value,
                  }),
                })
              }
            />
          </section>
        ))}
      </div>
    </div>
  );
}

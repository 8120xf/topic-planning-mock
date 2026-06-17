import { useState } from 'react';
import type { EpisodeOutline, ProjectDraft } from '../../types';

const EPISODE_FIELDS: Array<{
  key: keyof EpisodeOutline;
  label: string;
  rows: number;
}> = [
  { key: 'core_event', label: '本集核心事件', rows: 3 },
  { key: 'opening_method', label: '开头方式', rows: 2 },
  { key: 'conflict_targets', label: '主要冲突对象', rows: 2 },
  { key: 'relationship_change', label: '人物关系变化', rows: 2 },
  { key: 'information_gain', label: '信息增量', rows: 2 },
  { key: 'ending_method', label: '结尾方式', rows: 2 },
  { key: 'traffic_clip', label: '投流片段', rows: 2 },
];

interface ProjectEpisodesTabProps {
  draft: ProjectDraft;
  generating: boolean;
  activeEpisodeNo: number | null;
  onSelectEpisode: (no: number | null) => void;
  onDraftChange: (patch: Partial<ProjectDraft>) => void;
  onGenerate: () => void;
}

function updateEpisode(
  episodes: EpisodeOutline[],
  episodeNo: number,
  patch: Partial<EpisodeOutline>,
): EpisodeOutline[] {
  return episodes.map((e) => (e.episodeNo === episodeNo ? { ...e, ...patch } : e));
}

export default function ProjectEpisodesTab({
  draft,
  generating,
  activeEpisodeNo,
  onSelectEpisode,
  onDraftChange,
  onGenerate,
}: ProjectEpisodesTabProps) {
  const [expandedNo, setExpandedNo] = useState<number | null>(1);

  if (!draft.episodesReady) {
    return (
      <div className="project-empty-state">
        <h3>分集大纲</h3>
        <p>按前 10 集观察报告字段拆解：核心事件、冲突、关系变化、投流片段等。</p>
        <button
          type="button"
          className="btn-primary"
          disabled={generating}
          onClick={onGenerate}
        >
          {generating ? 'AI 生成中…' : '✦ AI 生成前 10 集大纲'}
        </button>
      </div>
    );
  }

  return (
    <div className="episode-outline-list">
      {draft.episodes.map((ep) => {
        const open = expandedNo === ep.episodeNo;
        const isActive = activeEpisodeNo === ep.episodeNo;
        return (
          <section
            key={ep.id}
            className={`episode-outline-card${open ? ' open' : ''}${isActive ? ' active' : ''}`}
          >
            <button
              type="button"
              className="episode-outline-head"
              onClick={() => {
                setExpandedNo(open ? null : ep.episodeNo);
                onSelectEpisode(ep.episodeNo);
              }}
            >
              <span className="episode-outline-no">第 {ep.episodeNo} 集</span>
              <span className="episode-outline-title">{ep.title}</span>
              <span className="episode-outline-chevron" aria-hidden="true">{open ? '▾' : '▸'}</span>
            </button>

            {open && (
              <div className="episode-outline-body">
                <label className="episode-title-edit">
                  <span>集标题</span>
                  <input
                    type="text"
                    className="pure-form-input"
                    value={ep.title}
                    onChange={(e) =>
                      onDraftChange({
                        episodes: updateEpisode(draft.episodes, ep.episodeNo, {
                          title: e.target.value,
                        }),
                      })
                    }
                  />
                </label>

                {EPISODE_FIELDS.map((field) => (
                  <label key={field.key} className="episode-field">
                    <span className="episode-field-label">{field.label}</span>
                    <textarea
                      className="pure-form-textarea episode-field-input"
                      rows={field.rows}
                      value={ep[field.key] as string}
                      onChange={(e) =>
                        onDraftChange({
                          episodes: updateEpisode(draft.episodes, ep.episodeNo, {
                            [field.key]: e.target.value,
                          }),
                        })
                      }
                    />
                  </label>
                ))}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}

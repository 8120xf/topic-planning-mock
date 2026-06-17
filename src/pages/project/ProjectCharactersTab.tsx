import type { CharacterProfile, ProjectDraft } from '../../types';

interface ProjectCharactersTabProps {
  draft: ProjectDraft;
  generating: boolean;
  activeCharacterId: string | null;
  onSelectCharacter: (id: string | null) => void;
  onDraftChange: (patch: Partial<ProjectDraft>) => void;
  onGenerate: () => void;
}

function updateCharacter(
  characters: CharacterProfile[],
  id: string,
  patch: Partial<CharacterProfile>,
): CharacterProfile[] {
  return characters.map((c) => (c.id === id ? { ...c, ...patch } : c));
}

export default function ProjectCharactersTab({
  draft,
  generating,
  activeCharacterId,
  onSelectCharacter,
  onDraftChange,
  onGenerate,
}: ProjectCharactersTabProps) {
  if (!draft.charactersReady) {
    return (
      <div className="project-empty-state">
        <h3>人物设定</h3>
        <p>基于故事梗概生成主角、反派与关键配角的人设、欲望与关系网。</p>
        <button
          type="button"
          className="btn-primary"
          disabled={generating}
          onClick={onGenerate}
        >
          {generating ? 'AI 生成中…' : '✦ AI 生成人物设定'}
        </button>
      </div>
    );
  }

  return (
    <div className="character-grid">
      {draft.characters.map((char) => (
        <article
          key={char.id}
          className={`character-card${activeCharacterId === char.id ? ' active' : ''}`}
          onClick={() => onSelectCharacter(char.id)}
        >
          <header className="character-card-head">
            <input
              className="character-name-input"
              value={char.name}
              aria-label="人物名"
              onChange={(e) =>
                onDraftChange({
                  characters: updateCharacter(draft.characters, char.id, {
                    name: e.target.value,
                  }),
                })
              }
              onClick={(e) => e.stopPropagation()}
            />
            <span className="character-role-badge">{char.role}</span>
          </header>

          <dl className="character-fields">
            <div>
              <dt>人设标签</dt>
              <dd>
                <textarea
                  className="pure-form-textarea character-field-input"
                  rows={2}
                  value={char.archetype}
                  onChange={(e) =>
                    onDraftChange({
                      characters: updateCharacter(draft.characters, char.id, {
                        archetype: e.target.value,
                      }),
                    })
                  }
                />
              </dd>
            </div>
            <div>
              <dt>核心欲望</dt>
              <dd>
                <textarea
                  className="pure-form-textarea character-field-input"
                  rows={2}
                  value={char.desire}
                  onChange={(e) =>
                    onDraftChange({
                      characters: updateCharacter(draft.characters, char.id, {
                        desire: e.target.value,
                      }),
                    })
                  }
                />
              </dd>
            </div>
            <div>
              <dt>恐惧 / 软肋</dt>
              <dd>
                <textarea
                  className="pure-form-textarea character-field-input"
                  rows={2}
                  value={char.fear}
                  onChange={(e) =>
                    onDraftChange({
                      characters: updateCharacter(draft.characters, char.id, {
                        fear: e.target.value,
                      }),
                    })
                  }
                />
              </dd>
            </div>
            <div>
              <dt>人物关系</dt>
              <dd>
                <textarea
                  className="pure-form-textarea character-field-input"
                  rows={2}
                  value={char.relationship}
                  onChange={(e) =>
                    onDraftChange({
                      characters: updateCharacter(draft.characters, char.id, {
                        relationship: e.target.value,
                      }),
                    })
                  }
                />
              </dd>
            </div>
            <div>
              <dt>记忆点 / 商业钩子</dt>
              <dd>
                <textarea
                  className="pure-form-textarea character-field-input"
                  rows={3}
                  value={char.hook}
                  onChange={(e) =>
                    onDraftChange({
                      characters: updateCharacter(draft.characters, char.id, {
                        hook: e.target.value,
                      }),
                    })
                  }
                />
              </dd>
            </div>
          </dl>
        </article>
      ))}
    </div>
  );
}

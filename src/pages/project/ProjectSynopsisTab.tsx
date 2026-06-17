import SynopsisFieldBlock from '../../components/SynopsisFieldBlock';
import type { ProjectDraft } from '../../types';
import type { SynopsisFieldKey } from '../../data/mockSynopsisRegen';

interface ProjectSynopsisTabProps {
  draft: ProjectDraft;
  isIp: boolean;
  activeField: SynopsisFieldKey | null;
  regenerating: SynopsisFieldKey | 'all' | null;
  onDraftChange: (patch: Partial<ProjectDraft>) => void;
  onFocusField: (key: SynopsisFieldKey) => void;
}

export default function ProjectSynopsisTab({
  draft,
  isIp,
  activeField,
  regenerating,
  onDraftChange,
  onFocusField,
}: ProjectSynopsisTabProps) {
  return (
    <>
      <SynopsisFieldBlock
        fieldKey="highlights"
        label={isIp ? '改编定位' : '核心亮点'}
        value={draft.highlights}
        onChange={(v) => onDraftChange({ highlights: v })}
        onFocusField={onFocusField}
        focused={activeField === 'highlights'}
        aiLoading={regenerating === 'highlights'}
        rows={3}
      />

      <SynopsisFieldBlock
        fieldKey="worldview"
        label={isIp ? '核心改动' : '世界观'}
        value={draft.worldview}
        onChange={(v) => onDraftChange({ worldview: v })}
        onFocusField={onFocusField}
        focused={activeField === 'worldview'}
        aiLoading={regenerating === 'worldview'}
        rows={4}
      />

      {isIp && (
        <SynopsisFieldBlock
          fieldKey="first_ten_episodes"
          label="前 10 集策略"
          hint="开篇钩子与首个付费点节奏"
          value={draft.first_ten_episodes ?? ''}
          onChange={(v) => onDraftChange({ first_ten_episodes: v })}
          onFocusField={onFocusField}
          focused={activeField === 'first_ten_episodes'}
          aiLoading={regenerating === 'first_ten_episodes'}
          rows={4}
        />
      )}

      {isIp && (
        <SynopsisFieldBlock
          fieldKey="risks"
          label="风险与取舍"
          hint="改编可能流失的原著粉点与审查风险"
          value={draft.risks ?? ''}
          onChange={(v) => onDraftChange({ risks: v })}
          onFocusField={onFocusField}
          focused={activeField === 'risks'}
          aiLoading={regenerating === 'risks'}
          rows={3}
        />
      )}

      <SynopsisFieldBlock
        fieldKey="synopsis"
        label="故事梗概"
        hint={
          isIp
            ? '短剧化主线与分阶段节奏，供主编评审与后续大纲生成'
            : '完整故事走向，供主编评审与后续大纲生成'
        }
        value={draft.synopsis}
        onChange={(v) => onDraftChange({ synopsis: v })}
        onFocusField={onFocusField}
        focused={activeField === 'synopsis'}
        aiLoading={regenerating === 'synopsis'}
        rows={10}
        main
      />

      {draft.charactersReady && (
        <div className="synopsis-next-hint synopsis-next-hint-success">
          <span className="synopsis-next-label">流水线进度</span>
          <span>人物设定已生成 → 可继续打磨分集大纲与正文</span>
        </div>
      )}
    </>
  );
}

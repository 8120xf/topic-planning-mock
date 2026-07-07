import { useRef, useState } from 'react';
import type { TopicPlanForm } from '../types';
import type { PickerType } from '../components/ParamPicker';
import ParamPicker from '../components/ParamPicker';
import BrandHero from '../components/BrandHero';
import { CREATION_CENTER_BRAND, TASK_TYPE_META } from '../constants';
import { validateTopicForm } from '../utils/validateTopicForm';

interface FormStepProps {
  form: TopicPlanForm;
  onChange: (patch: Partial<TopicPlanForm>) => void;
  onStart: () => void;
  onSkip?: () => void;
  showSkip?: boolean;
  startButtonLabel?: string;
}

function validate(form: TopicPlanForm): string | null {
  return validateTopicForm(form);
}

export default function FormStep({
  form,
  onChange,
  onStart,
  onSkip,
  showSkip = true,
  startButtonLabel = '开始策划 50% ✈',
}: FormStepProps) {
  const [picker, setPicker] = useState<PickerType | null>(null);
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [error, setError] = useState<string | null>(null);
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const openPicker = (type: PickerType) => {
    setAnchorEl(btnRefs.current[type] ?? null);
    setPicker(type);
  };

  const handleStart = () => {
    const err = validate(form);
    if (err) {
      setError(err);
      return;
    }
    setError(null);
    onStart();
  };

  const toggleGenre = (label: string) => {
    const next = form.genre.includes(label)
      ? form.genre.filter((g) => g !== label)
      : [...form.genre, label];
    onChange({ genre: next });
  };

  const toggleCore = (s: string) => {
    const next = form.core_settings.includes(s)
      ? form.core_settings.filter((x) => x !== s)
      : [...form.core_settings, s];
    onChange({ core_settings: next });
  };

  const toggleStyle = (s: string) => {
    const next = form.style_elements.includes(s)
      ? form.style_elements.filter((x) => x !== s)
      : [...form.style_elements, s];
    onChange({ style_elements: next });
  };

  const topicMeta = TASK_TYPE_META.topic_planning;

  return (
    <div className="form-step">
      <div className="form-step-inner">
        <BrandHero
          badge={CREATION_CENTER_BRAND.badge}
          tagline={CREATION_CENTER_BRAND.tagline}
          slogan={topicMeta.slogan}
          sloganSub={topicMeta.sloganSub}
          desc="对话式轻表单：选参数或输入想法，AI 一次生成三套可对比方案；也可跳过表单直接对话微调。"
          steps={CREATION_CENTER_BRAND.steps}
          topAction={
            <a className="creation-hero-link" href="/creation-center">
              创作中心 →
            </a>
          }
        />

        <div className="form-card">
        <textarea
          className="form-textarea"
          placeholder="选择下方的题材设定或输入您的想法，AI 将自动生成三套剧本策划方案"
          value={form.free_idea}
          onChange={(e) => onChange({ free_idea: e.target.value })}
        />

        <div className="form-toolbar">
          <div className="form-toolbar-left">
            <button
              type="button"
              ref={(el) => { btnRefs.current.audience = el; }}
              className={`toolbar-btn${form.audience ? ' has-value' : ''}`}
              onClick={() => openPicker('audience')}
            >
              👤 目标受众{form.audience ? ` · ${form.audience}` : ''}
            </button>
            <button
              type="button"
              ref={(el) => { btnRefs.current.genre = el; }}
              className={`toolbar-btn${form.genre.length ? ' has-value' : ''}`}
              onClick={() => openPicker('genre')}
            >
              🏷 题材类型{form.genre.length ? ` · ${form.genre.length}` : ''}
            </button>
            <button
              type="button"
              ref={(el) => { btnRefs.current.core_settings = el; }}
              className={`toolbar-btn${form.core_settings.length ? ' has-value' : ''}`}
              onClick={() => openPicker('core_settings')}
            >
              ⚙ 核心设定{form.core_settings.length ? ` · ${form.core_settings.length}` : ''}
            </button>
            <button
              type="button"
              ref={(el) => { btnRefs.current.style_elements = el; }}
              className={`toolbar-btn${form.style_elements.length ? ' has-value' : ''}`}
              onClick={() => openPicker('style_elements')}
            >
              ✨ 风格元素{form.style_elements.length ? ` · ${form.style_elements.length}` : ''}
            </button>
          </div>
          <button type="button" className="btn-primary" onClick={handleStart}>
            {startButtonLabel}
          </button>
        </div>
      </div>

      {error && <p className="form-error">{error}</p>}

      {showSkip && onSkip && (
        <div className="form-skip">
          <button type="button" className="btn-ghost" onClick={onSkip}>
            跳过表单，直接对话 →
          </button>
        </div>
      )}

      {picker && (
        <ParamPicker
          type={picker}
          anchorEl={anchorEl}
          onClose={() => {
            setPicker(null);
            setAnchorEl(null);
          }}
          audience={form.audience}
          genre={form.genre}
          coreSettings={form.core_settings}
          styleElements={form.style_elements}
          onAudience={(v) => onChange({ audience: v as TopicPlanForm['audience'] })}
          onGenreToggle={toggleGenre}
          onCoreToggle={toggleCore}
          onStyleToggle={toggleStyle}
        />
      )}
      </div>
    </div>
  );
}

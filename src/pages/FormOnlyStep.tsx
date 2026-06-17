import { useRef, useState } from 'react';
import type { TopicPlanForm } from '../types';
import {
  CORE_SETTING_OPTIONS,
  STYLE_ELEMENT_OPTIONS,
  MAX_CORE_SETTINGS,
  MAX_STYLE_ELEMENTS,
} from '../data/topicPlanningOptions';
import { validateTopicForm } from '../utils/validateTopicForm';
import FormFieldTrigger, { SelectedTags } from '../components/FormFieldTrigger';
import AudiencePickerPopover from '../components/AudiencePickerPopover';
import GenrePickerPopover from '../components/GenrePickerPopover';
import ChipPickerPopover from '../components/ChipPickerPopover';

type OpenField = 'audience' | 'genre' | 'core' | 'style' | null;

interface FormOnlyStepProps {
  form: TopicPlanForm;
  onChange: (patch: Partial<TopicPlanForm>) => void;
  onStart: () => void;
}

export default function FormOnlyStep({ form, onChange, onStart }: FormOnlyStepProps) {
  const [error, setError] = useState<string | null>(null);
  const [openField, setOpenField] = useState<OpenField>(null);
  const [optionalExpanded, setOptionalExpanded] = useState(false);

  const audienceRef = useRef<HTMLButtonElement>(null);
  const genreRef = useRef<HTMLButtonElement>(null);
  const coreRef = useRef<HTMLButtonElement>(null);
  const styleRef = useRef<HTMLButtonElement>(null);

  const open = (field: OpenField) => setOpenField(field);
  const close = () => setOpenField(null);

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

  const handleStart = () => {
    const err = validateTopicForm(form);
    if (err) {
      setError(err);
      return;
    }
    setError(null);
    onStart();
  };

  const genreLabels = form.genre.map((g) => g.split('·')[1] || g);

  return (
    <div className="pure-form-page">
      <header className="pure-form-page-header">
        <h1 className="pure-form-page-title">选题策划</h1>
        <p className="pure-form-page-sub">
          填写下方参数，系统将生成三套可对比的剧本策划方案
        </p>
      </header>

      <div className="pure-form-sheet">
        {/* 目标受众 */}
        <section className="pure-form-section">
          <div className="pure-form-section-head">
            <h2 className="pure-form-label">目标受众</h2>
            <span className="pure-form-required">必填</span>
          </div>
          <FormFieldTrigger
            ref={audienceRef}
            open={openField === 'audience'}
            placeholder="请选择目标受众"
            onClick={() => open('audience')}
          >
            {form.audience ? (
              <span className="pure-form-field-trigger-single">{form.audience}</span>
            ) : undefined}
          </FormFieldTrigger>
          {openField === 'audience' && (
            <AudiencePickerPopover
              anchorEl={audienceRef.current}
              value={form.audience}
              onSelect={(v) => onChange({ audience: v as TopicPlanForm['audience'] })}
              onClose={close}
            />
          )}
        </section>

        {/* 题材类型 */}
        <section className="pure-form-section">
          <div className="pure-form-section-head">
            <h2 className="pure-form-label">题材类型</h2>
            <span className="pure-form-hint">最多 3 项</span>
            <span className="pure-form-required">必填</span>
          </div>
          <FormFieldTrigger
            ref={genreRef}
            open={openField === 'genre'}
            placeholder="请选择题材类型"
            onClick={() => open('genre')}
          >
            {form.genre.length > 0 ? (
              <SelectedTags items={genreLabels} onRemove={(label) => {
                const full = form.genre.find((g) => (g.split('·')[1] || g) === label);
                if (full) toggleGenre(full);
              }} />
            ) : undefined}
          </FormFieldTrigger>
          {openField === 'genre' && (
            <GenrePickerPopover
              anchorEl={genreRef.current}
              genre={form.genre}
              onToggle={toggleGenre}
              onClose={close}
            />
          )}
        </section>

        {/* 核心设定 */}
        <section className="pure-form-section">
          <div className="pure-form-section-head">
            <h2 className="pure-form-label">核心设定</h2>
            <span className="pure-form-hint">最多 {MAX_CORE_SETTINGS} 项</span>
            <span className="pure-form-required">必填</span>
          </div>
          <FormFieldTrigger
            ref={coreRef}
            open={openField === 'core'}
            placeholder="请选择核心设定"
            onClick={() => open('core')}
          >
            {form.core_settings.length > 0 ? (
              <SelectedTags items={form.core_settings} onRemove={toggleCore} />
            ) : undefined}
          </FormFieldTrigger>
          {openField === 'core' && (
            <ChipPickerPopover
              anchorEl={coreRef.current}
              title={`核心设定（最多 ${MAX_CORE_SETTINGS} 项）`}
              options={CORE_SETTING_OPTIONS}
              selected={form.core_settings}
              max={MAX_CORE_SETTINGS}
              onToggle={toggleCore}
              onClose={close}
            />
          )}
        </section>

        {/* 风格元素 */}
        <section className="pure-form-section">
          <div className="pure-form-section-head">
            <h2 className="pure-form-label">风格元素</h2>
            <span className="pure-form-hint">最多 {MAX_STYLE_ELEMENTS} 项</span>
            <span className="pure-form-required">必填</span>
          </div>
          <FormFieldTrigger
            ref={styleRef}
            open={openField === 'style'}
            placeholder="请选择风格元素"
            onClick={() => open('style')}
          >
            {form.style_elements.length > 0 ? (
              <SelectedTags items={form.style_elements} onRemove={toggleStyle} />
            ) : undefined}
          </FormFieldTrigger>
          {openField === 'style' && (
            <ChipPickerPopover
              anchorEl={styleRef.current}
              title={`风格元素（最多 ${MAX_STYLE_ELEMENTS} 项）`}
              options={STYLE_ELEMENT_OPTIONS}
              selected={form.style_elements}
              max={MAX_STYLE_ELEMENTS}
              onToggle={toggleStyle}
              onClose={close}
            />
          )}
        </section>

        <div className="pure-form-divider" />

        {/* 选填 — 默认折叠 */}
        <section className="pure-form-section">
          <button
            type="button"
            className={`pure-form-collapse-head${optionalExpanded ? ' expanded' : ''}`}
            onClick={() => setOptionalExpanded((v) => !v)}
            aria-expanded={optionalExpanded}
          >
            <div className="pure-form-section-head" style={{ marginBottom: 0 }}>
              <h2 className="pure-form-label">补充信息</h2>
              <span className="pure-form-hint">选填 · 自由想法、世界观、核心亮点</span>
            </div>
            <span className="pure-form-collapse-chevron" aria-hidden="true" />
          </button>

          {!optionalExpanded && (
            <p className="pure-form-collapse-placeholder">
              {form.free_idea || form.worldview || form.highlights
                ? '已填写部分内容，点击展开查看或编辑'
                : '点击展开填写补充信息'}
            </p>
          )}

          {optionalExpanded && (
            <div className="pure-form-optional-body">
              <div className="pure-form-optional-field">
                <label className="pure-form-optional-label">自由想法</label>
                <textarea
                  className="pure-form-textarea"
                  placeholder="描述你的灵感、对标作品、想避开的套路…"
                  value={form.free_idea}
                  onChange={(e) => onChange({ free_idea: e.target.value })}
                  rows={3}
                />
              </div>
              <div className="pure-form-optional-field">
                <label className="pure-form-optional-label">世界观</label>
                <textarea
                  className="pure-form-textarea"
                  placeholder="时代背景、力量体系、社会规则…"
                  value={form.worldview}
                  onChange={(e) => onChange({ worldview: e.target.value })}
                  rows={3}
                />
              </div>
              <div className="pure-form-optional-field">
                <label className="pure-form-optional-label">核心亮点</label>
                <textarea
                  className="pure-form-textarea"
                  placeholder="差异化卖点、情绪钩子、商业想象空间…"
                  value={form.highlights}
                  onChange={(e) => onChange({ highlights: e.target.value })}
                  rows={3}
                />
              </div>
            </div>
          )}
        </section>

        {error && <p className="form-error" style={{ marginTop: 0 }}>{error}</p>}

        <div className="pure-form-actions">
          <button type="button" className="btn-primary pure-form-submit" onClick={handleStart}>
            AI 策划
          </button>
          <p className="pure-form-actions-hint">将生成 3 套策划方案供对比选择</p>
        </div>
      </div>
    </div>
  );
}

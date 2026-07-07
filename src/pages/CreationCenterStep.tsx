import { useRef, useState } from 'react';
import type { TaskType, TopicPlanForm, IpAdaptForm } from '../types';
import { CREATION_CENTER_BRAND, TASK_TYPE_META } from '../constants';
import {
  CORE_SETTING_OPTIONS,
  STYLE_ELEMENT_OPTIONS,
  MAX_CORE_SETTINGS,
  MAX_STYLE_ELEMENTS,
} from '../data/topicPlanningOptions';
import {
  ADAPTATION_FOCUS_OPTIONS,
  ADAPTATION_STRATEGY_OPTIONS,
  KEEP_ELEMENT_OPTIONS,
  MAX_FOCUS,
  MAX_KEEP,
  MAX_STRATEGY,
  TARGET_MARKET_OPTIONS,
} from '../data/ipAdaptationOptions';
import { validateTopicForm } from '../utils/validateTopicForm';
import { validateIpAdaptForm } from '../utils/validateIpAdaptForm';
import CreationCenterHero from '../components/CreationCenterHero';
import ScrollCue from '../components/ScrollCue';
import TaskTypeSelector from '../components/TaskTypeSelector';
import { useScrollScrub } from '../hooks/useScrollScrub';
import FormFieldTrigger, { SelectedTags } from '../components/FormFieldTrigger';
import AudiencePickerPopover from '../components/AudiencePickerPopover';
import GenrePickerPopover from '../components/GenrePickerPopover';
import ChipPickerPopover from '../components/ChipPickerPopover';
import SingleSelectPopover from '../components/SingleSelectPopover';
import IpSourceSection from '../components/IpSourceSection';

type TopicOpenField = 'audience' | 'genre' | 'core' | 'style' | null;
type IpOpenField =
  | 'market'
  | 'strategy'
  | 'keep'
  | 'focus'
  | 'audience'
  | null;

interface CreationCenterStepProps {
  taskType: TaskType;
  onTaskTypeChange: (task: TaskType) => void;
  topicForm: TopicPlanForm;
  ipForm: IpAdaptForm;
  onTopicChange: (patch: Partial<TopicPlanForm>) => void;
  onIpChange: (patch: Partial<IpAdaptForm>) => void;
  onStart: () => void;
}

export default function CreationCenterStep({
  taskType,
  onTaskTypeChange,
  topicForm,
  ipForm,
  onTopicChange,
  onIpChange,
  onStart,
}: CreationCenterStepProps) {
  const [error, setError] = useState<string | null>(null);
  const [topicOpenField, setTopicOpenField] = useState<TopicOpenField>(null);
  const [ipOpenField, setIpOpenField] = useState<IpOpenField>(null);
  const [optionalExpanded, setOptionalExpanded] = useState(false);
  const [ipOptionalExpanded, setIpOptionalExpanded] = useState(false);
  const entryRef = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useScrollScrub(scrollRef, entryRef);

  const audienceRef = useRef<HTMLButtonElement>(null);
  const genreRef = useRef<HTMLButtonElement>(null);
  const coreRef = useRef<HTMLButtonElement>(null);
  const styleRef = useRef<HTMLButtonElement>(null);

  const ipAudienceRef = useRef<HTMLButtonElement>(null);
  const marketRef = useRef<HTMLButtonElement>(null);
  const strategyRef = useRef<HTMLButtonElement>(null);
  const keepRef = useRef<HTMLButtonElement>(null);
  const focusRef = useRef<HTMLButtonElement>(null);

  const meta = TASK_TYPE_META[taskType];
  const isTopic = taskType === 'topic_planning';

  const closeTopic = () => setTopicOpenField(null);
  const closeIp = () => setIpOpenField(null);

  const toggleGenre = (label: string) => {
    const next = topicForm.genre.includes(label)
      ? topicForm.genre.filter((g) => g !== label)
      : [...topicForm.genre, label];
    onTopicChange({ genre: next });
  };

  const toggleCore = (s: string) => {
    const next = topicForm.core_settings.includes(s)
      ? topicForm.core_settings.filter((x) => x !== s)
      : [...topicForm.core_settings, s];
    onTopicChange({ core_settings: next });
  };

  const toggleStyle = (s: string) => {
    const next = topicForm.style_elements.includes(s)
      ? topicForm.style_elements.filter((x) => x !== s)
      : [...topicForm.style_elements, s];
    onTopicChange({ style_elements: next });
  };

  const toggleStrategy = (s: string) => {
    const next = ipForm.strategy.includes(s)
      ? ipForm.strategy.filter((x) => x !== s)
      : [...ipForm.strategy, s];
    onIpChange({ strategy: next });
  };

  const toggleKeep = (s: string) => {
    const next = ipForm.keep_elements.includes(s)
      ? ipForm.keep_elements.filter((x) => x !== s)
      : [...ipForm.keep_elements, s];
    onIpChange({ keep_elements: next });
  };

  const toggleFocus = (s: string) => {
    const next = ipForm.focus_elements.includes(s)
      ? ipForm.focus_elements.filter((x) => x !== s)
      : [...ipForm.focus_elements, s];
    onIpChange({ focus_elements: next });
  };

  const handleStart = () => {
    const err = isTopic
      ? validateTopicForm(topicForm)
      : validateIpAdaptForm(ipForm);
    if (err) {
      setError(err);
      return;
    }
    setTopicOpenField(null);
    setIpOpenField(null);
    setError(null);
    onStart();
  };

  const genreLabels = topicForm.genre.map((g) => g.split('·')[1] || g);

  return (
    <div ref={scrollRef} className="creation-center-scroll">
      <section className="creation-landing">
        <div className="creation-landing-inner">
          <CreationCenterHero taskType={taskType} variant="landing" />
        </div>
        <ScrollCue targetRef={entryRef} />
      </section>

      <section
        ref={entryRef}
        id="creation-entry"
        className="creation-entry"
      >
        <header className="creation-entry-header">
          <p className="creation-entry-label">
            <span className="creation-entry-label-en">START</span>
            <span className="creation-entry-label-sep">/</span>
            开始创作
          </p>
          <div className="creation-entry-head-row">
            <div>
              <h2 className="creation-entry-title">{meta.label}</h2>
              <p className="creation-entry-sub">{meta.subtitle}</p>
            </div>
            <TaskTypeSelector value={taskType} onChange={onTaskTypeChange} />
          </div>
          <ol className="creation-hero-step-cards creation-entry-steps" aria-label="创作流程">
            {CREATION_CENTER_BRAND.steps.map((step) => (
              <li key={step.no} className="creation-hero-step-card">
                <span className="creation-hero-step-card-no">{step.no}</span>
                <span className="creation-hero-step-card-label">{step.label}</span>
              </li>
            ))}
          </ol>
        </header>

      <div className="pure-form-sheet">
        {isTopic ? (
          <>
            <section className="pure-form-section">
              <div className="pure-form-section-head">
                <h2 className="pure-form-label">目标受众</h2>
                <span className="pure-form-required">必填</span>
              </div>
              <FormFieldTrigger
                ref={audienceRef}
                open={topicOpenField === 'audience'}
                placeholder="请选择目标受众"
                onClick={() => setTopicOpenField('audience')}
              >
                {topicForm.audience ? (
                  <span className="pure-form-field-trigger-single">{topicForm.audience}</span>
                ) : undefined}
              </FormFieldTrigger>
              {topicOpenField === 'audience' && (
                <AudiencePickerPopover
                  anchorEl={audienceRef.current}
                  value={topicForm.audience}
                  onSelect={(v) => onTopicChange({ audience: v as TopicPlanForm['audience'] })}
                  onClose={closeTopic}
                  placement="above"
                />
              )}
            </section>

            <section className="pure-form-section">
              <div className="pure-form-section-head">
                <h2 className="pure-form-label">题材类型</h2>
                <span className="pure-form-hint">最多 3 项</span>
                <span className="pure-form-required">必填</span>
              </div>
              <FormFieldTrigger
                ref={genreRef}
                open={topicOpenField === 'genre'}
                placeholder="请选择题材类型"
                onClick={() => setTopicOpenField('genre')}
              >
                {topicForm.genre.length > 0 ? (
                  <SelectedTags
                    items={genreLabels}
                    onRemove={(label) => {
                      const full = topicForm.genre.find(
                        (g) => (g.split('·')[1] || g) === label,
                      );
                      if (full) toggleGenre(full);
                    }}
                  />
                ) : undefined}
              </FormFieldTrigger>
              {topicOpenField === 'genre' && (
                <GenrePickerPopover
                  anchorEl={genreRef.current}
                  genre={topicForm.genre}
                  onToggle={toggleGenre}
                  onClose={closeTopic}
                  placement="above"
                />
              )}
            </section>

            <section className="pure-form-section">
              <div className="pure-form-section-head">
                <h2 className="pure-form-label">核心设定</h2>
                <span className="pure-form-hint">最多 {MAX_CORE_SETTINGS} 项</span>
                <span className="pure-form-required">必填</span>
              </div>
              <FormFieldTrigger
                ref={coreRef}
                open={topicOpenField === 'core'}
                placeholder="请选择核心设定"
                onClick={() => setTopicOpenField('core')}
              >
                {topicForm.core_settings.length > 0 ? (
                  <SelectedTags items={topicForm.core_settings} onRemove={toggleCore} />
                ) : undefined}
              </FormFieldTrigger>
              {topicOpenField === 'core' && (
                <ChipPickerPopover
                  anchorEl={coreRef.current}
                  title={`核心设定（最多 ${MAX_CORE_SETTINGS} 项）`}
                  options={CORE_SETTING_OPTIONS}
                  selected={topicForm.core_settings}
                  max={MAX_CORE_SETTINGS}
                  onToggle={toggleCore}
                  onClose={closeTopic}
                  placement="above"
                />
              )}
            </section>

            <section className="pure-form-section">
              <div className="pure-form-section-head">
                <h2 className="pure-form-label">风格元素</h2>
                <span className="pure-form-hint">最多 {MAX_STYLE_ELEMENTS} 项</span>
                <span className="pure-form-required">必填</span>
              </div>
              <FormFieldTrigger
                ref={styleRef}
                open={topicOpenField === 'style'}
                placeholder="请选择风格元素"
                onClick={() => setTopicOpenField('style')}
              >
                {topicForm.style_elements.length > 0 ? (
                  <SelectedTags items={topicForm.style_elements} onRemove={toggleStyle} />
                ) : undefined}
              </FormFieldTrigger>
              {topicOpenField === 'style' && (
                <ChipPickerPopover
                  anchorEl={styleRef.current}
                  title={`风格元素（最多 ${MAX_STYLE_ELEMENTS} 项）`}
                  options={STYLE_ELEMENT_OPTIONS}
                  selected={topicForm.style_elements}
                  max={MAX_STYLE_ELEMENTS}
                  onToggle={toggleStyle}
                  onClose={closeTopic}
                  placement="above"
                />
              )}
            </section>

            <div className="pure-form-divider" />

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
                  {topicForm.free_idea || topicForm.worldview || topicForm.highlights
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
                      value={topicForm.free_idea}
                      onChange={(e) => onTopicChange({ free_idea: e.target.value })}
                      rows={3}
                    />
                  </div>
                  <div className="pure-form-optional-field">
                    <label className="pure-form-optional-label">世界观</label>
                    <textarea
                      className="pure-form-textarea"
                      placeholder="时代背景、力量体系、社会规则…"
                      value={topicForm.worldview}
                      onChange={(e) => onTopicChange({ worldview: e.target.value })}
                      rows={3}
                    />
                  </div>
                  <div className="pure-form-optional-field">
                    <label className="pure-form-optional-label">核心亮点</label>
                    <textarea
                      className="pure-form-textarea"
                      placeholder="差异化卖点、情绪钩子、商业想象空间…"
                      value={topicForm.highlights}
                      onChange={(e) => onTopicChange({ highlights: e.target.value })}
                      rows={3}
                    />
                  </div>
                </div>
              )}
            </section>
          </>
        ) : (
          <>
            <IpSourceSection form={ipForm} onChange={onIpChange} />

            <div className="pure-form-divider" />

            <section className="pure-form-section">
              <div className="pure-form-section-head">
                <h2 className="pure-form-label">改编目标</h2>
              </div>
            </section>

            <section className="pure-form-section">
              <div className="pure-form-section-head">
                <h2 className="pure-form-label">目标受众</h2>
                <span className="pure-form-required">必填</span>
              </div>
              <FormFieldTrigger
                ref={ipAudienceRef}
                open={ipOpenField === 'audience'}
                placeholder="请选择目标受众"
                onClick={() => setIpOpenField('audience')}
              >
                {ipForm.audience ? (
                  <span className="pure-form-field-trigger-single">{ipForm.audience}</span>
                ) : undefined}
              </FormFieldTrigger>
              {ipOpenField === 'audience' && (
                <AudiencePickerPopover
                  anchorEl={ipAudienceRef.current}
                  value={ipForm.audience}
                  onSelect={(v) => onIpChange({ audience: v as IpAdaptForm['audience'] })}
                  onClose={closeIp}
                  placement="above"
                />
              )}
            </section>

            <section className="pure-form-section">
              <div className="pure-form-section-head">
                <h2 className="pure-form-label">目标市场</h2>
                <span className="pure-form-hint">选填</span>
              </div>
              <FormFieldTrigger
                ref={marketRef}
                open={ipOpenField === 'market'}
                placeholder="请选择目标市场"
                onClick={() => setIpOpenField('market')}
              >
                {ipForm.target_market ? (
                  <span className="pure-form-field-trigger-single">{ipForm.target_market}</span>
                ) : undefined}
              </FormFieldTrigger>
              {ipOpenField === 'market' && (
                <SingleSelectPopover
                  anchorEl={marketRef.current}
                  title="目标市场（选填）"
                  options={TARGET_MARKET_OPTIONS}
                  value={ipForm.target_market}
                  onSelect={(v) => onIpChange({ target_market: v })}
                  onClose={closeIp}
                  placement="above"
                />
              )}
            </section>

            <section className="pure-form-section">
              <div className="pure-form-section-head">
                <h2 className="pure-form-label">改编策略</h2>
                <span className="pure-form-hint">最多 {MAX_STRATEGY} 项</span>
                <span className="pure-form-required">必填</span>
              </div>
              <FormFieldTrigger
                ref={strategyRef}
                open={ipOpenField === 'strategy'}
                placeholder="请选择改编策略"
                onClick={() => setIpOpenField('strategy')}
              >
                {ipForm.strategy.length > 0 ? (
                  <SelectedTags items={ipForm.strategy} onRemove={toggleStrategy} />
                ) : undefined}
              </FormFieldTrigger>
              {ipOpenField === 'strategy' && (
                <ChipPickerPopover
                  anchorEl={strategyRef.current}
                  title={`改编策略（最多 ${MAX_STRATEGY} 项）`}
                  options={ADAPTATION_STRATEGY_OPTIONS}
                  selected={ipForm.strategy}
                  max={MAX_STRATEGY}
                  onToggle={toggleStrategy}
                  onClose={closeIp}
                  placement="above"
                />
              )}
            </section>

            <section className="pure-form-section">
              <div className="pure-form-section-head">
                <h2 className="pure-form-label">保留 IP 元素</h2>
                <span className="pure-form-hint">最多 {MAX_KEEP} 项</span>
                <span className="pure-form-required">必填</span>
              </div>
              <FormFieldTrigger
                ref={keepRef}
                open={ipOpenField === 'keep'}
                placeholder="请选择必须保留的 IP 元素"
                onClick={() => setIpOpenField('keep')}
              >
                {ipForm.keep_elements.length > 0 ? (
                  <SelectedTags items={ipForm.keep_elements} onRemove={toggleKeep} />
                ) : undefined}
              </FormFieldTrigger>
              {ipOpenField === 'keep' && (
                <ChipPickerPopover
                  anchorEl={keepRef.current}
                  title={`保留 IP 元素（最多 ${MAX_KEEP} 项）`}
                  options={KEEP_ELEMENT_OPTIONS}
                  selected={ipForm.keep_elements}
                  max={MAX_KEEP}
                  onToggle={toggleKeep}
                  onClose={closeIp}
                  placement="above"
                />
              )}
            </section>

            <section className="pure-form-section">
              <div className="pure-form-section-head">
                <h2 className="pure-form-label">改编侧重</h2>
                <span className="pure-form-hint">最多 {MAX_FOCUS} 项</span>
                <span className="pure-form-required">必填</span>
              </div>
              <FormFieldTrigger
                ref={focusRef}
                open={ipOpenField === 'focus'}
                placeholder="请选择改编侧重"
                onClick={() => setIpOpenField('focus')}
              >
                {ipForm.focus_elements.length > 0 ? (
                  <SelectedTags items={ipForm.focus_elements} onRemove={toggleFocus} />
                ) : undefined}
              </FormFieldTrigger>
              {ipOpenField === 'focus' && (
                <ChipPickerPopover
                  anchorEl={focusRef.current}
                  title={`改编侧重（最多 ${MAX_FOCUS} 项）`}
                  options={ADAPTATION_FOCUS_OPTIONS}
                  selected={ipForm.focus_elements}
                  max={MAX_FOCUS}
                  onToggle={toggleFocus}
                  onClose={closeIp}
                  placement="above"
                />
              )}
            </section>

            <div className="pure-form-divider" />

            <section className="pure-form-section">
              <button
                type="button"
                className={`pure-form-collapse-head${ipOptionalExpanded ? ' expanded' : ''}`}
                onClick={() => setIpOptionalExpanded((v) => !v)}
                aria-expanded={ipOptionalExpanded}
              >
                <div className="pure-form-section-head" style={{ marginBottom: 0 }}>
                  <h2 className="pure-form-label">补充信息</h2>
                  <span className="pure-form-hint">选填 · 对标、禁忌、集数、主编方向</span>
                </div>
                <span className="pure-form-collapse-chevron" aria-hidden="true" />
              </button>
              {!ipOptionalExpanded && (
                <p className="pure-form-collapse-placeholder">
                  {ipForm.benchmark || ipForm.constraints || ipForm.target_episodes || ipForm.editor_note
                    ? '已填写部分内容，点击展开查看或编辑'
                    : '点击展开填写补充信息'}
                </p>
              )}
              {ipOptionalExpanded && (
                <div className="pure-form-optional-body">
                  <div className="pure-form-optional-field">
                    <label className="pure-form-optional-label">对标短剧</label>
                    <input
                      type="text"
                      className="ip-source-input"
                      placeholder="如：某某赘婿、某某复仇短剧"
                      value={ipForm.benchmark}
                      onChange={(e) => onIpChange({ benchmark: e.target.value })}
                    />
                  </div>
                  <div className="pure-form-optional-field">
                    <label className="pure-form-optional-label">禁忌与约束</label>
                    <textarea
                      className="pure-form-textarea"
                      placeholder="尺度、审查、必须避开的元素…"
                      value={ipForm.constraints}
                      onChange={(e) => onIpChange({ constraints: e.target.value })}
                      rows={2}
                    />
                  </div>
                  <div className="pure-form-optional-field">
                    <label className="pure-form-optional-label">目标集数</label>
                    <input
                      type="text"
                      className="ip-source-input"
                      placeholder="如：80 集、100 集"
                      value={ipForm.target_episodes}
                      onChange={(e) => onIpChange({ target_episodes: e.target.value })}
                    />
                  </div>
                  <div className="pure-form-optional-field">
                    <label className="pure-form-optional-label">主编方向</label>
                    <textarea
                      className="pure-form-textarea"
                      placeholder="一句话改编方向，如：只要复仇线，不要修仙"
                      value={ipForm.editor_note}
                      onChange={(e) => onIpChange({ editor_note: e.target.value })}
                      rows={2}
                    />
                  </div>
                </div>
              )}
            </section>
          </>
        )}

        {error && <p className="form-error" style={{ marginTop: 16 }}>{error}</p>}

        <div className="pure-form-actions">
          <button type="button" className="btn-primary pure-form-submit" onClick={handleStart}>
            {meta.submitLabel}
          </button>
          <p className="pure-form-actions-hint">{meta.submitHint}</p>
        </div>
      </div>
      </section>
    </div>
  );
}

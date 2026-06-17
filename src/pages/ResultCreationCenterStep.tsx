import { useState } from 'react';
import type {
  TaskType,
  TopicPlan,
  TopicPlanForm,
  IpAdaptPlan,
  IpAdaptForm,
} from '../types';
import { TASK_TYPE_META } from '../constants';
import {
  buildPlanMarkdown,
  mockRegeneratePlan,
} from '../data/mockPlans';
import {
  buildIpPlanMarkdown,
  mockRegenerateIpPlan,
} from '../data/mockIpPlans';
import PlanRegenButton from '../components/PlanRegenButton';

interface ResultCreationCenterStepProps {
  taskType: TaskType;
  topicForm: TopicPlanForm;
  ipForm: IpAdaptForm;
  topicPlans: TopicPlan[];
  ipPlans: IpAdaptPlan[];
  generating: boolean;
  completedCount: number;
  onTopicPlansChange: (plans: TopicPlan[]) => void;
  onIpPlansChange: (plans: IpAdaptPlan[]) => void;
  onBack: () => void;
  onToast: (text: string) => void;
  onAdopt: (planIndex: number) => void;
}

export default function ResultCreationCenterStep({
  taskType,
  topicForm,
  ipForm,
  topicPlans,
  ipPlans,
  generating,
  completedCount,
  onTopicPlansChange,
  onIpPlansChange,
  onBack,
  onToast,
  onAdopt,
}: ResultCreationCenterStepProps) {
  const [regeneratingIndex, setRegeneratingIndex] = useState<number | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const isTopic = taskType === 'topic_planning';
  const meta = TASK_TYPE_META[taskType];
  const plans = isTopic ? topicPlans : ipPlans;

  const tagLabels = isTopic
    ? [
        topicForm.audience,
        ...topicForm.genre.map((g) => g.split('·')[1] || g),
        ...topicForm.core_settings.slice(0, 2),
      ].filter(Boolean)
    : [
        ipForm.ip_name,
        ipForm.ip_type,
        ipForm.audience,
        ...ipForm.strategy.slice(0, 2),
      ].filter(Boolean);

  const handleCopyTopic = async (plan: TopicPlan) => {
    try {
      await navigator.clipboard.writeText(buildPlanMarkdown(plan));
      onToast('已复制到剪贴板');
    } catch {
      onToast('复制失败，请手动选择文本');
    }
  };

  const handleCopyIp = async (plan: IpAdaptPlan) => {
    try {
      await navigator.clipboard.writeText(buildIpPlanMarkdown(plan));
      onToast('已复制到剪贴板');
    } catch {
      onToast('复制失败，请手动选择文本');
    }
  };

  const handleRegenerateTopic = async (index: number, userPrompt = '') => {
    const plan = topicPlans[index];
    if (!plan) return;
    setRegeneratingIndex(index);
    const updated = await mockRegeneratePlan(topicForm, index, plan, userPrompt);
    const next = [...topicPlans];
    next[index] = updated;
    onTopicPlansChange(next);
    setRegeneratingIndex(null);
    onToast(
      userPrompt.trim()
        ? `策划 ${index + 1} 已按你的想法重新生成`
        : `策划 ${index + 1} 已重新生成`,
    );
  };

  const handleRegenerateIp = async (index: number, userPrompt = '') => {
    const plan = ipPlans[index];
    if (!plan) return;
    setRegeneratingIndex(index);
    const updated = await mockRegenerateIpPlan(index, plan, userPrompt);
    const next = [...ipPlans];
    next[index] = updated;
    onIpPlansChange(next);
    setRegeneratingIndex(null);
    onToast(
      userPrompt.trim()
        ? `改编方案 ${index + 1} 已按你的想法重新生成`
        : `改编方案 ${index + 1} 已重新生成`,
    );
  };

  const completedPlans = plans.filter(Boolean).length;

  const progressText = generating
    ? `正在生成… ${completedCount}/3`
    : '三套方案已生成完毕';

  const resultTitle = isTopic ? '选题策划结果' : 'IP 改编策划结果';

  return (
    <div className="result-form-only">
      <header className="result-form-only-header">
        <div className="result-form-only-header-left">
          <button type="button" className="btn-sm" onClick={onBack}>← 修改参数</button>
          <h1>{resultTitle}</h1>
          <span className="result-task-badge">{meta.label}</span>
        </div>
        <div className="result-form-only-progress" aria-live="polite">
          {generating && <span className="progress-dot pulse" />}
          {progressText}
        </div>
      </header>

      <div className="result-tags" style={{ padding: '0 24px 16px' }}>
        {tagLabels.map((t) => (
          <span key={t} className="result-tag">#{t}</span>
        ))}
      </div>

      <div className="plans-grid-form-only">
        {[0, 1, 2].map((i) => {
          const plan = plans[i];
          if (!plan) {
            return (
              <div key={i} className="plan-card plan-card-skeleton-wrap">
                <div className="plan-card-label">
                  {isTopic ? `策划 ${i + 1}` : `改编方案 ${i + 1}`}
                </div>
                <div className="plan-skeleton" style={{ height: 320 }} />
              </div>
            );
          }

          if (isTopic) {
            const topicPlan = plan as TopicPlan;
            const isSelected = selectedIndex === i;
            return (
              <div
                key={topicPlan.id}
                className={`plan-card plan-card-selectable${isSelected ? ' selected' : ''}${regeneratingIndex === i ? ' loading' : ''}`}
                onClick={() => setSelectedIndex(i)}
              >
                <header className="plan-card-header">
                  <div className="plan-card-header-main">
                    <div className="plan-card-label-row">
                      <div className="plan-card-label">策划 {topicPlan.index}</div>
                      {isSelected && <span className="plan-card-selected-badge">已选用</span>}
                    </div>
                    <h3 className="plan-card-title">《{topicPlan.title}》</h3>
                  </div>
                  <div className="plan-card-actions">
                    <button type="button" className="btn-sm" onClick={(e) => { e.stopPropagation(); handleCopyTopic(topicPlan); }}>
                      复制
                    </button>
                    <PlanRegenButton
                      loading={regeneratingIndex === i}
                      disabled={generating}
                      onRegen={(prompt) => handleRegenerateTopic(i, prompt)}
                    />
                  </div>
                </header>
                <dl className="plan-meta">
                  <div>
                    <dt>目标受众</dt>
                    <dd>{topicPlan.audience}</dd>
                  </div>
                  <div>
                    <dt>题材类型</dt>
                    <dd>{topicPlan.genre.map((g) => g.split('·')[1] || g).join('、')}</dd>
                  </div>
                  <div>
                    <dt>核心设定</dt>
                    <dd>{topicPlan.core_settings.join('、')}</dd>
                  </div>
                  <div>
                    <dt>风格元素</dt>
                    <dd>{topicPlan.style_elements.join('、')}</dd>
                  </div>
                </dl>
                <section className="plan-section">
                  <h4>核心亮点</h4>
                  <p>{topicPlan.highlights}</p>
                </section>
                <section className="plan-section">
                  <h4>世界观</h4>
                  <p>{topicPlan.worldview}</p>
                </section>
                <section className="plan-section">
                  <h4>核心梗概</h4>
                  <p>{topicPlan.synopsis}</p>
                </section>
              </div>
            );
          }

          const ipPlan = plan as IpAdaptPlan;
          const isSelected = selectedIndex === i;
          return (
            <div
              key={ipPlan.id}
              className={`plan-card plan-card-selectable${isSelected ? ' selected' : ''}${regeneratingIndex === i ? ' loading' : ''}`}
              onClick={() => setSelectedIndex(i)}
            >
              <header className="plan-card-header">
                <div className="plan-card-header-main">
                  <div className="plan-card-label-row">
                    <div className="plan-card-label">改编方案 {ipPlan.index}</div>
                    {isSelected && <span className="plan-card-selected-badge">已选用</span>}
                  </div>
                  <h3 className="plan-card-title">《{ipPlan.title}》</h3>
                </div>
                <div className="plan-card-actions">
                  <button type="button" className="btn-sm" onClick={(e) => { e.stopPropagation(); handleCopyIp(ipPlan); }}>
                    复制
                  </button>
                  <PlanRegenButton
                    loading={regeneratingIndex === i}
                    disabled={generating}
                    onRegen={(prompt) => handleRegenerateIp(i, prompt)}
                  />
                </div>
              </header>
              <section className="plan-section">
                <h4>改编定位</h4>
                <p>{ipPlan.positioning}</p>
              </section>
              <dl className="plan-meta">
                <div>
                  <dt>目标受众</dt>
                  <dd>{ipPlan.audience}</dd>
                </div>
                <div>
                  <dt>改编策略</dt>
                  <dd>{ipPlan.strategy.join('、')}</dd>
                </div>
                <div>
                  <dt>保留 IP 资产</dt>
                  <dd>{ipPlan.keep_elements.join('、')}</dd>
                </div>
              </dl>
              <section className="plan-section">
                <h4>核心改动</h4>
                <p>{ipPlan.core_changes}</p>
              </section>
              <section className="plan-section">
                <h4>短剧化主线</h4>
                <p>{ipPlan.mainline}</p>
              </section>
              <section className="plan-section plan-section-highlight">
                <h4>前 10 集策略</h4>
                <p>{ipPlan.first_ten_episodes}</p>
              </section>
              <section className="plan-section">
                <h4>风险与取舍</h4>
                <p>{ipPlan.risks}</p>
              </section>
            </div>
          );
        })}
      </div>

      {!generating && completedPlans === 3 && (
        <div className="result-form-only-footer result-adopt-footer">
          <p className="result-adopt-hint">
            {selectedIndex === null
              ? '点击卡片选择一套方案，再进入故事梗概'
              : `已选方案 ${selectedIndex + 1}，可进入故事梗概继续编辑`}
          </p>
          <div className="result-adopt-actions">
            <button type="button" className="btn-ghost" onClick={onBack}>
              调整参数重新策划
            </button>
            <button
              type="button"
              className="btn-primary"
              disabled={selectedIndex === null}
              onClick={() => selectedIndex !== null && onAdopt(selectedIndex)}
            >
              采用并进入故事梗概
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

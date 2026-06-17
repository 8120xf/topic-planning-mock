import { useState } from 'react';
import type { TaskType, TopicPlan, IpAdaptPlan, ProjectDraft } from '../types';
import { EMPTY_FORM, EMPTY_IP_FORM } from '../constants';
import { mockGeneratePlans } from '../data/mockPlans';
import { mockGenerateIpPlans } from '../data/mockIpPlans';
import {
  buildProjectFromIp,
  buildProjectFromTopic,
} from '../utils/buildProjectDraft';
import MockShell from '../components/MockShell';
import CreationCenterStep from '../pages/CreationCenterStep';
import ResultCreationCenterStep from '../pages/ResultCreationCenterStep';
import ProjectWorkspaceStep from '../pages/ProjectWorkspaceStep';

type View = 'form' | 'result' | 'synopsis';

export default function AppCreationCenter() {
  const [view, setView] = useState<View>('form');
  const [taskType, setTaskType] = useState<TaskType>('topic_planning');
  const [topicForm, setTopicForm] = useState(EMPTY_FORM);
  const [ipForm, setIpForm] = useState(EMPTY_IP_FORM);
  const [topicPlans, setTopicPlans] = useState<TopicPlan[]>([]);
  const [ipPlans, setIpPlans] = useState<IpAdaptPlan[]>([]);
  const [projectDraft, setProjectDraft] = useState<ProjectDraft | null>(null);
  const [generating, setGenerating] = useState(false);
  const [completedCount, setCompletedCount] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (text: string) => {
    setToast(text);
    setTimeout(() => setToast(null), 2200);
  };

  const handleStart = async () => {
    setView('result');
    setTopicPlans([]);
    setIpPlans([]);
    setProjectDraft(null);
    setGenerating(true);
    setCompletedCount(0);

    if (taskType === 'topic_planning') {
      await mockGeneratePlans(topicForm, (index, plan) => {
        setTopicPlans((prev) => {
          const next = [...prev];
          next[index] = plan;
          return next;
        });
        setCompletedCount(index + 1);
      });
    } else {
      await mockGenerateIpPlans(ipForm, (index, plan) => {
        setIpPlans((prev) => {
          const next = [...prev];
          next[index] = plan;
          return next;
        });
        setCompletedCount(index + 1);
      });
    }

    setGenerating(false);
  };

  const handleBackToForm = () => {
    setView('form');
    setTopicPlans([]);
    setIpPlans([]);
    setProjectDraft(null);
    setGenerating(false);
    setCompletedCount(0);
  };

  const handleAdopt = (planIndex: number) => {
    if (taskType === 'topic_planning') {
      const plan = topicPlans[planIndex];
      if (!plan) return;
      setProjectDraft(buildProjectFromTopic(plan));
    } else {
      const plan = ipPlans[planIndex];
      if (!plan) return;
      setProjectDraft(buildProjectFromIp(plan, ipForm));
    }
    setView('synopsis');
  };

  const handleBackToResult = () => {
    setView('result');
  };

  return (
    <MockShell
      badge="创作中心-小飞"
      variantLink={{ label: '形态 A：表单 + 对话 →', href: '/' }}
      legacyLink={{ label: '旧版纯选题表单 →', href: '/form-only-legacy' }}
    >
      {view === 'form' && (
        <CreationCenterStep
          taskType={taskType}
          onTaskTypeChange={setTaskType}
          topicForm={topicForm}
          ipForm={ipForm}
          onTopicChange={(patch) => setTopicForm((f) => ({ ...f, ...patch }))}
          onIpChange={(patch) => setIpForm((f) => ({ ...f, ...patch }))}
          onStart={handleStart}
        />
      )}

      {view === 'result' && (
        <ResultCreationCenterStep
          taskType={taskType}
          topicForm={topicForm}
          ipForm={ipForm}
          topicPlans={topicPlans}
          ipPlans={ipPlans}
          generating={generating}
          completedCount={completedCount}
          onTopicPlansChange={setTopicPlans}
          onIpPlansChange={setIpPlans}
          onBack={handleBackToForm}
          onToast={showToast}
          onAdopt={handleAdopt}
        />
      )}

      {view === 'synopsis' && projectDraft && (
        <ProjectWorkspaceStep
          draft={projectDraft}
          onDraftChange={(patch) => setProjectDraft((d) => (d ? { ...d, ...patch } : d))}
          onBack={handleBackToResult}
          onToast={showToast}
        />
      )}

      {toast && <div className="toast">{toast}</div>}
    </MockShell>
  );
}

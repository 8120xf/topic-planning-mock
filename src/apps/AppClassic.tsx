import { useState } from 'react';
import type { TopicPlan, TopicPlanForm, ProjectDraft } from '../types';
import { mockGeneratePlans } from '../data/mockPlans';
import { EMPTY_FORM, EMPTY_IP_FORM } from '../constants';
import { buildProjectFromTopic } from '../utils/buildProjectDraft';
import MockShell from '../components/MockShell';
import FormStep from '../pages/FormStep';
import ResultCreationCenterStep from '../pages/ResultCreationCenterStep';
import ProjectWorkspaceStep from '../pages/ProjectWorkspaceStep';
import ChatSkipStep from '../pages/ChatSkipStep';

type View = 'form' | 'result' | 'synopsis' | 'chat-skip';

export default function AppClassic() {
  const [view, setView] = useState<View>('form');
  const [form, setForm] = useState<TopicPlanForm>(EMPTY_FORM);
  const [plans, setPlans] = useState<TopicPlan[]>([]);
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
    setPlans([]);
    setProjectDraft(null);
    setGenerating(true);
    setCompletedCount(0);

    await mockGeneratePlans(form, (index, plan) => {
      setPlans((prev) => {
        const next = [...prev];
        next[index] = plan;
        return next;
      });
      setCompletedCount(index + 1);
    });

    setGenerating(false);
  };

  const handleBackToForm = () => {
    setView('form');
    setPlans([]);
    setProjectDraft(null);
    setGenerating(false);
    setCompletedCount(0);
  };

  const handleAdopt = (planIndex: number) => {
    const plan = plans[planIndex];
    if (!plan) return;
    setProjectDraft(buildProjectFromTopic(plan));
    setView('synopsis');
  };

  const handleBackToResult = () => {
    setView('result');
  };

  return (
    <MockShell
      badge="形态 A · 表单 + 对话"
      variantLink={{ label: '创作中心 →', href: '/creation-center' }}
    >
      {view === 'form' && (
        <FormStep
          form={form}
          onChange={(patch) => setForm((f) => ({ ...f, ...patch }))}
          onStart={handleStart}
          onSkip={() => setView('chat-skip')}
          showSkip
        />
      )}

      {view === 'result' && (
        <ResultCreationCenterStep
          taskType="topic_planning"
          topicForm={form}
          ipForm={EMPTY_IP_FORM}
          topicPlans={plans}
          ipPlans={[]}
          generating={generating}
          completedCount={completedCount}
          onTopicPlansChange={setPlans}
          onIpPlansChange={() => {}}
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

      {view === 'chat-skip' && (
        <ChatSkipStep onBack={() => setView('form')} />
      )}

      {toast && <div className="toast">{toast}</div>}
    </MockShell>
  );
}

import type { TopicPlanForm } from '../types';

export function validateTopicForm(form: TopicPlanForm): string | null {
  if (!form.audience) return '请选择目标受众';
  if (form.genre.length === 0) return '请至少选择 1 个题材类型';
  if (form.core_settings.length === 0) return '请至少选择 1 个核心设定';
  if (form.style_elements.length === 0) return '请至少选择 1 个风格元素';
  return null;
}

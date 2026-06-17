import type { TaskType } from '../types';
import { TASK_TYPE_META } from '../constants';

interface TaskTypeSelectorProps {
  value: TaskType;
  onChange: (task: TaskType) => void;
}

const TASKS: TaskType[] = ['topic_planning', 'ip_adaptation'];

export default function TaskTypeSelector({ value, onChange }: TaskTypeSelectorProps) {
  return (
    <div className="task-type-tabs" role="tablist" aria-label="任务类型">
      {TASKS.map((task) => {
        const meta = TASK_TYPE_META[task];
        const selected = value === task;
        return (
          <button
            key={task}
            type="button"
            role="tab"
            aria-selected={selected}
            className={`task-type-tab${selected ? ' selected' : ''}`}
            onClick={() => onChange(task)}
          >
            {meta.label}
          </button>
        );
      })}
    </div>
  );
}

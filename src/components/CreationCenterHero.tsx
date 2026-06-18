import type { TaskType } from '../types';
import { CREATION_CENTER_BRAND, TASK_TYPE_META } from '../constants';
import TaskTypeSelector from './TaskTypeSelector';
import BrandHero from './BrandHero';

interface CreationCenterHeroProps {
  taskType: TaskType;
  onTaskTypeChange?: (task: TaskType) => void;
  variant?: 'landing' | 'inline';
}

export default function CreationCenterHero({
  taskType,
  onTaskTypeChange,
  variant = 'landing',
}: CreationCenterHeroProps) {
  const meta = TASK_TYPE_META[taskType];
  const isLanding = variant === 'landing';

  return (
    <BrandHero
      variant={variant}
      badge={CREATION_CENTER_BRAND.badge}
      tagline={CREATION_CENTER_BRAND.tagline}
      slogan={meta.slogan}
      sloganSub={meta.sloganSub}
      desc={isLanding ? CREATION_CENTER_BRAND.philosophy : meta.subtitle}
      steps={isLanding ? undefined : CREATION_CENTER_BRAND.steps}
      showVisual
      topAction={
        !isLanding && onTaskTypeChange ? (
          <TaskTypeSelector value={taskType} onChange={onTaskTypeChange} />
        ) : undefined
      }
    />
  );
}

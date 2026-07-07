import { AUDIENCE_OPTIONS } from '../data/topicPlanningOptions';
import PickerPopoverShell from './PickerPopoverShell';
import type { PickerPlacement } from '../utils/pickerPopoverPosition';

interface AudiencePickerPopoverProps {
  anchorEl: HTMLElement | null;
  value: string | null;
  onSelect: (v: string) => void;
  onClose: () => void;
  placement?: PickerPlacement;
}

export default function AudiencePickerPopover({
  anchorEl,
  value,
  onSelect,
  onClose,
  placement,
}: AudiencePickerPopoverProps) {
  return (
    <PickerPopoverShell
      anchorEl={anchorEl}
      title="目标受众（单选）"
      width={320}
      placement={placement}
      onClose={onClose}
    >
      <div className="field-popover-chips">
        {AUDIENCE_OPTIONS.map((a) => (
          <button
            key={a}
            type="button"
            className={`pure-form-chip${value === a ? ' selected' : ''}`}
            onClick={() => onSelect(a)}
          >
            {a}
          </button>
        ))}
      </div>
    </PickerPopoverShell>
  );
}

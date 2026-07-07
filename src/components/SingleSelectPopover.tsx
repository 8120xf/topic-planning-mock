import PickerPopoverShell from './PickerPopoverShell';
import type { PickerPlacement } from '../utils/pickerPopoverPosition';

interface SingleSelectPopoverProps {
  anchorEl: HTMLElement | null;
  title: string;
  options: readonly string[];
  value: string | null;
  onSelect: (v: string) => void;
  onClose: () => void;
  width?: number;
  placement?: PickerPlacement;
}

export default function SingleSelectPopover({
  anchorEl,
  title,
  options,
  value,
  onSelect,
  onClose,
  width = 320,
  placement,
}: SingleSelectPopoverProps) {
  return (
    <PickerPopoverShell
      anchorEl={anchorEl}
      title={title}
      width={width}
      placement={placement}
      onClose={onClose}
    >
      <div className="field-popover-chips">
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            className={`pure-form-chip${value === opt ? ' selected' : ''}`}
            onClick={() => onSelect(opt)}
          >
            {opt}
          </button>
        ))}
      </div>
    </PickerPopoverShell>
  );
}

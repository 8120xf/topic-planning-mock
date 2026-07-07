import PickerPopoverShell from './PickerPopoverShell';
import type { PickerPlacement } from '../utils/pickerPopoverPosition';

interface ChipPickerPopoverProps {
  anchorEl: HTMLElement | null;
  title: string;
  options: readonly string[];
  selected: string[];
  max: number;
  onToggle: (item: string) => void;
  onClose: () => void;
  placement?: PickerPlacement;
}

export default function ChipPickerPopover({
  anchorEl,
  title,
  options,
  selected,
  max,
  onToggle,
  onClose,
  placement,
}: ChipPickerPopoverProps) {
  return (
    <PickerPopoverShell
      anchorEl={anchorEl}
      title={title}
      width={400}
      placement={placement}
      onClose={onClose}
      footerExtra={
        selected.length > 0 ? (
          <div className="selected-tags field-popover-selected">
            {selected.map((s) => (
              <span key={s} className="tag-pill">
                {s}
                <button type="button" onClick={() => onToggle(s)}>×</button>
              </span>
            ))}
          </div>
        ) : null
      }
    >
      <div className="field-popover-chips">
        {options.map((s) => {
          const isSelected = selected.includes(s);
          const disabled = !isSelected && selected.length >= max;
          return (
            <button
              key={s}
              type="button"
              disabled={disabled}
              className={`pure-form-chip${isSelected ? ' selected' : ''}${disabled ? ' disabled' : ''}`}
              onClick={() => onToggle(s)}
            >
              {s}
            </button>
          );
        })}
      </div>
    </PickerPopoverShell>
  );
}

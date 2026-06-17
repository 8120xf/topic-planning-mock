import PickerPopoverShell from './PickerPopoverShell';

interface SingleSelectPopoverProps {
  anchorEl: HTMLElement | null;
  title: string;
  options: readonly string[];
  value: string | null;
  onSelect: (v: string) => void;
  onClose: () => void;
  width?: number;
}

export default function SingleSelectPopover({
  anchorEl,
  title,
  options,
  value,
  onSelect,
  onClose,
  width = 320,
}: SingleSelectPopoverProps) {
  return (
    <PickerPopoverShell anchorEl={anchorEl} title={title} width={width} onClose={onClose}>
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

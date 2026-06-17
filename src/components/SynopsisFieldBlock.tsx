import type { SynopsisFieldKey } from '../data/mockSynopsisRegen';

interface SynopsisFieldBlockProps {
  fieldKey: SynopsisFieldKey;
  label: string;
  hint?: string;
  value: string;
  onChange: (value: string) => void;
  onFocusField: (key: SynopsisFieldKey) => void;
  focused?: boolean;
  aiLoading?: boolean;
  rows?: number;
  main?: boolean;
}

export default function SynopsisFieldBlock({
  fieldKey,
  label,
  hint,
  value,
  onChange,
  onFocusField,
  focused = false,
  aiLoading = false,
  rows = 4,
  main = false,
}: SynopsisFieldBlockProps) {
  return (
    <section
      className={`synopsis-field${main ? ' synopsis-field-main' : ''}${focused ? ' synopsis-field-focused' : ''}${aiLoading ? ' synopsis-field-regenerating' : ''}`}
    >
      <div className="synopsis-field-head">
        <div className="synopsis-field-head-text">
          <label className="synopsis-field-label" id={`synopsis-label-${fieldKey}`}>
            {label}
          </label>
          {hint && <p className="synopsis-field-hint">{hint}</p>}
        </div>
      </div>
      <textarea
        id={`synopsis-field-${fieldKey}`}
        className={`pure-form-textarea synopsis-field-input${main ? ' synopsis-body-input' : ''}`}
        rows={rows}
        value={value}
        aria-labelledby={`synopsis-label-${fieldKey}`}
        onFocus={() => onFocusField(fieldKey)}
        onChange={(e) => onChange(e.target.value)}
      />
    </section>
  );
}

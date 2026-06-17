import { forwardRef, type ReactNode } from 'react';

interface FormFieldTriggerProps {
  open: boolean;
  placeholder: string;
  onClick: () => void;
  children?: ReactNode;
  'aria-label'?: string;
}

const FormFieldTrigger = forwardRef<HTMLButtonElement, FormFieldTriggerProps>(
  function FormFieldTrigger({ open, placeholder, onClick, children, 'aria-label': ariaLabel }, ref) {
    return (
      <button
        type="button"
        ref={ref}
        className={`pure-form-field-trigger${open ? ' open' : ''}`}
        onClick={onClick}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
      >
        {children ?? (
          <span className="pure-form-field-trigger-placeholder">{placeholder}</span>
        )}
        <span className="pure-form-field-trigger-arrow" aria-hidden="true" />
      </button>
    );
  },
);

export default FormFieldTrigger;

export function SelectedTags({
  items,
  onRemove,
}: {
  items: string[];
  onRemove: (item: string) => void;
}) {
  return (
    <span className="pure-form-field-trigger-tags">
      {items.map((item) => (
        <span key={item} className="pure-form-selected-tag">
          {item}
          <span
            role="button"
            tabIndex={0}
            className="pure-form-tag-remove"
            onClick={(e) => {
              e.stopPropagation();
              onRemove(item);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.stopPropagation();
                onRemove(item);
              }
            }}
            aria-label="移除"
          >
            ×
          </span>
        </span>
      ))}
    </span>
  );
}

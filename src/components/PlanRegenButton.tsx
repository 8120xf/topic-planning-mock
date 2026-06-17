import { useRef, useState } from 'react';
import PickerPopoverShell from './PickerPopoverShell';
import AiPromptField from './AiPromptField';

interface PlanRegenButtonProps {
  loading?: boolean;
  disabled?: boolean;
  onRegen: (userPrompt: string) => void;
}

export default function PlanRegenButton({
  loading = false,
  disabled = false,
  onRegen,
}: PlanRegenButtonProps) {
  const [open, setOpen] = useState(false);
  const [prompt, setPrompt] = useState('');
  const anchorRef = useRef<HTMLButtonElement>(null);

  const close = () => setOpen(false);

  const handleConfirm = () => {
    close();
    onRegen(prompt);
    setPrompt('');
  };

  return (
    <>
      <button
        ref={anchorRef}
        type="button"
        className={`btn-ai btn-ai-compact${loading ? ' loading' : ''}${open ? ' btn-ai-open' : ''}`}
        disabled={disabled || loading}
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
      >
        <span className="btn-ai-icon" aria-hidden="true">✦</span>
        <span className="btn-ai-text">{loading ? 'AI 生成中…' : '再次策划'}</span>
      </button>

      {open && (
        <PickerPopoverShell
          anchorEl={anchorRef.current}
          title="再次策划"
          width={300}
          onClose={close}
        >
          <div className="ai-regen-popover">
            <p className="ai-regen-popover-hint">
              可补充你的想法，AI 会在保留表单参数的前提下重新生成本套方案。
            </p>
            <AiPromptField value={prompt} onChange={setPrompt} />
            <button type="button" className="btn-primary ai-regen-popover-submit" onClick={handleConfirm}>
              开始生成
            </button>
          </div>
        </PickerPopoverShell>
      )}
    </>
  );
}

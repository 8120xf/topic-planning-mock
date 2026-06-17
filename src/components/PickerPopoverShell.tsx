import { useEffect, useState, type ReactNode } from 'react';

interface PickerPopoverShellProps {
  anchorEl: HTMLElement | null;
  title: string;
  width?: number;
  onClose: () => void;
  children: ReactNode;
  footerExtra?: ReactNode;
}

export default function PickerPopoverShell({
  anchorEl,
  title,
  width = 400,
  onClose,
  children,
  footerExtra,
}: PickerPopoverShellProps) {
  const [position, setPosition] = useState<{ top: number; left: number } | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  useEffect(() => {
    if (!anchorEl) {
      setPosition(null);
      return;
    }
    const rect = anchorEl.getBoundingClientRect();
    const left = Math.min(rect.left, window.innerWidth - width - 16);
    setPosition({ top: rect.bottom + 8, left: Math.max(16, left) });
  }, [anchorEl, width]);

  useEffect(() => {
    return () => setPosition(null);
  }, []);

  if (!anchorEl || !position) return null;

  return (
    <>
      <div className="popover-overlay" onClick={onClose} />
      <div
        className="popover-panel field-popover-panel"
        style={{ top: position.top, left: position.left, width }}
      >
        <div className="popover-title">{title}</div>
        <div className="field-popover-body">{children}</div>
        {footerExtra}
        <div className="field-popover-footer">
          <button type="button" className="btn-sm" onClick={onClose}>取消</button>
        </div>
      </div>
    </>
  );
}

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';

interface PickerPopoverShellProps {
  anchorEl: HTMLElement | null;
  title: string;
  width?: number;
  onClose: () => void;
  children: ReactNode;
  footerExtra?: ReactNode;
}

const VIEWPORT_MARGIN = 16;
const ANCHOR_GAP = 8;

function clampPanelPosition(
  anchorRect: DOMRect,
  panelWidth: number,
  panelHeight: number,
): { top: number; left: number } {
  const maxHeight = Math.min(panelHeight, window.innerHeight - VIEWPORT_MARGIN * 2);
  const left = Math.min(
    Math.max(VIEWPORT_MARGIN, anchorRect.left),
    window.innerWidth - panelWidth - VIEWPORT_MARGIN,
  );

  const spaceBelow = window.innerHeight - anchorRect.bottom - ANCHOR_GAP - VIEWPORT_MARGIN;
  const spaceAbove = anchorRect.top - ANCHOR_GAP - VIEWPORT_MARGIN;

  let top = anchorRect.bottom + ANCHOR_GAP;
  if (maxHeight > spaceBelow && spaceAbove > spaceBelow) {
    top = anchorRect.top - ANCHOR_GAP - maxHeight;
  }

  top = Math.max(VIEWPORT_MARGIN, Math.min(top, window.innerHeight - VIEWPORT_MARGIN - maxHeight));

  return { top, left };
}

export default function PickerPopoverShell({
  anchorEl,
  title,
  width = 400,
  onClose,
  children,
  footerExtra,
}: PickerPopoverShellProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState<{ top: number; left: number } | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  useLayoutEffect(() => {
    if (!anchorEl) {
      setPosition(null);
      return;
    }

    const updatePosition = () => {
      const rect = anchorEl.getBoundingClientRect();
      const panelHeight = panelRef.current?.offsetHeight ?? 400;
      setPosition(clampPanelPosition(rect, width, panelHeight));
    };

    updatePosition();
    window.addEventListener('resize', updatePosition);
    window.addEventListener('scroll', updatePosition, true);

    return () => {
      window.removeEventListener('resize', updatePosition);
      window.removeEventListener('scroll', updatePosition, true);
    };
  }, [anchorEl, width, children, footerExtra]);

  if (!anchorEl) return null;

  const panelStyle =
    position ?? clampPanelPosition(anchorEl.getBoundingClientRect(), width, 400);

  return (
    <>
      <div className="popover-overlay" onClick={onClose} />
      <div
        ref={panelRef}
        className="popover-panel field-popover-panel"
        style={{ top: panelStyle.top, left: panelStyle.left, width }}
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

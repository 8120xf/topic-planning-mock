import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import {
  clampPickerPanelPosition,
  PICKER_VIEWPORT_MARGIN,
  type PickerPlacement,
} from '../utils/pickerPopoverPosition';

interface PickerPopoverShellProps {
  anchorEl: HTMLElement | null;
  title: string;
  width?: number;
  onClose: () => void;
  children: ReactNode;
  footerExtra?: ReactNode;
  /** 固定高度（题材级联等） */
  panelHeight?: number;
  /** 创作中心纵向表单建议 above，避免被下方字段挡住 */
  placement?: PickerPlacement;
}

export default function PickerPopoverShell({
  anchorEl,
  title,
  width = 400,
  onClose,
  children,
  footerExtra,
  panelHeight,
  placement = 'auto',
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
      const measured = panelRef.current?.offsetHeight ?? panelHeight ?? 320;
      setPosition(clampPickerPanelPosition(rect, width, measured, placement));
    };

    updatePosition();
    window.addEventListener('resize', updatePosition);
    window.addEventListener('scroll', updatePosition, true);

    const ro = panelRef.current ? new ResizeObserver(updatePosition) : null;
    if (panelRef.current && ro) ro.observe(panelRef.current);

    return () => {
      window.removeEventListener('resize', updatePosition);
      window.removeEventListener('scroll', updatePosition, true);
      ro?.disconnect();
    };
  }, [anchorEl, width, children, footerExtra, panelHeight, placement]);

  if (!anchorEl) return null;

  const fallbackRect = anchorEl.getBoundingClientRect();
  const panelStyle =
    position ?? clampPickerPanelPosition(fallbackRect, width, panelHeight ?? 320, placement);

  const panelClass = panelHeight
    ? 'popover-panel field-popover-panel field-popover-panel-fixed'
    : 'popover-panel field-popover-panel field-popover-panel-auto';

  return createPortal(
    <>
      <div className="popover-overlay popover-overlay-picker" onClick={onClose} />
      <div
        ref={panelRef}
        className={panelClass}
        style={{
          top: panelStyle.top,
          left: panelStyle.left,
          width,
          visibility: position ? 'visible' : 'hidden',
          ...(panelHeight
            ? {
                height: panelHeight,
                maxHeight: `min(${panelHeight}px, calc(100vh - ${PICKER_VIEWPORT_MARGIN * 2}px))`,
              }
            : {
                maxHeight: `calc(100vh - ${PICKER_VIEWPORT_MARGIN * 2}px)`,
              }),
        }}
      >
        <div className="popover-title">{title}</div>
        <div className="field-popover-body">{children}</div>
        {footerExtra}
        <div className="field-popover-footer">
          <button type="button" className="btn-sm" onClick={onClose}>取消</button>
        </div>
      </div>
    </>,
    document.body,
  );
}

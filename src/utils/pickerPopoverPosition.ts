export const PICKER_PANEL_WIDTH = 420;
export const PICKER_VIEWPORT_MARGIN = 16;
export const PICKER_ANCHOR_GAP = 8;
/** mock-topbar 大致高度，避免弹窗顶到导航栏下 */
export const PICKER_TOP_CHROME = 56;

export type PickerPlacement = 'auto' | 'above' | 'below';

/** 优先向下展开；空间不足时翻转，保证面板完整落在视口内 */
export function clampPickerPanelPosition(
  anchorRect: DOMRect,
  panelWidth: number,
  panelHeight: number,
  placement: PickerPlacement = 'auto',
): { top: number; left: number } {
  const maxHeight = Math.min(panelHeight, window.innerHeight - PICKER_VIEWPORT_MARGIN * 2);
  const left = Math.min(
    Math.max(PICKER_VIEWPORT_MARGIN, anchorRect.left),
    window.innerWidth - panelWidth - PICKER_VIEWPORT_MARGIN,
  );

  const spaceBelow =
    window.innerHeight - anchorRect.bottom - PICKER_ANCHOR_GAP - PICKER_VIEWPORT_MARGIN;
  const spaceAbove = anchorRect.top - PICKER_ANCHOR_GAP - PICKER_TOP_CHROME;

  const topBelow = anchorRect.bottom + PICKER_ANCHOR_GAP;
  const topAbove = anchorRect.top - PICKER_ANCHOR_GAP - maxHeight;

  let top = topBelow;

  if (placement === 'above') {
    top = topAbove;
    if (top < PICKER_TOP_CHROME && spaceBelow >= maxHeight * 0.6) {
      top = topBelow;
    }
  } else if (placement === 'below') {
    top = topBelow;
  } else if (maxHeight > spaceBelow && spaceAbove > spaceBelow) {
    top = topAbove;
  }

  top = Math.max(
    PICKER_TOP_CHROME,
    Math.min(top, window.innerHeight - PICKER_VIEWPORT_MARGIN - maxHeight),
  );

  return { top, left };
}

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  AUDIENCE_OPTIONS,
  GENRE_TREE,
  CORE_SETTING_OPTIONS,
  STYLE_ELEMENT_OPTIONS,
  MAX_GENRE,
  MAX_CORE_SETTINGS,
  MAX_STYLE_ELEMENTS,
} from '../data/topicPlanningOptions';

export type PickerType = 'audience' | 'genre' | 'core_settings' | 'style_elements';

interface ParamPickerProps {
  type: PickerType;
  anchorRect: DOMRect | null;
  onClose: () => void;
  audience: string | null;
  genre: string[];
  coreSettings: string[];
  styleElements: string[];
  onAudience: (v: string) => void;
  onGenreToggle: (v: string) => void;
  onCoreToggle: (v: string) => void;
  onStyleToggle: (v: string) => void;
}

const PANEL_WIDTH = 420;
const VIEWPORT_MARGIN = 16;
const ANCHOR_GAP = 8;
const GENRE_PANEL_HEIGHT = 360;
const DEFAULT_PANEL_HEIGHT = 280;

/** 弹窗统一在锚点下方展开，与受众/设定等选择器一致 */
function clampPanelPosition(anchorRect: DOMRect): { top: number; left: number } {
  const left = Math.min(
    Math.max(VIEWPORT_MARGIN, anchorRect.left),
    window.innerWidth - PANEL_WIDTH - VIEWPORT_MARGIN,
  );
  const top = anchorRect.bottom + ANCHOR_GAP;
  return { top, left };
}

export default function ParamPicker({
  type,
  anchorRect,
  onClose,
  audience,
  genre,
  coreSettings,
  styleElements,
  onAudience,
  onGenreToggle,
  onCoreToggle,
  onStyleToggle,
}: ParamPickerProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [genreParent, setGenreParent] = useState<string>(Object.keys(GENRE_TREE)[0]);
  const [position, setPosition] = useState<{ top: number; left: number } | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  useLayoutEffect(() => {
    if (!anchorRect || !type) {
      setPosition(null);
      return;
    }

    const updatePosition = () => {
      setPosition(clampPanelPosition(anchorRect));
    };

    updatePosition();
    window.addEventListener('resize', updatePosition);
    window.addEventListener('scroll', updatePosition, true);

    return () => {
      window.removeEventListener('resize', updatePosition);
      window.removeEventListener('scroll', updatePosition, true);
    };
  }, [anchorRect, type]);

  if (!anchorRect || !type) return null;

  const panelStyle = position ?? clampPanelPosition(anchorRect);
  const isGenre = type === 'genre';

  const titles: Record<PickerType, string> = {
    audience: '目标受众（单选）',
    genre: `题材类型（最多 ${MAX_GENRE} 项）`,
    core_settings: `核心设定（最多 ${MAX_CORE_SETTINGS} 项）`,
    style_elements: `风格元素（最多 ${MAX_STYLE_ELEMENTS} 项）`,
  };

  return (
    <>
      <div className="popover-overlay" onClick={onClose} />
      <div
        className={`popover-panel popover-panel-scroll${isGenre ? ' popover-panel-genre' : ''}`}
        ref={panelRef}
        style={{
          top: panelStyle.top,
          left: panelStyle.left,
          width: PANEL_WIDTH,
          ...(isGenre ? { height: GENRE_PANEL_HEIGHT } : { maxHeight: DEFAULT_PANEL_HEIGHT }),
        }}
      >
        <div className="popover-title">{titles[type]}</div>
        <div className="popover-body">
          {type === 'audience' && (
            <div>
              {AUDIENCE_OPTIONS.map((a) => (
                <span
                  key={a}
                  className={`option-chip${audience === a ? ' selected' : ''}`}
                  onClick={() => {
                    onAudience(a);
                    onClose();
                  }}
                >
                  {a}
                </span>
              ))}
            </div>
          )}

          {type === 'genre' && (
            <div className="genre-cascade">
              <div className="genre-col">
                {Object.keys(GENRE_TREE).map((parent) => (
                  <div
                    key={parent}
                    className={`genre-item${genreParent === parent ? ' active' : ''}`}
                    onClick={() => setGenreParent(parent)}
                  >
                    {parent}
                  </div>
                ))}
              </div>
              <div className="genre-col">
                {GENRE_TREE[genreParent].map((sub) => {
                  const label = `${genreParent}·${sub}`;
                  const selected = genre.includes(label);
                  const disabled = !selected && genre.length >= MAX_GENRE;
                  return (
                    <div
                      key={sub}
                      className={`genre-item${selected ? ' active' : ''}${disabled ? ' disabled' : ''}`}
                      onClick={() => !disabled && onGenreToggle(label)}
                    >
                      {sub}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {type === 'core_settings' &&
            CORE_SETTING_OPTIONS.map((s) => {
              const selected = coreSettings.includes(s);
              const disabled = !selected && coreSettings.length >= MAX_CORE_SETTINGS;
              return (
                <span
                  key={s}
                  className={`option-chip${selected ? ' selected' : ''}${disabled ? ' disabled' : ''}`}
                  onClick={() => !disabled && onCoreToggle(s)}
                >
                  {s}
                </span>
              );
            })}

          {type === 'style_elements' &&
            STYLE_ELEMENT_OPTIONS.map((s) => {
              const selected = styleElements.includes(s);
              const disabled = !selected && styleElements.length >= MAX_STYLE_ELEMENTS;
              return (
                <span
                  key={s}
                  className={`option-chip${selected ? ' selected' : ''}${disabled ? ' disabled' : ''}`}
                  onClick={() => !disabled && onStyleToggle(s)}
                >
                  {s}
                </span>
              );
            })}
        </div>

        {type === 'genre' && (
          <div className="selected-tags selected-tags-slot">
            {genre.map((g) => (
              <span key={g} className="tag-pill">
                {g.split('·')[1] || g}
                <button type="button" onClick={() => onGenreToggle(g)}>×</button>
              </span>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

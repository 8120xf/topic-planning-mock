import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AUDIENCE_OPTIONS,
  GENRE_TREE,
  CORE_SETTING_OPTIONS,
  STYLE_ELEMENT_OPTIONS,
  MAX_GENRE,
  MAX_CORE_SETTINGS,
  MAX_STYLE_ELEMENTS,
} from '../data/topicPlanningOptions';
import {
  clampPickerPanelPosition,
  PICKER_PANEL_WIDTH,
  PICKER_VIEWPORT_MARGIN,
} from '../utils/pickerPopoverPosition';

export type PickerType = 'audience' | 'genre' | 'core_settings' | 'style_elements';

interface ParamPickerProps {
  type: PickerType;
  anchorEl: HTMLElement | null;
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

const GENRE_PANEL_HEIGHT = 360;

function estimatePanelHeight(type: PickerType): number {
  return type === 'genre' ? GENRE_PANEL_HEIGHT : 280;
}

export default function ParamPicker({
  type,
  anchorEl,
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
    if (!anchorEl || !type) {
      setPosition(null);
      return;
    }

    const updatePosition = () => {
      const rect = anchorEl.getBoundingClientRect();
      const panelHeight = panelRef.current?.offsetHeight ?? estimatePanelHeight(type);
      setPosition(clampPickerPanelPosition(rect, PICKER_PANEL_WIDTH, panelHeight));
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
  }, [anchorEl, type, genre.length, genreParent]);

  if (!anchorEl || !type) return null;

  const anchorRect = anchorEl.getBoundingClientRect();
  const panelStyle = position ?? clampPickerPanelPosition(anchorRect, PICKER_PANEL_WIDTH, estimatePanelHeight(type));
  const isGenre = type === 'genre';

  const titles: Record<PickerType, string> = {
    audience: '目标受众（单选）',
    genre: `题材类型（最多 ${MAX_GENRE} 项）`,
    core_settings: `核心设定（最多 ${MAX_CORE_SETTINGS} 项）`,
    style_elements: `风格元素（最多 ${MAX_STYLE_ELEMENTS} 项）`,
  };

  return createPortal(
    <>
      <div className="popover-overlay" onClick={onClose} />
      <div
        className={`popover-panel popover-panel-scroll${isGenre ? ' popover-panel-genre' : ' popover-panel-chips'}`}
        ref={panelRef}
        style={{
          top: panelStyle.top,
          left: panelStyle.left,
          width: PICKER_PANEL_WIDTH,
          ...(isGenre
            ? {
                height: GENRE_PANEL_HEIGHT,
                maxHeight: `min(${GENRE_PANEL_HEIGHT}px, calc(100vh - ${PICKER_VIEWPORT_MARGIN * 2}px))`,
              }
            : {
                maxHeight: `calc(100vh - ${PICKER_VIEWPORT_MARGIN * 2}px)`,
              }),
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
    </>,
    document.body,
  );
}

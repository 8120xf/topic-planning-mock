import { useState } from 'react';
import { GENRE_TREE, MAX_GENRE } from '../data/topicPlanningOptions';
import PickerPopoverShell from './PickerPopoverShell';
import type { PickerPlacement } from '../utils/pickerPopoverPosition';

interface GenrePickerPopoverProps {
  anchorEl: HTMLElement | null;
  genre: string[];
  onToggle: (label: string) => void;
  onClose: () => void;
  placement?: PickerPlacement;
}

export default function GenrePickerPopover({
  anchorEl,
  genre,
  onToggle,
  onClose,
  placement,
}: GenrePickerPopoverProps) {
  const [genreParent, setGenreParent] = useState<string>(Object.keys(GENRE_TREE)[0]);

  return (
    <PickerPopoverShell
      anchorEl={anchorEl}
      title={`题材类型（最多 ${MAX_GENRE} 项）`}
      width={420}
      panelHeight={360}
      placement={placement}
      onClose={onClose}
      footerExtra={
        genre.length > 0 ? (
          <div className="selected-tags field-popover-selected">
            {genre.map((g) => (
              <span key={g} className="tag-pill">
                {g.split('·')[1] || g}
                <button type="button" onClick={() => onToggle(g)}>×</button>
              </span>
            ))}
          </div>
        ) : null
      }
    >
      <div className="pure-form-genre-panel" style={{ border: 'none', borderRadius: 0, minHeight: 200 }}>
        <div className="pure-form-genre-parents">
          {Object.keys(GENRE_TREE).map((parent) => (
            <button
              key={parent}
              type="button"
              className={`pure-form-genre-parent${genreParent === parent ? ' active' : ''}`}
              onClick={() => setGenreParent(parent)}
            >
              {parent}
            </button>
          ))}
        </div>
        <div className="pure-form-genre-children">
          {GENRE_TREE[genreParent].map((sub) => {
            const label = `${genreParent}·${sub}`;
            const selected = genre.includes(label);
            const disabled = !selected && genre.length >= MAX_GENRE;
            return (
              <button
                key={sub}
                type="button"
                disabled={disabled}
                className={`pure-form-chip${selected ? ' selected' : ''}${disabled ? ' disabled' : ''}`}
                onClick={() => onToggle(label)}
              >
                {sub}
              </button>
            );
          })}
        </div>
      </div>
    </PickerPopoverShell>
  );
}

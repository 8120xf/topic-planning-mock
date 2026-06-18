import type { RefObject } from 'react';

interface ScrollCueProps {
  targetRef: RefObject<HTMLElement | null>;
  label?: string;
}

export default function ScrollCue({
  targetRef,
  label = '向下滚动，开始创作',
}: ScrollCueProps) {
  const scrollToEntry = () => {
    targetRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <button type="button" className="scroll-cue" onClick={scrollToEntry}>
      <span className="scroll-cue-text">{label}</span>
      <span className="scroll-cue-track" aria-hidden>
        <span className="scroll-cue-dot" />
      </span>
    </button>
  );
}

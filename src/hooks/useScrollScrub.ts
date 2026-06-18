import { useEffect, type RefObject } from 'react';

/**
 * Scroll-linked motion: landing flies out, entry flies in.
 * Uses getBoundingClientRect relative to the scroll container (not offsetTop).
 */
export function useScrollScrub(
  scrollRef: RefObject<HTMLElement | null>,
  entryRef: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    const scrollEl = scrollRef.current;
    if (!scrollEl) return;

    let raf = 0;

    const update = () => {
      raf = 0;
      const vh = scrollEl.clientHeight || 1;
      const scrollTop = scrollEl.scrollTop;

      const landingP = Math.min(1, Math.max(0, scrollTop / (vh * 0.62)));
      scrollEl.style.setProperty('--landing-p', landingP.toFixed(3));

      const entryEl = entryRef.current;
      if (!entryEl) {
        scrollEl.style.setProperty('--entry-p', '0');
        return;
      }

      const entryTop =
        entryEl.getBoundingClientRect().top - scrollEl.getBoundingClientRect().top;

      const start = vh * 0.88;
      const end = vh * 0.08;
      const entryP = Math.min(1, Math.max(0, (start - entryTop) / (start - end)));
      scrollEl.style.setProperty('--entry-p', entryP.toFixed(3));
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    scrollEl.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);

    const ro = new ResizeObserver(schedule);
    ro.observe(scrollEl);
    if (entryRef.current) ro.observe(entryRef.current);

    schedule();

    return () => {
      scrollEl.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [scrollRef, entryRef]);
}

import { useEffect } from 'react';
import type { RefObject } from 'react';

/** On phone widths, scroll the form into view when edit mode starts. */
export const useScrollToEditOnMobile = <T,>(
  editing: T | null,
  targetRef: RefObject<HTMLElement | null>,
  maxWidth = 640,
) => {
  useEffect(() => {
    if (!editing || !targetRef.current) return;
    if (!window.matchMedia(`(max-width: ${maxWidth}px)`).matches) return;

    const frame = window.requestAnimationFrame(() => {
      targetRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [editing, targetRef, maxWidth]);
};

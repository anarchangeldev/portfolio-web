'use client';
import { useState, useEffect, useRef, useCallback } from 'react';

const CHAR_PX = 16;

export function ScrollBar() {
  const [scrollRatio, setScrollRatio]   = useState(0);
  const [thumbRatio, setThumbRatio]     = useState(0.15);
  const [isScrollable, setIsScrollable] = useState(false);
  const [isDesktop, setIsDesktop]       = useState(false);
  const [trackHeight, setTrackHeight]   = useState(0);
  const [dragging, setDragging]         = useState(false);

  const trackRef          = useRef<HTMLDivElement>(null);
  const scrollRatioRef    = useRef(0);   // mirror of scrollRatio for use inside drag closure
  const dragStartY        = useRef(0);
  const dragStartRatio    = useRef(0);

  const update = useCallback(() => {
    const scrollTop  = window.scrollY;
    const docHeight  = document.documentElement.scrollHeight;
    const viewHeight = window.innerHeight;
    const scrollable = docHeight - viewHeight;
    const ratio      = scrollable > 0 ? scrollTop / scrollable : 0;

    scrollRatioRef.current = ratio;
    setScrollRatio(ratio);
    setThumbRatio(Math.max(0.04, Math.min(0.8, viewHeight / docHeight)));
    setIsScrollable(scrollable > 50);
    setIsDesktop(window.innerWidth >= 1024);
    if (trackRef.current) {
      setTrackHeight(trackRef.current.getBoundingClientRect().height);
    }
  }, []);

  useEffect(() => {
    update(); // eslint-disable-line react-hooks/set-state-in-effect
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(document.documentElement);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      ro.disconnect();
    };
  }, [update]);

  const scrollByPage = useCallback((dir: 1 | -1) => {
    window.scrollBy({ top: dir * window.innerHeight * 0.5, behavior: 'smooth' });
  }, []);

  const handleTrackClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const ratio = (e.clientY - rect.top) / rect.height;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({ top: ratio * scrollable });
  }, []);

  // Drag the thumb
  const handleThumbMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation(); // prevent track-click from also firing

    dragStartY.current    = e.clientY;
    dragStartRatio.current = scrollRatioRef.current;
    setDragging(true);

    function onMove(ev: MouseEvent) {
      if (!trackRef.current) return;
      const rect      = trackRef.current.getBoundingClientRect();
      const deltaNorm = (ev.clientY - dragStartY.current) / rect.height;
      const newRatio  = Math.max(0, Math.min(1, dragStartRatio.current + deltaNorm));
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      window.scrollTo({ top: newRatio * scrollable });
    }

    function onUp() {
      setDragging(false);
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup', onUp);
    }

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', onUp);
  }, []);

  if (!isDesktop || !isScrollable) return null;

  const totalChars  = Math.max(4, Math.floor(trackHeight / CHAR_PX));
  const thumbChars  = Math.max(1, Math.round(thumbRatio * totalChars));
  const thumbOffset = Math.round(scrollRatio * (totalChars - thumbChars));

  return (
    <div
      className="fixed right-0 top-12 bottom-0 flex flex-col items-center py-2 font-mono select-none"
      style={{ width: '18px', zIndex: 200, cursor: dragging ? 'ns-resize' : undefined }}
    >
      {/* Up arrow */}
      <button
        onClick={() => scrollByPage(-1)}
        aria-label="Scroll up"
        className="flex-shrink-0"
        style={{ color: 'var(--muted)', lineHeight: 1, fontSize: '10px' }}
        onMouseEnter={e => (e.currentTarget.style.color = 'var(--primary)')}
        onMouseLeave={e => (e.currentTarget.style.color = 'var(--muted)')}
      >
        ▲
      </button>

      {/* Track */}
      <div
        ref={trackRef}
        className="flex-1 flex flex-col items-center"
        style={{ cursor: dragging ? 'ns-resize' : 'pointer' }}
        onClick={handleTrackClick}
      >
        {Array.from({ length: totalChars }, (_, i) => {
          const isThumb = i >= thumbOffset && i < thumbOffset + thumbChars;
          return (
            <span
              key={i}
              onMouseDown={isThumb ? handleThumbMouseDown : undefined}
              style={{
                display: 'block',
                height: `${CHAR_PX}px`,
                lineHeight: `${CHAR_PX}px`,
                fontSize: '10px',
                color: isThumb ? 'var(--primary)' : 'var(--border)',
                cursor: isThumb ? 'ns-resize' : 'pointer',
              }}
            >
              {isThumb ? '█' : '│'}
            </span>
          );
        })}
      </div>

      {/* Down arrow */}
      <button
        onClick={() => scrollByPage(1)}
        aria-label="Scroll down"
        className="flex-shrink-0"
        style={{ color: 'var(--muted)', lineHeight: 1, fontSize: '10px' }}
        onMouseEnter={e => (e.currentTarget.style.color = 'var(--primary)')}
        onMouseLeave={e => (e.currentTarget.style.color = 'var(--muted)')}
      >
        ▼
      </button>
    </div>
  );
}

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

/**
 * Shared mobile horizontal snap-carousel hook with viewport-aware auto-advance.
 * Auto-scrolls only when the track overflows horizontally (mobile) and is in view,
 * pausing smoothly during/after touch, hover, focus, or manual scroll input.
 */
export function useAutoSnapCarousel(itemCount, { intervalMs = 3000, pauseAfterInteractionMs = 4500 } = {}) {
  const railRef = useRef(null);
  const activeIndexRef = useRef(0);
  const isInViewRef = useRef(false);
  const isInteractingRef = useRef(false);
  const lastManualInteractionRef = useRef(0);
  const programmaticScrollUntilRef = useRef(0);

  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(itemCount > 1);

  const syncScrollState = useCallback(() => {
    const el = railRef.current;
    if (!el) return;

    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < el.scrollWidth - el.clientWidth - 8);

    const cards = Array.from(el.children);
    if (!cards.length) return;

    const elRect = el.getBoundingClientRect();
    const viewportCenter = elRect.left + elRect.width / 2;
    let closestIdx = 0;
    let minDistance = Infinity;

    cards.forEach((card, idx) => {
      const cardRect = card.getBoundingClientRect();
      const cardCenter = cardRect.left + cardRect.width / 2;
      const dist = Math.abs(cardCenter - viewportCenter);
      if (dist < minDistance) {
        minDistance = dist;
        closestIdx = idx;
      }
    });

    activeIndexRef.current = closestIdx;
    setActiveIndex(closestIdx);
  }, []);

  const handleScroll = useCallback(() => {
    if (Date.now() > programmaticScrollUntilRef.current) {
      lastManualInteractionRef.current = Date.now();
    }
    syncScrollState();
  }, [syncScrollState]);

  const scrollToIndex = useCallback(
    (index, { userTriggered = false, wrap = true } = {}) => {
      const el = railRef.current;
      if (!el || itemCount <= 0) return;

      if (userTriggered) {
        lastManualInteractionRef.current = Date.now();
      }

      const resolvedIndex = wrap
        ? ((index % itemCount) + itemCount) % itemCount
        : Math.max(0, Math.min(itemCount - 1, index));

      programmaticScrollUntilRef.current = Date.now() + 750;
      activeIndexRef.current = resolvedIndex;
      setActiveIndex(resolvedIndex);

      if (resolvedIndex === 0) {
        el.scrollTo({ left: 0, behavior: 'smooth' });
        return;
      }

      const targetCard = el.children[resolvedIndex];
      if (!targetCard) return;

      const elRect = el.getBoundingClientRect();
      const cardRect = targetCard.getBoundingClientRect();
      const delta =
        cardRect.left + cardRect.width / 2 - (elRect.left + elRect.width / 2);
      const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);

      el.scrollTo({
        left: Math.min(maxScroll, Math.max(0, el.scrollLeft + delta)),
        behavior: 'smooth',
      });
    },
    [itemCount]
  );

  useEffect(() => {
    const frameId = requestAnimationFrame(syncScrollState);
    window.addEventListener('resize', syncScrollState);
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', syncScrollState);
    };
  }, [itemCount, syncScrollState]);

  useEffect(() => {
    const el = railRef.current;
    if (!el || itemCount <= 1) return undefined;

    if (typeof window === 'undefined') return undefined;
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotionQuery.matches) return undefined;

    let observer;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        ([entry]) => {
          isInViewRef.current = Boolean(entry?.isIntersecting);
        },
        { threshold: 0.2 }
      );
      observer.observe(el);
    } else {
      isInViewRef.current = true;
    }

    const timerId = window.setInterval(() => {
      const node = railRef.current;
      if (!node || document.hidden || !isInViewRef.current || isInteractingRef.current) {
        return;
      }
      if (node.scrollWidth <= node.clientWidth + 8) {
        return;
      }
      if (Date.now() - lastManualInteractionRef.current < pauseAfterInteractionMs) {
        return;
      }

      scrollToIndex(activeIndexRef.current + 1, { wrap: true });
    }, intervalMs);

    return () => {
      window.clearInterval(timerId);
      observer?.disconnect();
    };
  }, [intervalMs, itemCount, pauseAfterInteractionMs, scrollToIndex]);

  const pauseHandlers = useMemo(
    () => ({
      onMouseEnter: () => {
        isInteractingRef.current = true;
      },
      onMouseLeave: () => {
        isInteractingRef.current = false;
      },
      onTouchStart: () => {
        isInteractingRef.current = true;
        lastManualInteractionRef.current = Date.now();
      },
      onTouchEnd: () => {
        isInteractingRef.current = false;
        lastManualInteractionRef.current = Date.now();
      },
      onTouchCancel: () => {
        isInteractingRef.current = false;
      },
      onFocusCapture: () => {
        isInteractingRef.current = true;
      },
      onBlurCapture: () => {
        isInteractingRef.current = false;
      },
    }),
    []
  );

  return {
    railRef,
    activeIndex,
    canPrev,
    canNext,
    handleScroll,
    scrollToIndex,
    pauseHandlers,
  };
}

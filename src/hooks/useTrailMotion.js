import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

const interactiveSelector = [
  'a[href]',
  'button',
  'input',
  'select',
  'textarea',
  'summary',
  '[contenteditable]:not([contenteditable="false"])',
  '[role="button"]',
  '[role="slider"]',
  '[role="tab"]',
].join(', ');

function getHashId() {
  try {
    return decodeURIComponent(window.location.hash.slice(1));
  } catch {
    return '';
  }
}

export default function useTrailMotion(chapterIds) {
  const chapterKey = JSON.stringify(chapterIds);
  const ids = useMemo(() => JSON.parse(chapterKey), [chapterKey]);
  const [reducedMotion, setReducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [motion, setMotion] = useState({
    progress: 0,
    moving: false,
    direction: 1,
    activeId: ids[0],
  });
  const activeRef = useRef(ids[0]);
  const destinationRef = useRef(null);

  const navigate = useCallback((id) => {
    if (!ids.includes(id)) return;
    const section = document.getElementById(id);
    if (!section) return;

    destinationRef.current = id;
    if (getHashId() !== id) {
      history.pushState(null, '', '#' + encodeURIComponent(id));
    }
    const heading = section.querySelector('h1, h2, [role="heading"]') ?? section;
    if (!heading.hasAttribute('tabindex')) heading.setAttribute('tabindex', '-1');
    heading.focus({ preventScroll: true });
    section.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth', block: 'start' });
  }, [ids, reducedMotion]);

  const step = useCallback((delta) => {
    const current = destinationRef.current ?? activeRef.current;
    const id = ids[ids.indexOf(current) + delta];
    if (id) navigate(id);
  }, [ids, navigate]);
  const next = useCallback(() => step(1), [step]);
  const previous = useCallback(() => step(-1), [step]);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(preference.matches);
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const sections = ids.map((id) => ({ id, element: document.getElementById(id) }));
    let lastY = window.scrollY;
    let direction = 1;
    let frame = 0;
    let hashFrame = 0;
    let stopTimer = 0;

    function measure() {
      frame = 0;
      const y = Math.max(window.scrollY, 0);
      const maxY = Math.max(document.documentElement.scrollHeight - window.innerHeight, 0);
      const progress = maxY ? Math.min(y / maxY, 1) : 0;
      const changed = Math.abs(y - lastY) > 0.1;
      if (changed) direction = y > lastY ? 1 : -1;
      lastY = y;

      const readingLine = window.innerHeight * 0.33;
      const active = sections
        .filter(({ element }) => element && element.getBoundingClientRect().top <= readingLine)
        .at(-1)?.id;
      const activeId = maxY > 0 && y >= maxY - 2 ? ids.at(-1) : active ?? ids[0];
      activeRef.current = activeId;
      if (activeId === destinationRef.current) destinationRef.current = null;

      setMotion((previousMotion) => {
        const moving = changed || previousMotion.moving;
        if (previousMotion.progress === progress && previousMotion.activeId === activeId
          && previousMotion.direction === direction && previousMotion.moving === moving) {
          return previousMotion;
        }
        return { progress, direction, activeId, moving };
      });
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }

    function onScroll() {
      schedule();
      clearTimeout(stopTimer);
      stopTimer = window.setTimeout(() => {
        destinationRef.current = null;
        setMotion((previousMotion) => previousMotion.moving
          ? { ...previousMotion, moving: false }
          : previousMotion);
      }, 150);
    }

    function restoreHash() {
      cancelAnimationFrame(hashFrame);
      hashFrame = requestAnimationFrame(() => {
        const hashId = getHashId();
        const section = sections.find(({ id }) => id === hashId)?.element;
        section?.scrollIntoView({ behavior: 'instant', block: 'start' });
        schedule();
      });
    }

    const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(schedule) : undefined;
    observer?.observe(document.body);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    window.addEventListener('hashchange', restoreHash);
    if (getHashId()) restoreHash();
    else schedule();

    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(hashFrame);
      clearTimeout(stopTimer);
      observer?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('hashchange', restoreHash);
    };
  }, [ids]);

  useEffect(() => {
    function onKeyDown(event) {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey
        || event.repeat || document.querySelector('dialog[open]')
        || event.target.closest?.(interactiveSelector)) return;
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault();
        step(event.key === 'ArrowRight' ? 1 : -1);
      }
    }

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [step]);

  return { ...motion, reducedMotion, navigate, next, previous };
}

export function useTrailReveals() {
  useEffect(() => {
    if (typeof IntersectionObserver !== 'function') return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.setAttribute('data-trail-revealed', '');
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.1 });

    document.querySelectorAll('[data-trail-reveal]').forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}

import { useEffect, useRef, useState } from 'react';

function canSkipReveal() {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
    return true;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export default function Reveal({
  children,
  delay = 0,
  mobileScale = 0.55,
  className = '',
  as: Tag = 'div',
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(canSkipReveal);

  useEffect(() => {
    if (visible) return;
    const el = ref.current;
    if (!el) return;

    const root = el.closest('.editor-content-container') || null;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      {
        root,
        rootMargin: '0px 0px 80px 0px',
        threshold: 0.05,
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [visible]);

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const effectiveDelay = isMobile
    ? Math.min(Math.round(delay * mobileScale), 150)
    : Math.min(delay, 270);

  return (
    <Tag
      ref={ref}
      className={`scroll-reveal ${visible ? 'is-visible' : ''} ${className}`.trim()}
      style={{ '--reveal-delay': `${effectiveDelay}ms` }}
    >
      {children}
    </Tag>
  );
}

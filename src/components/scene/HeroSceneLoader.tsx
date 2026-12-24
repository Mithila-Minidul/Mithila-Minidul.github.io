import { lazy, Suspense, useEffect, useState } from 'react';

const HeroScene = lazy(() => import('./HeroScene'));

type IdleWindow = Window & {
  requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
  cancelIdleCallback?: (handle: number) => void;
};

export default function HeroSceneLoader() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (ready) return;

    const idleWindow = window as IdleWindow;
    const host = document.querySelector<HTMLElement>('.hero .scene');
    let inView = host
      ? host.getBoundingClientRect().bottom > 0 && host.getBoundingClientRect().top < window.innerHeight
      : true;
    let scrolling = false;
    let idle = false;
    let loaded = false;
    let scrollTimer = 0;
    let idleHandle = 0;
    let fallbackHandle = 0;

    const activate = () => {
      if (loaded || !idle || scrolling || !inView) return;
      loaded = true;
      idleWindow.cancelIdleCallback?.(idleHandle);
      window.clearTimeout(fallbackHandle);
      setReady(true);
    };

    const queueIdle = () => {
      if (idleWindow.requestIdleCallback) {
        idleHandle = idleWindow.requestIdleCallback(() => {
          idle = true;
          activate();
        }, { timeout: 1000 });
      } else {
        fallbackHandle = window.setTimeout(() => {
          idle = true;
          activate();
        }, 250);
      }
    };

    let visibilityObserver: IntersectionObserver | undefined;
    if (host && 'IntersectionObserver' in window) {
      visibilityObserver = new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
        if (inView) activate();
      });
      visibilityObserver.observe(host);
    }

    const handleScroll = () => {
      scrolling = true;
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => {
        scrolling = false;
        activate();
      }, 140);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    queueIdle();

    return () => {
      loaded = true;
      idleWindow.cancelIdleCallback?.(idleHandle);
      window.clearTimeout(fallbackHandle);
      window.clearTimeout(scrollTimer);
      window.removeEventListener('scroll', handleScroll);
      visibilityObserver?.disconnect();
    };
  }, []);

  return ready ? (
    <Suspense fallback={null}>
      <HeroScene />
    </Suspense>
  ) : null;
}

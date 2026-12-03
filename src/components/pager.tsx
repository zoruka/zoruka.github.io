'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { usePathname } from 'next/navigation';
import { Footer } from './footer';
import { cn } from '@/utils';
import styles from './pager.module.scss';

type Tab = { route: string; label: string; content: ReactNode };
type PagerProps = { profile: ReactNode; tabs: Tab[] };

export const Pager = ({ profile, tabs }: PagerProps) => {
  const pathname = (usePathname() ?? '/').replace(/\/$/, '') || '/';
  const selectedTab = tabs.find((tab) => tab.route === pathname) ?? tabs[0];
  const archiveRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLElement>(null);
  const animationRef = useRef(0);
  const animationTargetRef = useRef<number | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const initializedRef = useRef(false);
  const focusAfterNavigation = useRef(false);
  const [profileCovered, setProfileCovered] = useState(false);

  useEffect(() => {
    document.title =
      pathname === '/'
        ? 'Felipe Mendes · Software Engineer'
        : `${selectedTab.label} · Felipe Mendes`;
  }, [pathname, selectedTab.label]);

  const cancelScroll = useCallback(() => {
    cancelAnimationFrame(animationRef.current);
    clearTimeout(timerRef.current);
    animationTargetRef.current = null;
  }, []);

  const folderPosition = useCallback(() => {
    const top = navRef.current
      ? parseFloat(getComputedStyle(navRef.current).scrollMarginTop) || 0
      : 0;
    return Math.max(0, (archiveRef.current?.offsetTop ?? 0) - top);
  }, []);

  const scrollToPosition = useCallback(
    (target: number, focusContent = false) => {
      cancelScroll();
      animationTargetRef.current = target;
      const finish = () => {
        animationTargetRef.current = null;
        if (focusContent) contentRef.current?.focus({ preventScroll: true });
      };
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        window.scrollTo(0, target);
        finish();
        return;
      }
      const start = window.scrollY;
      const startedAt = performance.now();
      const step = (now: number) => {
        const progress = Math.min((now - startedAt) / 500, 1);
        const eased =
          progress < 0.5
            ? 2 * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 2) / 2;
        window.scrollTo(0, start + (target - start) * eased);
        if (progress < 1) animationRef.current = requestAnimationFrame(step);
        else finish();
      };
      animationRef.current = requestAnimationFrame(step);
    },
    [cancelScroll],
  );

  useEffect(() => {
    const previousRestoration = history.scrollRestoration;
    history.scrollRestoration = 'manual';
    const updateVisibility = () =>
      setProfileCovered(window.scrollY >= folderPosition() - 1);

    // Only the profile/folder boundary snaps. Reading within a folder uses
    // native scrolling. Repeated events must not restart the same animation.
    const snapAtBoundary = (delta: number) => {
      const position = folderPosition();
      const y = window.scrollY;
      let target: number | null = null;
      if (delta > 0 && y < position - 1) target = position;
      if (delta < 0 && y > 0 && y + delta <= position + 1) target = 0;
      if (target === null) return false;
      if (animationTargetRef.current !== target) scrollToPosition(target);
      return true;
    };

    const handleWheel = (event: WheelEvent) => {
      if (event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY))
        return;
      const unit =
        event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1;
      if (snapAtBoundary(event.deltaY * unit)) event.preventDefault();
      else cancelScroll();
    };

    let touch: {
      x: number;
      y: number;
      lastY: number;
      captured: boolean;
    } | null = null;
    const handleTouchStart = (event: TouchEvent) => {
      cancelScroll();
      const point = event.touches[0];
      touch =
        event.touches.length === 1
          ? {
              x: point.clientX,
              y: point.clientY,
              lastY: point.clientY,
              captured: false,
            }
          : null;
    };
    const handleTouchMove = (event: TouchEvent) => {
      if (!touch || event.touches.length !== 1) return;
      if (touch.captured) {
        event.preventDefault();
        return;
      }
      const point = event.touches[0];
      const vertical = touch.y - point.clientY;
      const delta = touch.lastY - point.clientY;
      touch.lastY = point.clientY;
      if (
        Math.abs(vertical) < 8 ||
        Math.abs(vertical) <= Math.abs(point.clientX - touch.x)
      )
        return;
      if (snapAtBoundary(delta)) {
        touch.captured = true;
        event.preventDefault();
      }
    };
    const handleTouchEnd = () => {
      touch = null;
    };

    const handleKeyboard = (event: KeyboardEvent) => {
      if (
        event.defaultPrevented ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey
      )
        return;
      const element = event.target as HTMLElement;
      if (
        element.closest(
          'input, textarea, select, button, [contenteditable="true"]',
        )
      )
        return;
      const down =
        ['ArrowDown', 'PageDown'].includes(event.key) ||
        (event.key === ' ' && !event.shiftKey);
      const up =
        ['ArrowUp', 'PageUp'].includes(event.key) ||
        (event.key === ' ' && event.shiftKey);
      if (!down && !up) {
        if (event.key === 'Home' || event.key === 'End') cancelScroll();
        return;
      }
      const distance = event.key.startsWith('Arrow') ? 40 : innerHeight;
      if (snapAtBoundary(down ? distance : -distance)) event.preventDefault();
      else cancelScroll();
    };
    window.addEventListener('scroll', updateVisibility, { passive: true });
    window.addEventListener('resize', updateVisibility);
    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('touchend', handleTouchEnd);
    window.addEventListener('touchcancel', handleTouchEnd);
    window.addEventListener('keydown', handleKeyboard);
    updateVisibility();
    return () => {
      cancelScroll();
      history.scrollRestoration = previousRestoration;
      window.removeEventListener('scroll', updateVisibility);
      window.removeEventListener('resize', updateVisibility);
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('touchcancel', handleTouchEnd);
      window.removeEventListener('keydown', handleKeyboard);
    };
  }, [cancelScroll, folderPosition, scrollToPosition]);

  useEffect(() => {
    // Selection follows the route. Scrolling back never retriggers route entry.
    const firstEntry = !initializedRef.current;
    initializedRef.current = true;
    if (firstEntry) window.scrollTo(0, 0);
    const shouldFocus = focusAfterNavigation.current;
    focusAfterNavigation.current = false;
    if (pathname === '/') {
      if (!firstEntry) scrollToPosition(0);
    } else {
      // Leave the profile visible for the first paint before opening its folder.
      timerRef.current = setTimeout(
        () => scrollToPosition(folderPosition(), shouldFocus),
        firstEntry ? 180 : 0,
      );
    }
    return cancelScroll;
  }, [pathname, cancelScroll, folderPosition, scrollToPosition]);

  const handleTabClick = (
    event: MouseEvent<HTMLAnchorElement>,
    route: string,
  ) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    event.preventDefault();
    if (pathname === route) {
      scrollToPosition(folderPosition(), true);
    } else {
      focusAfterNavigation.current = true;
      // Both folders are included in the static page. Change the URL without
      // requesting a server-rendered route from the static host.
      window.history.pushState(null, '', route);
    }
  };

  return (
    <div className={styles.shell}>
      <a
        href="#folder-content"
        className={styles.skip}
        onClick={(event) => {
          event.preventDefault();
          scrollToPosition(folderPosition(), true);
        }}
      >
        Skip to content
      </a>
      <div
        className={styles.profile}
        inert={profileCovered}
        aria-hidden={profileCovered || undefined}
      >
        {profile}
      </div>
      <div className={styles.spacer} aria-hidden="true" />
      <div className={styles.archive} ref={archiveRef}>
        <nav className={styles.tabs} aria-label="Portfolio" ref={navRef}>
          {tabs.map((tab) => {
            const selected = tab === selectedTab;
            return (
              <a
                key={tab.route}
                href={tab.route}
                className={cn(
                  styles.tab,
                  selected ? styles.selected : undefined,
                )}
                aria-current={selected ? 'page' : undefined}
                onClick={(event) => handleTabClick(event, tab.route)}
              >
                {tab.label}
              </a>
            );
          })}
        </nav>
        <div className={styles.surface}>
          <main
            id="folder-content"
            ref={contentRef}
            tabIndex={-1}
            className={styles.content}
          >
            {selectedTab.content}
            <Footer />
          </main>
        </div>
      </div>
    </div>
  );
};

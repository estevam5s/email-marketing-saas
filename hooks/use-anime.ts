'use client';

import { useEffect, useRef } from 'react';
import anime from 'animejs';

/**
 * Hook to apply anime.js scroll-reveal animations to elements
 * with the class `anime-reveal` inside the ref container.
 */
export function useScrollReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const targets = container.querySelectorAll('.anime-reveal');
    if (!targets.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            const delay = parseFloat(el.dataset.delay || '0');
            anime({
              targets: el,
              opacity: [0, 1],
              translateY: [30, 0],
              duration: 800,
              delay: delay,
              easing: 'easeOutCubic',
            });
            obs.unobserve(el);
          }
        });
      },
      { threshold: 0.15 }
    );

    targets.forEach((t) => obs.observe(t));
    return () => obs.disconnect();
  }, []);

  return ref;
}

/**
 * Hook for staggered reveal of multiple elements.
 */
export function useStaggerReveal<T extends HTMLElement>(selector: string = '.stagger-item') {
  const ref = useRef<T>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const targets = container.querySelectorAll(selector);
    if (!targets.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          anime({
            targets: Array.from(targets),
            opacity: [0, 1],
            translateY: [40, 0],
            duration: 700,
            delay: anime.stagger(80, { start: 100 }),
            easing: 'easeOutCubic',
          });
          obs.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    obs.observe(container);
    return () => obs.disconnect();
  }, [selector]);

  return ref;
}

/**
 * Page load animation for hero elements.
 */
export function useHeroLoad() {
  useEffect(() => {
    const tl = anime.timeline({
      easing: 'easeOutExpo',
      duration: 1000,
    });

    tl.add({
      targets: '[data-hero="pill"]',
      opacity: [0, 1],
      translateY: [-20, 0],
      duration: 600,
    })
      .add({
        targets: '[data-hero="title-line"]',
        opacity: [0, 1],
        translateY: [60, 0],
        rotateX: [45, 0],
        duration: 900,
        delay: anime.stagger(120),
      }, '-=400')
      .add({
        targets: '[data-hero="subtitle"]',
        opacity: [0, 1],
        translateY: [30, 0],
        duration: 700,
      }, '-=500')
      .add({
        targets: '[data-hero="cta"]',
        opacity: [0, 1],
        translateY: [20, 0],
        duration: 500,
        delay: anime.stagger(100),
      }, '-=400')
      .add({
        targets: '[data-hero="trust"]',
        opacity: [0, 1],
        duration: 500,
      }, '-=300')
      .add({
        targets: '[data-hero="mockup"]',
        opacity: [0, 1],
        translateY: [80, 0],
        scale: [0.95, 1],
        rotateX: [8, 0],
        duration: 1200,
      }, '-=600')
      .add({
        targets: '[data-hero="float-card"]',
        opacity: [0, 1],
        translateX: [-30, 0],
        duration: 600,
        delay: anime.stagger(150),
      }, '-=600');
  }, []);
}

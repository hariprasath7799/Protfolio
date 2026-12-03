'use client';

import { RefObject, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useScrollAnimations(rootRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const container = rootRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      return;
    }

    const ctx = gsap.context(() => {
      const heroItems = gsap.utils.toArray<HTMLElement>('.hero-stagger');
      if (heroItems.length > 0) {
        gsap.from(heroItems, {
          y: 26,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }

      const revealGroups = gsap.utils.toArray<HTMLElement>('.reveal-group');
      revealGroups.forEach((group) => {
        const cards = group.querySelectorAll<HTMLElement>('.reveal-card');
        if (cards.length === 0) return;

        gsap.from(cards, {
          y: 28,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: group,
            start: 'top 84%',
            once: true,
          },
        });
      });

      const parallaxItems = gsap.utils.toArray<HTMLElement>('.parallax-float');
      parallaxItems.forEach((item) => {
        gsap.to(item, {
          y: -24,
          ease: 'none',
          scrollTrigger: {
            trigger: item,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
      });
    }, container);

    return () => {
      ctx.revert();
    };
  }, [rootRef]);
}

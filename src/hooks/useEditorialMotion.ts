import {useEffect} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useEditorialMotion(scopeRef: React.RefObject<HTMLElement | null>, key: string) {
  useEffect(() => {
    const container = scopeRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const heroItems = container.querySelectorAll('[data-hero-stagger]');
      if (heroItems.length > 0) {
        gsap.fromTo(
          heroItems,
          {y: 22, opacity: 0},
          {
            y: 0,
            opacity: 1,
            duration: 0.78,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        );
      }

      const reveals = container.querySelectorAll('[data-reveal]');
      reveals.forEach((el) => {
        gsap.fromTo(
          el,
          {y: 26, opacity: 0},
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      const parallaxEls = container.querySelectorAll('[data-parallax="true"]');
      parallaxEls.forEach((el) => {
        gsap.fromTo(
          el,
          {yPercent: -4, scale: 1.08},
          {
            yPercent: 4,
            scale: 1.08,
            ease: 'none',
            scrollTrigger: {
              trigger: el.parentElement || el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          }
        );
      });

      const horizontalTrack = container.querySelector('[data-horizontal-track]');
      if (horizontalTrack) {
        gsap.fromTo(
          horizontalTrack,
          {xPercent: 0},
          {
            xPercent: -14,
            ease: 'none',
            scrollTrigger: {
              trigger: horizontalTrack,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        );
      }
    }, container);

    return () => ctx.revert();
  }, [scopeRef, key]);
}

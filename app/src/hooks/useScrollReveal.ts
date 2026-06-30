import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealOptions {
  y?: number;
  x?: number;
  duration?: number;
  delay?: number;
  stagger?: number;
  ease?: string;
  start?: string;
  childSelector?: string;
}

export function useScrollReveal<T extends HTMLElement>(
  options: ScrollRevealOptions = {}
) {
  const ref = useRef<T>(null);

  const {
    y = 30,
    x = 0,
    duration = 0.8,
    delay = 0,
    stagger = 0,
    ease = 'power3.out',
    start = 'top 85%',
    childSelector,
  } = options;

  useGSAP(
    () => {
      if (!ref.current) return;

      const targets = childSelector
        ? ref.current.querySelectorAll(childSelector)
        : ref.current;

      gsap.from(targets, {
        y,
        x,
        opacity: 0,
        duration,
        delay,
        stagger: stagger || undefined,
        ease,
        scrollTrigger: {
          trigger: ref.current,
          start,
          toggleActions: 'play none none none',
        },
      });
    },
    { scope: ref }
  );

  return ref;
}

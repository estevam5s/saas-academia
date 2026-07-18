'use client';
import { useEffect, useRef } from 'react';

type AnimeInstance = {
  (targets: any, options: any): any;
  (options: any): any;
  stagger: (value: number, opts?: any) => number;
  createTimeline?: (opts?: any) => any;
};

let animeLib: AnimeInstance | null = null;

export function useAnime() {
  const ref = useRef<AnimeInstance | null>(null);

  useEffect(() => {
    let mounted = true;
    if (!animeLib) {
      import('animejs').then((mod: any) => {
        if (!mounted) return;
        animeLib = (mod.default || mod) as AnimeInstance;
        ref.current = animeLib;
      }).catch(() => {});
    } else {
      ref.current = animeLib;
    }
    return () => { mounted = false; };
  }, []);

  return ref;
}

export function getAnime(): Promise<AnimeInstance> {
  if (animeLib) return Promise.resolve(animeLib);
  return import('animejs').then((mod: any) => {
    animeLib = (mod.default || mod) as AnimeInstance;
    return animeLib;
  });
}

export function useScrollReveal() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );
    const els = document.querySelectorAll('.section-fade');
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

export function useMouseParallax(strength: number = 20) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const el = ref.current;
    if (!el) return;

    let raf = 0;
    const handleMove = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const x = (e.clientX / window.innerWidth - 0.5) * strength;
        const y = (e.clientY / window.innerHeight - 0.5) * strength;
        el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });
    };
    window.addEventListener('mousemove', handleMove);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      cancelAnimationFrame(raf);
    };
  }, [strength]);

  return ref;
}

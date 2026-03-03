import { useEffect, useRef, useCallback } from 'react';
import { gsap } from 'gsap';

export function useCursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);
  const mousePos = useRef({ x: 0, y: 0 });
  const rafId = useRef<number | null>(null);
  const isActive = useRef(true);

  const updateGlowPosition = useCallback(() => {
    if (!glowRef.current || !isActive.current) return;
    
    gsap.to(glowRef.current, {
      x: mousePos.current.x,
      y: mousePos.current.y,
      duration: 0.3,
      ease: 'power2.out',
    });
    
    rafId.current = requestAnimationFrame(updateGlowPosition);
  }, []);

  useEffect(() => {
    // Check if touch device
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
    if (isTouchDevice) return;

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseEnter = () => {
      if (glowRef.current) {
        gsap.to(glowRef.current, { opacity: 1, duration: 0.3 });
      }
    };

    const handleMouseLeave = () => {
      if (glowRef.current) {
        gsap.to(glowRef.current, { opacity: 0, duration: 0.3 });
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);
    
    isActive.current = true;
    rafId.current = requestAnimationFrame(updateGlowPosition);

    return () => {
      isActive.current = false;
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
      if (rafId.current) {
        cancelAnimationFrame(rafId.current);
      }
    };
  }, [updateGlowPosition]);

  return glowRef;
}

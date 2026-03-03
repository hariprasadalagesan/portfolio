import { useCursorGlow } from '@/hooks/useCursorGlow';

export function CursorGlow() {
  const glowRef = useCursorGlow();
  
  // Don't render on touch devices
  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return null;
  }
  
  return (
    <div
      ref={glowRef}
      className="cursor-glow hidden lg:block"
      style={{ opacity: 0 }}
    />
  );
}

import { useEffect, type RefObject } from 'react';

/**
 * Atualiza variáveis CSS (--px, --py) reativas ao ponteiro usando rAF
 * para iluminação sutil da malha de engenharia sem layout thrashing.
 * Desativado automaticamente em dispositivos touch ou prefers-reduced-motion.
 */
export function usePointerField(ref: RefObject<HTMLElement | null>): void {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (reducedMotion || !finePointer) return;

    let rafId = 0;
    let lastX = 0;
    let lastY = 0;
    let active = false;

    const commit = () => {
      rafId = 0;
      element.style.setProperty('--px', `${lastX}px`);
      element.style.setProperty('--py', `${lastY}px`);
      element.dataset.pointerActive = active ? 'true' : 'false';
    };

    const handleMove = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect();
      lastX = Math.round(event.clientX - rect.left);
      lastY = Math.round(event.clientY - rect.top);
      active = true;
      if (!rafId) {
        rafId = window.requestAnimationFrame(commit);
      }
    };

    const handleLeave = () => {
      active = false;
      if (!rafId) {
        rafId = window.requestAnimationFrame(commit);
      }
    };

    element.addEventListener('pointermove', handleMove, { passive: true });
    element.addEventListener('pointerleave', handleLeave, { passive: true });

    return () => {
      element.removeEventListener('pointermove', handleMove);
      element.removeEventListener('pointerleave', handleLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [ref]);
}

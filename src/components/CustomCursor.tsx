import React, { useEffect, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [mode, setMode] = useState<'default' | 'pointer' | 'view'>('default');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) {
      return;
    }

    setEnabled(true);

    const handleMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest('[data-cursor="view"]')) {
        setMode('view');
      } else if (target.closest('a, button, input, select, textarea, [role="button"]')) {
        setMode('pointer');
      } else {
        setMode('default');
      }
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [visible]);

  if (!enabled || !visible) return null;

  const size = mode === 'view' ? 68 : mode === 'pointer' ? 40 : 24;

  return (
    <div
      className="pointer-events-none fixed left-0 top-0 z-50 hidden -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#8C6A28]/70 bg-[#FAF8F4]/15 backdrop-blur-[1px] transition-[width,height,background-color,border-color] duration-200 ease-out lg:flex"
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`,
        width: `${size}px`,
        height: `${size}px`,
        backgroundColor: mode === 'view' ? 'rgba(250, 248, 244, 0.92)' : undefined,
      }}
      aria-hidden="true"
    >
      {mode === 'view' ? (
        <span className="font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[#181512]">
          View
        </span>
      ) : (
        <span className="h-1 w-1 rounded-full bg-[#8C6A28]" />
      )}
    </div>
  );
};

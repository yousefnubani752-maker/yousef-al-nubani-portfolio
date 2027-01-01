import { useEffect, useRef, useState } from 'react';

/**
 * Custom desktop camera-shutter viewfinder cursor.
 * Shows an AF corner-bracket reticle + shutter button center dot,
 * expands on interactive targets, and snaps on click.
 * Automatically disabled on touch devices and prefers-reduced-motion.
 */
export default function CameraCursor() {
  const cursorRef = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [snapping, setSnapping] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const sync = () => {
      const ok = finePointer.matches && !reducedMotion.matches;
      setEnabled(ok);
      document.documentElement.classList.toggle('camera-cursor-active', ok);
    };

    sync();
    finePointer.addEventListener('change', sync);
    reducedMotion.addEventListener('change', sync);

    return () => {
      document.documentElement.classList.remove('camera-cursor-active');
      finePointer.removeEventListener('change', sync);
      reducedMotion.removeEventListener('change', sync);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e) => {
      setVisible(true);
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
      const target = e.target;
      const isInteractive = Boolean(
        target &&
          target.closest('a, button, input, select, textarea, [role="button"], [role="tab"]')
      );
      setHovering(isInteractive);
    };

    const handleDown = () => setSnapping(true);
    const handleUp = () => setSnapping(false);
    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  const size = snapping ? 26 : hovering ? 46 : 36;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[100] -translate-x-1/2 -translate-y-1/2 will-change-transform"
      style={{
        opacity: visible ? 1 : 0,
        transition: 'opacity 150ms ease',
      }}
    >
      {/* Viewfinder AF Frame + Shutter Button */}
      <div
        className="relative flex items-center justify-center rounded-full"
        style={{
          width: `${size}px`,
          height: `${size}px`,
          transform: 'translate(-50%, -50%)',
          transition: 'width 160ms ease, height 160ms ease',
        }}
      >
        {/* Outer Shutter Ring */}
        <span
          className="absolute inset-0 rounded-full border-2"
          style={{
            borderColor: hovering ? '#457D58' : '#141414',
            backgroundColor: snapping
              ? 'rgba(69, 125, 88, 0.28)'
              : hovering
                ? 'rgba(69, 125, 88, 0.12)'
                : 'rgba(203, 221, 209, 0.15)',
            boxShadow: '0 0 0 1px rgba(244, 247, 244, 0.55)',
          }}
        />

        {/* 4 Camera Viewfinder Corner Ticks */}
        <span className="absolute -left-0.5 -top-0.5 h-2 w-2 border-l-2 border-t-2 border-[#457D58]" />
        <span className="absolute -right-0.5 -top-0.5 h-2 w-2 border-r-2 border-t-2 border-[#457D58]" />
        <span className="absolute -bottom-0.5 -left-0.5 h-2 w-2 border-b-2 border-l-2 border-[#457D58]" />
        <span className="absolute -bottom-0.5 -right-0.5 h-2 w-2 border-b-2 border-r-2 border-[#457D58]" />

        {/* Center Shutter Release Dot */}
        <span
          className="rounded-full transition-transform duration-150"
          style={{
            width: snapping ? '10px' : '6px',
            height: snapping ? '10px' : '6px',
            backgroundColor: snapping ? '#F4F7F4' : '#457D58',
            boxShadow: '0 0 0 1.5px #141414',
          }}
        />
      </div>
    </div>
  );
}

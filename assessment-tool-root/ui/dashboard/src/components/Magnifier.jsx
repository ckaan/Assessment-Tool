// ui/dashboard/src/components/Magnifier.jsx
import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';

/**
 * HD Magnifier (Live-mirrored)
 * - Maintains a full-screen overlay with a live-cloned version of your container
 * - Mirrors DOM updates via MutationObserver (subtree)
 * - Copies <canvas> bitmaps so Chart.js content appears in the lens
 * - Uses clip-path: circle() lens and device-pixel snapping for crispness
 *
 * Props:
 *  - containerRef: ref to app root (static element that React renders into)
 *  - zoomLevel: number (default 2)
 *  - size: lens diameter in px (default 200)
 */
export default function Magnifier({ containerRef, zoomLevel = 2, size = 200 }) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const overlayRef = useRef(null);
  const hostRef = useRef(null);
  const cloneRef = useRef(null);
  const obsRef = useRef(null);
  const rafUpdatePending = useRef(false);
  const canvasCopyTimer = useRef(null);

  const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
  const radius = Math.max(100, size) / 2; // minimum sensible lens size

  // Track mouse position so lens follows smoothly
  useEffect(() => {
    const handleMove = (e) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  // Copy bitmap contents of canvases (Chart.js etc.) into the clone
  const copyCanvases = () => {
    try {
      const srcRoot = containerRef?.current;
      const dstRoot = cloneRef.current;
      if (!srcRoot || !dstRoot) return;

      const srcCanvases = srcRoot.querySelectorAll('canvas');
      const dstCanvases = dstRoot.querySelectorAll('canvas');
      const count = Math.min(srcCanvases.length, dstCanvases.length);

      for (let i = 0; i < count; i++) {
        const s = srcCanvases[i];
        const d = dstCanvases[i];
        if (!s || !d) continue;

        if (d.width !== s.width) d.width = s.width;
        if (d.height !== s.height) d.height = s.height;

        const ctx = d.getContext('2d');
        if (!ctx) continue;
        ctx.clearRect(0, 0, d.width, d.height);
        ctx.drawImage(s, 0, 0);
      }
    } catch {
      // ignore cross-origin or other errors
    }
  };

  // Replace the entire clone’s DOM from the live container
  const refreshClone = () => {
    const src = containerRef?.current;
    const dst = cloneRef.current;
    if (!src || !dst) return;
    dst.innerHTML = src.innerHTML; // wholesale update for correctness
    copyCanvases();
  };

  // Create overlay + clone, and set up MutationObserver to keep it in sync
  useLayoutEffect(() => {
    const src = containerRef?.current;
    if (!src) return;

    // Create overlay
    const overlay = document.createElement('div');
    overlay.setAttribute('aria-hidden', 'true');
    Object.assign(overlay.style, {
      position: 'fixed',
      inset: '0',
      pointerEvents: 'none',
      zIndex: '1000',
      overflow: 'hidden',
    });

    // Host that we transform/clip
    const host = document.createElement('div');
    Object.assign(host.style, {
      position: 'absolute',
      inset: '0',
      willChange: 'transform',
      backfaceVisibility: 'hidden',
      WebkitFontSmoothing: 'antialiased',
      MozOsxFontSmoothing: 'grayscale',
      textRendering: 'optimizeLegibility',
    });
    overlay.appendChild(host);

    // Clone container contents into an element that can be re-filled
    const clone = document.createElement('div');
    Object.assign(clone.style, {
      width: '100vw',
      height: '100vh',
      pointerEvents: 'none',
    });
    host.appendChild(clone);

    // Mount to body
    document.body.appendChild(overlay);
    overlayRef.current = overlay;
    hostRef.current = host;
    cloneRef.current = clone;

    // Initial fill
    refreshClone();

    // Observe DOM mutations on the source app root (route changes, content updates)
    const observer = new MutationObserver(() => {
      if (rafUpdatePending.current) return;
      rafUpdatePending.current = true;
      requestAnimationFrame(() => {
        rafUpdatePending.current = false;
        refreshClone();
      });
    });
    observer.observe(src, {
      attributes: true,
      childList: true,
      subtree: true,
      characterData: true,
    });
    obsRef.current = observer;

    // Periodically sync canvases (canvas drawing doesn’t trigger mutations)
    canvasCopyTimer.current = window.setInterval(copyCanvases, 250);

    // Keep clone viewport sizing fresh on resize
    const onResize = () => {
      if (!cloneRef.current) return;
      cloneRef.current.style.width = '100vw';
      cloneRef.current.style.height = '100vh';
      copyCanvases();
    };
    window.addEventListener('resize', onResize);

    return () => {
      try {
        window.removeEventListener('resize', onResize);
        if (canvasCopyTimer.current) window.clearInterval(canvasCopyTimer.current);
        if (obsRef.current) obsRef.current.disconnect();
        if (overlayRef.current) overlayRef.current.remove();
      } catch {}
      overlayRef.current = null;
      hostRef.current = null;
      cloneRef.current = null;
      obsRef.current = null;
      canvasCopyTimer.current = null;
    };
  }, [containerRef]);

  // Compute transform/clip each frame
  const computed = useMemo(() => {
    const snap = (v) => Math.round(v * dpr) / dpr;
    const originX = pos.x;
    const originY = pos.y;
    const offsetX = snap(pos.x - window.innerWidth / 2);
    const offsetY = snap(pos.y - window.innerHeight / 2);
    const transform = `translate3d(${-offsetX}px, ${-offsetY}px, 0) scale(${zoomLevel})`;
    const clipPath = `circle(${radius}px at ${pos.x}px ${pos.y}px)`;
    return { transform, originX, originY, clipPath };
  }, [pos, zoomLevel, radius, dpr]);

  // Apply live styles to the host (no re-render of big DOM)
  useLayoutEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    host.style.clipPath = computed.clipPath;
    host.style.WebkitClipPath = computed.clipPath;
    host.style.transform = computed.transform;
    host.style.transformOrigin = `${computed.originX}px ${computed.originY}px`;
  }, [computed]);

  // Lens ring
  const ringStyle = useMemo(() => ({
    position: 'fixed',
    left: `${pos.x - radius}px`,
    top: `${pos.y - radius}px`,
    width: `${radius * 2}px`,
    height: `${radius * 2}px`,
    borderRadius: '50%',
    border: '2px solid rgba(0,0,0,0.3)',
    boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
    pointerEvents: 'none',
    zIndex: 1001,
  }), [pos, radius]);

  return <div style={ringStyle} aria-hidden="true" />;
}


import React, { useState, useEffect } from 'react';

export default function Magnifier({ containerRef, zoomLevel = 2, size = 200 }) {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = e => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const half = size / 2;
  const outer = {
    position: 'fixed',
    top: pos.y - half,
    left: pos.x - half,
    width: size,
    height: size,
    pointerEvents: 'none',
    borderRadius: '50%',
    overflow: 'hidden',
    border: '2px solid rgba(0,0,0,0.3)',
    zIndex: 1000
  };
  const inner = {
    transform: `scale(${zoomLevel}) translate(${-pos.x + half}px, ${-pos.y + half}px)`,
    transformOrigin: 'top left'
  };

  return (
    <div style={outer}>
      <div style={inner}>
        {containerRef.current && (
          <div
            dangerouslySetInnerHTML={{ __html: containerRef.current.innerHTML }}
            style={{ width: '100vw', height: '100vh', pointerEvents: 'none' }}
          />
        )}
      </div>
    </div>
  );
}

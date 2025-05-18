// ui/dashboard/src/components/ZoomWrapper.jsx
import React from 'react';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';

/**
 * Wrap any content in <ZoomWrapper> to give pinch/scroll or button-based zoom controls.
 */
export default function ZoomWrapper({ children }) {
  return (
    <TransformWrapper
      initialScale={1}
      minScale={1}
      maxScale={4}
      wheel={{ step: 0.1 }}
      doubleClick={{ disabled: true }}
    >
      {({ zoomIn, zoomOut, resetTransform, ...rest }) => (
        <div className="zoom-wrapper">
          <div className="zoom-controls">
            <button onClick={zoomIn} aria-label="Zoom in">＋</button>
            <button onClick={zoomOut} aria-label="Zoom out">－</button>
            <button onClick={resetTransform} aria-label="Reset zoom">⟳</button>
          </div>
          <TransformComponent>
            {children}
          </TransformComponent>
        </div>
      )}
    </TransformWrapper>
  );
}


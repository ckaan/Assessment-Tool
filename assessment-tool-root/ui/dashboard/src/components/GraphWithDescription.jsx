// ui/dashboard/src/components/GraphWithDescription.jsx
import React, { useState, useEffect, useMemo } from 'react';
import { speak } from '../utils/voiceAssistant';

/**
 * Safe wrapper for graph pages.
 * - `describe` is optional; if missing or throws, we fall back gracefully.
 * - Keeps your Show/Hide Description toggle and "Read" button.
 */
export default function GraphWithDescription({
  viewKey,
  describe,          // optional (function: (viewKey, coords?, readinessScore?) => string)
  coords,            // optional
  readinessScore,    // optional
  children,
}) {
  const [showDesc, setShowDesc] = useState(false);

  // Compute description safely
  const desc = useMemo(() => {
    try {
      return typeof describe === 'function'
        ? (describe(viewKey, coords, readinessScore) || '')
        : '';
    } catch (e) {
      // Never let description generation crash the page
      console.error('describe() threw:', e);
      return '';
    }
  }, [describe, viewKey, coords, readinessScore]);

  // reset description panel when viewKey changes
  useEffect(() => setShowDesc(false), [viewKey]);

  const readDescription = () => {
    // speak() already guards for unsupported browsers; double-guard anyway
    if (!desc) return;
    speak(desc);
  };

  return (
    <>
      {/* Main graph/content */}
      {children}

      {/* Only show the description UI if we actually have text to show */}
      {desc ? (
        <div className="description-toggle" style={{ marginTop: 16 }}>
          <button onClick={() => setShowDesc(v => !v)}>
            {showDesc ? 'Hide description' : 'Show description'}
          </button>
          {showDesc && (
            <div
              className="description-text"
              role="region"
              aria-live="polite"
              style={{
                border: '1px solid #ddd',
                padding: '0.5em',
                marginTop: '0.5em',
                borderRadius: 4,
                background: '#fafafa'
              }}
            >
              <p>{desc}</p>
              <button onClick={readDescription}>🔊 Read description</button>
            </div>
          )}
        </div>
      ) : null}
    </>
  );
}


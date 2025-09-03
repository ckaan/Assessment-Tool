// ui/dashboard/src/components/GraphWithDescription.jsx
import React, { useState, useEffect } from 'react';
import { speak } from '../utils/voiceAssistant';

export default function GraphWithDescription({ viewKey, describe, children }) {
  const [showDesc, setShowDesc] = useState(false);
  const desc = describe(viewKey);

  // reset description panel when viewKey changes
  useEffect(() => setShowDesc(false), [viewKey]);

  const readDescription = () => {
    if (!window.speechSynthesis) {
      alert('Speech synthesis not supported');
      return;
    }
    speak(desc);
  };

  return (
    <>
      {children}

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
    </>
  );
}

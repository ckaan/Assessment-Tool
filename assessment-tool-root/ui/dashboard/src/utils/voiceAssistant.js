// src/utils/voiceAssistant.js

/**
 * Speak the given text using the Web Speech API.
 * - No-ops on unsupported browsers
 * - Never throws (guards + try/catch)
 * - Exposes both named and default exports
 */
export function speak(text, opts = {}) {
  try {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const str = String(text || '').trim();
    if (!str) return;

    const u = new SpeechSynthesisUtterance(str);
    u.rate  = typeof opts.rate  === 'number' ? opts.rate  : 1;
    u.pitch = typeof opts.pitch === 'number' ? opts.pitch : 1;
    u.lang  = opts.lang || (navigator.language || 'en-US');

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  } catch (e) {
    // eslint-disable-next-line no-console
    console.error('speak() error:', e);
  }
}

export function stop() {
  try {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  } catch {}
}

export default speak;




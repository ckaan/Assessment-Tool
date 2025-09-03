// src/utils/voiceAssistant.js

/**
 * Speak the given text using the Web Speech API.
 * Falls back gracefully if not supported.
 */
// ui/dashboard/src/utils/voiceAssistant.js
export function speak(text) {
  if (!window.speechSynthesis) return;
  const utter = new SpeechSynthesisUtterance(text);
  utter.rate  = 1;
  utter.pitch = 1;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utter);
}


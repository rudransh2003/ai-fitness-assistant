// src/utils/say.ts
export function speakInBrowser(text: string): Promise<void> {
    return new Promise((resolve, reject) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        return reject(new Error('Web Speech not supported'));
      }
      const u = new SpeechSynthesisUtterance(text);
      u.rate = 1.0; u.pitch = 1.0;
      u.onend = () => resolve();
      u.onerror = (e) => reject(e.error || new Error('Speech error'));
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
    });
  }
  
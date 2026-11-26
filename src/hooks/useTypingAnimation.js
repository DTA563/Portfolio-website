import { useState, useEffect } from 'react';

/**
 * Types an array of messages character-by-character.
 * Respects prefers-reduced-motion by rendering all lines immediately.
 * @param {Array<{type: string, text: string}>} messages
 * @param {number} charDelay  - ms between each character (default 18)
 * @param {number} lineDelay  - ms pause between lines     (default 80)
 * @param {number} startDelay - ms before typing begins    (default 200)
 */
export function useTypingAnimation(messages, charDelay = 18, lineDelay = 80, startDelay = 200) {
  const [displayHistory, setDisplayHistory] = useState([]);
  const [isDone, setIsDone]                 = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;

    if (prefersReduced) {
      setDisplayHistory(messages);
      setIsDone(true);
      return;
    }

    let cancelled = false;
    const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

    async function run() {
      await sleep(startDelay);

      for (let msgIdx = 0; msgIdx < messages.length; msgIdx++) {
        if (cancelled) return;

        const msg = messages[msgIdx];

        // Add an empty entry for this line
        setDisplayHistory(prev => [...prev, { type: msg.type, text: '' }]);

        // Type each character
        for (let charIdx = 1; charIdx <= msg.text.length; charIdx++) {
          if (cancelled) return;
          await sleep(charDelay);
          setDisplayHistory(prev => {
            const next = [...prev];
            next[msgIdx] = { type: msg.type, text: msg.text.slice(0, charIdx) };
            return next;
          });
        }

        // Pause between lines (but not after the last one)
        if (msgIdx < messages.length - 1) {
          await sleep(lineDelay);
        }
      }

      if (!cancelled) setIsDone(true);
    }

    run();
    return () => { cancelled = true; };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { displayHistory, isDone };
}

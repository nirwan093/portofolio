import { useState, useEffect } from 'react';
import { typedPhrases } from '../data/portfolio';

export function useTypingEffect() {
  const [prefersReduced, setPrefersReduced] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [displayText, setDisplayText] = useState(typedPhrases[0] || '');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(typedPhrases[0]?.length || 0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setPrefersReduced(e.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (prefersReduced) return;

    const currentPhrase = typedPhrases[phraseIndex];
    let timeout;

    if (!isDeleting) {
      if (charIndex < currentPhrase.length) {
        timeout = setTimeout(() => {
          setDisplayText(currentPhrase.substring(0, charIndex + 1));
          setCharIndex((c) => c + 1);
        }, 85);
      } else {
        timeout = setTimeout(() => setIsDeleting(true), 2400);
      }
    } else if (charIndex > 0) {
      timeout = setTimeout(() => {
        setDisplayText(currentPhrase.substring(0, charIndex - 1));
        setCharIndex((c) => c - 1);
      }, 45);
    } else {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setPhraseIndex((p) => (p + 1) % typedPhrases.length);
      }, 200);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, phraseIndex, prefersReduced]);

  return prefersReduced ? typedPhrases[0] : displayText;
}

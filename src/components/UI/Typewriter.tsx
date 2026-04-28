'use client';
import { useEffect, useState } from 'react';

interface TypewriterProps {
  text: string;
  speed?: number;
  onDone?: () => void;
  className?: string;
}

export default function Typewriter({ text, speed = 28, onDone, className }: TypewriterProps) {
  const [displayed, setDisplayed] = useState('');
  const [idx, setIdx] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDisplayed('');
    setIdx(0);
    setDone(false);
  }, [text]);

  useEffect(() => {
    if (idx < text.length) {
      const t = setTimeout(() => {
        setDisplayed((prev) => prev + text[idx]);
        setIdx((i) => i + 1);
      }, speed);
      return () => clearTimeout(t);
    } else if (!done) {
      setDone(true);
      onDone?.();
    }
  }, [idx, text, speed, onDone, done]);

  return (
    <span className={className}>
      {displayed}
      {!done && <span className="cursor-blink" />}
    </span>
  );
}

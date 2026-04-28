'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/store/useGameStore';

export default function HeartGame() {
  const { addScore, setScreen } = useGameStore();
  const [hearts, setHearts] = useState<{ id: number; x: number; y: number }[]>([]);
  const [timeLeft, setTimeLeft] = useState(15);
  const [score, setScore] = useState(0);

  useEffect(() => {
    if (timeLeft <= 0) {
      addScore(score);
      setScreen('score');
      return;
    }
    const timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, score, addScore, setScreen]);

  useEffect(() => {
    const interval = setInterval(() => {
      setHearts((prev) => [
        ...prev,
        { id: Date.now(), x: Math.random() * 80 + 10, y: Math.random() * 80 + 10 },
      ]);
    }, 800);
    return () => clearInterval(interval);
  }, []);

  const handleTap = (id: number) => {
    setScore((s) => s + 1);
    setHearts((prev) => prev.filter((h) => h.id !== id));
  };

  return (
    <div className="screen-container">
      <motion.button 
        className="btn-back" 
        onClick={() => setScreen('intro')}
        whileHover={{ x: -3 }}
        whileTap={{ scale: 0.9 }}
        style={{ top: '1.2rem', left: '1.2rem' }} // Slight adjust for game UI
      >
        ⬅️
      </motion.button>

      <div style={{ position: 'absolute', top: '2rem', left: '0', width: '100%', padding: '0 2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600 }}>
          <span>Time: {timeLeft}s</span>
          <span>Score: {score}</span>
        </div>
        <div className="progress-bar-track" style={{ marginTop: '0.5rem' }}>
          <motion.div 
            className="progress-bar-fill" 
            animate={{ width: `${(timeLeft / 15) * 100}%` }}
          />
        </div>
      </div>

      <div className="reflex-arena">
        <AnimatePresence>
          {hearts.map((h) => (
            <motion.button
              key={h.id}
              className="reflex-target"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.5, opacity: 0 }}
              style={{ left: `${h.x}%`, top: `${h.y}%` }}
              onClick={() => handleTap(h.id)}
            >
              💖
            </motion.button>
          ))}
        </AnimatePresence>
      </div>

      <p style={{ fontSize: '0.9rem', color: 'var(--text-dark)', opacity: 0.7 }}>
        Tap as many hearts as you can!
      </p>
    </div>
  );
}

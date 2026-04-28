'use client';
import { motion } from 'framer-motion';
import { useGameStore } from '@/store/useGameStore';

export default function ScoreScreen() {
  const { finalScore, setScreen } = useGameStore();

  return (
    <div className="screen-container">
      <motion.button 
        className="btn-back" 
        onClick={() => setScreen('intro')}
        whileHover={{ x: -3 }}
        whileTap={{ scale: 0.9 }}
      >
        ⬅️
      </motion.button>
      <motion.div
        className="glass-card"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', fontWeight: 700 }}>Amazing! 🌟</h2>
        <div style={{ fontSize: '3rem', margin: '1.5rem 0', fontWeight: 700, color: 'var(--deep-pink)' }}>
          {finalScore}
        </div>
        <p style={{ marginBottom: '2rem' }}>You caught so many hearts! You have a really warm spirit, ANBU. ✨</p>
        <motion.button
          className="btn-primary"
          onClick={() => setScreen('message')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Continue 💛
        </motion.button>
      </motion.div>
    </div>
  );
}

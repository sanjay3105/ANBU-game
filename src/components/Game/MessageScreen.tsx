'use client';
import { motion } from 'framer-motion';
import { useGameStore } from '@/store/useGameStore';

export default function MessageScreen() {
  const { setScreen } = useGameStore();

  return (
    <div className="screen-container">
      <motion.button 
        className="btn-back" 
        onClick={() => setScreen('score')}
        whileHover={{ x: -3 }}
        whileTap={{ scale: 0.9 }}
      >
        ⬅️
      </motion.button>
      <motion.div
        className="glass-card"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>💌</div>
        <h2 style={{ fontSize: '1.3rem', marginBottom: '1.5rem', fontWeight: 700 }}>A Heartfelt Note...</h2>
        <p style={{ lineHeight: 1.7, marginBottom: '2rem', fontSize: '0.95rem' }}>
          Friendship is like a garden — it grows most beautiful when tended with care and kindness. 
          Getting to know you has been such a wonderful part of my journey. 🌸
        </p>
        <motion.button
          className="btn-primary"
          onClick={() => setScreen('final')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Read the Invitation 💫
        </motion.button>
      </motion.div>
    </div>
  );
}

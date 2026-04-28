'use client';
import { motion } from 'framer-motion';
import { useGameStore } from '@/store/useGameStore';

export default function SplashScreen() {
  const { setScreen } = useGameStore();

  return (
    <div className="screen-container">
      <motion.div
        className="glass-card"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ fontSize: '4rem', marginBottom: '1rem' }}
        >
          💫
        </motion.div>
        <h1 className="splash-title">A Small Surprise for You, ANBU 💛</h1>
        <motion.button
          className="btn-primary"
          onClick={() => setScreen('intro')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Open Surprise ✨
        </motion.button>
      </motion.div>
    </div>
  );
}

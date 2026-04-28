'use client';
import { motion } from 'framer-motion';
import { useGameStore } from '@/store/useGameStore';

export default function IntroScreen() {
  const { setScreen } = useGameStore();

  return (
    <div className="screen-container">
      <motion.button 
        className="btn-back" 
        onClick={() => setScreen('splash')}
        whileHover={{ x: -3 }}
        whileTap={{ scale: 0.9 }}
      >
        ⬅️
      </motion.button>
      <motion.div
        className="glass-card"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -50 }}
      >
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', fontWeight: 700 }}>Hey ANBU! 🌸</h2>
        <p style={{ lineHeight: 1.6, marginBottom: '2rem', fontSize: '1rem' }}>
          I made this little game just for you. It&apos;s a small way to say thank you for being who you are. 
          Are you ready to catch some hearts?
        </p>
        <motion.button
          className="btn-primary"
          onClick={() => setScreen('game')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          I&apos;m Ready! 💖
        </motion.button>
      </motion.div>
    </div>
  );
}

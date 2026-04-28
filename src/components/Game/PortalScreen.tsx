'use client';
import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '@/store/useGameStore';

const rings = [
  { size: 200, color: 'var(--neon-cyan)', delay: 0 },
  { size: 150, color: 'var(--neon-pink)', delay: 0.3 },
  { size: 100, color: 'var(--neon-mint)', delay: 0.6 },
];

export default function PortalScreen() {
  const { setScreen } = useGameStore();

  useEffect(() => {
    const t = setTimeout(() => setScreen('dialogue1'), 3200);
    return () => clearTimeout(t);
  }, [setScreen]);

  return (
    <div className="screen-container portal-bg">
      {rings.map((r, i) => (
        <motion.div
          key={i}
          className="portal-ring"
          style={{
            width: r.size,
            height: r.size,
            borderColor: r.color,
          }}
          initial={{ scale: 0, opacity: 1 }}
          animate={{ scale: 9, opacity: 0 }}
          transition={{ duration: 2.5, delay: r.delay, ease: 'easeOut' }}
        />
      ))}

      <motion.div
        className="portal-text"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 1, 0] }}
        transition={{ duration: 3, times: [0, 0.2, 0.7, 1] }}
      >
        Entering the memory realm...
      </motion.div>
    </div>
  );
}

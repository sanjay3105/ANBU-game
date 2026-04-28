'use client';
import { AnimatePresence, motion } from 'framer-motion';
import { useGameStore } from '@/store/useGameStore';

import SplashScreen from '@/components/Game/SplashScreen';
import IntroScreen from '@/components/Game/IntroScreen';
import HeartGame from '@/components/Game/HeartGame';
import ScoreScreen from '@/components/Game/ScoreScreen';
import MessageScreen from '@/components/Game/MessageScreen';
import FinalScreen from '@/components/Game/FinalScreen';

const screenVariants = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 1.05 },
};

const screenTransition = { duration: 0.4, ease: 'easeOut' };

export default function GameController() {
  const screen = useGameStore((s) => s.screen);

  const screenMap: Record<string, React.ReactNode> = {
    splash: <SplashScreen />,
    intro: <IntroScreen />,
    game: <HeartGame />,
    score: <ScoreScreen />,
    message: <MessageScreen />,
    final: <FinalScreen />,
  };

  return (
    <main className="game-root">
      <AnimatePresence mode="wait">
        <motion.div
          key={screen}
          variants={screenVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={screenTransition}
          style={{ width: '100%', height: '100%' }}
        >
          {screenMap[screen]}
        </motion.div>
      </AnimatePresence>
    </main>
  );
}

'use client';
import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/store/useGameStore';
import ProgressBar from '@/components/UI/ProgressBar';
import Typewriter from '@/components/UI/Typewriter';

interface DialogueLine {
  speaker: string;
  getText: (player: string, friend: string) => string;
  speakerColor: string;
  choices?: {
    text: string;
    trait: string;
    points: number;
  }[];
  autoAdvance?: boolean;
}

const d1Script: DialogueLine[] = [
  {
    speaker: '— Narrator —',
    getText: (p, f) => `In the space between memories, ${p} and ${f} meet at the edge of something beautiful.`,
    speakerColor: 'rgba(255,255,255,0.45)',
    autoAdvance: true,
  },
  {
    speaker: 'FRIEND',
    getText: (_p, f) => `Hey... Do you remember the first time we laughed until it hurt?`,
    speakerColor: 'var(--neon-cyan)',
    choices: [
      { text: '✨ "Like it was yesterday — I still smile thinking about it."', trait: 'Sentimental', points: 3 },
      { text: '💭 "I\'ve been thinking about that a lot lately, actually."', trait: 'Reflective', points: 2 },
      { text: '🌊 "Every shared memory made us who we are today."', trait: 'Philosophical', points: 2 },
    ],
  },
];

export default function DialogueScreen1() {
  const { player, friend, journeyId, addChoice, setScreen } = useGameStore();
  const [step, setStep] = useState(0);
  const [showChoices, setShowChoices] = useState(false);

  const line = d1Script[step];
  const text = line.getText(player, friend);

  const handleTypeDone = useCallback(() => {
    if (line.choices) {
      setShowChoices(true);
    } else if (line.autoAdvance) {
      const t = setTimeout(() => {
        setStep((s) => s + 1);
        setShowChoices(false);
      }, 1800);
      return () => clearTimeout(t);
    }
  }, [line]);

  const handleChoice = async (choice: { text: string; trait: string; points: number }) => {
    addChoice({ chapter: 1, trait: choice.trait, points: choice.points });
    if (journeyId) {
      fetch(`/api/journeys/${journeyId}/choices`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chapter: 1, trait: choice.trait, points: choice.points }),
      }).catch(() => {});
    }
    setScreen('dialogue2');
  };

  return (
    <div className="screen-container dialogue-bg">
      <div className="screen-inner">
        <ProgressBar value={30} />

        <div className="dialogue-scene">
          <div className="stars-bg" />
          <div className="character char-left">
            <motion.div
              className="char-avatar avatar-pink"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >🌟</motion.div>
            <span className="char-name name-pink">{player}</span>
          </div>
          <div className="character char-right">
            <motion.div
              className="char-avatar avatar-cyan"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            >💫</motion.div>
            <span className="char-name name-cyan">{friend}</span>
          </div>
          <div className="chapter-label">
            <span className="chapter-num">Chapter I</span>
            <span className="chapter-title">First Meeting</span>
          </div>
        </div>

        <div className="dialogue-box">
          <div className="dialogue-speaker" style={{ color: line.speakerColor }}>
            {line.speaker === 'FRIEND' ? friend.toUpperCase() : line.speaker}
          </div>
          <Typewriter key={step} text={text} speed={28} onDone={handleTypeDone} className="dialogue-text" />
        </div>

        <AnimatePresence>
          {showChoices && (
            <motion.div
              className="choices-wrap"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              {line.choices?.map((c, i) => (
                <motion.button
                  key={i}
                  id={`choice-d1-${i}`}
                  className="btn-choice"
                  onClick={() => handleChoice(c)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.12 }}
                  whileHover={{ x: 6 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {c.text}
                </motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

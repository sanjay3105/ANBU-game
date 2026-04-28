'use client';
import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/store/useGameStore';
import { EndingType } from '@/store/useGameStore';
import ProgressBar from '@/components/UI/ProgressBar';
import Typewriter from '@/components/UI/Typewriter';

interface D2Line {
  speaker: string;
  getText: (player: string, friend: string) => string;
  speakerColor: string;
  choices?: {
    text: string;
    ending: EndingType;
    bonus: number;
  }[];
  autoAdvance?: boolean;
}

const d2Script: D2Line[] = [
  {
    speaker: 'FRIEND',
    getText: (p) => `${p}... after everything we've been through — I need to ask you something real.`,
    speakerColor: 'var(--neon-cyan)',
    autoAdvance: true,
  },
  {
    speaker: 'YOU',
    getText: () => `(You feel the weight of every shared memory pressing gently against your chest.)`,
    speakerColor: 'rgba(255,255,255,0.4)',
    autoAdvance: true,
  },
  {
    speaker: 'FRIEND',
    getText: () => `If you could describe our friendship in one truth — what would it be?`,
    speakerColor: 'var(--neon-cyan)',
    choices: [
      { text: '🌌 "We are two stars that somehow found each other\'s orbit."', ending: 'celestial', bonus: 20 },
      { text: '🌊 "We\'ve weathered every storm and always found the shore."', ending: 'resilient', bonus: 15 },
      { text: '🔥 "Every moment with you burns bright and leaves a mark."', ending: 'passionate', bonus: 18 },
      { text: '🌿 "Quiet, steady, real — the kind of friendship that just grows."', ending: 'grounded', bonus: 12 },
    ],
  },
];

export default function DialogueScreen2() {
  const { player, friend, setEnding, addScore, setScreen } = useGameStore();
  const [step, setStep] = useState(0);
  const [showChoices, setShowChoices] = useState(false);

  const line = d2Script[step];
  const speakerLabel =
    line.speaker === 'FRIEND' ? friend.toUpperCase() :
    line.speaker === 'YOU' ? player.toUpperCase() : line.speaker;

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

  const handleChoice = (c: { ending: EndingType; bonus: number }) => {
    setEnding(c.ending);
    addScore(c.bonus);
    setScreen('ending');
  };

  return (
    <div className="screen-container dialogue-bg" style={{ background: 'linear-gradient(180deg, #08001a 0%, #0d0025 100%)' }}>
      <div className="screen-inner">
        <ProgressBar value={70} />

        <div className="dialogue-scene">
          <div className="stars-bg" />
          <div className="character char-left">
            <motion.div className="char-avatar avatar-pink"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >🌟</motion.div>
            <span className="char-name name-pink">{player}</span>
          </div>
          <div className="character char-right">
            <motion.div className="char-avatar avatar-cyan"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            >💫</motion.div>
            <span className="char-name name-cyan">{friend}</span>
          </div>
          <div className="chapter-label">
            <span className="chapter-num">Chapter II</span>
            <span className="chapter-title">The Crossroads</span>
          </div>
        </div>

        <div className="dialogue-box">
          <div className="dialogue-speaker" style={{ color: line.speakerColor }}>{speakerLabel}</div>
          <Typewriter key={step} text={line.getText(player, friend)} speed={28} onDone={handleTypeDone} className="dialogue-text" />
        </div>

        <AnimatePresence>
          {showChoices && (
            <motion.div className="choices-wrap"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              {line.choices?.map((c, i) => (
                <motion.button
                  key={i}
                  id={`choice-d2-${i}`}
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

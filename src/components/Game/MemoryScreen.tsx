'use client';
import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/store/useGameStore';
import ProgressBar from '@/components/UI/ProgressBar';
import Typewriter from '@/components/UI/Typewriter';

const EMOJIS = ['🌸', '🌙', '⭐', '🎵', '🌊', '🔥'];

function shuffle<T>(arr: T[]): T[] {
  return [...arr, ...arr].sort(() => Math.random() - 0.5);
}

interface Card {
  id: number;
  emoji: string;
  flipped: boolean;
  matched: boolean;
}

export default function MemoryScreen() {
  const { addScore, setMetrics, setScreen } = useGameStore();
  const [cards, setCards] = useState<Card[]>(() =>
    shuffle(EMOJIS).map((e, i) => ({ id: i, emoji: e, flipped: false, matched: false }))
  );
  const [flipped, setFlipped] = useState<number[]>([]);
  const [attempts, setAttempts] = useState(0);
  const [matched, setMatched] = useState(0);
  const [memScore, setMemScore] = useState(0);
  const [locked, setLocked] = useState(false);
  const [done, setDone] = useState(false);

  const flipCard = useCallback(
    (idx: number) => {
      if (locked || cards[idx].flipped || cards[idx].matched || flipped.length >= 2) return;
      const newCards = cards.map((c, i) => (i === idx ? { ...c, flipped: true } : c));
      setCards(newCards);
      const newFlipped = [...flipped, idx];
      setFlipped(newFlipped);

      if (newFlipped.length === 2) {
        setLocked(true);
        setAttempts((a) => a + 1);
        const [a, b] = newFlipped;
        setTimeout(() => {
          if (newCards[a].emoji === newCards[b].emoji) {
            const pts = Math.max(10, 30 - attempts * 2);
            setMemScore((s) => s + pts);
            addScore(pts);
            const mc = matched + 1;
            setMatched(mc);
            setCards((prev) =>
              prev.map((c, i) => (i === a || i === b ? { ...c, matched: true, flipped: false } : c))
            );
            if (mc === EMOJIS.length) {
              setDone(true);
              setMetrics({ memScore: memScore + pts, memAttempts: attempts + 1 });
            }
          } else {
            setCards((prev) =>
              prev.map((c, i) => (i === a || i === b ? { ...c, flipped: false } : c))
            );
          }
          setFlipped([]);
          setLocked(false);
        }, 750);
      }
    },
    [cards, flipped, locked, matched, attempts, memScore, addScore, setMetrics]
  );

  return (
    <div className="screen-container memory-bg">
      <div className="screen-inner">
        <ProgressBar value={45} />

        <div className="level-header">
          <span className="level-badge">Level 2 — Memory</span>
          <h2 className="level-title">Echoes of Us</h2>
          <p className="level-desc">Find the matching memory fragments</p>
        </div>

        <div className="score-row">
          {[
            { label: 'Pairs found', val: `${matched} / ${EMOJIS.length}` },
            { label: 'Attempts', val: attempts },
            { label: 'Bond pts', val: memScore },
          ].map((s) => (
            <div key={s.label} className="score-pill">
              <div className="score-pill-label">{s.label}</div>
              <div className="score-pill-val">{s.val}</div>
            </div>
          ))}
        </div>

        <div className="memory-grid">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              id={`mem-card-${i}`}
              className={`mem-card ${card.matched ? 'matched' : card.flipped ? 'flipped' : ''}`}
              onClick={() => flipCard(i)}
              whileHover={!card.flipped && !card.matched ? { scale: 1.07 } : {}}
              whileTap={!card.flipped && !card.matched ? { scale: 0.95 } : {}}
              animate={card.matched ? { scale: [1, 1.12, 1] } : {}}
              transition={{ duration: 0.35 }}
            >
              {card.flipped || card.matched ? (
                <span className="card-face">{card.emoji}</span>
              ) : (
                <span className="mem-back">✦</span>
              )}
            </motion.div>
          ))}
        </div>

        <AnimatePresence>
          {done && (
            <motion.button
              id="mem-continue-btn"
              className="btn-primary"
              onClick={() => setScreen('puzzle')}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              Continue Journey →
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

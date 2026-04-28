'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/store/useGameStore';
import ProgressBar from '@/components/UI/ProgressBar';

interface Target {
  id: string;
  x: number;
  y: number;
  good: boolean;
}

const DURATION_TICKS = 100;
const TICK_MS = 150; // 100 * 150ms = 15s total
const SPAWN_MS = 900;
const TARGET_LIFETIME_MS = 1900;

export default function ReflexScreen() {
  const { addScore, setMetrics, setScreen } = useGameStore();
  const [started, setStarted] = useState(false);
  const [timerPct, setTimerPct] = useState(100);
  const [targets, setTargets] = useState<Target[]>([]);
  const [hits, setHits] = useState(0);
  const [miss, setMiss] = useState(0);
  const [rScore, setRScore] = useState(0);
  const arenaRef = useRef<HTMLDivElement>(null);
  const tickRef = useRef(DURATION_TICKS);
  const activeRef = useRef(false);

  const endReflex = useCallback(() => {
    activeRef.current = false;
    setTimeout(() => {
      setMetrics({ reflexHits: hits, reflexMiss: miss, reflexScore: rScore });
      addScore(Math.min(rScore, 100));
      setScreen('dialogue2');
    }, 800);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hits, miss, rScore]);

  useEffect(() => {
    if (!started) return;
    const tickInterval = setInterval(() => {
      tickRef.current -= 1;
      setTimerPct(tickRef.current);
      if (tickRef.current <= 0) { clearInterval(tickInterval); endReflex(); }
    }, TICK_MS);
    return () => clearInterval(tickInterval);
  }, [started, endReflex]);

  useEffect(() => {
    if (!started) return;
    activeRef.current = true;
    const spawnInterval = setInterval(() => {
      if (!activeRef.current || !arenaRef.current) return;
      const { offsetWidth: w, offsetHeight: h } = arenaRef.current;
      const isGood = Math.random() > 0.3;
      const id = Math.random().toString(36).slice(2);
      const newTarget: Target = {
        id,
        x: 28 + Math.random() * (w - 56),
        y: 28 + Math.random() * (h - 56),
        good: isGood,
      };
      setTargets((prev) => [...prev, newTarget]);
      setTimeout(() => {
        setTargets((prev) => {
          const removed = prev.find((t) => t.id === id);
          if (removed && removed.good) setMiss((m) => m + 1);
          return prev.filter((t) => t.id !== id);
        });
      }, TARGET_LIFETIME_MS);
    }, SPAWN_MS);
    return () => { clearInterval(spawnInterval); activeRef.current = false; };
  }, [started]);

  const handleTargetClick = (target: Target) => {
    setTargets((prev) => prev.filter((t) => t.id !== target.id));
    if (target.good) {
      setHits((h) => h + 1);
      setRScore((s) => s + 10);
    } else {
      setMiss((m) => m + 1);
      setRScore((s) => Math.max(0, s - 5));
    }
  };

  return (
    <div className="screen-container reflex-bg">
      <div className="screen-inner">
        <ProgressBar value={82} />

        <div className="level-header" style={{ marginBottom: '0.8rem' }}>
          <span className="level-badge">Level 4 — Reflex</span>
          <h2 className="level-title">Heart Sync</h2>
          <p className="level-desc">Tap glowing hearts — avoid the shadows!</p>
        </div>

        <div className="reflex-timer-track">
          <motion.div
            className="reflex-timer-fill"
            style={{ width: `${timerPct}%` }}
            transition={{ duration: 0.1 }}
          />
        </div>

        <div className="score-row">
          {[
            { label: 'Hearts', val: hits },
            { label: 'Missed', val: miss },
            { label: 'Score', val: rScore },
          ].map((s) => (
            <div key={s.label} className="score-pill">
              <div className="score-pill-label">{s.label}</div>
              <div className="score-pill-val">{s.val}</div>
            </div>
          ))}
        </div>

        <div className="reflex-arena" ref={arenaRef}>
          <AnimatePresence>
            {targets.map((t) => (
              <motion.button
                key={t.id}
                id={`target-${t.id}`}
                className={`reflex-target ${t.good ? 'target-good' : 'target-bad'}`}
                style={{ left: t.x, top: t.y }}
                onClick={() => handleTargetClick(t)}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {t.good ? '💗' : '🌑'}
              </motion.button>
            ))}
          </AnimatePresence>
        </div>

        {!started && (
          <motion.button
            id="reflex-start-btn"
            className="btn-primary"
            onClick={() => setStarted(true)}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            Start
          </motion.button>
        )}
      </div>
    </div>
  );
}

'use client';
import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/store/useGameStore';
import ProgressBar from '@/components/UI/ProgressBar';

const PUZZLE_DATA = [
  { id: 0, slot: 'The moment that changed everything', answer: 'First hello', hint: 'Drop a beginning here...' },
  { id: 1, slot: 'What we share most', answer: 'Laughter & tears', hint: 'Drop a bond element...' },
  { id: 2, slot: 'Our secret language', answer: 'Inside jokes', hint: 'Drop something private...' },
  { id: 3, slot: 'What we promise each other', answer: 'Always be here', hint: 'Drop a vow...' },
];
const WRONG_PIECES = ['Summer rain', 'Midnight snacks', 'Stargazing', 'Road trips'];
const ALL_PIECES = [...PUZZLE_DATA.map((p) => p.answer), ...WRONG_PIECES].sort(() => Math.random() - 0.5);

export default function PuzzleScreen() {
  const { addScore, setMetrics, setScreen } = useGameStore();
  const [placed, setPlaced] = useState<Record<number, string>>({});
  const [usedPieces, setUsedPieces] = useState<Set<string>>(new Set());
  const [dragOver, setDragOver] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [correct, setCorrect] = useState(0);
  const dragging = useRef<string | null>(null);

  // Touch drag state
  const touchPiece = useRef<string | null>(null);
  const ghost = useRef<HTMLDivElement | null>(null);

  const handleDrop = (slotId: number, piece: string) => {
    if (usedPieces.has(piece)) return;
    setPlaced((prev) => {
      const old = prev[slotId];
      const newUsed = new Set(usedPieces);
      if (old) newUsed.delete(old);
      newUsed.add(piece);
      setUsedPieces(newUsed);
      return { ...prev, [slotId]: piece };
    });
    setDragOver(null);
  };

  const allPlaced = Object.keys(placed).length === PUZZLE_DATA.length;

  const handleSubmit = () => {
    let c = 0;
    PUZZLE_DATA.forEach((p) => { if (placed[p.id] === p.answer) c++; });
    setCorrect(c);
    const pts = c * 15;
    addScore(pts);
    setMetrics({ puzzleCorrect: c });
    setSubmitted(true);
    setTimeout(() => setScreen('reflex'), 2000);
  };

  return (
    <div className="screen-container puzzle-bg">
      <div className="screen-inner">
        <ProgressBar value={65} />

        <div className="level-header">
          <span className="level-badge">Level 3 — Puzzle</span>
          <h2 className="level-title">Threads of Time</h2>
          <p className="level-desc">Drag each memory to where it belongs</p>
        </div>

        {/* Drop Zones */}
        <div className="puzzle-targets">
          {PUZZLE_DATA.map((p) => (
            <div
              key={p.id}
              id={`slot-${p.id}`}
              className={`puzzle-target ${placed[p.id] ? 'has-item' : ''} ${dragOver === p.id ? 'drag-over' : ''}`}
              onDragOver={(e) => { e.preventDefault(); setDragOver(p.id); }}
              onDragLeave={() => setDragOver(null)}
              onDrop={() => { if (dragging.current) handleDrop(p.id, dragging.current); }}
            >
              <span className="drag-label">{p.slot}</span>
              <span className="placed-item">
                {placed[p.id] || <span className="hint-text">{p.hint}</span>}
              </span>
              {submitted && (
                <span className={`check-icon ${placed[p.id] === p.answer ? 'correct' : 'wrong'}`}>
                  {placed[p.id] === p.answer ? '✓' : '✗'}
                </span>
              )}
            </div>
          ))}
        </div>

        {/* Draggable Pieces */}
        <div className="puzzle-pieces">
          {ALL_PIECES.map((val) => (
            <motion.div
              key={val}
              id={`piece-${val.replace(/\s+/g, '-')}`}
              className={`puzzle-piece ${usedPieces.has(val) ? 'used' : ''}`}
              draggable={!usedPieces.has(val)}
              onDragStart={() => { dragging.current = val; }}
              onDragEnd={() => { dragging.current = null; }}
              whileHover={!usedPieces.has(val) ? { y: -3, scale: 1.04 } : {}}
              whileTap={!usedPieces.has(val) ? { scale: 0.96 } : {}}
            >
              {val}
            </motion.div>
          ))}
        </div>

        <AnimatePresence>
          {submitted && (
            <motion.div
              className="puzzle-result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {correct} / {PUZZLE_DATA.length} correct — {correct * 15} bond points earned!
            </motion.div>
          )}
        </AnimatePresence>

        {allPlaced && !submitted && (
          <motion.button
            id="puzzle-submit-btn"
            className="btn-primary"
            onClick={handleSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Check Answers
          </motion.button>
        )}
      </div>
    </div>
  );
}

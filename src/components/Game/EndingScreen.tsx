'use client';
import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '@/store/useGameStore';
import ProgressBar from '@/components/UI/ProgressBar';

const ENDINGS = {
  celestial: {
    badge: '🌌', title: 'Celestial Bond', subtitle: 'Two stars, one constellation',
    gradient: 'linear-gradient(135deg, #c084fc, #00f5ff)',
    badgeBg: 'radial-gradient(circle, rgba(192,132,252,0.35), rgba(0,0,0,0))',
    message: (p: string, f: string) =>
      `${p} and ${f} — yours is a friendship written in the stars. Across distances and silences, the gravitational pull between you remains absolute. You are each other's north.`,
    traits: [
      { label: 'Cosmic Kindred', color: '#c084fc', bg: 'rgba(192,132,252,0.15)' },
      { label: 'Infinite Heart', color: '#00f5ff', bg: 'rgba(0,245,255,0.1)' },
      { label: 'Soul Navigator', color: '#fbbf24', bg: 'rgba(251,191,36,0.1)' },
    ],
  },
  resilient: {
    badge: '🌊', title: 'Unbreakable Shore', subtitle: 'Forged in every storm',
    gradient: 'linear-gradient(135deg, #4ade80, #00f5ff)',
    badgeBg: 'radial-gradient(circle, rgba(74,222,128,0.3), rgba(0,0,0,0))',
    message: (p: string, f: string) =>
      `${p} and ${f} — your friendship is not defined by the easy times, but by every wave you've faced together. You are each other's anchor and the shore they always return to.`,
    traits: [
      { label: 'Storm Sworn', color: '#4ade80', bg: 'rgba(74,222,128,0.15)' },
      { label: 'Deep Trust', color: '#00f5ff', bg: 'rgba(0,245,255,0.1)' },
      { label: 'Steadfast Soul', color: '#c084fc', bg: 'rgba(192,132,252,0.1)' },
    ],
  },
  passionate: {
    badge: '🔥', title: 'Blazing Thread', subtitle: 'Every moment a memory',
    gradient: 'linear-gradient(135deg, #fb923c, #ff6eb4)',
    badgeBg: 'radial-gradient(circle, rgba(251,146,60,0.3), rgba(0,0,0,0))',
    message: (p: string, f: string) =>
      `${p} and ${f} — your bond burns with an honest, vivid light. You don't just share time; you share experiences that sear themselves into memory. Fierce, true, unforgettable.`,
    traits: [
      { label: 'Flame Keeper', color: '#fb923c', bg: 'rgba(251,146,60,0.15)' },
      { label: 'Vivid Memory', color: '#ff6eb4', bg: 'rgba(255,110,180,0.1)' },
      { label: 'True Witness', color: '#fbbf24', bg: 'rgba(251,191,36,0.1)' },
    ],
  },
  grounded: {
    badge: '🌿', title: 'Quiet Root', subtitle: 'Real, steady, ever-growing',
    gradient: 'linear-gradient(135deg, #4ade80, #60a5fa)',
    badgeBg: 'radial-gradient(circle, rgba(74,222,128,0.3), rgba(0,0,0,0))',
    message: (p: string, f: string) =>
      `${p} and ${f} — your friendship is like old oak: unhurried, deeply rooted, sheltering. In a world of noise, you offer each other something rare — genuine, unglamorous presence.`,
    traits: [
      { label: 'Root-Deep', color: '#4ade80', bg: 'rgba(74,222,128,0.15)' },
      { label: 'Still Waters', color: '#60a5fa', bg: 'rgba(96,165,250,0.1)' },
      { label: 'Gentle Truth', color: '#c084fc', bg: 'rgba(192,132,252,0.1)' },
    ],
  },
};

export default function EndingScreen() {
  const { player, friend, ending, finalScore, metrics, journeyId, reset } = useGameStore();
  const arcRef = useRef<SVGCircleElement>(null);
  const e = ENDINGS[ending || 'celestial'];
  const displayScore = Math.min(Math.round(finalScore), 999);

  useEffect(() => {
    // Finalize journey in backend
    if (journeyId) {
      fetch(`/api/journeys/${journeyId}/finish`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          finalScore: displayScore,
          endingType: ending,
          traits: e.traits.map((t) => t.label),
          metrics,
        }),
      }).catch(() => {});
    }

    // Animate SVG arc
    const timeout = setTimeout(() => {
      if (arcRef.current) {
        const pct = Math.min(displayScore / 300, 1);
        arcRef.current.style.transition = 'stroke-dashoffset 1.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
        arcRef.current.style.strokeDashoffset = String(314 - 314 * pct);
      }
    }, 400);
    return () => clearTimeout(timeout);
  }, [displayScore, ending, e.traits, journeyId, metrics]);

  return (
    <div className="screen-container ending-bg">
      <div className="screen-inner" style={{ paddingBottom: '2rem' }}>
        <ProgressBar value={100} />

        <motion.div
          className="ending-badge"
          style={{ background: e.badgeBg }}
          animate={{
            boxShadow: ['0 0 30px rgba(192,132,252,0.3)', '0 0 70px rgba(192,132,252,0.7)', '0 0 30px rgba(192,132,252,0.3)'],
          }}
          transition={{ duration: 2.5, repeat: Infinity }}
        >
          {e.badge}
        </motion.div>

        <motion.h1
          className="ending-title"
          style={{ background: e.gradient, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {e.title}
        </motion.h1>

        <motion.p className="ending-subtitle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
          {e.subtitle}
        </motion.p>

        <div className="section-divider" />

        <div className="friendship-ring">
          <svg width="130" height="130" viewBox="0 0 130 130">
            <defs>
              <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ff6eb4" />
                <stop offset="100%" stopColor="#00f5ff" />
              </linearGradient>
            </defs>
            <circle cx="65" cy="65" r="52" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="9" />
            <circle
              ref={arcRef}
              cx="65" cy="65" r="52"
              fill="none"
              stroke="url(#ringGrad)"
              strokeWidth="9"
              strokeDasharray="326"
              strokeDashoffset="326"
              strokeLinecap="round"
              transform="rotate(-90 65 65)"
            />
          </svg>
          <div className="ring-inner">
            <span className="score-big">{displayScore}</span>
            <span className="score-label">bond</span>
          </div>
        </div>

        <motion.p
          className="ending-message"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          {e.message(player, friend)}
        </motion.p>

        <motion.div className="traits-wrap" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
          {e.traits.map((t, i) => (
            <motion.span
              key={t.label}
              className="trait-badge"
              style={{ color: t.color, background: t.bg, border: `1px solid ${t.color}40` }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1 + i * 0.1 }}
            >
              {t.label}
            </motion.span>
          ))}
        </motion.div>

        <motion.button
          id="play-again-btn"
          className="btn-primary"
          onClick={reset}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          whileHover={{ scale: 1.04, boxShadow: '0 8px 40px rgba(147,51,234,0.7)' }}
          whileTap={{ scale: 0.97 }}
        >
          Play Again
        </motion.button>
      </div>
    </div>
  );
}

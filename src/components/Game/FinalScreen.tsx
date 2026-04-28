'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '@/store/useGameStore';

export default function FinalScreen() {
  const { finalScore, journeyId, setScreen } = useGameStore();
  const [submitted, setSubmitted] = useState(false);
  const [selectedChoice, setSelectedChoice] = useState('');

  const handleChoice = async (choice: string) => {
    setSelectedChoice(choice);
    setSubmitted(true);
    
    // Save to backend
    if (journeyId) {
      try {
        await fetch(`/api/journeys/${journeyId}/finish`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            finalScore,
            endingType: choice,
            traits: ['ANBU Quest'],
            metrics: { reflexScore: finalScore }
          }),
        });
      } catch {
        // Handle offline/error
      }
    }

    // Trigger SMS for all choices
    let message = '';
    if (choice === 'Accept Friendship') {
      message = 'Hey! I accept your friendship invitation! 💫';
    } else if (choice === 'Stay Friendship Later') {
      message = 'Hey! I\'d like to stay friends for now and see where it goes later. ⏳';
    } else if (choice === 'No Sanjay') {
      message = 'Hey! I\'ve decided to say no for now. 🌈';
    } else if (choice === 'Auto Send Response') {
      message = 'Hey! I\'m using the Auto-Response: I accept your friendship invitation! 🚀✨';
    }

    if (message) {
      setTimeout(() => {
        window.location.href = `sms:+917708361913?body=${encodeURIComponent(message)}`;
      }, 1500);
    }
  };

  if (submitted) {
    return (
      <div className="screen-container">
        <motion.div className="glass-card" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>💝</div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>Thank You!</h2>
          <p>Your choice ({selectedChoice === 'Auto Send Response' ? 'Antigravity\'s Choice' : selectedChoice}) has been recorded.</p>
          <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: 'var(--deep-pink)' }}>
            Opening your messages to send the confirmation... 📱
          </p>
          <motion.button 
            className="btn-primary" 
            style={{ marginTop: '2rem' }}
            onClick={() => window.location.reload()}
          >
            Play Again
          </motion.button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="screen-container">
      <motion.button 
        className="btn-back" 
        onClick={() => setScreen('message')}
        whileHover={{ x: -3 }}
        whileTap={{ scale: 0.9 }}
      >
        ⬅️
      </motion.button>
      <motion.div className="glass-card" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h2 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '1.5rem' }}>Let&apos;s grow together? 🌿</h2>
        
        <div className="choices-wrap">
          <motion.button
            className="btn-choice"
            onClick={() => handleChoice('Accept Friendship')}
            whileHover={{ x: 5, backgroundColor: 'var(--pastel-pink)' }}
          >
            🌷 Accept Friendship
          </motion.button>
          
          <motion.button
            className="btn-choice"
            onClick={() => handleChoice('Stay Friendship Later')}
            whileHover={{ x: 5, backgroundColor: 'var(--pastel-yellow)' }}
          >
            ⏳ Stay Friendship Later
          </motion.button>
          
          <motion.button
            className="btn-choice"
            onClick={() => handleChoice('No Sanjay')}
            whileHover={{ x: 5, backgroundColor: 'var(--pastel-blue)' }}
          >
            🌈 No Sanjay
          </motion.button>

          <div style={{ margin: '1rem 0', opacity: 0.3 }}>——— or ———</div>

          <motion.button
            className="btn-choice"
            style={{ border: '2px solid var(--deep-pink)', background: 'rgba(236, 64, 122, 0.05)' }}
            onClick={() => handleChoice('Auto Send Response')}
            whileHover={{ scale: 1.02, backgroundColor: 'rgba(236, 64, 122, 0.1)' }}
            whileTap={{ scale: 0.98 }}
          >
            🚀 Auto Send Response
          </motion.button>
        </div>

        <p style={{ marginTop: '1.5rem', fontSize: '0.8rem', opacity: 0.6 }}>
          Your response is safe and respected. 💛
        </p>
      </motion.div>
    </div>
  );
}

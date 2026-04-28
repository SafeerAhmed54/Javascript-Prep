'use client';

import { useEffect, useState } from 'react';
import Confetti from 'react-confetti';
import { motion, AnimatePresence } from 'framer-motion';

interface CelebrationEffectProps {
  trigger: boolean;
  message?: string;
}

export default function CelebrationEffect({ trigger, message = '🎉 Great job!' }: CelebrationEffectProps) {
  const [show, setShow] = useState(false);
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    setWindowSize({ width: window.innerWidth, height: window.innerHeight });
  }, []);

  useEffect(() => {
    if (trigger) {
      setShow(true);
      setTimeout(() => setShow(false), 4000);
    }
  }, [trigger]);

  return (
    <>
      {show && (
        <>
          <Confetti
            width={windowSize.width}
            height={windowSize.height}
            recycle={false}
            numberOfPieces={200}
            gravity={0.3}
          />
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0, scale: 0.5, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.5, y: -50 }}
              transition={{ type: 'spring', stiffness: 200 }}
              className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 px-8 py-4 rounded-2xl text-2xl font-bold"
              style={{ background: 'var(--green)', color: 'var(--bg)', boxShadow: '0 20px 60px rgba(74, 240, 138, 0.4)' }}
            >
              {message}
            </motion.div>
          </AnimatePresence>
        </>
      )}
    </>
  );
}

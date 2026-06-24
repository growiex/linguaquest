'use client';

import { motion } from 'framer-motion';
import { useTutorStore } from '@/store/tutor-store';

export function AudioWaveform() {
  const { avatarState } = useTutorStore();

  const isAnimating = avatarState === 'speaking' || avatarState === 'listening';
  const barCount = 12;

  return (
    <div className="flex items-center justify-center gap-1.5 h-16 w-full">
      {Array.from({ length: barCount }).map((_, i) => (
        <motion.div
          key={i}
          className={`w-2 rounded-full ${
            avatarState === 'speaking' ? 'bg-green-500' : 
            avatarState === 'listening' ? 'bg-blue-500' : 
            'bg-slate-700'
          }`}
          initial={{ height: 8 }}
          animate={{
            height: isAnimating 
              ? [8, (i % 3 + 1) * 15 + 10, 8] 
              : 8
          }}
          transition={{
            repeat: isAnimating ? Infinity : 0,
            duration: 0.6 + (i % 3) * 0.1,
            ease: "easeInOut",
            delay: (i % 4) * 0.15
          }}
        />
      ))}
    </div>
  );
}

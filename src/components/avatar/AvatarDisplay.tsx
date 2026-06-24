'use client';

import { motion, Variants } from 'framer-motion';
import Image from 'next/image';
import { useTutorStore } from '@/store/tutor-store';

export function AvatarDisplay() {
  const { avatarState, currentAvatar } = useTutorStore();

  // Avatar image path (assuming /asha.png and /arun.png in public folder)
  const avatarSrc = `/${currentAvatar}.png`;

  // Define animations based on state
  const variants: Variants = {
    idle: {
      scale: [1, 1.02, 1],
      transition: { repeat: Infinity, duration: 4, ease: 'easeInOut' },
      boxShadow: '0px 0px 0px rgba(0,0,0,0)',
    },
    listening: {
      scale: 1.05,
      boxShadow: '0px 0px 30px rgba(59, 130, 246, 0.5)', // Blue glow
      transition: { duration: 0.5 },
    },
    thinking: {
      scale: [1.02, 1.05, 1.02],
      boxShadow: '0px 0px 20px rgba(168, 85, 247, 0.5)', // Purple glow
      transition: { repeat: Infinity, duration: 2, ease: 'easeInOut' },
    },
    speaking: {
      scale: [1.05, 1.08, 1.05],
      boxShadow: '0px 0px 40px rgba(34, 197, 94, 0.5)', // Green glow
      transition: { repeat: Infinity, duration: 0.5, ease: 'easeInOut' },
    },
  };

  return (
    <div className="relative flex items-center justify-center w-full max-w-md mx-auto aspect-square">
      <motion.div
        className="relative w-full h-full rounded-full overflow-hidden border-4 border-slate-800"
        variants={variants}
        animate={avatarState}
        initial="idle"
      >
        <Image
          src={avatarSrc}
          alt={`AI Tutor ${currentAvatar}`}
          fill
          className="object-cover"
          priority
        />
      </motion.div>
      
      {/* State Indicator Badge */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/60 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10 flex items-center gap-2">
        <div className={`w-2 h-2 rounded-full ${
          avatarState === 'listening' ? 'bg-blue-500 animate-pulse' :
          avatarState === 'thinking' ? 'bg-purple-500 animate-pulse' :
          avatarState === 'speaking' ? 'bg-green-500 animate-bounce' :
          'bg-slate-500'
        }`} />
        <span className="text-sm font-medium text-white capitalize">
          {avatarState}
        </span>
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, Square } from 'lucide-react';
import { useTutorStore } from '@/store/tutor-store';
import { useSpeechRecognition } from '@/hooks/useSpeech';

interface VoiceControlProps {
  onSpeechComplete: (text: string) => void;
}

export function VoiceControl({ onSpeechComplete }: VoiceControlProps) {
  const { setAvatarState } = useTutorStore();
  const { transcript, isListening, startListening, stopListening, setTranscript } = useSpeechRecognition();

  const handleToggleMic = () => {
    if (isListening) {
      stopListening();
      if (transcript.trim()) {
        setAvatarState('thinking');
        onSpeechComplete(transcript);
        setTranscript('');
      } else {
        setAvatarState('idle');
      }
    } else {
      startListening();
    }
  };

  return (
    <div className="flex flex-col items-center gap-4 mt-8 w-full max-w-md mx-auto">
      <AnimatePresence>
        {isListening && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="w-full bg-slate-800/80 backdrop-blur-md rounded-xl p-4 border border-slate-700 min-h-[80px]"
          >
            <p className="text-slate-200 text-lg text-center">
              {transcript || "Listening..."}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleToggleMic}
        className={`relative flex items-center justify-center w-20 h-20 rounded-full shadow-lg transition-colors ${
          isListening 
            ? 'bg-red-500 hover:bg-red-600' 
            : 'bg-indigo-600 hover:bg-indigo-700'
        }`}
      >
        {isListening ? (
          <Square className="w-8 h-8 text-white" fill="currentColor" />
        ) : (
          <Mic className="w-10 h-10 text-white" />
        )}
        
        {/* Pulsing ring when listening */}
        {isListening && (
          <motion.div
            className="absolute inset-0 rounded-full border-4 border-red-500/50"
            initial={{ scale: 1, opacity: 1 }}
            animate={{ scale: 1.5, opacity: 0 }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeOut' }}
          />
        )}
      </motion.button>

      <p className="text-slate-400 text-sm font-medium">
        {isListening ? 'Tap to stop recording' : 'Tap to speak'}
      </p>
    </div>
  );
}

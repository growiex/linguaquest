'use client';

import { useState, useCallback, useRef } from 'react';
import { useTutorStore } from '@/store/tutor-store';

export function useSpeechRecognition() {
  const [transcript, setTranscript] = useState('');
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<any>(null);
  const { setAvatarState } = useTutorStore();

  const startListening = useCallback(() => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Speech recognition is not supported in this browser.');
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    recognitionRef.current = new SpeechRecognition();
    recognitionRef.current.continuous = true;
    recognitionRef.current.interimResults = true;
    recognitionRef.current.lang = 'en-IN'; // Better for Hinglish/English mixed

    recognitionRef.current.onstart = () => {
      setIsListening(true);
      setAvatarState('listening');
    };

    recognitionRef.current.onresult = (event: any) => {
      let currentTranscript = '';
      for (let i = 0; i < event.results.length; i++) {
        currentTranscript += event.results[i][0].transcript;
      }
      setTranscript(currentTranscript);
    };

    recognitionRef.current.onerror = (event: any) => {
      console.warn('Speech recognition error:', event.error);
      if (event.error === 'audio-capture') {
        alert('No microphone was found. Please ensure a microphone is connected and your browser has permission to use it.');
      } else if (event.error === 'not-allowed') {
        alert('Microphone access was denied. Please allow microphone access in your browser settings.');
      }
      setIsListening(false);
      setAvatarState('idle');
    };

    recognitionRef.current.onend = () => {
      setIsListening(false);
      // Let the caller handle changing state to 'thinking' when submitting
    };

    recognitionRef.current.start();
  }, [setAvatarState]);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
  }, []);

  return {
    transcript,
    isListening,
    startListening,
    stopListening,
    setTranscript
  };
}

export function useSpeechSynthesis() {
  const { setAvatarState } = useTutorStore();

  const speak = useCallback((text: string, lang: string = 'hi-IN') => {
    if (!('speechSynthesis' in window)) {
      console.error('Speech synthesis not supported');
      return;
    }

    // Only cancel if already speaking or pending to avoid throwing error events unnecessarily
    if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
      window.speechSynthesis.cancel();
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    
    // Ensure voices are loaded (sometimes requires waiting for voiceschanged event)
    let voices = window.speechSynthesis.getVoices();
    
    // Known female Indian/Hindi voices (Windows/Mac/Chrome)
    const femaleVoiceNames = ['swara', 'kalpana', 'heera', 'google हिन्दी', 'zira', 'samantha', 'victoria', 'female'];
    
    let selectedVoice = voices.find(v => 
      (v.lang.includes('hi') || v.lang.includes('en-IN')) && 
      femaleVoiceNames.some(name => v.name.toLowerCase().includes(name))
    );

    if (!selectedVoice && voices.length > 0) {
      // Fallback: Any Hindi or en-IN voice that is not explicitly male (like Ravi)
      selectedVoice = voices.find(v => v.lang.includes('hi') && !v.name.toLowerCase().includes('ravi'))
        || voices.find(v => v.lang.includes('en-IN') && !v.name.toLowerCase().includes('ravi'))
        || voices.find(v => v.name.toLowerCase().includes('zira')) // Windows default English female
        || voices[0];
    }
      
    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }

    utterance.rate = 0.95; // Slightly slower for language learners
    utterance.pitch = 1.2; // Slightly higher pitch for friendly, softer tone

    utterance.onstart = () => {
      setAvatarState('speaking');
    };

    utterance.onend = () => {
      setAvatarState('idle');
    };

    utterance.onerror = (e) => {
      // Ignore 'interrupted' errors which happen when we cancel previous speech
      if (e.error === 'interrupted') return;
      
      console.error('Speech synthesis error:', e.error || e);
      setAvatarState('idle');
    };

    // Small timeout can prevent Chrome bug where cancel() immediately followed by speak() fails
    setTimeout(() => {
      window.speechSynthesis.speak(utterance);
    }, 50);
  }, [setAvatarState]);

  return { speak };
}

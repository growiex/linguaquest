'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, MicOff, Send, Volume2 } from 'lucide-react';
import { AvatarDisplay } from './AvatarDisplay';
import { AudioWaveform } from './AudioWaveform';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

import { useTutorStore } from '@/store/tutor-store';
import { useSpeechRecognition, useSpeechSynthesis } from '@/hooks/useSpeech';

export function AICompanionPanel() {
  const { messages, addMessage, setAvatarState, avatarState } = useTutorStore();
  const { transcript, isListening, startListening, stopListening, setTranscript } = useSpeechRecognition();
  const { speak } = useSpeechSynthesis();
  
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to latest message
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping, transcript]);

  // Handle textual submission
  const handleSendText = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() && !transcript.trim()) return;
    
    const textToSend = input.trim() || transcript.trim();
    
    // Add user message
    const userMessage = { id: Date.now().toString(), role: 'user' as const, content: textToSend };
    addMessage(userMessage);
    
    setInput('');
    setTranscript('');
    setIsTyping(true);
    setAvatarState('thinking');

    try {
      const response = await fetch('/api/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMessage],
          mode: 'adventure',
        }),
      });

      if (!response.ok) throw new Error('API Error');

      const data = await response.json();
      
      // Add AI response
      addMessage({ id: (Date.now() + 1).toString(), role: 'assistant', content: data.response });
      
      // Speak the response
      speak(data.response);

    } catch (error) {
      console.error('Failed to get AI response:', error);
      setAvatarState('idle');
    } finally {
      setIsTyping(false);
    }
  };

  // Handle voice submission
  const handleToggleMic = () => {
    if (isListening) {
      stopListening();
      if (transcript.trim()) {
        handleSendText();
      } else {
        setAvatarState('idle');
      }
    } else {
      startListening();
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-950/80 backdrop-blur-md rounded-2xl border border-slate-800/50 shadow-2xl overflow-hidden relative">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-900/10 via-transparent to-transparent pointer-events-none" />

      {/* Avatar Section */}
      <div className="shrink-0 p-6 flex flex-col items-center justify-center border-b border-slate-800/50">
        <div className="w-32 h-32 mb-4">
          <AvatarDisplay />
        </div>
        <div className="w-full max-w-[200px] h-8 opacity-70">
          <AudioWaveform />
        </div>
      </div>

      {/* Chat History */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth scrollbar-thin scrollbar-thumb-slate-700"
      >
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center opacity-50 space-y-2">
            <Volume2 className="h-8 w-8 text-slate-400" />
            <p className="text-sm text-slate-400">Say hello to start the adventure!</p>
          </div>
        )}

        {messages.map((msg) => (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            key={msg.id} 
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 ${
              msg.role === 'user' 
                ? 'bg-indigo-600/80 text-white rounded-br-sm border border-indigo-500/30' 
                : 'bg-slate-800/80 text-slate-100 rounded-bl-sm border border-slate-700/50'
            }`}>
              <p className="text-sm leading-relaxed">{msg.content}</p>
            </div>
          </motion.div>
        ))}
        
        {/* Live Transcript when listening */}
        <AnimatePresence>
          {isListening && transcript && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex justify-end"
            >
              <div className="max-w-[85%] rounded-2xl px-4 py-2.5 bg-indigo-600/40 text-white/80 rounded-br-sm border border-indigo-500/20 italic">
                <p className="text-sm">{transcript}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {isTyping && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-start"
          >
            <div className="bg-slate-800/80 border border-slate-700/50 rounded-2xl rounded-bl-sm px-4 py-3 flex gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400/50 animate-bounce" style={{ animationDelay: '0ms' }}></span>
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400/50 animate-bounce" style={{ animationDelay: '150ms' }}></span>
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400/50 animate-bounce" style={{ animationDelay: '300ms' }}></span>
            </div>
          </motion.div>
        )}
      </div>

      {/* Unified Input Section */}
      <div className="shrink-0 p-4 bg-slate-900/50 backdrop-blur-sm border-t border-slate-800/50">
        <form onSubmit={handleSendText} className="flex items-end gap-2 relative">
          <div className="relative flex-1">
            <Input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={isListening ? "Listening..." : "Type or speak..."}
              disabled={isListening}
              className={`pr-12 min-h-[50px] bg-slate-800 border-slate-700 text-slate-100 placeholder:text-slate-500 focus-visible:ring-indigo-500 rounded-xl transition-all ${isListening ? 'opacity-50' : ''}`}
            />
            <Button 
              type="button"
              variant="ghost" 
              size="icon" 
              className={`absolute right-1 top-1/2 -translate-y-1/2 rounded-lg transition-all hover:bg-slate-700 ${
                isListening 
                  ? 'text-red-400 hover:text-red-300 bg-red-400/10' 
                  : 'text-slate-400 hover:text-indigo-400'
              }`}
              onClick={handleToggleMic}
            >
              {isListening ? (
                <>
                  <MicOff className="h-5 w-5 animate-pulse" />
                  <span className="absolute -inset-1 rounded-lg border border-red-500/50 animate-ping"></span>
                </>
              ) : (
                <Mic className="h-5 w-5" />
              )}
            </Button>
          </div>
          <Button 
            type="submit" 
            size="icon" 
            disabled={(!input.trim() && !transcript.trim()) || isTyping}
            className="h-[50px] w-[50px] rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/20 shrink-0 transition-all"
          >
            <Send className="h-5 w-5" />
          </Button>
        </form>
      </div>
    </div>
  );
}

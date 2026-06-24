'use client';

import { useEffect, useRef } from 'react';
import { AvatarDisplay } from '@/components/avatar/AvatarDisplay';
import { AudioWaveform } from '@/components/avatar/AudioWaveform';
import { VoiceControl } from '@/components/avatar/VoiceControl';
import { useTutorStore } from '@/store/tutor-store';
import { useSpeechSynthesis } from '@/hooks/useSpeech';

export default function TutorPage() {
  const { messages, addMessage, setAvatarState } = useTutorStore();
  const { speak } = useSpeechSynthesis();
  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to latest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSpeechComplete = async (text: string) => {
    // Add user message to store
    const userMessage = { id: Date.now().toString(), role: 'user' as const, content: text };
    addMessage(userMessage);

    try {
      setAvatarState('thinking');
      const response = await fetch('/api/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMessage],
          mode: 'friend', // Can be dynamic later
        }),
      });

      if (!response.ok) throw new Error('API Error');

      const data = await response.json();
      
      // Add AI response to store
      addMessage({ id: (Date.now() + 1).toString(), role: 'assistant', content: data.response });
      
      // Speak the response
      speak(data.response);

    } catch (error) {
      console.error('Failed to get AI response:', error);
      setAvatarState('idle');
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-950 text-slate-100 overflow-hidden relative">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/20 via-slate-900 to-slate-950 pointer-events-none" />

      {/* Header */}
      <header className="p-6 relative z-10">
        <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">
          LinguaQuest Tutor
        </h1>
        <p className="text-slate-400 text-sm">Asha - Hindi Learning Companion</p>
      </header>

      {/* Main Avatar Area */}
      <main className="flex-1 flex flex-col items-center justify-center p-6 relative z-10 w-full max-w-3xl mx-auto">
        
        {/* Subtitles / Chat Context */}
        <div className="w-full flex-1 max-h-48 overflow-y-auto mb-8 space-y-4 px-4 custom-scrollbar flex flex-col justify-end pb-4">
          {messages.slice(-3).map((msg) => (
            <div 
              key={msg.id} 
              className={`max-w-[80%] p-3 rounded-2xl ${
                msg.role === 'user' 
                  ? 'bg-indigo-600/50 self-end rounded-tr-sm border border-indigo-500/30' 
                  : 'bg-slate-800/80 self-start rounded-tl-sm border border-slate-700/50'
              }`}
            >
              <p className="text-sm md:text-base leading-relaxed opacity-90">{msg.content}</p>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        <div className="w-full shrink-0 flex flex-col items-center gap-8 mb-12">
          <AvatarDisplay />
          <div className="w-full max-w-xs">
            <AudioWaveform />
          </div>
        </div>

        <div className="w-full shrink-0 pb-8">
          <VoiceControl onSpeechComplete={handleSpeechComplete} />
        </div>
      </main>
    </div>
  );
}

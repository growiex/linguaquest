"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

import { ArrowLeft, Send, Mic, MicOff, MoreVertical, Coffee, Map, Compass, BookOpen } from "lucide-react";
import Link from "next/link";
import { useUserStore } from "@/lib/store";

const MODES = [
  { id: "friend", label: "Friend", icon: Coffee, desc: "Casual everyday conversation" },
  { id: "roleplay", label: "Roleplay", icon: BookOpen, desc: "Practice real-life situations" },
  { id: "adventure", label: "Adventure", icon: Map, desc: "Interactive story learning" },
  { id: "curiosity", label: "Curiosity", icon: Compass, desc: "Ask anything about culture/language" },
];

export default function ChatPage() {
  const [input, setInput] = useState("");
  const [activeMode, setActiveMode] = useState("friend");
  const { chatHistory, addChatMessage } = useUserStore();
  const messages = chatHistory[activeMode] || [];
  const [isRecording, setIsRecording] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim()) return;
    
    const newMsg = { role: "user" as const, content: input };
    addChatMessage(activeMode, newMsg);
    const userInput = input;
    setInput("");
    setIsTyping(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: activeMode, message: userInput }),
      });
      const data = await res.json();
      
      addChatMessage(activeMode, { role: "assistant" as const, content: data.reply });
    } catch (err) {
      console.error(err);
      addChatMessage(activeMode, { role: "system" as const, content: "Sorry, I couldn't connect to the server." });
    } finally {
      setIsTyping(false);
    }
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      // Mock voice input
      setTimeout(() => {
        setInput("Kya tum meri madad kar sakte ho?");
        setIsRecording(false);
      }, 2000);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-background">
      {/* Header */}
      <header className="flex items-center justify-between px-4 h-16 border-b border-border/40 bg-card/50 backdrop-blur-md z-10 shrink-0">
        <div className="flex items-center gap-4">
          <Link href="/dashboard">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-blue-500 p-[2px]">
              <div className="w-full h-full bg-card rounded-full flex items-center justify-center">
                <span className="font-bold text-lg text-primary">AI</span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-bold leading-tight">Lingua Tutor</span>
              <span className="text-xs text-primary font-medium flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                Online
              </span>
            </div>
          </div>
        </div>
        <div className="flex gap-2 hidden md:flex">
          {MODES.map((mode) => (
            <Badge 
              key={mode.id}
              variant={activeMode === mode.id ? "default" : "outline"}
              className={`cursor-pointer px-3 py-1 text-sm ${activeMode === mode.id ? 'bg-primary text-primary-foreground' : 'hover:bg-primary/10'}`}
              onClick={() => setActiveMode(mode.id)}
            >
              <mode.icon className="w-3.5 h-3.5 mr-1.5" />
              {mode.label}
            </Badge>
          ))}
        </div>
        <Button variant="ghost" size="icon" className="md:hidden">
          <MoreVertical className="h-5 w-5" />
        </Button>
      </header>

      {/* Chat Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-6 scroll-smooth"
        style={{ backgroundImage: 'radial-gradient(circle at center, rgba(124, 58, 237, 0.03) 0%, transparent 100%)' }}
      >
        <div className="flex justify-center mb-8 mt-4">
          <Badge variant="outline" className="bg-background/50 backdrop-blur">Today</Badge>
        </div>

        {messages.map((msg, idx) => (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            key={idx} 
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[85%] md:max-w-[70%] rounded-2xl px-5 py-3 ${
              msg.role === 'user' 
                ? 'bg-gradient-to-br from-primary to-blue-600 text-white rounded-br-sm' 
                : 'bg-card border border-border/50 shadow-sm rounded-bl-sm'
            }`}>
              <p className="text-sm md:text-base leading-relaxed">{msg.content}</p>
            </div>
          </motion.div>
        ))}
        
        {isTyping && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-start"
          >
            <div className="bg-card border border-border/50 shadow-sm rounded-2xl rounded-bl-sm px-5 py-4 flex gap-1">
              <span className="w-2 h-2 rounded-full bg-primary/50 animate-bounce" style={{ animationDelay: '0ms' }}></span>
              <span className="w-2 h-2 rounded-full bg-primary/50 animate-bounce" style={{ animationDelay: '150ms' }}></span>
              <span className="w-2 h-2 rounded-full bg-primary/50 animate-bounce" style={{ animationDelay: '300ms' }}></span>
            </div>
          </motion.div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 bg-background/80 backdrop-blur-md border-t border-border/40 shrink-0">
        <form onSubmit={handleSend} className="max-w-4xl mx-auto flex items-end gap-2 relative">
          <div className="relative flex-1">
            <Input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message or use voice..."
              className="pr-12 min-h-[56px] bg-card border-border/50 focus-visible:ring-primary text-base rounded-2xl shadow-sm"
            />
            <Button 
              type="button"
              variant="ghost" 
              size="icon" 
              className={`absolute right-2 top-1/2 -translate-y-1/2 rounded-full transition-colors ${isRecording ? 'text-destructive hover:text-destructive hover:bg-destructive/10' : 'text-muted-foreground hover:text-primary'}`}
              onClick={toggleRecording}
            >
              {isRecording ? <MicOff className="h-5 w-5 animate-pulse" /> : <Mic className="h-5 w-5" />}
            </Button>
          </div>
          <Button 
            type="submit" 
            size="icon" 
            disabled={!input.trim()}
            className="h-14 w-14 rounded-2xl bg-gradient-to-br from-primary to-blue-600 text-white shadow-md shadow-primary/20 shrink-0"
          >
            <Send className="h-5 w-5" />
          </Button>
        </form>
        {isRecording && (
          <div className="text-center mt-2">
            <span className="text-xs text-destructive animate-pulse font-medium">Listening to your pronunciation...</span>
          </div>
        )}
      </div>
    </div>
  );
}

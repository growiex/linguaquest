"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Globe, Sparkles, MessageCircle, Map, Target, Trophy } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col items-center w-full">
      {/* Hero Section */}
      <section className="w-full relative overflow-hidden pt-24 pb-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background"></div>
        <div className="container relative z-10 px-4 md:px-8 mx-auto max-w-6xl flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6"
          >
            <Sparkles className="h-4 w-4" />
            <span>Next Generation Language Learning</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6"
          >
            Learn Languages <br /> Through <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-blue-500 to-purple-500">Adventure</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl text-muted-foreground max-w-2xl mb-10"
          >
            Talk, explore, and become fluent naturally with AI-powered conversations. 
            No more boring textbooks. Just pure immersion.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link href="/signup">
              <Button size="lg" className="h-14 px-8 text-lg bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-600/90 text-white shadow-lg shadow-primary/25 border-0">
                Start Learning Free
              </Button>
            </Link>
            <Link href="#features">
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg border-primary/20 hover:bg-primary/10">
                Explore Features
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="w-full py-12 border-y border-border/40 bg-card/30">
        <div className="container px-4 md:px-8 mx-auto max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { label: "Active Learners", value: "50K+" },
              { label: "Conversations Had", value: "1M+" },
              { label: "Stories Explored", value: "500K" },
              { label: "Average Fluency Time", value: "6 Mo" },
            ].map((stat, i) => (
              <div key={i} className="flex flex-col gap-2">
                <span className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-400">{stat.value}</span>
                <span className="text-sm text-muted-foreground font-medium">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="w-full py-24">
        <div className="container px-4 md:px-8 mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Not Your Average App</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">We throw out the textbook and replace it with real conversations, roleplay, and interactive stories.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: MessageCircle, title: "AI Conversation Companion", desc: "Talk with AI friends in various modes: Casual, Roleplay, or Curiosity. Learn naturally." },
              { icon: Map, title: "Story Adventures", desc: "Jump into immersive stories where you are the main character. Learn vocabulary as you explore." },
              { icon: Globe, title: "Voice First Learning", desc: "Speak directly to your AI tutor. Get instant pronunciation feedback and improve speaking confidence." },
              { icon: Sparkles, title: "Smart Vocabulary", desc: "Our memory system tracks what you know and automatically weaves difficult words into your conversations." },
              { icon: Target, title: "Daily Missions", desc: "Stay motivated with gamified daily tasks, streaks, and XP rewards." },
              { icon: Trophy, title: "Achievements", desc: "Unlock badges and track your progress as you level up your language skills." },
            ].map((feature, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="p-6 rounded-2xl bg-card border border-border/50 shadow-sm hover:shadow-primary/5 transition-all"
              >
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="w-full py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5"></div>
        <div className="container relative z-10 px-4 md:px-8 mx-auto max-w-4xl text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to become fluent?</h2>
          <p className="text-xl text-muted-foreground mb-10">Join thousands of learners who are already exploring new languages with LinguaQuest.</p>
          <Link href="/signup">
            <Button size="lg" className="h-14 px-10 text-lg bg-white text-black hover:bg-white/90 shadow-xl shadow-white/10">
              Start Your Adventure Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

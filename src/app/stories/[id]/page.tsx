'use client';

import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, MapPin, Target, Award, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { AICompanionPanel } from '@/components/avatar/AICompanionPanel';
import { useUserStore } from '@/lib/store';

// A mock map of objectives for 'Lost in Delhi' and generic fallback
const STORY_DATA: Record<string, any> = {
  '1': {
    title: 'Lost in Delhi',
    category: 'Adventure',
    difficulty: 'Beginner',
    location: 'Connaught Place, New Delhi',
    description: 'You have lost your map and need to ask locals for directions to the nearest metro station. Use your Hindi skills to navigate the bustling streets of Delhi!',
    objectives: [
      { id: 1, text: 'Greet a local vendor', completed: true },
      { id: 2, text: 'Ask for directions to the Metro', completed: false },
      { id: 3, text: 'Thank them for their help', completed: false },
    ],
    progress: 33,
    image: 'radial-gradient(ellipse at bottom, #1B2735 0%, #090A0F 100%)', // Mock gradient background
  },
  'default': {
    title: 'Learning Scenario',
    category: 'Practice',
    difficulty: 'Adaptive',
    location: 'Virtual Classroom',
    description: 'Engage in a practical conversation with Asha to improve your fluency and confidence.',
    objectives: [
      { id: 1, text: 'Start a conversation', completed: false },
      { id: 2, text: 'Complete the dialogue', completed: false },
    ],
    progress: 0,
    image: 'radial-gradient(circle at top right, #312e81 0%, #0f172a 100%)',
  }
};

export default function StoryScenarioPage() {
  const params = useParams();
  const router = useRouter();
  const { stories } = useUserStore();
  
  // Find the story data from our store, or use mock specific data
  const storyId = typeof params?.id === 'string' ? params.id : 'default';
  const storeStory = stories.find(s => s.id.toString() === storyId);
  const scenarioData = STORY_DATA[storyId] || { ...STORY_DATA['default'], title: storeStory?.title || 'Learning Scenario' };

  return (
    <div className="flex flex-col h-screen bg-slate-950 overflow-hidden">
      {/* Top Navigation */}
      <header className="flex items-center justify-between px-6 h-16 border-b border-slate-800/50 bg-slate-900/50 backdrop-blur-md z-10 shrink-0">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => router.push('/stories')}
            className="text-slate-400 hover:text-white hover:bg-slate-800 rounded-full"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex items-center gap-3">
            <h1 className="font-bold text-lg text-slate-100">{scenarioData.title}</h1>
            <Badge variant="outline" className="bg-indigo-500/10 text-indigo-400 border-indigo-500/20 hidden md:flex">
              {scenarioData.category}
            </Badge>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-yellow-500 bg-yellow-500/10 px-3 py-1.5 rounded-full border border-yellow-500/20">
            <Star className="w-4 h-4 fill-yellow-500" />
            <span className="text-sm font-bold">120 XP</span>
          </div>
        </div>
      </header>

      {/* Main Layout: 2 Columns */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden relative">
        
        {/* Left Column: Story Content */}
        <div className="flex-1 overflow-y-auto custom-scrollbar relative p-4 md:p-8">
          <div className="max-w-3xl mx-auto space-y-8">
            
            {/* Hero Image / Banner */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full h-64 rounded-3xl overflow-hidden relative border border-slate-800/50 shadow-2xl flex items-center justify-center"
              style={{ background: scenarioData.image }}
            >
              <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"></div>
              <div className="relative z-10 text-center p-6">
                <Badge className="mb-4 bg-indigo-600 hover:bg-indigo-700 text-white border-0">
                  {scenarioData.difficulty}
                </Badge>
                <h2 className="text-4xl font-black text-white tracking-tight mb-2">
                  {scenarioData.title}
                </h2>
                <div className="flex items-center justify-center text-slate-300 gap-2">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm font-medium">{scenarioData.location}</span>
                </div>
              </div>
            </motion.div>

            {/* Scenario Brief */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-slate-900/50 border border-slate-800/50 rounded-2xl p-6 backdrop-blur-sm"
            >
              <h3 className="text-xl font-bold text-slate-100 mb-3 flex items-center gap-2">
                <Award className="w-5 h-5 text-indigo-400" />
                Scenario Brief
              </h3>
              <p className="text-slate-300 leading-relaxed text-lg">
                {scenarioData.description}
              </p>
            </motion.div>

            {/* Objectives */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-slate-900/50 border border-slate-800/50 rounded-2xl p-6 backdrop-blur-sm"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-slate-100 flex items-center gap-2">
                  <Target className="w-5 h-5 text-emerald-400" />
                  Current Objectives
                </h3>
                <span className="text-sm font-bold text-slate-400">{scenarioData.progress}% Completed</span>
              </div>
              
              <Progress value={scenarioData.progress} className="h-2.5 mb-6 bg-slate-800" />
              
              <div className="space-y-4">
                {scenarioData.objectives.map((obj: any, idx: number) => (
                  <div 
                    key={obj.id} 
                    className={`flex items-start gap-4 p-4 rounded-xl border transition-colors ${
                      obj.completed 
                        ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-100' 
                        : 'bg-slate-800/30 border-slate-700 text-slate-300'
                    }`}
                  >
                    <div className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0 border-2 ${
                      obj.completed ? 'border-emerald-500 bg-emerald-500' : 'border-slate-500'
                    }`}>
                      {obj.completed && <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                    </div>
                    <span className={`text-base font-medium ${obj.completed ? 'opacity-80 line-through decoration-emerald-500/50' : ''}`}>
                      {obj.text}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

          </div>
        </div>

        {/* Right Column: AI Companion Panel */}
        <div className="w-full lg:w-[400px] xl:w-[450px] shrink-0 p-4 md:p-8 lg:pl-0 lg:h-full lg:overflow-hidden">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="h-[600px] lg:h-full w-full"
          >
            <AICompanionPanel />
          </motion.div>
        </div>
      </div>
    </div>
  );
}

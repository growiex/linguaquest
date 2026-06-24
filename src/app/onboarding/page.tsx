"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useUserStore } from "@/lib/store";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const ONBOARDING_STEPS = [
  {
    title: "What language do you want to learn?",
    options: ["Hindi", "Tamil"],
  },
  {
    title: "What language do you already know?",
    options: ["English", "Hindi", "Tamil"],
  },
  {
    title: "Why are you learning?",
    options: ["Travel", "Family & Friends", "Career", "Brain Exercise", "Just for Fun"],
  },
  {
    title: "How much time can you commit daily?",
    options: ["5 mins", "15 mins", "30 mins", "1 hour+"],
  },
  {
    title: "What's your current level?",
    options: ["Absolute Beginner", "I know a few words", "I can have basic conversations"],
  }
];

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [isGenerating, setIsGenerating] = useState(false);
  const setProfile = useUserStore((state) => state.setProfile);

  const currentStep = ONBOARDING_STEPS[step];
  const progress = ((step) / ONBOARDING_STEPS.length) * 100;

  const handleSelect = (option: string) => {
    setAnswers({ ...answers, [step]: option });
    
    if (step < ONBOARDING_STEPS.length - 1) {
      setTimeout(() => setStep(step + 1), 300);
    } else {
      setIsGenerating(true);
      
      setProfile({
        name: "Explorer",
        learning_language: answers[0],
        native_language: answers[1],
        goal: answers[2],
        time_commitment: answers[3],
        level: option,
        xp: 0,
        streak: 1,
      });

      setTimeout(() => {
        router.push("/dashboard");
      }, 2000);
    }
  };

  if (isGenerating) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center text-center space-y-6"
        >
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-500">
            Generating your personalized adventure...
          </h2>
          <p className="text-muted-foreground">Building your AI companion and crafting your first story.</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] p-4 relative overflow-hidden">
      <div className="w-full max-w-xl relative z-10">
        <div className="mb-8">
          <Progress value={progress} className="h-2" />
          <div className="flex justify-between text-xs text-muted-foreground mt-2 font-medium">
            <span>Step {step + 1} of {ONBOARDING_STEPS.length}</span>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <h1 className="text-3xl md:text-4xl font-bold mb-8 text-center">{currentStep.title}</h1>
            
            <div className="flex flex-col gap-4">
              {currentStep.options.map((option) => (
                <Card 
                  key={option}
                  className={`cursor-pointer transition-all hover:border-primary hover:bg-primary/5 ${
                    answers[step] === option ? "border-primary bg-primary/10 ring-1 ring-primary" : "border-border/50"
                  }`}
                  onClick={() => handleSelect(option)}
                >
                  <CardContent className="p-6 flex items-center justify-between">
                    <span className="text-lg font-medium">{option}</span>
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      answers[step] === option ? "border-primary bg-primary" : "border-muted-foreground/30"
                    }`}>
                      {answers[step] === option && (
                        <motion.div 
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="w-2.5 h-2.5 bg-background rounded-full"
                        />
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            {step > 0 && (
              <div className="mt-8 flex justify-center">
                <Button variant="ghost" onClick={() => setStep(step - 1)}>
                  ← Back
                </Button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

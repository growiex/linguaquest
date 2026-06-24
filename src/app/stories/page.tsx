"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useUserStore } from "@/lib/store";
import { BookOpen, Sparkles, Filter, Lock } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function StoriesPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const stories = useUserStore(state => state.stories);

  const categories = ["All", "Adventure", "Daily Life", "Travel", "Mystery", "Romance"];

  const filteredStories = activeCategory === "All" 
    ? stories 
    : stories.filter(s => s.category === activeCategory);

  return (
    <div className="container mx-auto p-4 md:p-8 max-w-7xl">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Story Adventures</h1>
          <p className="text-muted-foreground">Immerse yourself in interactive stories tailored to your level.</p>
        </div>
        <Button className="bg-gradient-to-r from-primary to-blue-600 text-white shadow-lg shadow-primary/20 border-0">
          <Sparkles className="h-4 w-4 mr-2" />
          Generate New Story
        </Button>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-4 scrollbar-none">
        <Filter className="h-4 w-4 text-muted-foreground mr-2 shrink-0" />
        {categories.map((category) => (
          <Badge 
            key={category}
            variant={activeCategory === category ? "default" : "outline"}
            className={`cursor-pointer px-4 py-1.5 whitespace-nowrap text-sm ${activeCategory === category ? 'bg-primary text-primary-foreground' : 'hover:bg-primary/10'}`}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </Badge>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredStories.map((story, i) => (
          <motion.div 
            key={story.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="flex flex-col h-full border-border/50 hover:border-primary/50 transition-colors cursor-pointer group shadow-sm hover:shadow-primary/5">
              <div className="h-48 bg-muted rounded-t-xl flex items-center justify-center text-6xl relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-blue-500/5"></div>
                <span className="relative z-10 group-hover:scale-110 transition-transform duration-500">{story.thumbnail}</span>
                {story.progress === 100 && (
                  <div className="absolute top-2 right-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-md shadow-sm">
                    Completed
                  </div>
                )}
              </div>
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <Badge variant="outline" className="mb-2">{story.category}</Badge>
                  <Badge variant="secondary" className="text-xs">{story.difficulty}</Badge>
                </div>
                <CardTitle className="group-hover:text-primary transition-colors">{story.title}</CardTitle>
                <CardDescription>Experience this interactive adventure.</CardDescription>
              </CardHeader>
              <CardContent className="pb-2 flex-grow">
                <div className="space-y-2 mt-2">
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Progress</span>
                    <span>{story.progress}%</span>
                  </div>
                  <Progress value={story.progress} className="h-2" />
                </div>
              </CardContent>
              <CardFooter className="pt-4">
                <Link href={`/stories/${story.id}`} className="w-full">
                  <Button variant={story.progress > 0 && story.progress < 100 ? "default" : "outline"} className="w-full">
                    {story.progress === 0 ? "Start Reading" : story.progress === 100 ? "Read Again" : "Continue"}
                    <BookOpen className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          </motion.div>
        ))}

        {/* Locked Placeholder */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: filteredStories.length * 0.1 }}
        >
          <Card className="flex flex-col h-full border-border/20 border-dashed opacity-60">
            <div className="h-48 bg-muted/50 rounded-t-xl flex items-center justify-center relative">
              <Lock className="h-8 w-8 text-muted-foreground" />
            </div>
            <CardHeader>
              <CardTitle>Unlock More Stories</CardTitle>
              <CardDescription>Complete daily missions to unlock new adventures.</CardDescription>
            </CardHeader>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useUserStore } from "@/lib/store";
import { Flame, Star, BookOpen, Trophy, ArrowRight, Play } from "lucide-react";
import Link from "next/link";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const activityData = [
  { day: "Mon", xp: 120 },
  { day: "Tue", xp: 300 },
  { day: "Wed", xp: 150 },
  { day: "Thu", xp: 450 },
  { day: "Fri", xp: 0 },
  { day: "Sat", xp: 200 },
  { day: "Sun", xp: 100 },
];

export default function DashboardPage() {
  const { profile, missions, achievements, stories, completeMission } = useUserStore();

  if (!profile) return null;

  return (
    <div className="container mx-auto p-4 md:p-8 max-w-7xl">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome back, {profile.name.split(' ')[0]}!</h1>
          <p className="text-muted-foreground">You are learning {profile.learning_language}. Keep up the great work.</p>
        </div>
        <Link href="/chat">
          <Button size="lg" className="bg-gradient-to-r from-primary to-blue-600 text-white shadow-lg shadow-primary/20 border-0 gap-2">
            <Play className="h-4 w-4 fill-current" />
            Continue Adventure
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card className="bg-card border-border/50 shadow-sm">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-orange-500/10 rounded-xl">
              <Flame className="h-6 w-6 text-orange-500" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Current Streak</p>
              <h2 className="text-2xl font-bold">{profile.streak} Days</h2>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-card border-border/50 shadow-sm">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-blue-500/10 rounded-xl">
              <Star className="h-6 w-6 text-blue-500" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total XP</p>
              <h2 className="text-2xl font-bold">{profile.xp} XP</h2>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border/50 shadow-sm">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-purple-500/10 rounded-xl">
              <BookOpen className="h-6 w-6 text-purple-500" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Words Learned</p>
              <h2 className="text-2xl font-bold">128</h2>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border/50 shadow-sm">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-green-500/10 rounded-xl">
              <Trophy className="h-6 w-6 text-green-500" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Current Level</p>
              <h2 className="text-2xl font-bold">{profile.level}</h2>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Activity & Stories */}
        <div className="lg:col-span-2 space-y-8">
          <Card className="border-border/50 shadow-sm">
            <CardHeader>
              <CardTitle>Weekly Activity</CardTitle>
              <CardDescription>Your XP gains over the last 7 days</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={activityData}>
                    <XAxis dataKey="day" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}`} />
                    <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '8px', border: 'none', backgroundColor: '#1f2937', color: '#fff' }} />
                    <Bar dataKey="xp" fill="var(--color-primary)" radius={[4, 4, 0, 0]} className="fill-primary" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Continue Stories</h2>
              <Link href="/stories">
                <Button variant="ghost" size="sm" className="gap-1">View all <ArrowRight className="h-4 w-4" /></Button>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {stories.slice(0, 2).map((story) => (
                <Card key={story.id} className="border-border/50 hover:border-primary/50 transition-colors cursor-pointer group">
                  <CardContent className="p-0">
                    <div className="flex h-full">
                      <div className="w-1/3 bg-muted flex items-center justify-center text-4xl rounded-l-xl">
                        {story.thumbnail}
                      </div>
                      <div className="p-4 w-2/3 flex flex-col justify-between">
                        <div>
                          <Badge variant="outline" className="mb-2 text-xs">{story.category}</Badge>
                          <h3 className="font-bold text-lg leading-tight mb-1 group-hover:text-primary transition-colors">{story.title}</h3>
                        </div>
                        <div className="mt-4">
                          <div className="flex justify-between text-xs mb-1 text-muted-foreground">
                            <span>Progress</span>
                            <span>{story.progress}%</span>
                          </div>
                          <Progress value={story.progress} className="h-1.5" />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Missions & Achievements */}
        <div className="space-y-8">
          <Card className="border-border/50 shadow-sm">
            <CardHeader>
              <CardTitle>Daily Missions</CardTitle>
              <CardDescription>Complete to earn bonus XP</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {missions.map((mission) => (
                <div key={mission.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${mission.is_completed ? 'border-primary bg-primary' : 'border-muted-foreground'}`}>
                      {mission.is_completed && <div className="w-2 h-2 bg-background rounded-full" />}
                    </div>
                    <span className={`text-sm ${mission.is_completed ? 'text-muted-foreground line-through' : 'font-medium'}`}>{mission.task}</span>
                  </div>
                  <Badge variant="secondary" className="text-primary font-bold">+{mission.xp}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-border/50 shadow-sm">
            <CardHeader>
              <CardTitle>Recent Achievements</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4">
                {achievements.map((achievement) => (
                  <div key={achievement.id} className="flex flex-col items-center text-center gap-2">
                    <div className={`w-14 h-14 rounded-full flex items-center justify-center text-2xl ${achievement.unlocked ? 'bg-gradient-to-br from-yellow-400/20 to-orange-500/20 border border-yellow-500/30' : 'bg-muted opacity-50 grayscale'}`}>
                      {achievement.icon}
                    </div>
                    <span className="text-xs font-medium leading-tight">{achievement.badge}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { useUserStore } from "@/lib/store";
import { Search, BrainCircuit, CheckCircle2, AlertCircle, Clock } from "lucide-react";
import { motion } from "framer-motion";

export default function VocabularyPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const vocabulary = useUserStore(state => state.vocabulary);

  const filteredVocab = vocabulary.filter(
    v => v.word.toLowerCase().includes(searchTerm.toLowerCase()) || 
         v.translation.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getMasteryColor = (mastery: number) => {
    if (mastery >= 90) return "text-green-500";
    if (mastery >= 60) return "text-blue-500";
    return "text-orange-500";
  };

  const getMasteryBg = (mastery: number) => {
    if (mastery >= 90) return "bg-green-500/10";
    if (mastery >= 60) return "bg-blue-500/10";
    return "bg-orange-500/10";
  };

  return (
    <div className="container mx-auto p-4 md:p-8 max-w-7xl">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Vocabulary Memory</h1>
          <p className="text-muted-foreground">Review and master the words you&apos;ve learned.</p>
        </div>
        <Button className="bg-gradient-to-r from-primary to-blue-600 text-white shadow-lg shadow-primary/20 border-0">
          <BrainCircuit className="h-4 w-4 mr-2" />
          Smart Review
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <Card className="bg-card border-border/50 shadow-sm">
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Mastered</p>
              <h2 className="text-2xl font-bold text-green-500">3</h2>
            </div>
            <div className="p-3 bg-green-500/10 rounded-xl">
              <CheckCircle2 className="h-6 w-6 text-green-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-card border-border/50 shadow-sm">
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Learning</p>
              <h2 className="text-2xl font-bold text-blue-500">2</h2>
            </div>
            <div className="p-3 bg-blue-500/10 rounded-xl">
              <Clock className="h-6 w-6 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border/50 shadow-sm">
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Needs Review</p>
              <h2 className="text-2xl font-bold text-orange-500">0</h2>
            </div>
            <div className="p-3 bg-orange-500/10 rounded-xl">
              <AlertCircle className="h-6 w-6 text-orange-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-border/50 shadow-sm">
        <CardHeader className="pb-4">
          <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
            <div>
              <CardTitle>Your Word Bank</CardTitle>
              <CardDescription>All {vocabulary.length} words collected from conversations and stories.</CardDescription>
            </div>
            <div className="relative w-full md:w-72">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search words..."
                className="pl-9 bg-background/50"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border border-border/50">
            <div className="grid grid-cols-12 gap-4 p-4 font-medium text-muted-foreground border-b border-border/50 bg-muted/50">
              <div className="col-span-4">Word</div>
              <div className="col-span-4">Translation</div>
              <div className="col-span-4">Mastery</div>
            </div>
            <div className="divide-y divide-border/50">
              {filteredVocab.map((vocab, i) => (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  key={vocab.id} 
                  className="grid grid-cols-12 gap-4 p-4 items-center hover:bg-muted/20 transition-colors"
                >
                  <div className="col-span-4 font-semibold text-lg">{vocab.word}</div>
                  <div className="col-span-4 text-muted-foreground">{vocab.translation}</div>
                  <div className="col-span-4 flex items-center gap-3">
                    <Progress value={vocab.mastery} className="h-2 flex-1" />
                    <Badge variant="outline" className={`${getMasteryBg(vocab.mastery)} ${getMasteryColor(vocab.mastery)} border-0 w-12 justify-center`}>
                      {vocab.mastery}%
                    </Badge>
                  </div>
                </motion.div>
              ))}
              {filteredVocab.length === 0 && (
                <div className="p-8 text-center text-muted-foreground">
                  No words found matching &quot;{searchTerm}&quot;
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

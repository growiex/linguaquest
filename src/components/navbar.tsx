"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Globe, LogIn } from "lucide-react";
import { usePathname } from "next/navigation";

export function Navbar() {
  const pathname = usePathname();
  
  // Hide navbar on chat to maximize immersion
  if (pathname === "/chat") return null;

  const isLoggedIn = pathname.includes("/dashboard") || pathname.includes("/stories") || pathname.includes("/onboarding");

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4 md:px-8 mx-auto max-w-7xl">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-primary/20 p-1.5 rounded-lg">
              <Globe className="h-6 w-6 text-primary" />
            </div>
            <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-500">
              LinguaQuest
            </span>
          </Link>
        </div>
        
        <div className="flex items-center gap-4">
          {isLoggedIn ? (
            <>
              <Link href="/dashboard">
                <Button variant="ghost" className="text-muted-foreground hover:text-foreground">Dashboard</Button>
              </Link>
              <Link href="/stories">
                <Button variant="ghost" className="text-muted-foreground hover:text-foreground">Stories</Button>
              </Link>
              <Link href="/vocabulary">
                <Button variant="ghost" className="text-muted-foreground hover:text-foreground">Vocabulary</Button>
              </Link>
              <Link href="/chat">
                <Button className="bg-gradient-to-r from-primary to-blue-600 text-white border-0">
                  Chat Now
                </Button>
              </Link>
            </>
          ) : (
            <>
              <Link href="/login">
                <Button variant="ghost" className="gap-2">
                  <LogIn className="h-4 w-4" />
                  Log in
                </Button>
              </Link>
              <Link href="/signup">
                <Button className="bg-gradient-to-r from-primary to-blue-600 text-white">
                  Start Free
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

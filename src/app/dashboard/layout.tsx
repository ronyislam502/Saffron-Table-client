"use client";

import { DashboardSidebar } from "@/components/dashboard/Sidebar";
import { useAppSelector } from "@/redux/hooks";
import { useCurrentUser } from "@/redux/features/authSlice";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Bell, Search, Menu } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = useAppSelector(useCurrentUser);
  const router = useRouter();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted && !user) {
      router.push("/login");
    }
  }, [isMounted, user, router]);

  if (!isMounted || !user) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-background">
        <div className="h-8 w-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <DashboardSidebar />
      
      <div className="pl-64">
        {/* Topbar */}
        <header className="h-20 bg-card border-b border-border/50 px-8 flex items-center justify-between sticky top-0 z-40 backdrop-blur-md bg-card/80">
          <div className="flex items-center gap-4 flex-grow max-w-md">
            <div className="relative w-full group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <Input 
                placeholder="Search..." 
                className="pl-10 rounded-xl bg-muted/50 border-none focus-visible:ring-primary/20 h-10 w-full"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="rounded-xl relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-2 right-2 h-2 w-2 bg-primary rounded-full border-2 border-background" />
            </Button>
            <div className="h-8 w-[1px] bg-border mx-2" />
            <div className="flex flex-col text-right hidden sm:flex">
              <span className="text-sm font-bold">{user.name}</span>
              <span className="text-[10px] uppercase tracking-wider text-muted-foreground">{user?.role}</span>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

"use client";

import React from "react";
import { 
  LayoutDashboard, 
  Calendar, 
  FileText, 
  Megaphone, 
  BarChart3, 
  Settings,
  Sparkles
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  className?: string;
}

const navItems = [
  { id: "strategy", label: "Strategy", icon: LayoutDashboard },
  { id: "calendar", label: "Calendar", icon: Calendar },
  { id: "content", label: "Content", icon: FileText },
  { id: "ads", label: "Ads", icon: Megaphone },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
];

export function Sidebar({ activeTab, setActiveTab, className }: SidebarProps) {
  return (
    <aside className={cn(
      "w-64 flex flex-col h-[calc(100vh-4rem)] sticky top-16",
      "bg-card/30 backdrop-blur-xl border-r border-white/5 p-4",
      className
    )}>
      <div className="flex-1 space-y-2">
        <div className="px-3 py-2">
          <h2 className="mb-4 px-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground/60">
            Navigation
          </h2>
          <div className="space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300",
                  activeTab === item.id 
                    ? "bg-primary/20 text-primary shadow-[0_0_20px_rgba(120,0,255,0.15)] border border-primary/20" 
                    : "text-muted-foreground hover:bg-white/5 hover:text-white"
                )}
              >
                <item.icon className={cn(
                  "w-5 h-5",
                  activeTab === item.id ? "text-primary" : "text-muted-foreground"
                )} />
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-auto px-3 py-4">
        <div className="p-4 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 border border-white/10 glass-card">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-xs font-bold text-white uppercase tracking-tighter">Pro Mode</span>
          </div>
          <p className="text-[10px] text-muted-foreground leading-relaxed mb-3">
            Unlock advanced AI analytics and cross-platform scheduling.
          </p>
          <button className="w-full py-2 bg-primary rounded-lg text-[10px] font-bold text-white hover:brightness-110 transition-all">
            Upgrade Now
          </button>
        </div>
      </div>
    </aside>
  );
}

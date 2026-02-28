import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, Factory, Brain, LineChart, Beaker, GitBranch, ShieldCheck,
  ChevronLeft, ChevronRight, Zap, Monitor,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useMode } from "@/contexts/ModeContext";

const allNavItems = [
  { id: "overview", label: "Overview", icon: LayoutDashboard, modes: ["normal", "pro"] },
  { id: "yard", label: "Yard Digital Twin", icon: Factory, modes: ["normal", "pro"] },
  { id: "optimizer", label: "AI Optimizer", icon: Brain, modes: ["normal", "pro"] },
  { id: "strength", label: "Strength Prediction", icon: LineChart, modes: ["pro"] },
  { id: "scenarios", label: "Scenario Simulator", icon: Beaker, modes: ["normal", "pro"] },
  { id: "pareto", label: "Pareto Optimization", icon: GitBranch, modes: ["pro"] },
  { id: "safety", label: "Safety & Compliance", icon: ShieldCheck, modes: ["normal", "pro"] },
];

interface DashboardLayoutProps {
  activePage: string;
  onPageChange: (page: string) => void;
  demoMode: boolean;
  onToggleDemo: () => void;
  children: React.ReactNode;
}

export function DashboardLayout({ activePage, onPageChange, demoMode, onToggleDemo, children }: DashboardLayoutProps) {
  const [collapsed, setCollapsed] = useState(false);
  const { mode, setMode } = useMode();

  const navItems = allNavItems.filter((item) => item.modes.includes(mode));

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <motion.aside
        animate={{ width: collapsed ? 64 : 240 }}
        transition={{ duration: 0.2 }}
        className="fixed left-0 top-0 h-screen bg-sidebar border-r border-sidebar-border flex flex-col z-50"
      >
        <div className="p-4 flex items-center gap-2 border-b border-sidebar-border h-14">
          <Zap className="h-5 w-5 text-primary shrink-0" />
          {!collapsed && (
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="font-bold text-sm text-foreground tracking-tight">
              OptCast
            </motion.span>
          )}
        </div>

        <nav className="flex-1 py-3 px-2 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const active = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onPageChange(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
                  active
                    ? "bg-primary/15 text-primary font-medium"
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                }`}
              >
                <item.icon className="h-4 w-4 shrink-0" />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </button>
            );
          })}
        </nav>

        <div className="p-2 border-t border-sidebar-border space-y-2">
          {!collapsed && (
           <Button
              variant="outline"
              size="sm"
              onClick={onToggleDemo}
              className={`w-full text-xs ${demoMode ? "border-primary/50 text-primary" : ""}`}
            >
              <Monitor className="h-3 w-3 mr-1" />
              {demoMode ? "Demo ON" : "Demo Mode"}
            </Button>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="w-full flex items-center justify-center py-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main
        className="flex-1 transition-all duration-200"
        style={{ marginLeft: collapsed ? 64 : 240 }}
      >
        <header className="sticky top-0 z-40 h-14 border-b border-border bg-background/80 backdrop-blur-xl flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <h1 className="text-sm font-semibold text-foreground">
              {allNavItems.find((n) => n.id === activePage)?.label}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            {/* Mode toggle */}
            <div className="flex rounded-lg border border-border bg-secondary/30 p-0.5">
              {(["normal", "pro"] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setMode(m)}
                  className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${
                    mode === m
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {m === "normal" ? "Normal" : "Pro"}
                </button>
              ))}
            </div>
            {demoMode && (
              <Badge className="bg-primary/20 text-primary border-0 animate-pulse-slow text-[10px]">
                DEMO MODE
              </Badge>
            )}
          </div>
        </header>

        <div className="p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

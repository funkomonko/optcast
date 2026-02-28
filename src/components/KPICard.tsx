import { motion } from "framer-motion";
import { ArrowDown, ArrowUp, Minus } from "lucide-react";
import { type ReactNode } from "react";

interface KPICardProps {
  title: string;
  value: string | number;
  unit: string;
  change?: number;
  icon: ReactNode;
  delay?: number;
  highlight?: boolean;
}

export function KPICard({ title, value, unit, change, icon, delay = 0, highlight }: KPICardProps) {
  const isPositive = change && change > 0;
  const isNegative = change && change < 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className={`kpi-card ${highlight ? "glow-border" : ""}`}
    >
      <div className="flex items-start justify-between mb-3">
        <span className="text-sm font-medium text-muted-foreground">{title}</span>
        <div className="p-2 rounded-lg bg-primary/10 text-primary">{icon}</div>
      </div>
      <div className="flex items-baseline gap-1.5">
        <span className="text-3xl font-bold tracking-tight text-foreground">{value}</span>
        <span className="text-sm text-muted-foreground">{unit}</span>
      </div>
      {change !== undefined && (
        <div className="mt-2 flex items-center gap-1">
          {isPositive && <ArrowUp className="h-3.5 w-3.5 text-success" />}
          {isNegative && <ArrowDown className="h-3.5 w-3.5 text-success" />}
          {change === 0 && <Minus className="h-3.5 w-3.5 text-muted-foreground" />}
          <span className={`text-xs font-medium ${
            title.toLowerCase().includes("cost") || title.toLowerCase().includes("energy")
              ? isNegative ? "text-success" : "text-destructive"
              : isPositive ? "text-success" : "text-destructive"
          }`}>
            {Math.abs(change)}% vs baseline
          </span>
        </div>
      )}
    </motion.div>
  );
}

import { motion } from "framer-motion";
import { safetyConstraints } from "@/data/mockData";
import { ShieldCheck, ShieldAlert, ShieldX, Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const statusConfig = {
  ok: { icon: ShieldCheck, color: "text-success", bg: "bg-success/10", label: "Compliant" },
  warning: { icon: ShieldAlert, color: "text-warning", bg: "bg-warning/10", label: "Near Limit" },
  blocked: { icon: ShieldX, color: "text-destructive", bg: "bg-destructive/10", label: "Blocked" },
};

export function SafetyPanel() {
  const okCount = safetyConstraints.filter((c) => c.status === "ok").length;
  const warningCount = safetyConstraints.filter((c) => c.status === "warning").length;
  const blockedCount = safetyConstraints.filter((c) => c.status === "blocked").length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Compliant", count: okCount, color: "text-success" },
          { label: "Warnings", count: warningCount, color: "text-warning" },
          { label: "Blocked", count: blockedCount, color: "text-destructive" },
        ].map((s) => (
          <div key={s.label} className="glass-card rounded-xl p-4 text-center">
            <p className={`text-2xl font-bold ${s.color}`}>{s.count}</p>
            <p className="text-xs text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="space-y-3">
        {safetyConstraints.map((c, i) => {
          const cfg = statusConfig[c.status];
          const Icon = cfg.icon;
          return (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`glass-card rounded-xl p-4 ${c.status === "blocked" ? "border-destructive/40" : ""}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className={`p-1.5 rounded-lg ${cfg.bg}`}>
                    <Icon className={`h-4 w-4 ${cfg.color}`} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{c.rule}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Current: <span className="font-mono">{c.current}</span> · Limit: <span className="font-mono">{c.limit}</span>
                    </p>
                  </div>
                </div>
                <Badge variant="outline" className={`${cfg.color} border-current/30 text-[10px]`}>
                  {cfg.label}
                </Badge>
              </div>

              <div className="mt-3 flex items-center gap-3">
                <span className="text-[10px] text-muted-foreground">Confidence</span>
                <Progress value={c.confidence * 100} className="h-1.5 flex-1" />
                <span className="text-[10px] font-mono text-muted-foreground">{(c.confidence * 100).toFixed(0)}%</span>
              </div>

              {c.status === "blocked" && c.blockedReason && (
                <div className="mt-3 flex items-start gap-2 p-2 rounded-lg bg-destructive/5">
                  <Info className="h-3.5 w-3.5 text-destructive mt-0.5 shrink-0" />
                  <p className="text-[11px] text-destructive/80">{c.blockedReason}</p>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

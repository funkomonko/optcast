import { safetyConstraints } from "@/data/mockData";
import { ShieldCheck, ShieldAlert, ShieldX } from "lucide-react";

const statusConfig = {
  ok: { icon: ShieldCheck, color: "text-success", label: "Compliant" },
  warning: { icon: ShieldAlert, color: "text-warning", label: "Warning" },
  blocked: { icon: ShieldX, color: "text-destructive", label: "Blocked" },
};

export function NormalSafety() {
  const okCount = safetyConstraints.filter((c) => c.status === "ok").length;
  const warningCount = safetyConstraints.filter((c) => c.status === "warning").length;
  const blockedCount = safetyConstraints.filter((c) => c.status === "blocked").length;

  return (
    <div className="space-y-6">
      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Compliant", count: okCount, color: "text-success", bg: "bg-success/10" },
          { label: "Warnings", count: warningCount, color: "text-warning", bg: "bg-warning/10" },
          { label: "Blocked", count: blockedCount, color: "text-destructive", bg: "bg-destructive/10" },
        ].map((s) => (
          <div key={s.label} className="glass-card rounded-xl p-5 text-center">
            <p className={`text-3xl font-bold ${s.color}`}>{s.count}</p>
            <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Simple list */}
      <div className="glass-card rounded-xl p-4 space-y-2">
        {safetyConstraints.map((c) => {
          const cfg = statusConfig[c.status];
          const Icon = cfg.icon;
          return (
            <div key={c.id} className={`flex items-center justify-between py-2.5 px-3 rounded-lg ${c.status === "blocked" ? "bg-destructive/5" : ""}`}>
              <div className="flex items-center gap-3">
                <Icon className={`h-4 w-4 ${cfg.color}`} />
                <span className="text-sm text-foreground">{c.rule}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-muted-foreground">{c.current} / {c.limit}</span>
                <div className={`w-2.5 h-2.5 rounded-full ${c.status === "ok" ? "bg-success" : c.status === "warning" ? "bg-warning" : "bg-destructive"}`} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Blocked explanation */}
      {safetyConstraints.filter((c) => c.status === "blocked").map((c) => (
        <div key={c.id} className="glass-card rounded-xl p-4 border-destructive/30">
          <div className="flex items-center gap-2 mb-2">
            <ShieldX className="h-4 w-4 text-destructive" />
            <span className="text-sm font-semibold text-destructive">Blocked: {c.rule}</span>
          </div>
          <p className="text-xs text-muted-foreground">{c.blockedReason}</p>
        </div>
      ))}
    </div>
  );
}

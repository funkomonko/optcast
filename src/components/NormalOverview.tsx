import { motion } from "framer-motion";
import { KPICard } from "@/components/KPICard";
import { kpiData } from "@/data/mockData";
import { Clock, TrendingUp, IndianRupee, Bolt, ArrowUpRight, CheckCircle2, AlertTriangle, Factory } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function NormalOverview() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <KPICard title="Cycle Time" value={kpiData.cycleTime.value} unit={kpiData.cycleTime.unit} change={kpiData.cycleTime.change} icon={<Clock className="h-4 w-4" />} delay={0} highlight />
        <KPICard title="Throughput" value={kpiData.throughput.value} unit={kpiData.throughput.unit} change={kpiData.throughput.change} icon={<TrendingUp className="h-4 w-4" />} delay={0.1} />
        <KPICard title="Cost per Element" value={`₹${kpiData.costPerElement.value}`} unit="" change={kpiData.costPerElement.change} icon={<IndianRupee className="h-4 w-4" />} delay={0.2} />
        <KPICard title="Energy Usage" value={kpiData.energyUsage.value} unit={kpiData.energyUsage.unit} change={kpiData.energyUsage.change} icon={<Bolt className="h-4 w-4" />} delay={0.3} />
        <KPICard title="Improvement" value={kpiData.improvement.value} unit={kpiData.improvement.unit} change={kpiData.improvement.change} icon={<ArrowUpRight className="h-4 w-4" />} delay={0.4} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Production Summary */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card rounded-xl p-5 glow-border">
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle2 className="h-5 w-5 text-success" />
            <h2 className="text-sm font-semibold text-foreground">Recommended Strategy</h2>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed mb-4">
            Steam cure M40 mix at 65°C with 15°C/hr ramp rate. Target demould at 6.2 hrs achieving 26.5 MPa.
            Run 2-shift operation with 12 active moulds for optimal throughput of 38 elements/day.
          </p>
          <div className="grid grid-cols-3 gap-3 text-center">
            {[
              { label: "Active Moulds", value: "12", sub: "of 14" },
              { label: "Avg. Cycle", value: "6.2h", sub: "−12% vs base" },
              { label: "Utilization", value: "87%", sub: "target: 90%" },
            ].map((s) => (
              <div key={s.label} className="p-2 rounded-lg bg-secondary/30">
                <p className="text-lg font-bold text-foreground">{s.value}</p>
                <p className="text-[10px] text-muted-foreground">{s.label}</p>
                <p className="text-[9px] text-muted-foreground/70">{s.sub}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Quick Safety Status */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass-card rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-foreground">Safety Status</h2>
            <Badge variant="outline" className="text-warning border-warning/30 text-[10px]">
              <AlertTriangle className="h-3 w-3 mr-1" /> 1 Warning
            </Badge>
          </div>
          <div className="space-y-2">
            {[
              { rule: "Steam curing temp", status: "ok", value: "72°C / 80°C" },
              { rule: "Water-cement ratio", status: "ok", value: "0.38 / 0.32" },
              { rule: "Demould strength", status: "warning", value: "26.2 / 25 MPa" },
              { rule: "Ramp rate", status: "ok", value: "15 / 20°C/hr" },
              { rule: "Hold time", status: "blocked", value: "1.5 / 2 hrs" },
            ].map((r) => (
              <div key={r.rule} className="flex items-center justify-between py-1.5 border-b border-border/30 last:border-0">
                <span className="text-xs text-foreground">{r.rule}</span>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-muted-foreground">{r.value}</span>
                  <div className={`w-2 h-2 rounded-full ${r.status === "ok" ? "bg-success" : r.status === "warning" ? "bg-warning" : "bg-destructive"}`} />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

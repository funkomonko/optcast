import { motion } from "framer-motion";
import { yardMoulds } from "@/data/mockData";

const statusColors: Record<string, string> = {
  casting: "bg-warning/80",
  curing: "bg-primary/80",
  demould: "bg-success/80",
  idle: "bg-muted",
  maintenance: "bg-destructive/60",
};

const statusLabels: Record<string, string> = {
  casting: "Casting",
  curing: "Curing",
  demould: "Demould",
  idle: "Idle",
  maintenance: "Maintenance",
};

export function YardDigitalTwin() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4 flex-wrap">
        {Object.entries(statusLabels).map(([key, label]) => (
          <div key={key} className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full ${statusColors[key]}`} />
            <span className="text-xs text-muted-foreground">{label}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
        {yardMoulds.map((mould, i) => (
          <motion.div
            key={mould.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className="glass-card rounded-lg p-3 flex flex-col items-center gap-2 hover:glow-border transition-all cursor-pointer"
          >
            <span className="text-xs font-mono text-muted-foreground">{mould.id}</span>
            <div className={`w-full h-2 rounded-full bg-muted overflow-hidden`}>
              <div
                className={`h-full rounded-full ${statusColors[mould.status]} transition-all`}
                style={{ width: `${mould.progress}%` }}
              />
            </div>
            <span className="text-[10px] font-medium text-foreground">
              {statusLabels[mould.status]}
            </span>
            {mould.status === "curing" && (
              <span className="text-[10px] text-primary font-mono">{mould.temperature}°C</span>
            )}
          </motion.div>
        ))}
      </div>

      <div className="glass-card rounded-xl p-4">
        <h3 className="text-sm font-semibold text-foreground mb-3">Production Flow</h3>
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {["Raw Materials", "Batching", "Casting", "Curing", "Demould", "QC", "Storage"].map(
            (stage, i) => (
              <div key={stage} className="flex items-center gap-2">
                <div className="flex flex-col items-center min-w-[80px]">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-xs font-bold ${
                    i <= 4 ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"
                  }`}>
                    {i + 1}
                  </div>
                  <span className="text-[10px] text-muted-foreground mt-1 text-center">{stage}</span>
                </div>
                {i < 6 && (
                  <div className={`w-6 h-0.5 ${i < 4 ? "bg-primary/50" : "bg-muted"}`} />
                )}
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}

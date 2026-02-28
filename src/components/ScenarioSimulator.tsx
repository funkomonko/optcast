import { useState } from "react";
import { motion } from "framer-motion";
import { scenarios } from "@/data/mockData";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";

export function ScenarioSimulator() {
  const [selected, setSelected] = useState("base");
  const base = scenarios[0];
  const current = scenarios.find((s) => s.id === selected) || base;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {scenarios.map((s) => (
          <motion.button
            key={s.id}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setSelected(s.id)}
            className={`glass-card rounded-xl p-4 text-left transition-all ${
              selected === s.id ? "glow-border" : ""
            }`}
          >
            <h4 className="text-sm font-semibold text-foreground">{s.name}</h4>
            <p className="text-[11px] text-muted-foreground mt-1 line-clamp-2">{s.description}</p>
            {selected === s.id && (
              <Badge className="mt-2 bg-primary/20 text-primary border-0 text-[10px]">Selected</Badge>
            )}
          </motion.button>
        ))}
      </div>

      <div className="glass-card rounded-xl p-5">
        <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
          Comparison: Base Case <ArrowRight className="h-3 w-3 text-muted-foreground" /> {current.name}
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { label: "Cycle Time", baseVal: `${base.cycleTime} hrs`, currentVal: `${current.cycleTime} hrs`, better: current.cycleTime < base.cycleTime },
            { label: "Cost/Element", baseVal: `₹${base.cost}`, currentVal: `₹${current.cost}`, better: current.cost < base.cost },
            { label: "Energy", baseVal: `${base.energy} kWh`, currentVal: `${current.energy} kWh`, better: current.energy < base.energy },
            { label: "Throughput", baseVal: `${base.throughput}/day`, currentVal: `${current.throughput}/day`, better: current.throughput > base.throughput },
          ].map((m) => (
            <div key={m.label} className="space-y-2">
              <p className="text-xs text-muted-foreground">{m.label}</p>
              <div className="flex items-center gap-3">
                <div>
                  <p className="text-sm text-muted-foreground">{m.baseVal}</p>
                </div>
                <ArrowRight className="h-3 w-3 text-muted-foreground shrink-0" />
                <div>
                  <p className={`text-sm font-bold ${m.better ? "text-success" : "text-warning"}`}>
                    {m.currentVal}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

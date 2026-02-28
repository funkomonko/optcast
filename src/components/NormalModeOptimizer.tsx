import { useState } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Zap, Thermometer, Wind, Factory, ArrowRight, CheckCircle2, Clock, IndianRupee, Bolt, TrendingUp } from "lucide-react";
import { normalDefaults, simulateOptimization, type NormalInputs } from "@/lib/inferParams";

const elementTypes = ["Wall Panel", "Beam", "Column", "Slab", "Staircase"];
const strengthOptions = [
  { label: "Low — 20 MPa", value: 20 },
  { label: "Standard — 25 MPa", value: 25 },
  { label: "High — 30 MPa", value: 30 },
];

const curingMethods = [
  { id: "ambient" as const, label: "Ambient", icon: Wind, desc: "Natural curing" },
  { id: "steam" as const, label: "Steam", icon: Thermometer, desc: "65–75°C steam" },
  { id: "accelerated" as const, label: "Accelerated", icon: Zap, desc: "High-temp fast" },
];

export function NormalModeOptimizer() {
  const [inputs, setInputs] = useState<NormalInputs>(normalDefaults);
  const [result, setResult] = useState<ReturnType<typeof simulateOptimization> | null>(null);
  const [optimizing, setOptimizing] = useState(false);

  const update = (partial: Partial<NormalInputs>) => setInputs((p) => ({ ...p, ...partial }));

  const handleOptimize = () => {
    setOptimizing(true);
    setTimeout(() => {
      setResult(simulateOptimization(inputs));
      setOptimizing(false);
    }, 1200);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Inputs */}
        <div className="space-y-5">
          <h2 className="text-sm font-semibold text-foreground">Production Parameters</h2>

          {/* Production target */}
          <div className="glass-card rounded-xl p-4 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Production Target</span>
              <span className="font-mono font-semibold text-foreground">{inputs.productionTarget} elements/day</span>
            </div>
            <Slider value={[inputs.productionTarget]} onValueChange={([v]) => update({ productionTarget: v })} min={10} max={80} step={1} />
          </div>

          {/* Element type & strength */}
          <div className="grid grid-cols-2 gap-3">
            <div className="glass-card rounded-xl p-4 space-y-2">
              <span className="text-xs text-muted-foreground">Element Type</span>
              <Select value={inputs.elementType} onValueChange={(v) => update({ elementType: v })}>
                <SelectTrigger className="bg-secondary/50 border-border/50"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {elementTypes.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="glass-card rounded-xl p-4 space-y-2">
              <span className="text-xs text-muted-foreground">Demould Strength</span>
              <Select value={String(inputs.demouldStrength)} onValueChange={(v) => update({ demouldStrength: Number(v) })}>
                <SelectTrigger className="bg-secondary/50 border-border/50"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {strengthOptions.map((s) => <SelectItem key={s.value} value={String(s.value)}>{s.label}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Curing method cards */}
          <div>
            <span className="text-xs text-muted-foreground mb-2 block">Curing Method</span>
            <div className="grid grid-cols-3 gap-2">
              {curingMethods.map((m) => {
                const active = inputs.curingMethod === m.id;
                return (
                  <button
                    key={m.id}
                    onClick={() => update({ curingMethod: m.id })}
                    className={`glass-card rounded-xl p-3 text-center transition-all ${active ? "glow-border bg-primary/10" : "hover:bg-secondary/50"}`}
                  >
                    <m.icon className={`h-5 w-5 mx-auto mb-1 ${active ? "text-primary" : "text-muted-foreground"}`} />
                    <p className={`text-xs font-medium ${active ? "text-primary" : "text-foreground"}`}>{m.label}</p>
                    <p className="text-[10px] text-muted-foreground">{m.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Weather + energy + shifts row */}
          <div className="grid grid-cols-3 gap-3">
            <div className="glass-card rounded-xl p-3 text-center">
              <span className="text-[10px] text-muted-foreground block">Weather</span>
              <p className="text-sm font-semibold text-foreground mt-1">32°C</p>
              <Badge variant="outline" className="text-[9px] mt-1">Auto</Badge>
            </div>
            <div className="glass-card rounded-xl p-3 space-y-1.5">
              <span className="text-[10px] text-muted-foreground block text-center">Energy Cost</span>
              <div className="flex gap-1 justify-center">
                {(["low", "medium", "high"] as const).map((e) => (
                  <button
                    key={e}
                    onClick={() => update({ energySensitivity: e })}
                    className={`px-2 py-0.5 rounded text-[10px] font-medium transition-all ${inputs.energySensitivity === e ? "bg-primary text-primary-foreground" : "bg-secondary/50 text-muted-foreground"}`}
                  >
                    {e.charAt(0).toUpperCase() + e.slice(1)}
                  </button>
                ))}
              </div>
            </div>
            <div className="glass-card rounded-xl p-3 space-y-1.5">
              <span className="text-[10px] text-muted-foreground block text-center">Labour Shifts</span>
              <div className="flex gap-1 justify-center">
                {[1, 2, 3].map((s) => (
                  <button
                    key={s}
                    onClick={() => update({ labourShifts: s })}
                    className={`w-7 h-7 rounded text-xs font-medium transition-all ${inputs.labourShifts === s ? "bg-primary text-primary-foreground" : "bg-secondary/50 text-muted-foreground"}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Speed vs Cost slider */}
          <div className="glass-card rounded-xl p-4 space-y-3">
            <div className="flex justify-between text-xs text-muted-foreground">
              <span className="flex items-center gap-1"><Zap className="h-3 w-3" /> Fastest</span>
              <span className="flex items-center gap-1">Cheapest <IndianRupee className="h-3 w-3" /></span>
            </div>
            <Slider value={[inputs.speedVsCost]} onValueChange={([v]) => update({ speedVsCost: v })} min={0} max={100} step={5} />
          </div>

          {/* Optimize button */}
          <Button onClick={handleOptimize} disabled={optimizing} size="lg" className="w-full text-base font-semibold h-12">
            {optimizing ? (
              <motion.span animate={{ opacity: [1, 0.5, 1] }} transition={{ repeat: Infinity, duration: 1 }} className="flex items-center gap-2">
                <Factory className="h-5 w-5 animate-spin" /> Optimizing Yard…
              </motion.span>
            ) : (
              <span className="flex items-center gap-2"><Zap className="h-5 w-5" /> Optimize Yard</span>
            )}
          </Button>
        </div>

        {/* Results */}
        <div className="space-y-4">
          <h2 className="text-sm font-semibold text-foreground">Optimization Results</h2>
          {result ? (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Cycle Time", value: `${result.cycleTime} hrs`, icon: Clock, color: "text-primary" },
                  { label: "Throughput", value: `${result.throughput}/day`, icon: TrendingUp, color: "text-success" },
                  { label: "Cost/Element", value: `₹${result.costPerElement}`, icon: IndianRupee, color: "text-warning" },
                  { label: "Energy", value: `${result.energy} kWh`, icon: Bolt, color: "text-info" },
                ].map((kpi) => (
                  <div key={kpi.label} className="glass-card rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-1">
                      <kpi.icon className={`h-4 w-4 ${kpi.color}`} />
                      <span className="text-[10px] text-muted-foreground">{kpi.label}</span>
                    </div>
                    <p className="text-xl font-bold text-foreground">{kpi.value}</p>
                  </div>
                ))}
              </div>

              <div className="glass-card rounded-xl p-4 glow-border">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle2 className="h-4 w-4 text-success" />
                  <span className="text-sm font-semibold text-foreground">Recommended Strategy</span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">{result.strategy}</p>
              </div>

              <div className="glass-card rounded-xl p-3">
                <p className="text-[10px] text-muted-foreground mb-2 font-medium">Auto-Inferred Parameters</p>
                <div className="grid grid-cols-3 gap-x-4 gap-y-1 text-[10px]">
                  {Object.entries(result.params).slice(0, 9).map(([k, v]) => (
                    <div key={k} className="flex justify-between">
                      <span className="text-muted-foreground">{k}</span>
                      <span className="font-mono text-foreground">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="glass-card rounded-xl p-12 flex flex-col items-center justify-center text-center">
              <Factory className="h-10 w-10 text-muted-foreground/30 mb-3" />
              <p className="text-sm text-muted-foreground">Configure parameters and click</p>
              <p className="text-sm font-semibold text-foreground flex items-center gap-1 mt-1">Optimize Yard <ArrowRight className="h-4 w-4" /></p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

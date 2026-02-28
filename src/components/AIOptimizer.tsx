import { useState } from "react";
import { motion } from "framer-motion";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Zap, AlertTriangle, CheckCircle2 } from "lucide-react";
import { optimizerDefaults } from "@/data/mockData";

export function AIOptimizer() {
  const [params, setParams] = useState(optimizerDefaults);
  const [optimized, setOptimized] = useState(false);
  const [optimizing, setOptimizing] = useState(false);

  const handleOptimize = () => {
    setOptimizing(true);
    setTimeout(() => {
      setOptimizing(false);
      setOptimized(true);
    }, 2000);
  };

  const optimizedResults = {
    cycleTime: 5.8,
    cost: 4520,
    energy: 128,
    throughput: 41,
    safetyStatus: "compliant" as const,
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Parameters */}
        <div className="glass-card rounded-xl p-5 space-y-5">
          <h3 className="text-sm font-semibold text-foreground">Production Parameters</h3>

          <div className="space-y-4">
            <div>
              <label className="text-xs text-muted-foreground mb-1 block">Mix Family</label>
              <Select value={params.mixFamily} onValueChange={(v) => setParams((p) => ({ ...p, mixFamily: v }))}>
                <SelectTrigger className="bg-secondary border-border"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {["M30", "M35", "M40", "M45", "M50", "M60"].map((m) => (
                    <SelectItem key={m} value={m}>{m}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-muted-foreground">Water-Cement Ratio</span>
                <span className="font-mono text-foreground">{params.wcRatio}</span>
              </div>
              <Slider value={[params.wcRatio]} min={0.3} max={0.55} step={0.01}
                onValueChange={([v]) => setParams((p) => ({ ...p, wcRatio: v }))} />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-muted-foreground">SCM Percentage</span>
                <span className="font-mono text-foreground">{params.scmPercent}%</span>
              </div>
              <Slider value={[params.scmPercent]} min={0} max={50} step={5}
                onValueChange={([v]) => setParams((p) => ({ ...p, scmPercent: v }))} />
            </div>

            <div>
              <label className="text-xs text-muted-foreground mb-1 block">Curing Method</label>
              <Select value={params.curingMethod} onValueChange={(v) => setParams((p) => ({ ...p, curingMethod: v }))}>
                <SelectTrigger className="bg-secondary border-border"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="ambient">Ambient</SelectItem>
                  <SelectItem value="steam">Steam</SelectItem>
                  <SelectItem value="accelerated">Accelerated</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-muted-foreground">Curing Temperature</span>
                <span className="font-mono text-foreground">{params.temperature}°C</span>
              </div>
              <Slider value={[params.temperature]} min={20} max={85} step={1}
                onValueChange={([v]) => setParams((p) => ({ ...p, temperature: v }))} />
              {params.temperature > 80 && (
                <p className="text-[10px] text-destructive mt-1 flex items-center gap-1">
                  <AlertTriangle className="h-3 w-3" /> Exceeds safe steam limit (80°C)
                </p>
              )}
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-muted-foreground">Ramp Rate</span>
                <span className="font-mono text-foreground">{params.rampRate}°C/hr</span>
              </div>
              <Slider value={[params.rampRate]} min={5} max={25} step={1}
                onValueChange={([v]) => setParams((p) => ({ ...p, rampRate: v }))} />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-muted-foreground">Demould Strength Target</span>
                <span className="font-mono text-foreground">{params.demouldStrength} MPa</span>
              </div>
              <Slider value={[params.demouldStrength]} min={15} max={40} step={1}
                onValueChange={([v]) => setParams((p) => ({ ...p, demouldStrength: v }))} />
            </div>
          </div>
        </div>

        {/* Operations */}
        <div className="glass-card rounded-xl p-5 space-y-5">
          <h3 className="text-sm font-semibold text-foreground">Operations</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-muted-foreground">Mould Count</span>
                <span className="font-mono text-foreground">{params.mouldCount}</span>
              </div>
              <Slider value={[params.mouldCount]} min={4} max={24} step={1}
                onValueChange={([v]) => setParams((p) => ({ ...p, mouldCount: v }))} />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-muted-foreground">Crane Handling Time</span>
                <span className="font-mono text-foreground">{params.craneTime} min</span>
              </div>
              <Slider value={[params.craneTime]} min={10} max={60} step={5}
                onValueChange={([v]) => setParams((p) => ({ ...p, craneTime: v }))} />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-muted-foreground">Mould Reset Time</span>
                <span className="font-mono text-foreground">{params.resetTime} min</span>
              </div>
              <Slider value={[params.resetTime]} min={15} max={90} step={5}
                onValueChange={([v]) => setParams((p) => ({ ...p, resetTime: v }))} />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-muted-foreground">Labor Shifts</span>
                <span className="font-mono text-foreground">{params.laborShifts}</span>
              </div>
              <Slider value={[params.laborShifts]} min={1} max={3} step={1}
                onValueChange={([v]) => setParams((p) => ({ ...p, laborShifts: v }))} />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-muted-foreground">Humidity</span>
                <span className="font-mono text-foreground">{params.humidity}%</span>
              </div>
              <Slider value={[params.humidity]} min={40} max={100} step={5}
                onValueChange={([v]) => setParams((p) => ({ ...p, humidity: v }))} />
            </div>
          </div>

          <Button
            onClick={handleOptimize}
            disabled={optimizing}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
            size="lg"
          >
            {optimizing ? (
              <span className="flex items-center gap-2">
                <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}>
                  <Zap className="h-4 w-4" />
                </motion.div>
                Optimizing...
              </span>
            ) : (
              <span className="flex items-center gap-2"><Zap className="h-4 w-4" /> Optimize Now</span>
            )}
          </Button>
        </div>
      </div>

      {/* Optimized Results */}
      {optimized && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card glow-border rounded-xl p-5"
        >
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle2 className="h-5 w-5 text-success" />
            <h3 className="text-sm font-semibold text-foreground">Optimized Schedule</h3>
            <Badge variant="outline" className="text-success border-success/30">
              {optimizedResults.safetyStatus}
            </Badge>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Cycle Time", value: `${optimizedResults.cycleTime} hrs`, baseline: "7.1 hrs" },
              { label: "Cost/Element", value: `₹${optimizedResults.cost}`, baseline: "₹5,270" },
              { label: "Energy", value: `${optimizedResults.energy} kWh`, baseline: "173 kWh" },
              { label: "Throughput", value: `${optimizedResults.throughput}/day`, baseline: "33/day" },
            ].map((r) => (
              <div key={r.label} className="text-center">
                <p className="text-xs text-muted-foreground">{r.label}</p>
                <p className="text-xl font-bold text-foreground">{r.value}</p>
                <p className="text-[10px] text-muted-foreground">Baseline: {r.baseline}</p>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}

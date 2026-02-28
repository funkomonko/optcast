import { strengthCurveData } from "@/data/mockData";
import {
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Area, Line, ComposedChart,
} from "recharts";
import { Clock, CheckCircle2 } from "lucide-react";

export function NormalStrength() {
  // Find the time where predicted strength crosses 25 MPa
  const demouldPoint = strengthCurveData.find((d) => d.predicted >= 25);
  const demouldTime = demouldPoint?.time ?? 14;

  return (
    <div className="space-y-6">
      {/* Big callout */}
      <div className="glass-card rounded-xl p-5 glow-border">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-success/10">
            <CheckCircle2 className="h-6 w-6 text-success" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Safe to Demould At</p>
            <p className="text-3xl font-bold text-foreground flex items-baseline gap-2">
              ~{demouldTime} hrs
              <span className="text-sm font-normal text-muted-foreground">
                ({demouldPoint?.predicted.toFixed(1)} MPa predicted)
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Simplified chart */}
      <div className="glass-card rounded-xl p-5">
        <h3 className="text-sm font-semibold text-foreground mb-4">Strength Development</h3>
        <ResponsiveContainer width="100%" height={300}>
          <ComposedChart data={strengthCurveData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(215 20% 20%)" />
            <XAxis dataKey="time" stroke="hsl(215 15% 55%)" fontSize={11} label={{ value: "Time (hrs)", position: "insideBottom", offset: -5, fill: "hsl(215 15% 55%)" }} />
            <YAxis stroke="hsl(215 15% 55%)" fontSize={11} label={{ value: "Strength (MPa)", angle: -90, position: "insideLeft", fill: "hsl(215 15% 55%)" }} />
            <Tooltip contentStyle={{ backgroundColor: "hsl(215 25% 13%)", border: "1px solid hsl(215 20% 20%)", borderRadius: "8px", fontSize: "12px" }} />
            <ReferenceLine y={25} stroke="hsl(0 72% 51%)" strokeDasharray="5 5" label={{ value: "Demould Threshold (25 MPa)", fill: "hsl(0 72% 51%)", fontSize: 10 }} />
            <ReferenceLine x={demouldTime} stroke="hsl(142 71% 45%)" strokeDasharray="5 5" label={{ value: `Demould @ ${demouldTime}h`, fill: "hsl(142 71% 45%)", fontSize: 10 }} />
            <Area type="monotone" dataKey="predicted" fill="hsl(199 89% 48% / 0.1)" stroke="none" />
            <Line type="monotone" dataKey="strength" stroke="hsl(199 89% 48%)" strokeWidth={2.5} dot={false} name="Strength" />
            <Line type="monotone" dataKey="predicted" stroke="hsl(142 71% 45%)" strokeWidth={2} strokeDasharray="5 5" dot={false} name="Predicted" />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

import { strengthCurveData } from "@/data/mockData";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Legend,
  Area,
  ComposedChart,
} from "recharts";

export function StrengthPrediction() {
  return (
    <div className="space-y-6">
      <div className="glass-card rounded-xl p-5">
        <h3 className="text-sm font-semibold text-foreground mb-4">Strength vs Time</h3>
        <ResponsiveContainer width="100%" height={320}>
          <ComposedChart data={strengthCurveData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(215 20% 20%)" />
            <XAxis dataKey="time" stroke="hsl(215 15% 55%)" fontSize={11} label={{ value: "Time (hrs)", position: "insideBottom", offset: -5, fill: "hsl(215 15% 55%)" }} />
            <YAxis stroke="hsl(215 15% 55%)" fontSize={11} label={{ value: "Strength (MPa)", angle: -90, position: "insideLeft", fill: "hsl(215 15% 55%)" }} />
            <Tooltip
              contentStyle={{ backgroundColor: "hsl(215 25% 13%)", border: "1px solid hsl(215 20% 20%)", borderRadius: "8px", fontSize: "12px" }}
              labelStyle={{ color: "hsl(210 20% 92%)" }}
            />
            <Legend wrapperStyle={{ fontSize: "11px" }} />
            <ReferenceLine y={25} stroke="hsl(0 72% 51%)" strokeDasharray="5 5" label={{ value: "Demould Threshold (25 MPa)", fill: "hsl(0 72% 51%)", fontSize: 10 }} />
            <Area type="monotone" dataKey="predicted" fill="hsl(199 89% 48% / 0.1)" stroke="none" name="Prediction Band" />
            <Line type="monotone" dataKey="strength" stroke="hsl(199 89% 48%)" strokeWidth={2} dot={false} name="Actual Strength" />
            <Line type="monotone" dataKey="predicted" stroke="hsl(142 71% 45%)" strokeWidth={2} strokeDasharray="5 5" dot={false} name="AI Predicted" />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      <div className="glass-card rounded-xl p-5">
        <h3 className="text-sm font-semibold text-foreground mb-4">Equivalent Age Progression</h3>
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={strengthCurveData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(215 20% 20%)" />
            <XAxis dataKey="time" stroke="hsl(215 15% 55%)" fontSize={11} />
            <YAxis stroke="hsl(215 15% 55%)" fontSize={11} />
            <Tooltip
              contentStyle={{ backgroundColor: "hsl(215 25% 13%)", border: "1px solid hsl(215 20% 20%)", borderRadius: "8px", fontSize: "12px" }}
            />
            <Line type="monotone" dataKey="equivalentAge" stroke="hsl(38 92% 50%)" strokeWidth={2} dot={false} name="Equivalent Age (hrs)" />
            <Line type="monotone" dataKey="time" stroke="hsl(215 15% 55%)" strokeWidth={1} strokeDasharray="3 3" dot={false} name="Actual Age" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="glass-card rounded-xl p-5">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-semibold text-foreground">Recommended Demould</h3>
          <span className="text-xs font-mono text-primary">~14.2 hrs</span>
        </div>
        <p className="text-xs text-muted-foreground">
          AI predicts demould strength of 25 MPa will be reached at approximately 14.2 hours under current curing conditions (steam @ 65°C, M40 mix).
          Safety margin: +1.2 MPa above threshold.
        </p>
      </div>
    </div>
  );
}

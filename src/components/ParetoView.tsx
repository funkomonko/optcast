import { useState } from "react";
import { paretoData } from "@/data/mockData";
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

export function ParetoView() {
  const [selectedPoint, setSelectedPoint] = useState<number | null>(null);

  return (
    <div className="space-y-6">
      <div className="glass-card rounded-xl p-5">
        <h3 className="text-sm font-semibold text-foreground mb-1">Pareto Front — Cost vs Cycle Time</h3>
        <p className="text-xs text-muted-foreground mb-4">Click a point to select your preferred operating point</p>
        <ResponsiveContainer width="100%" height={400}>
          <ScatterChart>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(215 20% 20%)" />
            <XAxis
              dataKey="cost" type="number" name="Cost"
              stroke="hsl(215 15% 55%)" fontSize={11}
              label={{ value: "Cost per Element (₹)", position: "insideBottom", offset: -5, fill: "hsl(215 15% 55%)" }}
            />
            <YAxis
              dataKey="cycleTime" type="number" name="Cycle Time"
              stroke="hsl(215 15% 55%)" fontSize={11}
              label={{ value: "Cycle Time (hrs)", angle: -90, position: "insideLeft", fill: "hsl(215 15% 55%)" }}
            />
            <Tooltip
              contentStyle={{ backgroundColor: "hsl(215 25% 13%)", border: "1px solid hsl(215 20% 20%)", borderRadius: "8px", fontSize: "12px" }}
              formatter={(value: number, name: string) => [
                name === "Cost" ? `₹${Math.round(value)}` : `${value.toFixed(1)} hrs`,
                name
              ]}
            />
            <Scatter data={paretoData} onClick={(_, index) => setSelectedPoint(index)}>
              {paretoData.map((entry, index) => (
                <Cell
                  key={index}
                  fill={selectedPoint === index
                    ? "hsl(142 71% 45%)"
                    : entry.optimal
                    ? "hsl(199 89% 48%)"
                    : "hsl(215 15% 55%)"
                  }
                  stroke={selectedPoint === index ? "hsl(142 71% 60%)" : "none"}
                  strokeWidth={selectedPoint === index ? 3 : 0}
                  r={selectedPoint === index ? 8 : entry.optimal ? 6 : 4}
                />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </div>

      {selectedPoint !== null && (
        <div className="glass-card glow-border rounded-xl p-4 text-center">
          <p className="text-xs text-muted-foreground">Selected Operating Point</p>
          <p className="text-lg font-bold text-foreground mt-1">
            ₹{Math.round(paretoData[selectedPoint].cost)} · {paretoData[selectedPoint].cycleTime.toFixed(1)} hrs
          </p>
        </div>
      )}
    </div>
  );
}

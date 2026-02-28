// Mock data for PrecastSmart dashboard

export const kpiData = {
  cycleTime: { value: 6.2, unit: "hrs", change: -12, baseline: 7.1 },
  throughput: { value: 38, unit: "elements/day", change: 15, baseline: 33 },
  costPerElement: { value: 4850, unit: "₹", change: -8, baseline: 5270 },
  energyUsage: { value: 142, unit: "kWh", change: -18, baseline: 173 },
  improvement: { value: 14.8, unit: "%", change: 14.8, baseline: 0 },
};

export const strengthCurveData = Array.from({ length: 25 }, (_, i) => {
  const time = i * 2;
  const strength = 45 * (1 - Math.exp(-0.08 * time)) + Math.random() * 2;
  const predicted = 45 * (1 - Math.exp(-0.08 * time));
  const equivalentAge = time * (1 + 0.3 * Math.sin(time / 10));
  return {
    time,
    strength: Math.round(strength * 10) / 10,
    predicted: Math.round(predicted * 10) / 10,
    equivalentAge: Math.round(equivalentAge * 10) / 10,
    threshold: 25,
  };
});

export const yardMoulds = Array.from({ length: 12 }, (_, i) => ({
  id: `M-${String(i + 1).padStart(2, "0")}`,
  status: ["casting", "curing", "demould", "idle", "maintenance"][Math.floor(Math.random() * 5)] as
    | "casting"
    | "curing"
    | "demould"
    | "idle"
    | "maintenance",
  element: `PC-${1000 + i}`,
  progress: Math.round(Math.random() * 100),
  temperature: Math.round(55 + Math.random() * 25),
  timeRemaining: Math.round(Math.random() * 180),
}));

export const paretoData = Array.from({ length: 20 }, (_, i) => ({
  cost: 3500 + i * 200 + Math.random() * 300,
  cycleTime: 8 - i * 0.15 + Math.random() * 0.5,
  label: `S${i + 1}`,
  optimal: i >= 8 && i <= 14,
}));

export const scenarios = [
  {
    id: "base",
    name: "Base Case",
    description: "Standard production parameters with ambient curing at 30°C",
    cycleTime: 7.1,
    cost: 5270,
    energy: 173,
    throughput: 33,
  },
  {
    id: "winter",
    name: "Winter Conditions",
    description: "Low ambient temperature (8°C), extended curing required",
    cycleTime: 9.4,
    cost: 5890,
    energy: 210,
    throughput: 26,
  },
  {
    id: "energy",
    name: "Energy Price Surge",
    description: "Energy tariff increased by 40%, optimize for cost",
    cycleTime: 7.8,
    cost: 6150,
    energy: 155,
    throughput: 31,
  },
  {
    id: "demand",
    name: "High Demand",
    description: "Production target increased by 30%, maximize throughput",
    cycleTime: 5.8,
    cost: 5600,
    energy: 195,
    throughput: 42,
  },
];

export const safetyConstraints = [
  {
    id: "steam-temp",
    rule: "Steam curing ≤ 80°C",
    status: "ok" as const,
    current: "72°C",
    limit: "80°C",
    confidence: 0.95,
  },
  {
    id: "wc-ratio",
    rule: "Min water-cement ratio ≥ 0.32",
    status: "ok" as const,
    current: "0.38",
    limit: "0.32",
    confidence: 0.98,
  },
  {
    id: "demould-strength",
    rule: "Demould strength ≥ 25 MPa",
    status: "warning" as const,
    current: "26.2 MPa",
    limit: "25 MPa",
    confidence: 0.82,
  },
  {
    id: "ramp-rate",
    rule: "Temperature ramp ≤ 20°C/hr",
    status: "ok" as const,
    current: "15°C/hr",
    limit: "20°C/hr",
    confidence: 0.91,
  },
  {
    id: "hold-time",
    rule: "Minimum hold time ≥ 2 hrs",
    status: "blocked" as const,
    current: "1.5 hrs",
    limit: "2 hrs",
    confidence: 0.99,
    blockedReason: "Current schedule allocates only 1.5 hrs hold time. Extending to 2 hrs required for IS 456 compliance.",
  },
];

export const optimizerDefaults = {
  mixFamily: "M40",
  wcRatio: 0.38,
  scmPercent: 25,
  cementType: "OPC 53",
  curingMethod: "steam",
  temperature: 65,
  rampRate: 15,
  humidity: 85,
  mouldCount: 12,
  craneTime: 25,
  resetTime: 45,
  laborShifts: 2,
  demouldStrength: 25,
};

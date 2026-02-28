export interface NormalInputs {
  productionTarget: number;
  elementType: string;
  demouldStrength: number;
  curingMethod: "ambient" | "steam" | "accelerated";
  energySensitivity: "low" | "medium" | "high";
  labourShifts: number;
  speedVsCost: number; // 0 = fastest, 100 = cheapest
}

export interface ProParams {
  mixFamily: string;
  wcRatio: number;
  scmPercent: number;
  cementType: string;
  curingMethod: string;
  temperature: number;
  rampRate: number;
  humidity: number;
  mouldCount: number;
  craneTime: number;
  resetTime: number;
  laborShifts: number;
  demouldStrength: number;
}

const elementMixMap: Record<string, { mix: string; wcBase: number; scm: number }> = {
  "Wall Panel": { mix: "M40", wcBase: 0.38, scm: 25 },
  Beam: { mix: "M45", wcBase: 0.36, scm: 30 },
  Column: { mix: "M50", wcBase: 0.34, scm: 20 },
  Slab: { mix: "M35", wcBase: 0.40, scm: 25 },
  Staircase: { mix: "M40", wcBase: 0.37, scm: 22 },
};

export function inferProParams(inputs: NormalInputs): ProParams {
  const elMap = elementMixMap[inputs.elementType] ?? elementMixMap["Wall Panel"];

  const tempMap = { ambient: 30, steam: 65, accelerated: 80 };
  const rampMap = { ambient: 0, steam: 15, accelerated: 20 };
  const humidityMap = { ambient: 60, steam: 85, accelerated: 90 };

  // Speed bias lowers temperature patience; cost bias raises it
  const costBias = inputs.speedVsCost / 100;
  const temp = Math.round(tempMap[inputs.curingMethod] - costBias * 10);
  const ramp = Math.round(rampMap[inputs.curingMethod] * (1 - costBias * 0.3));

  const mouldCount = Math.max(6, Math.round(inputs.productionTarget / 3));

  return {
    mixFamily: elMap.mix,
    wcRatio: Math.round((elMap.wcBase + costBias * 0.04) * 100) / 100,
    scmPercent: elMap.scm,
    cementType: "OPC 53",
    curingMethod: inputs.curingMethod,
    temperature: temp,
    rampRate: ramp,
    humidity: humidityMap[inputs.curingMethod],
    mouldCount,
    craneTime: 25,
    resetTime: Math.round(45 - (1 - costBias) * 15),
    laborShifts: inputs.labourShifts,
    demouldStrength: inputs.demouldStrength,
  };
}

export function simulateOptimization(inputs: NormalInputs) {
  const params = inferProParams(inputs);
  const speedFactor = 1 - (inputs.speedVsCost / 100) * 0.3;
  const curingBonus = { ambient: 1, steam: 0.7, accelerated: 0.55 }[inputs.curingMethod];

  const cycleTime = Math.round((7.1 * curingBonus * speedFactor + Math.random() * 0.5) * 10) / 10;
  const throughput = Math.round(inputs.productionTarget * (0.85 + Math.random() * 0.15));
  const costPerElement = Math.round(4200 + inputs.speedVsCost * 15 + Math.random() * 300);
  const energy = Math.round(120 + (100 - inputs.speedVsCost) * 1.2 + Math.random() * 20);

  return {
    cycleTime,
    throughput,
    costPerElement,
    energy,
    strategy: getCuringStrategy(inputs, cycleTime),
    params,
  };
}

function getCuringStrategy(inputs: NormalInputs, cycleTime: number): string {
  if (inputs.curingMethod === "steam") {
    return `Steam cure at ~${inferProParams(inputs).temperature}°C for ${Math.round(cycleTime * 0.6)}hrs, then ambient cool. Target demould at ${cycleTime}hrs with ${inputs.demouldStrength}MPa. ${inputs.labourShifts}-shift operation optimized for ${inputs.speedVsCost < 40 ? "speed" : inputs.speedVsCost > 60 ? "cost" : "balance"}.`;
  }
  if (inputs.curingMethod === "accelerated") {
    return `Accelerated curing with high-temp profile. Aggressive ramp to reduce cycle to ${cycleTime}hrs. Monitor thermal gradients closely.`;
  }
  return `Ambient curing at site temperature. Extended cycle of ${cycleTime}hrs. Lowest energy cost but requires more moulds for throughput.`;
}

export const normalDefaults: NormalInputs = {
  productionTarget: 38,
  elementType: "Wall Panel",
  demouldStrength: 25,
  curingMethod: "steam",
  energySensitivity: "medium",
  labourShifts: 2,
  speedVsCost: 40,
};

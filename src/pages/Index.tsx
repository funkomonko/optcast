import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { KPICard } from "@/components/KPICard";
import { YardDigitalTwin } from "@/components/YardDigitalTwin";
import { AIOptimizer } from "@/components/AIOptimizer";
import { StrengthPrediction } from "@/components/StrengthPrediction";
import { ScenarioSimulator } from "@/components/ScenarioSimulator";
import { ParetoView } from "@/components/ParetoView";
import { SafetyPanel } from "@/components/SafetyPanel";
import { NormalModeOptimizer } from "@/components/NormalModeOptimizer";
import { NormalOverview } from "@/components/NormalOverview";
import { NormalStrength } from "@/components/NormalStrength";
import { NormalSafety } from "@/components/NormalSafety";
import { ModeContext, type DashboardMode } from "@/contexts/ModeContext";
import { kpiData } from "@/data/mockData";
import { Clock, TrendingUp, IndianRupee, Bolt, ArrowUpRight } from "lucide-react";

function ProOverviewPage() {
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
        <div>
          <h2 className="text-sm font-semibold text-foreground mb-3">Yard Status</h2>
          <YardDigitalTwin />
        </div>
        <div>
          <h2 className="text-sm font-semibold text-foreground mb-3">Strength Curve</h2>
          <StrengthPrediction />
        </div>
      </div>
    </div>
  );
}

// Pro-only pages
const proOnlyPages = new Set(["strength", "pareto"]);

const Index = () => {
  const [activePage, setActivePage] = useState("overview");
  const [demoMode, setDemoMode] = useState(true);
  const [mode, setMode] = useState<DashboardMode>("normal");

  // Redirect if on a pro-only page and switching to normal
  useEffect(() => {
    if (mode === "normal" && proOnlyPages.has(activePage)) {
      setActivePage("overview");
    }
  }, [mode, activePage]);

  const getPageContent = (): React.ReactNode => {
    if (mode === "normal") {
      switch (activePage) {
        case "overview": return <NormalOverview />;
        case "optimizer": return <NormalModeOptimizer />;
        case "strength": return <NormalStrength />;
        case "safety": return <NormalSafety />;
        case "yard": return <YardDigitalTwin />;
        case "scenarios": return <ScenarioSimulator />;
        default: return <NormalOverview />;
      }
    }
    // Pro mode
    switch (activePage) {
      case "overview": return <ProOverviewPage />;
      case "yard": return <YardDigitalTwin />;
      case "optimizer": return <AIOptimizer />;
      case "strength": return <StrengthPrediction />;
      case "scenarios": return <ScenarioSimulator />;
      case "pareto": return <ParetoView />;
      case "safety": return <SafetyPanel />;
      default: return <ProOverviewPage />;
    }
  };

  return (
    <ModeContext.Provider value={{ mode, setMode }}>
      <DashboardLayout
        activePage={activePage}
        onPageChange={setActivePage}
        demoMode={demoMode}
        onToggleDemo={() => setDemoMode(!demoMode)}
      >
        {getPageContent()}
      </DashboardLayout>
    </ModeContext.Provider>
  );
};

export default Index;

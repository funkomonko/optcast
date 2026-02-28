# OptCast  
**Cycle Optimization Engine for Precast Yards**

## Overview

OptCast is a decision-support platform designed to compute the fastest safe production strategy for precast yards.

It replaces fixed curing cycles and heuristic scheduling with a structured framework that predicts demould timing and optimizes yard operations under real constraints.

**Goal:**  
Reduce cycle time while maintaining strength, safety, and cost control.

---

## Core Idea

Instead of demoulding after a fixed number of hours, OptCast predicts strength progression using a maturity-based formulation and triggers demould when:

> Predicted Strength ≥ Required Strength

This enables dynamic, weather-adjusted, mix-aware scheduling.

---

## Key Features

- **Normal Mode** – Simplified inputs for rapid decisions  
- **Pro Mode** – Advanced control over mix, curing, and operations  
- **Cycle-Time Optimization** – Minimizes time or cost under constraints  
- **Compliance Validation** – Enforces safety and mix bounds  
- **KPI Dashboard** – Cycle time, throughput, cost, energy  
- **Pareto Tradeoff View** – Transparent cost–time analysis  

---

## Architecture

### Frontend
- Interactive dashboard  
- Strategy recommendation  
- Scenario simulation  

### Backend Framework
- Strength prediction model (maturity-based)  
- Cycle-time computation model  
- Constrained optimization engine  
- Safety and compliance validator  

---

## Data Inputs

- Weather (temperature, humidity)  
- Mix parameters  
- Yard configuration  
- Energy and material costs  

---

## Current Status

- UI prototype implemented  
- Optimization framework defined  
- Backend model integration in progress  

---

## Future Scope

- Real-time IoT curing data integration  
- Automatic calibration using yard test data  
- Multi-yard scaling  
- BIM and ERP integration  

---

OptCast transforms precast production from static heuristics to intelligent, adaptive optimization.

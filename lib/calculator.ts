/**
 * Solar savings estimator.
 *
 * This is a deliberately transparent, back-of-envelope model — every
 * assumption lives in `calculatorAssumptions` so the business can tune it
 * to local tariffs and install costs without touching the maths.
 *
 * Model summary
 * -------------
 * 1. Monthly consumption (kWh)  = monthly bill / electricity tariff.
 * 2. System size needed (kW)    = annual consumption /
 *                                 (peak sun hours × 365 × performance ratio).
 * 3. Roof-limited size (kW)     = usable roof area / m² needed per kW.
 *    Recommended size is the smaller of (2) and (3), rounded to 0.5 kW.
 * 4. Annual generation (kWh)    = size × sun hours × 365 × performance ratio.
 * 5. Year-1 savings             = min(generation, consumption) × tariff
 *                                 + exported surplus × export rate.
 * 6. Net cost                   = gross cost − incentive (configurable %).
 * 7. Payback                    = net cost / year-1 savings (simple).
 * 8. 25-year projection         = savings grow with tariff inflation,
 *                                 output degrades 0.5%/yr; cumulative net
 *                                 position charted year by year.
 * 9. CO₂ offset                 = generation × grid emission factor.
 *
 * All outputs are ESTIMATES for guidance only — see the disclaimer shown
 * with the calculator UI.
 */

export type SystemType = "residential" | "commercial" | "industrial";

export interface CalculatorAssumptions {
  /** Electricity price paid per kWh (site currency). */
  tariffPerKwh: number;
  /** Price received per exported kWh (net metering / feed-in). */
  exportRatePerKwh: number;
  /** Installed cost per kW by system type, before incentives. */
  costPerKw: Record<SystemType, number>;
  /** Extra cost when battery storage is added. */
  batteryCost: number;
  /** Percentage of gross cost covered by incentives/rebates (0–100). */
  incentivePercent: number;
  /** Real-world system efficiency vs. nameplate (0–1). */
  performanceRatio: number;
  /** Roof area needed per kW of panels, m². */
  roofAreaPerKw: number;
  /** Annual electricity price inflation, e.g. 0.03 = 3%. */
  tariffInflation: number;
  /** Annual panel output degradation, e.g. 0.005 = 0.5%. */
  degradation: number;
  /** Grid emission factor, kg CO₂ per kWh. */
  co2KgPerKwh: number;
  /** Projection horizon in years. */
  projectionYears: number;
}

export const calculatorAssumptions: CalculatorAssumptions = {
  tariffPerKwh: 0.3,
  exportRatePerKwh: 0.08,
  costPerKw: { residential: 2400, commercial: 1900, industrial: 1500 },
  batteryCost: 8500,
  incentivePercent: 30,
  performanceRatio: 0.8,
  roofAreaPerKw: 6,
  tariffInflation: 0.03,
  degradation: 0.005,
  co2KgPerKwh: 0.7,
  projectionYears: 25,
};

/** Preset locations → average peak sun hours per day. Extend freely. */
export const sunHourPresets = [
  { label: "Sunny (e.g. Arizona, Texas)", hours: 5.8 },
  { label: "Moderate (e.g. California, Spain)", hours: 5.0 },
  { label: "Mixed (e.g. Midwest US, France)", hours: 4.2 },
  { label: "Cloudy (e.g. Pacific NW, UK)", hours: 3.4 },
] as const;

export interface CalculatorInput {
  monthlyBill: number;
  roofAreaM2: number;
  peakSunHours: number;
  systemType: SystemType;
  includeBattery: boolean;
}

export interface CalculatorResult {
  recommendedKw: number;
  roofLimited: boolean;
  annualConsumptionKwh: number;
  annualGenerationKwh: number;
  costLow: number;
  costHigh: number;
  netCost: number;
  yearlySavings: number;
  paybackYears: number;
  savings25Years: number;
  co2OffsetTonnesPerYear: number;
  /** Cumulative net position (savings − net cost) per year, for charting. */
  projection: { year: number; cumulative: number; savings: number }[];
}

const roundToHalf = (n: number) => Math.max(1, Math.round(n * 2) / 2);

export function calculateSavings(
  input: CalculatorInput,
  assumptions: CalculatorAssumptions = calculatorAssumptions,
): CalculatorResult {
  const a = assumptions;
  const monthlyConsumption = input.monthlyBill / a.tariffPerKwh;
  const annualConsumption = monthlyConsumption * 12;

  const kwForFullOffset =
    annualConsumption / (input.peakSunHours * 365 * a.performanceRatio);
  const kwRoofMax = input.roofAreaM2 / a.roofAreaPerKw;
  const roofLimited = kwRoofMax < kwForFullOffset;
  const recommendedKw = roundToHalf(Math.min(kwForFullOffset, kwRoofMax));

  const annualGeneration =
    recommendedKw * input.peakSunHours * 365 * a.performanceRatio;

  const grossCost =
    recommendedKw * a.costPerKw[input.systemType] +
    (input.includeBattery ? a.batteryCost : 0);
  const netCost = grossCost * (1 - a.incentivePercent / 100);

  const selfConsumed = Math.min(annualGeneration, annualConsumption);
  const exported = Math.max(0, annualGeneration - annualConsumption);
  const yearlySavings =
    selfConsumed * a.tariffPerKwh + exported * a.exportRatePerKwh;

  const paybackYears = yearlySavings > 0 ? netCost / yearlySavings : Infinity;

  const projection: CalculatorResult["projection"] = [];
  let cumulative = -netCost;
  let totalSavings = 0;
  for (let year = 1; year <= a.projectionYears; year++) {
    const growth = Math.pow(1 + a.tariffInflation, year - 1);
    const degrade = Math.pow(1 - a.degradation, year - 1);
    const savings = yearlySavings * growth * degrade;
    totalSavings += savings;
    cumulative += savings;
    projection.push({
      year,
      cumulative: Math.round(cumulative),
      savings: Math.round(savings),
    });
  }

  return {
    recommendedKw,
    roofLimited,
    annualConsumptionKwh: Math.round(annualConsumption),
    annualGenerationKwh: Math.round(annualGeneration),
    costLow: Math.round(grossCost * 0.9),
    costHigh: Math.round(grossCost * 1.1),
    netCost: Math.round(netCost),
    yearlySavings: Math.round(yearlySavings),
    paybackYears: Math.round(paybackYears * 10) / 10,
    savings25Years: Math.round(totalSavings - netCost),
    co2OffsetTonnesPerYear:
      Math.round(((annualGeneration * a.co2KgPerKwh) / 1000) * 10) / 10,
    projection,
  };
}

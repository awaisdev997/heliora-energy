"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ArrowRight, Info, Leaf, PiggyBank, Timer, Zap } from "lucide-react";
import {
  calculateSavings,
  sunHourPresets,
  type SystemType,
} from "@/lib/calculator";
import { formatCurrency, siteConfig } from "@/config/siteConfig";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input, Select } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const systemTypes: { value: SystemType; label: string }[] = [
  { value: "residential", label: "Residential" },
  { value: "commercial", label: "Commercial" },
  { value: "industrial", label: "Industrial" },
];

export function SavingsCalculator() {
  const [monthlyBill, setMonthlyBill] = useState(220);
  const [roofArea, setRoofArea] = useState(60);
  const [sunHours, setSunHours] = useState<number>(sunHourPresets[1].hours);
  const [systemType, setSystemType] = useState<SystemType>("residential");
  const [includeBattery, setIncludeBattery] = useState(false);

  const result = useMemo(
    () =>
      calculateSavings({
        monthlyBill: Math.max(0, monthlyBill || 0),
        roofAreaM2: Math.max(0, roofArea || 0),
        peakSunHours: sunHours,
        systemType,
        includeBattery,
      }),
    [monthlyBill, roofArea, sunHours, systemType, includeBattery],
  );

  const stats = [
    {
      icon: Zap,
      label: "Recommended system",
      value: `${result.recommendedKw} kW`,
      note: result.roofLimited
        ? "Limited by your roof area"
        : `Generates ~${result.annualGenerationKwh.toLocaleString()} kWh/yr`,
    },
    {
      icon: PiggyBank,
      label: "Estimated yearly savings",
      value: formatCurrency(result.yearlySavings),
      note: `System cost ${formatCurrency(result.costLow)}–${formatCurrency(result.costHigh)} before incentives`,
    },
    {
      icon: Timer,
      label: "Payback period",
      value: Number.isFinite(result.paybackYears) ? `${result.paybackYears} years` : "—",
      note: `Net cost after incentives ~${formatCurrency(result.netCost)}`,
    },
    {
      icon: Leaf,
      label: "CO₂ offset",
      value: `${result.co2OffsetTonnesPerYear} t/yr`,
      note: `25-year net savings ~${formatCurrency(result.savings25Years)}`,
    },
  ];

  return (
    <div className="grid gap-8 lg:grid-cols-[420px_1fr]">
      <Card className="h-fit p-6 sm:p-8">
        <h2 className="font-heading text-2xl font-bold text-navy-900 dark:text-white">
          Your details
        </h2>
        <div className="mt-6 space-y-6">
          <div>
            <Label htmlFor="calc-bill">
              Average monthly electricity bill ({siteConfig.currencySymbol})
            </Label>
            <Input
              id="calc-bill"
              type="number"
              min={0}
              inputMode="decimal"
              value={monthlyBill}
              onChange={(e) => setMonthlyBill(Number(e.target.value))}
              className="mt-2"
            />
            <input
              type="range"
              min={30}
              max={2000}
              step={10}
              value={Math.min(2000, Math.max(30, monthlyBill || 30))}
              onChange={(e) => setMonthlyBill(Number(e.target.value))}
              aria-label="Monthly bill slider"
              className="mt-3 w-full accent-amber-500"
            />
          </div>

          <div>
            <Label htmlFor="calc-roof">Usable roof area (m²)</Label>
            <Input
              id="calc-roof"
              type="number"
              min={0}
              inputMode="decimal"
              value={roofArea}
              onChange={(e) => setRoofArea(Number(e.target.value))}
              className="mt-2"
            />
            <p className="mt-1.5 text-sm text-slate-600 dark:text-white/65">
              A typical home roof offers 30–80 m² of usable space.
            </p>
          </div>

          <div>
            <Label htmlFor="calc-location">Location / sunshine</Label>
            <Select
              id="calc-location"
              value={sunHours}
              onChange={(e) => setSunHours(Number(e.target.value))}
              className="mt-2"
            >
              {sunHourPresets.map((preset) => (
                <option key={preset.label} value={preset.hours}>
                  {preset.label} — {preset.hours} sun hrs/day
                </option>
              ))}
            </Select>
          </div>

          <fieldset>
            <legend className="text-sm font-medium text-navy-900 dark:text-white">
              System type
            </legend>
            <div className="mt-2 grid grid-cols-3 gap-2" role="radiogroup" aria-label="System type">
              {systemTypes.map((type) => (
                <button
                  key={type.value}
                  type="button"
                  role="radio"
                  aria-checked={systemType === type.value}
                  onClick={() => setSystemType(type.value)}
                  className={cn(
                    "rounded-xl border-2 px-2 py-2.5 text-sm font-semibold transition-colors",
                    systemType === type.value
                      ? "border-amber-500 bg-amber-500/12 text-navy-900 dark:text-amber-500"
                      : "border-navy-900/12 text-slate-600 hover:border-amber-500/60 dark:border-white/15 dark:text-white/75",
                  )}
                >
                  {type.label}
                </button>
              ))}
            </div>
          </fieldset>

          <label className="flex cursor-pointer items-center gap-3 text-sm font-medium text-navy-900 dark:text-white">
            <input
              type="checkbox"
              checked={includeBattery}
              onChange={(e) => setIncludeBattery(e.target.checked)}
              className="size-5 rounded accent-amber-500"
            />
            Add battery storage
          </label>
        </div>
      </Card>

      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2">
          {stats.map((stat) => (
            <Card key={stat.label} className="p-6">
              <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-teal-500/15 text-teal-500">
                <stat.icon className="size-6" aria-hidden />
              </span>
              <p className="mt-4 text-sm font-semibold uppercase tracking-wide text-slate-600 dark:text-white/65">
                {stat.label}
              </p>
              <p className="mt-1 font-heading text-3xl font-bold text-navy-900 dark:text-white">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-slate-600 dark:text-white/65">{stat.note}</p>
            </Card>
          ))}
        </div>

        <Card className="p-6 sm:p-8">
          <h3 className="font-heading text-xl font-bold text-navy-900 dark:text-white">
            25-year savings projection
          </h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-white/65">
            Cumulative net position after system cost — where the line crosses
            zero is your payback point.
          </p>
          <div className="mt-6 h-72" role="img" aria-label={`Chart of cumulative savings over 25 years, reaching ${formatCurrency(result.savings25Years)} net`}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={result.projection} margin={{ top: 8, right: 12, bottom: 0, left: 4 }}>
                <defs>
                  <linearGradient id="savings-fill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FFB020" stopOpacity={0.85} />
                    <stop offset="100%" stopColor="#FF7A1A" stopOpacity={0.15} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="currentColor" opacity={0.12} />
                <XAxis
                  dataKey="year"
                  tickFormatter={(y: number) => `Yr ${y}`}
                  tick={{ fontSize: 12 }}
                  stroke="currentColor"
                  opacity={0.6}
                />
                <YAxis
                  tickFormatter={(v: number) =>
                    `${siteConfig.currencySymbol}${Math.round(v / 1000)}k`
                  }
                  tick={{ fontSize: 12 }}
                  stroke="currentColor"
                  opacity={0.6}
                  width={64}
                />
                <Tooltip
                  formatter={(value) => [
                    formatCurrency(Number(value ?? 0)),
                    "Cumulative net",
                  ]}
                  labelFormatter={(year) => `Year ${year}`}
                />
                <ReferenceLine y={0} stroke="#14B8A6" strokeDasharray="4 4" />
                <Area
                  type="monotone"
                  dataKey="cumulative"
                  stroke="#FF7A1A"
                  strokeWidth={2.5}
                  fill="url(#savings-fill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <div className="flex flex-wrap items-center gap-4">
          <Button asChild size="lg">
            <Link href="/contact">
              Get my exact quote <ArrowRight aria-hidden />
            </Link>
          </Button>
          <p className="flex max-w-md items-start gap-2 text-sm text-slate-600 dark:text-white/65">
            <Info className="mt-0.5 size-4 shrink-0 text-amber-500" aria-hidden />
            Estimate only. Figures use configurable assumptions (tariff, export
            rate, install cost, incentives) and don&rsquo;t replace a site survey —
            your fixed quote will.
          </p>
        </div>
      </div>
    </div>
  );
}

"use client";
import { useState } from "react";
import { Check, Minus } from "lucide-react";
import { maintenancePlans, planComparison } from "@/content/plans";
import { formatCurrency } from "@/config/siteConfig";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PlanRequestForm } from "@/components/forms/PlanRequestForm";
import { cn } from "@/lib/utils";
import type { PlanRequestValues } from "@/lib/validators";

export function PlansSection() {
  const [billing, setBilling] = useState<"annual" | "one-off">("annual");
  const [selectedPlan, setSelectedPlan] = useState<PlanRequestValues["plan"]>("Plus");

  const choosePlan = (plan: PlanRequestValues["plan"]) => {
    setSelectedPlan(plan);
    document
      .getElementById("plan-request")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <div className="flex justify-center">
        <div
          className="inline-flex rounded-full border border-navy-900/12 bg-white p-1.5 dark:border-white/15 dark:bg-navy-900"
          role="group"
          aria-label="Billing period"
        >
          {(
            [
              { value: "annual", label: "Annual plan" },
              { value: "one-off", label: "One-off visit" },
            ] as const
          ).map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={billing === option.value}
              onClick={() => setBilling(option.value)}
              className={cn(
                "rounded-full px-5 py-2.5 text-sm font-semibold transition-colors",
                billing === option.value
                  ? "bg-signature-gradient text-navy-900 shadow"
                  : "text-slate-600 hover:text-navy-900 dark:text-white/70 dark:hover:text-white",
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {maintenancePlans.map((plan) => {
          const price = billing === "annual" ? plan.annualPrice / 12 : plan.oneOffPrice;
          return (
            <Card
              key={plan.name}
              className={cn(
                "relative flex flex-col p-8",
                plan.popular &&
                  "border-2 border-amber-500 shadow-[0_24px_60px_-24px_rgb(255_176_32/0.6)] lg:-my-4 lg:py-12",
              )}
            >
              {plan.popular && (
                <span className="bg-signature-gradient absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full px-4 py-1 text-xs font-bold uppercase tracking-wide text-navy-900">
                  Most popular
                </span>
              )}
              <h3 className="font-heading text-2xl font-bold text-navy-900 dark:text-white">
                {plan.name}
              </h3>
              <p className="mt-1.5 text-slate-600 dark:text-white/75">{plan.tagline}</p>
              <p className="mt-6">
                <span className="font-heading text-5xl font-extrabold text-navy-900 dark:text-white">
                  {formatCurrency(price)}
                </span>
                <span className="ml-1 font-medium text-slate-600 dark:text-white/70">
                  {billing === "annual" ? "/month" : "/visit"}
                </span>
              </p>
              <p className="mt-1 text-sm text-slate-600 dark:text-white/65">
                {billing === "annual"
                  ? `${formatCurrency(plan.annualPrice)} billed annually · cancel anytime`
                  : "Single visit, no commitment"}
              </p>
              <ul className="mt-7 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-2.5 text-slate-600 dark:text-white/80">
                    <Check className="mt-0.5 size-5 shrink-0 text-teal-500" aria-hidden />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button
                type="button"
                size="lg"
                variant={plan.popular ? "primary" : "outline"}
                className="mt-8 w-full"
                onClick={() => choosePlan(plan.name)}
              >
                Choose {plan.name}
              </Button>
            </Card>
          );
        })}
      </div>

      {/* Comparison table */}
      <div className="mt-16 overflow-x-auto rounded-3xl border border-navy-900/8 bg-white dark:border-white/10 dark:bg-navy-900">
        <table className="w-full min-w-[640px] text-left text-sm">
          <caption className="sr-only">Comparison of Basic, Plus and Premium maintenance plans</caption>
          <thead>
            <tr className="border-b border-navy-900/8 dark:border-white/10">
              <th scope="col" className="px-6 py-4 font-heading text-base font-bold text-navy-900 dark:text-white">
                Compare plans
              </th>
              {maintenancePlans.map((plan) => (
                <th key={plan.name} scope="col" className="px-6 py-4 text-center font-heading text-base font-bold text-navy-900 dark:text-white">
                  {plan.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {planComparison.map(([feature, ...values]) => (
              <tr key={feature} className="border-b border-navy-900/5 last:border-0 dark:border-white/5">
                <th scope="row" className="px-6 py-3.5 font-medium text-slate-600 dark:text-white/80">
                  {feature}
                </th>
                {values.map((value, i) => (
                  <td key={i} className="px-6 py-3.5 text-center text-navy-900 dark:text-white">
                    {value === true ? (
                      <>
                        <Check className="mx-auto size-5 text-teal-500" aria-hidden />
                        <span className="sr-only">Included</span>
                      </>
                    ) : value === false ? (
                      <>
                        <Minus className="mx-auto size-5 text-navy-900/25 dark:text-white/30" aria-hidden />
                        <span className="sr-only">Not included</span>
                      </>
                    ) : (
                      value
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Request form */}
      <div id="plan-request" className="mx-auto mt-16 max-w-3xl scroll-mt-28">
        <Card className="p-7 sm:p-10">
          <h2 className="font-heading text-2xl font-bold text-navy-900 dark:text-white">
            Request your plan
          </h2>
          <p className="mt-2 text-slate-600 dark:text-white/75">
            Tell us about your system and we&rsquo;ll confirm details and your first
            visit within one business day. No payment taken now.
          </p>
          <div className="mt-7">
            <PlanRequestForm
              key={`${selectedPlan}-${billing}`}
              defaultPlan={selectedPlan}
              defaultBilling={billing}
            />
          </div>
        </Card>
      </div>
    </>
  );
}

"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2 } from "lucide-react";
import { planRequestSchema, type PlanRequestInput, type PlanRequestValues } from "@/lib/validators";
import { Button } from "@/components/ui/button";
import { Input, Select, Textarea } from "@/components/ui/input";
import { FieldError, Label } from "@/components/ui/label";

export function PlanRequestForm({
  defaultPlan = "Plus",
  defaultBilling = "annual",
}: {
  defaultPlan?: PlanRequestValues["plan"];
  defaultBilling?: PlanRequestValues["billing"];
}) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PlanRequestInput, unknown, PlanRequestValues>({
    resolver: zodResolver(planRequestSchema),
    defaultValues: { plan: defaultPlan, billing: defaultBilling, message: "", companyWebsite: "" },
  });

  const onSubmit = async (values: PlanRequestValues) => {
    setStatus("submitting");
    setErrorMessage("");
    try {
      const response = await fetch("/api/maintenance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) throw new Error(data.error ?? "Something went wrong. Please try again.");
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-3xl bg-teal-500/10 p-8 text-center" role="status">
        <CheckCircle2 className="mx-auto size-14 text-teal-500" aria-hidden />
        <h3 className="mt-4 font-heading text-2xl font-bold text-navy-900 dark:text-white">
          Plan request received!
        </h3>
        <p className="mx-auto mt-2 max-w-md text-slate-600 dark:text-white/75">
          We&rsquo;ll confirm your plan details and first visit within one business
          day. A confirmation email is on its way.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="absolute -left-[9999px] top-auto" aria-hidden="true">
        <label>
          Company website
          <input type="text" tabIndex={-1} autoComplete="off" {...register("companyWebsite")} />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="plan-choice">Plan</Label>
          <Select id="plan-choice" {...register("plan")}>
            {["Basic", "Plus", "Premium", "One-off visit", "Not sure"].map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </Select>
          <FieldError message={errors.plan?.message} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="plan-billing">Billing</Label>
          <Select id="plan-billing" {...register("billing")}>
            <option value="annual">Annual plan (monthly billing)</option>
            <option value="one-off">One-off visit</option>
          </Select>
          <FieldError message={errors.billing?.message} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="plan-name">Full name</Label>
          <Input id="plan-name" autoComplete="name" {...register("name")} />
          <FieldError message={errors.name?.message} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="plan-email">Email</Label>
          <Input id="plan-email" type="email" autoComplete="email" {...register("email")} />
          <FieldError message={errors.email?.message} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="plan-phone">Phone</Label>
          <Input id="plan-phone" type="tel" autoComplete="tel" {...register("phone")} />
          <FieldError message={errors.phone?.message} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="plan-size">System size (kW, if known)</Label>
          <Input id="plan-size" type="number" min={0} step="0.1" inputMode="decimal" {...register("systemSizeKw")} />
          <FieldError message={errors.systemSizeKw?.message} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="plan-installed-by">Who installed your system?</Label>
          <Select id="plan-installed-by" defaultValue="" {...register("installedBy")}>
            <option value="" disabled>Choose…</option>
            {["Heliora Energy", "Another installer", "Not sure"].map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="plan-date">Preferred first visit date (optional)</Label>
          <Input id="plan-date" type="date" {...register("preferredDate")} />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="plan-message">Anything we should know? (optional)</Label>
        <Textarea id="plan-message" rows={3} {...register("message")} />
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-3 text-sm text-slate-600 dark:text-white/75">
          <input type="checkbox" className="mt-0.5 size-5 shrink-0 accent-amber-500" {...register("consent")} />
          I agree to Heliora Energy contacting me about this plan request.
        </label>
        <FieldError message={errors.consent?.message} />
      </div>

      {status === "error" && (
        <p role="alert" className="rounded-xl bg-danger/10 px-4 py-3 text-sm font-medium text-danger">
          {errorMessage}
        </p>
      )}

      <Button type="submit" size="lg" disabled={status === "submitting"} className="w-full sm:w-auto">
        {status === "submitting" ? (
          <>
            <Loader2 className="animate-spin" aria-hidden /> Sending…
          </>
        ) : (
          "Request this plan"
        )}
      </Button>
    </form>
  );
}

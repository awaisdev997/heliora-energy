"use client";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2, Upload } from "lucide-react";
import { quoteSchema, serviceTypes, type QuoteFormInput, type QuoteFormValues } from "@/lib/validators";
import { Button } from "@/components/ui/button";
import { Input, Select, Textarea } from "@/components/ui/input";
import { FieldError, Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const steps = ["Service", "Property", "Your details"] as const;
const stepFields: (keyof QuoteFormValues)[][] = [
  ["serviceType"],
  ["propertyType", "roofType", "monthlyBill", "timeline"],
  ["name", "email", "phone", "postcode", "consent"],
];

export function QuoteForm({ defaultService }: { defaultService?: string }) {
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [billFile, setBillFile] = useState<File | null>(null);

  const {
    register,
    handleSubmit,
    trigger,
    control,
    setValue,
    formState: { errors },
  } = useForm<QuoteFormInput, unknown, QuoteFormValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      serviceType: (serviceTypes as readonly string[]).includes(defaultService ?? "")
        ? (defaultService as QuoteFormValues["serviceType"])
        : undefined,
      message: "",
      companyWebsite: "",
    },
  });

  const selectedService = useWatch({ control, name: "serviceType" });

  const next = async () => {
    const valid = await trigger(stepFields[step]);
    if (valid) setStep((s) => Math.min(s + 1, steps.length - 1));
  };

  const onSubmit = async (values: QuoteFormValues) => {
    setStatus("submitting");
    setErrorMessage("");
    try {
      const formData = new FormData();
      Object.entries(values).forEach(([key, value]) => {
        if (value !== undefined) formData.append(key, String(value));
      });
      if (billFile) formData.append("bill", billFile);
      const response = await fetch("/api/quote", { method: "POST", body: formData });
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
          Request received — thank you!
        </h3>
        <p className="mx-auto mt-2 max-w-md text-slate-600 dark:text-white/75">
          A solar specialist will review your details and get back to you within
          one business day with next steps and your free survey options. A
          confirmation email is on its way.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      {/* Honeypot — hidden from humans, tempting to bots */}
      <div className="absolute -left-[9999px] top-auto" aria-hidden="true">
        <label>
          Company website
          <input type="text" tabIndex={-1} autoComplete="off" {...register("companyWebsite")} />
        </label>
      </div>

      {/* Progress */}
      <ol className="mb-8 flex items-center gap-2" aria-label="Quote form progress">
        {steps.map((label, i) => (
          <li key={label} className="flex flex-1 items-center gap-2">
            <span
              aria-current={i === step ? "step" : undefined}
              className={cn(
                "flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-bold",
                i < step
                  ? "bg-teal-500 text-navy-900"
                  : i === step
                    ? "bg-signature-gradient text-navy-900"
                    : "bg-navy-900/8 text-slate-600 dark:bg-white/10 dark:text-white/70",
              )}
            >
              {i + 1}
            </span>
            <span
              className={cn(
                "hidden text-sm font-semibold sm:block",
                i === step ? "text-navy-900 dark:text-white" : "text-slate-600 dark:text-white/60",
              )}
            >
              {label}
            </span>
            {i < steps.length - 1 && (
              <span aria-hidden className="h-0.5 flex-1 rounded bg-navy-900/10 dark:bg-white/15" />
            )}
          </li>
        ))}
      </ol>

      {step === 0 && (
        <fieldset>
          <legend className="font-heading text-xl font-bold text-navy-900 dark:text-white">
            What can we help with?
          </legend>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {serviceTypes.map((service) => (
              <button
                key={service}
                type="button"
                role="radio"
                aria-checked={selectedService === service}
                onClick={() =>
                  setValue("serviceType", service, { shouldValidate: true })
                }
                className={cn(
                  "rounded-2xl border-2 p-4 text-left font-medium transition-colors",
                  selectedService === service
                    ? "border-amber-500 bg-amber-500/12 text-navy-900 dark:text-amber-500"
                    : "border-navy-900/12 text-slate-600 hover:border-amber-500/60 dark:border-white/15 dark:text-white/80",
                )}
              >
                {service}
              </button>
            ))}
          </div>
          <div className="mt-3">
            <FieldError message={errors.serviceType?.message} />
          </div>
        </fieldset>
      )}

      {step === 1 && (
        <div className="space-y-5">
          <h3 className="font-heading text-xl font-bold text-navy-900 dark:text-white">
            Tell us about your property
          </h3>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="quote-property">Property type</Label>
              <Select id="quote-property" defaultValue="" {...register("propertyType")}>
                <option value="" disabled>Choose…</option>
                {["House", "Apartment / Condo", "Commercial building", "Industrial site", "Farm / Land"].map((o) => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </Select>
              <FieldError message={errors.propertyType?.message} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="quote-roof">Roof type</Label>
              <Select id="quote-roof" defaultValue="" {...register("roofType")}>
                <option value="" disabled>Choose…</option>
                {["Tile", "Shingle", "Metal", "Flat roof", "Ground mount", "Not sure"].map((o) => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </Select>
              <FieldError message={errors.roofType?.message} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="quote-bill">Average monthly electricity bill ($)</Label>
              <Input id="quote-bill" type="number" min={0} inputMode="decimal" placeholder="e.g. 220" {...register("monthlyBill")} />
              <FieldError message={errors.monthlyBill?.message} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="quote-timeline">When would you like to proceed?</Label>
              <Select id="quote-timeline" defaultValue="" {...register("timeline")}>
                <option value="" disabled>Choose…</option>
                {["As soon as possible", "Within 1–3 months", "Within 3–6 months", "Just researching"].map((o) => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </Select>
              <FieldError message={errors.timeline?.message} />
            </div>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-5">
          <h3 className="font-heading text-xl font-bold text-navy-900 dark:text-white">
            Where should we send your quote?
          </h3>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="quote-name">Full name</Label>
              <Input id="quote-name" autoComplete="name" {...register("name")} />
              <FieldError message={errors.name?.message} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="quote-email">Email</Label>
              <Input id="quote-email" type="email" autoComplete="email" {...register("email")} />
              <FieldError message={errors.email?.message} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="quote-phone">Phone</Label>
              <Input id="quote-phone" type="tel" autoComplete="tel" {...register("phone")} />
              <FieldError message={errors.phone?.message} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="quote-postcode">Postcode / ZIP</Label>
              <Input id="quote-postcode" autoComplete="postal-code" {...register("postcode")} />
              <FieldError message={errors.postcode?.message} />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="quote-message">Anything else we should know? (optional)</Label>
            <Textarea id="quote-message" rows={3} {...register("message")} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="quote-bill-file">Upload a recent electricity bill (optional)</Label>
            <label
              htmlFor="quote-bill-file"
              className="flex cursor-pointer items-center gap-3 rounded-xl border-2 border-dashed border-navy-900/20 px-4 py-3 text-sm text-slate-600 transition-colors hover:border-amber-500 dark:border-white/25 dark:text-white/75"
            >
              <Upload className="size-5 text-amber-500" aria-hidden />
              {billFile ? billFile.name : "PDF or image, max 10 MB — helps us size your system accurately"}
            </label>
            <input
              id="quote-bill-file"
              type="file"
              accept=".pdf,image/*"
              className="sr-only"
              onChange={(e) => setBillFile(e.target.files?.[0] ?? null)}
            />
          </div>
          <div>
            <label className="flex cursor-pointer items-start gap-3 text-sm text-slate-600 dark:text-white/75">
              <input type="checkbox" className="mt-0.5 size-5 shrink-0 accent-amber-500" {...register("consent")} />
              I agree to Heliora Energy contacting me about my enquiry. No spam, no obligation.
            </label>
            <FieldError message={errors.consent?.message} />
          </div>
        </div>
      )}

      {status === "error" && (
        <p role="alert" className="mt-5 rounded-xl bg-danger/10 px-4 py-3 text-sm font-medium text-danger">
          {errorMessage}
        </p>
      )}

      <div className="mt-8 flex items-center justify-between gap-4">
        {step > 0 ? (
          <Button type="button" variant="outline" onClick={() => setStep((s) => s - 1)}>
            <ArrowLeft aria-hidden /> Back
          </Button>
        ) : (
          <span />
        )}
        {step < steps.length - 1 ? (
          <Button type="button" size="lg" onClick={next}>
            Continue <ArrowRight aria-hidden />
          </Button>
        ) : (
          <Button type="submit" size="lg" disabled={status === "submitting"}>
            {status === "submitting" ? (
              <>
                <Loader2 className="animate-spin" aria-hidden /> Sending…
              </>
            ) : (
              "Request my free quote"
            )}
          </Button>
        )}
      </div>
    </form>
  );
}

import * as React from "react";
import { cn } from "@/lib/utils";

export const inputClassName =
  "flex h-11 w-full rounded-xl border border-navy-900/15 bg-white px-3.5 py-2 text-sm text-navy-900 placeholder:text-slate-600/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 disabled:cursor-not-allowed disabled:opacity-50 dark:border-white/20 dark:bg-navy-900 dark:text-white dark:placeholder:text-white/50";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input ref={ref} className={cn(inputClassName, className)} {...props} />
  ),
);
Input.displayName = "Input";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea ref={ref} className={cn(inputClassName, "h-auto min-h-24", className)} {...props} />
));
Textarea.displayName = "Textarea";

export const Select = React.forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement>
>(({ className, children, ...props }, ref) => (
  <select ref={ref} className={cn(inputClassName, "appearance-none pr-10", className)} {...props}>
    {children}
  </select>
));
Select.displayName = "Select";

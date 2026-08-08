"use client";

import { useState } from "react";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { validateField, validateLead } from "@/lib/validation";

const INITIAL_VALUES = {
  name: "",
  email: "",
  phone: "",
  company: "",
  teamSize: "",
  message: "",
};

const TEAM_SIZES = ["1–15", "16–50", "51–200", "200+"];

// "idle" | "submitting" | "success" | "error"
export default function LeadForm() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState("idle");
  const [serverMessage, setServerMessage] = useState("");

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setValues((v) => ({ ...v, [field]: value }));
    if (touched[field]) {
      setErrors((err) => ({ ...err, [field]: validateField(field, value) }));
    }
  };

  const handleBlur = (field) => () => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors((err) => ({
      ...err,
      [field]: validateField(field, values[field]),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { valid, errors: allErrors } = validateLead(values);
    setErrors(allErrors);
    setTouched({
      name: true,
      email: true,
      phone: true,
      company: true,
      message: true,
    });

    if (!valid) return;

    setStatus("submitting");
    setServerMessage("");

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = await res.json().catch(() => null);

      if (!res.ok || !data?.success) {
        throw new Error(data?.message || "Something went wrong. Please try again.");
      }

      setStatus("success");
      setServerMessage(data.message || "Lead submitted successfully.");
      setValues(INITIAL_VALUES);
      setTouched({});
    } catch (err) {
      setStatus("error");
      setServerMessage(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    }
  };

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-xl border border-success/25 bg-success-bg p-8 text-center"
      >
        <CheckCircle2 size={40} className="mx-auto text-success" />
        <h3 className="mt-4 font-display text-xl text-ink">
          Thanks — we’ve got it.
        </h3>
        <p className="mt-2 text-sm text-slate">{serverMessage}</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-semibold text-navy-700 hover:text-navy-500 underline underline-offset-4"
        >
          Submit another request
        </button>
      </div>
    );
  }

  const fieldClass = (field) =>
    `w-full rounded-lg border bg-white px-4 py-3 text-sm text-ink placeholder:text-slate-400 outline-none transition-colors focus:border-navy-600 ${
      touched[field] && errors[field]
        ? "border-error/60 focus:border-error"
        : "border-line"
    }`;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-ink mb-1.5">
            Full name
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={handleChange("name")}
            onBlur={handleBlur("name")}
            className={fieldClass("name")}
            placeholder="Jordan Lee"
            aria-invalid={Boolean(touched.name && errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {touched.name && errors.name && (
            <p id="name-error" className="mt-1.5 text-xs text-error">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-ink mb-1.5">
            Work email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={handleChange("email")}
            onBlur={handleBlur("email")}
            className={fieldClass("email")}
            placeholder="jordan@company.com"
            aria-invalid={Boolean(touched.email && errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {touched.email && errors.email && (
            <p id="email-error" className="mt-1.5 text-xs text-error">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-ink mb-1.5">
            Phone
          </label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={handleChange("phone")}
            onBlur={handleBlur("phone")}
            className={fieldClass("phone")}
            placeholder="+91 98765 43210"
            aria-invalid={Boolean(touched.phone && errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
          />
          {touched.phone && errors.phone && (
            <p id="phone-error" className="mt-1.5 text-xs text-error">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="company" className="block text-sm font-medium text-ink mb-1.5">
            Company
          </label>
          <input
            id="company"
            type="text"
            autoComplete="organization"
            value={values.company}
            onChange={handleChange("company")}
            onBlur={handleBlur("company")}
            className={fieldClass("company")}
            placeholder="Acme Corp"
            aria-invalid={Boolean(touched.company && errors.company)}
            aria-describedby={errors.company ? "company-error" : undefined}
          />
          {touched.company && errors.company && (
            <p id="company-error" className="mt-1.5 text-xs text-error">
              {errors.company}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="teamSize" className="block text-sm font-medium text-ink mb-1.5">
          Team size <span className="text-slate-400 font-normal">(optional)</span>
        </label>
        <select
          id="teamSize"
          value={values.teamSize}
          onChange={handleChange("teamSize")}
          className={fieldClass("teamSize")}
        >
          <option value="">Select a range</option>
          {TEAM_SIZES.map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-ink mb-1.5">
          What are you looking to solve?{" "}
          <span className="text-slate-400 font-normal">(optional)</span>
        </label>
        <textarea
          id="message"
          rows={4}
          value={values.message}
          onChange={handleChange("message")}
          onBlur={handleBlur("message")}
          className={`${fieldClass("message")} resize-none`}
          placeholder="A short note on the skills gap or timeline you're working with."
        />
        {touched.message && errors.message && (
          <p className="mt-1.5 text-xs text-error">{errors.message}</p>
        )}
      </div>

      {status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg border border-error/25 bg-error-bg px-4 py-3 text-sm text-error"
        >
          <AlertCircle size={18} className="shrink-0 mt-0.5" />
          <span>{serverMessage}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 hover:bg-gold-400 disabled:opacity-60 disabled:cursor-not-allowed text-navy-950 font-semibold px-7 py-3.5 transition-colors"
      >
        {status === "submitting" && (
          <Loader2 size={18} className="animate-spin" />
        )}
        {status === "submitting" ? "Submitting…" : "Request a call back"}
      </button>

      <p className="text-xs text-slate-400">
        By submitting, you agree to be contacted by Accredian’s enterprise
        team about this request.
      </p>
    </form>
  );
}

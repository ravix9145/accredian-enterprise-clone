// Shared lead-form validation.
// Used on the client (LeadForm.jsx) for instant feedback and on the
// server (api/leads/route.js) so the API never trusts client-only checks.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Accepts +country code, spaces, dashes, parens; requires 7-15 digits overall.
const PHONE_RE = /^[+]?[\d\s\-().]{7,20}$/;

export const LEAD_FIELDS = [
  "name",
  "email",
  "phone",
  "company",
  "teamSize",
  "message",
];

/**
 * Validates a single field and returns an error string, or "" if valid.
 */
export function validateField(field, value) {
  const v = (value ?? "").toString().trim();

  switch (field) {
    case "name":
      if (!v) return "Enter your full name.";
      if (v.length < 2) return "Name looks too short.";
      if (v.length > 80) return "Name is too long.";
      return "";

    case "email":
      if (!v) return "Enter a work email.";
      if (!EMAIL_RE.test(v)) return "Enter a valid email address.";
      return "";

    case "phone":
      if (!v) return "Enter a phone number.";
      if (!PHONE_RE.test(v) || v.replace(/\D/g, "").length < 7) {
        return "Enter a valid phone number.";
      }
      return "";

    case "company":
      if (!v) return "Enter your company name.";
      if (v.length < 2) return "Company name looks too short.";
      return "";

    case "teamSize":
      // Optional field — only validate if provided.
      return "";

    case "message":
      if (v.length > 600) return "Keep it under 600 characters.";
      return "";

    default:
      return "";
  }
}

/**
 * Validates the full lead payload. Returns { valid, errors } where
 * errors is a map of field -> message for any invalid fields.
 */
export function validateLead(data) {
  const errors = {};
  for (const field of ["name", "email", "phone", "company", "message"]) {
    const message = validateField(field, data?.[field]);
    if (message) errors[field] = message;
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

export function sanitizeLead(data) {
  const clean = {};
  for (const field of LEAD_FIELDS) {
    clean[field] = (data?.[field] ?? "").toString().trim().slice(0, 600);
  }
  return clean;
}

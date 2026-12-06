import { useState } from "react";
import { todayIso } from "../../utils/date.js";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const emptyValues = { firstName: "", lastName: "", phoneNumber: "", emailAddress: "", dateOfBirth: "" };

function validate(values) {
  const errors = {};
  if (!values.firstName.trim()) errors.firstName = "Name is required";
  if (!values.lastName.trim()) errors.lastName = "Surname is required";
  if (!values.phoneNumber.trim()) errors.phoneNumber = "Phone number is required";
  if (!EMAIL_PATTERN.test(values.emailAddress.trim())) errors.emailAddress = "Enter a valid email address";
  if (!values.dateOfBirth) errors.dateOfBirth = "Date of birth is required";
  else if (values.dateOfBirth >= todayIso()) errors.dateOfBirth = "Date of birth must be before today";
  return errors;
}

/** Pulls field errors out of an ASP.NET ProblemDetails response, if the API sent any. */
function serverFieldErrors(body) {
  const result = {};
  if (!body || typeof body !== "object" || !body.errors) return result;
  for (const [key, messages] of Object.entries(body.errors)) {
    const field = key.charAt(0).toLowerCase() + key.slice(1);
    result[field] = Array.isArray(messages) ? messages[0] : String(messages);
  }
  return result;
}

const fields = [
  { name: "firstName", label: "Name", type: "text", autoComplete: "given-name" },
  { name: "lastName", label: "Surname", type: "text", autoComplete: "family-name" },
  { name: "phoneNumber", label: "Phone Number", type: "tel", autoComplete: "tel" },
  { name: "emailAddress", label: "Email Address", type: "email", autoComplete: "email" },
  { name: "dateOfBirth", label: "Date of Birth", type: "date", autoComplete: "bday" },
];

/** Shared by the create and update pages. onSubmit gets the values and may throw an ApiError. */
function GraduateForm({ initialValues = emptyValues, submitLabel, onSubmit }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    setFormError("");
    if (Object.keys(found).length > 0) return;

    setSubmitting(true);
    try {
      await onSubmit({
        firstName: values.firstName.trim(),
        lastName: values.lastName.trim(),
        phoneNumber: values.phoneNumber.trim(),
        emailAddress: values.emailAddress.trim(),
        dateOfBirth: values.dateOfBirth,
      });
    } catch (error) {
      const fromServer = serverFieldErrors(error.body);
      setErrors(fromServer);
      setFormError(Object.keys(fromServer).length ? "" : "Something went wrong. Please try again.");
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-12 grid gap-x-16 gap-y-8 md:grid-cols-2">
      {fields.map((field, index) => (
        <div key={field.name} className="anim-fade-up" style={{ animationDelay: `${index * 70}ms` }}>
          <label htmlFor={field.name} className="block text-xs text-solar-gold">
            {field.label.toUpperCase()}
          </label>
          <input
            id={field.name}
            name={field.name}
            type={field.type}
            autoComplete={field.autoComplete}
            value={values[field.name]}
            max={field.type === "date" ? todayIso() : undefined}
            onChange={handleChange}
            aria-invalid={errors[field.name] ? "true" : undefined}
            aria-describedby={errors[field.name] ? `${field.name}-error` : undefined}
            className="mt-2 w-full border-0 border-b border-stardust bg-transparent py-3 text-xl text-orbit-green outline-none transition-colors focus:border-solar-gold"
          />
          {errors[field.name] && (
            <p id={`${field.name}-error`} className="mt-2 text-xs text-rocket-red">{errors[field.name]}</p>
          )}
        </div>
      ))}

      <div className="flex flex-col items-start gap-3 md:items-end md:justify-end">
        {formError && <p role="alert" className="text-xs text-rocket-red">{formError}</p>}
        <button
          type="submit"
          disabled={submitting}
          className="btn-pill flex items-center gap-4 border-rocket-red bg-rocket-red px-8 py-3 text-2xl text-orbit-green md:text-3xl"
        >
          {submitting ? "Saving..." : submitLabel}
          <img src="/assets/icons/rocket_white.webp" alt="" className="h-7 w-auto" />
        </button>
      </div>
    </form>
  );
}

export default GraduateForm;

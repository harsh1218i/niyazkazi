"use client";

// TODO: Enquiries are NOT delivered anywhere yet. There is no backend and no
// confirmed contact address for KMR Associates in this project. Before relying
// on this form, configure a real destination: set ENQUIRY_ENDPOINT below to a
// form-handling endpoint (it receives a JSON POST of { name, email, service,
// message }), or replace the submit handler with a server action / mail service.
// Until then, submitting only validates the fields and shows a confirmation.
const ENQUIRY_ENDPOINT = null;

import { useId, useState } from "react";
import { content } from "@/library/content";
import { ArrowRightIcon, TickIcon } from "./Icons";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const emptyForm = { name: "", email: "", service: "", message: "" };

function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = "Please enter your name.";
  if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = "Please enter a valid email address.";
  if (values.message.trim().length < 10)
    errors.message = "Please tell us a little about your enquiry (at least 10 characters).";
  return errors;
}

export default function Enquiry() {
  const uid = useId();
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | done | error

  const fieldId = (name) => `${uid}-${name}`;

  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((err) => ({ ...err, [name]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = e.currentTarget.querySelector(`[name="${Object.keys(found)[0]}"]`);
      first?.focus();
      return;
    }

    if (ENQUIRY_ENDPOINT) {
      setStatus("sending");
      try {
        const res = await fetch(ENQUIRY_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        });
        if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      } catch {
        setStatus("error");
        return;
      }
    }
    setStatus("done");
  };

  const reset = () => {
    setValues(emptyForm);
    setErrors({});
    setStatus("idle");
  };

  const serviceLabel = content.find((a) => a.id === values.service)?.label;

  return (
    <section id="contact" className="enquiry" aria-labelledby="enquiry-heading">
      <div className="container enquiry__inner reveal">
        <div className="enquiry__intro">
          <h2 id="enquiry-heading">For Business Enquiries</h2>
          <p>
            Tell us about your matter, whether it concerns arbitration, valuation, cost accounting
            and compliance, or financial consulting, and we will take it from there.
          </p>
        </div>

        <div className="enquiry__body" aria-live="polite">
          {status === "done" ? (
            <div className="enquiry__success">
              <TickIcon width="40" height="40" />
              <h3>{ENQUIRY_ENDPOINT ? `Thank you, ${values.name.trim().split(" ")[0]}.` : "Not sent yet"}</h3>
              {ENQUIRY_ENDPOINT ? (
                <p>
                  Your enquiry{serviceLabel ? ` about ${serviceLabel.toLowerCase()}` : ""} has been
                  sent. We will reply to <strong>{values.email.trim()}</strong>.
                </p>
              ) : (
                <p>
                  Your details look complete, but online enquiries are not connected yet, so nothing has
                  been sent. Please contact KMR Associates directly.
                </p>
              )}
              <button type="button" className="btn btn--light" onClick={reset}>
                Send another enquiry
              </button>
            </div>
          ) : (
            <form className="form" noValidate onSubmit={onSubmit}>
              <div className="form__row">
                <div className="form__field">
                  <label htmlFor={fieldId("name")}>Name</label>
                  <input
                    id={fieldId("name")}
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={onChange}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? fieldId("name-error") : undefined}
                    placeholder="Your full name"
                  />
                  {errors.name && <p className="form__error" id={fieldId("name-error")}>{errors.name}</p>}
                </div>
                <div className="form__field">
                  <label htmlFor={fieldId("email")}>Business email</label>
                  <input
                    id={fieldId("email")}
                    name="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    value={values.email}
                    onChange={onChange}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? fieldId("email-error") : undefined}
                    placeholder="you@company.com"
                  />
                  {errors.email && <p className="form__error" id={fieldId("email-error")}>{errors.email}</p>}
                </div>
              </div>

              <div className="form__field">
                <label htmlFor={fieldId("service")}>Service of interest (optional)</label>
                <select id={fieldId("service")} name="service" value={values.service} onChange={onChange}>
                  <option value="">Select a practice area</option>
                  {content.map((area) => (
                    <option key={area.id} value={area.id}>
                      {area.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form__field">
                <label htmlFor={fieldId("message")}>Your enquiry</label>
                <textarea
                  id={fieldId("message")}
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={onChange}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? fieldId("message-error") : undefined}
                  placeholder="Briefly describe your requirement"
                />
                {errors.message && (
                  <p className="form__error" id={fieldId("message-error")}>{errors.message}</p>
                )}
              </div>

              {status === "error" && (
                <p className="form__error form__error--block" role="alert">
                  Sorry, your enquiry could not be sent. Please try again shortly.
                </p>
              )}

              <button type="submit" className="btn btn--light form__submit" disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : "Submit Enquiry"}
                <ArrowRightIcon />
              </button>
              {!ENQUIRY_ENDPOINT && (
                <p className="form__note">Online enquiries are not connected yet; submitting does not send a message.</p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

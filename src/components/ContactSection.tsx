// src/components/ContactSection.tsx
import React, { useRef, useState } from "react";
import { Mail } from "lucide-react";

/* Small card used for Email */
const ContactCard = ({
  icon,
  title,
  value,
  href,
  tint,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
  href?: string;
  tint: string;
}) => {
  return (
    <div className="flex items-start gap-4 rounded-2xl bg-white shadow-md border border-gray-200 p-5 hover:shadow-lg transition-all duration-300">
      <div
        className={`grid h-10 w-10 place-items-center rounded-2xl ${tint} text-white`}
      >
        {icon}
      </div>

      <div className="flex-1">
        <div className="text-base font-semibold text-gray-900">{title}</div>

        {href ? (
          <a
            href={href}
            className="block text-gray-600 hover:text-gray-900 mt-0.5"
          >
            {value}
          </a>
        ) : (
          <div className="text-gray-600 mt-0.5">{value}</div>
        )}
      </div>
    </div>
  );
};

/* Single-file ContactSection with embedded form that posts to FormSubmit.co
   and shows "Email sent successfully" inside the same section using a hidden iframe.
*/
const ContactSection: React.FC = () => {
  const recipientEmail = "info@moltechglobal.com";
  const formRef = useRef<HTMLFormElement | null>(null);
  const [statusMessage, setStatusMessage] = useState<string>("");
  const [submitting, setSubmitting] = useState<boolean>(false);

  /**
   * Technique:
   * - Form posts to https://formsubmit.co/<recipient>
   * - Form target is an invisible iframe so browser does not navigate away
   * - We set `submitting = true` on submit; when the iframe fires `onLoad`
   *   and `submitting` is true, treat that as a successful submit and show message.
   *
   * Note: this is a widely used pattern for simple form providers that return a
   * small HTML response. If you need server-side verified delivery or want to
   * handle errors, implement a backend and use fetch/email API.
   */
  const handleSubmit = (e: React.FormEvent) => {
    setStatusMessage("");
    setSubmitting(true);
    // allow normal form submission to the iframe
  };

  const handleIframeLoad = () => {
    // iframe always fires on initial mount, so only react when we were submitting
    if (!submitting) return;

    // Give FormSubmit a moment to finalize (not strictly necessary).
    // Mark success, clear form, stop submitting.
    setStatusMessage("Email sent successfully.");
    setSubmitting(false);

    // reset form fields
    if (formRef.current) {
      formRef.current.reset();
    }

    // Optionally hide the status after some time
    setTimeout(() => setStatusMessage(""), 7000);
  };

  return (
    <section className="relative bg-white" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          {/* LEFT SIDE */}
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F1B3D]">
              Contact
            </h2>
            <p className="text-slate-600 mt-2">
              Reach us through your preferred channel. We usually respond within
              a business day.
            </p>

            <div className="mt-6 space-y-5">
              {/* Email ONLY */}
              <ContactCard
                icon={<Mail className="h-5 w-5" />}
                title="Email"
                value={recipientEmail}
                href={`mailto:${recipientEmail}`}
                tint="bg-gradient-to-br from-sky-400 to-sky-600"
              />
            </div>

            {/* Inline status message (left column) */}
            {statusMessage && (
              <div className="mt-6 rounded-lg bg-green-50 border border-green-100 p-3 text-green-800 text-sm">
                {statusMessage}
              </div>
            )}
          </div>

          {/* RIGHT SIDE — FORM */}
          <div className="relative">
            <div className="rounded-[24px] bg-white p-1 shadow-[0_12px_40px_rgba(0,0,0,0.08)] border border-gray-200">
              <div className="rounded-[20px] bg-white shadow-lg p-6 md:p-10 contact-form">
                {/* Hidden iframe target */}
                <iframe
                  name="hidden_iframe_contact"
                  title="hidden_iframe_contact"
                  style={{ display: "none" }}
                  onLoad={handleIframeLoad}
                />

                {/* Form posts directly to FormSubmit.co recipient */}
                <form
                  ref={formRef}
                  action={`https://formsubmit.co/${encodeURIComponent(
                    recipientEmail
                  )}`}
                  method="POST"
                  target="hidden_iframe_contact"
                  onSubmit={handleSubmit}
                  className="grid gap-4"
                >
                  {/* Recommended hidden inputs for FormSubmit */}
                  <input
                    type="hidden"
                    name="_subject"
                    value="New Contact Request From Website"
                  />
                  {/* Prevent redirect (we use hidden iframe). Still set _next if you want a redirect fallback */}
                  <input type="hidden" name="_captcha" value="false" />
                  {/* Honeypot */}
                  <input
                    type="text"
                    name="_honey"
                    style={{ display: "none" }}
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Full name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      className="mt-1 block w-full rounded-lg border-gray-200 shadow-sm p-3"
                      placeholder="Your full name"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className="mt-1 block w-full rounded-lg border-gray-200 shadow-sm p-3"
                      placeholder="you@example.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Phone (optional)
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      className="mt-1 block w-full rounded-lg border-gray-200 shadow-sm p-3"
                      placeholder="+91 98765 43210"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      className="mt-1 block w-full rounded-lg border-gray-200 shadow-sm p-3"
                      placeholder="Write your message..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-submit inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-medium text-white"
                    aria-disabled={submitting}
                  >
                    {submitting ? "Sending..." : "Send message"}
                  </button>

                  {/* Inline status message (under form) */}
                  {statusMessage && (
                    <p className="text-sm text-green-700 mt-2">{statusMessage}</p>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Submit Button Style */}
      <style>{`
        .contact-form { overflow: visible; }
        .contact-form button[type="submit"],
        .contact-form button[data-submit],
        .contact-form .btn-submit {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: .5rem;
          width: 100%;
          margin-top: 1rem;
          padding: 0.875rem 1rem;
          border-radius: 0.75rem;
          border: none;
          color: #fff !important;
          background-image: linear-gradient(90deg, #2563eb, #06b6d4);
          box-shadow: 0 12px 30px rgba(37, 99, 235, 0.25);
          transition: transform .15s ease, box-shadow .2s ease, filter .2s ease;
        }
        .contact-form button[type="submit"]:hover {
          filter: brightness(1.05);
          box-shadow: 0 16px 38px rgba(37, 99, 235, 0.34);
          transform: translateY(-1px);
        }
        .contact-form button[type="submit"]:active {
          transform: translateY(0);
          box-shadow: 0 10px 24px rgba(37, 99, 235, 0.25);
        }
      `}</style>
    </section>
  );
};

export default ContactSection;

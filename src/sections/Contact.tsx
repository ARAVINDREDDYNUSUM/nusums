import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../components/useInView';
import { ArrowRight, CheckCircle2, ShieldCheck, Clock, PhoneCall } from 'lucide-react';
import './Contact.css';

interface FormData {
  name: string;
  email: string;
  company: string;
  callVolume: string;
  useCase: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  company?: string;
  message?: string;
}

const Contact: React.FC = () => {
  const { ref, inView } = useInView({ threshold: 0.08 });
  const [form, setForm] = useState<FormData>({
    name: '',
    email: '',
    company: '',
    callVolume: '500 - 2,500 calls/month',
    useCase: 'Speed-to-Lead Follow-Up',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const validate = (): FormErrors => {
    const e: FormErrors = {};
    if (!form.name.trim()) e.name = 'Please enter your name.';
    if (!form.email.trim()) {
      e.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = 'Please enter a valid email address.';
    }
    if (!form.company.trim()) e.company = 'Please enter your company name.';
    if (!form.message.trim()) e.message = 'Please describe your calling workflow or goals.';
    return e;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((er) => ({ ...er, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setSubmitting(true);
    // Simulate async network submission
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <section className="contact section" id="contact" ref={ref as React.RefObject<HTMLElement>}>
      <div className="container">
        <div className="contact__inner">
          {/* Left Column: Direct Consultation Guidance */}
          <div className="contact__left">
            <motion.span
              className="eyebrow contact__eyebrow"
              initial={{ opacity: 0, x: -16 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5 }}
            >
              Early Access &amp; Pilot Onboarding
            </motion.span>
            <motion.h2
              className="contact__heading"
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.1 }}
            >
              Ready to Automate Your<br />Telecalling Workflows?
            </motion.h2>
            <motion.p
              className="contact__subtext"
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
            >
              Tell us about your call volume, current qualification process, and CRM setup.
              We will evaluate feasibility and design a customized voice pilot tailored to your business goals.
            </motion.p>

            <motion.div
              className="contact__trust-points"
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
            >
              {[
                { icon: <PhoneCall size={16} />, text: 'Dedicated voice pilot design & call script review' },
                { icon: <Clock size={16} />, text: 'Zero obligation discovery consultation' },
                { icon: <ShieldCheck size={16} />, text: 'Verified caller ID & strict script boundaries' },
                { icon: <CheckCircle2 size={16} />, text: 'Controlled test batch before live production' },
              ].map((point) => (
                <div key={point.text} className="contact__trust-item">
                  <div className="contact__trust-icon" aria-hidden="true">{point.icon}</div>
                  <span>{point.text}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Accessible High-Contrast Form Card */}
          <motion.div
            className="contact__form-card"
            initial={{ opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            {submitted ? (
              <div className="contact__success" role="alert" aria-live="polite">
                <div className="contact__success-icon" aria-hidden="true">
                  <CheckCircle2 size={44} />
                </div>
                <h3 className="contact__success-title">Pilot Request Received</h3>
                <p className="contact__success-text">
                  Thank you for reaching out. An engineer will review your call volume and follow-up requirements promptly.
                </p>
                <div className="contact__success-note">
                  (Note: This is a demonstration form for preview; connect your live CRM/backend API in production).
                </div>
              </div>
            ) : (
              <form
                className="contact__form"
                onSubmit={handleSubmit}
                noValidate
                aria-label="Telecalling pilot inquiry form"
              >
                <div className="contact__form-head">
                  <h3 className="contact__form-title">Request an AI Telecalling Pilot</h3>
                  <span className="contact__demo-tag">Pilot Inquiry Form</span>
                </div>

                <div className="contact__fields-grid">
                  <div className="form-field">
                    <label htmlFor="name" className="form-label">
                      Full Name <span aria-hidden="true" className="form-req">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      className={`form-input ${errors.name ? 'form-input--error' : ''}`}
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Jane Smith"
                      autoComplete="name"
                      aria-required="true"
                      aria-describedby={errors.name ? 'name-error' : undefined}
                    />
                    {errors.name && <span id="name-error" className="form-error" role="alert">{errors.name}</span>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="email" className="form-label">
                      Business Email <span aria-hidden="true" className="form-req">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className={`form-input ${errors.email ? 'form-input--error' : ''}`}
                      value={form.email}
                      onChange={handleChange}
                      placeholder="jane@company.com"
                      autoComplete="email"
                      aria-required="true"
                      aria-describedby={errors.email ? 'email-error' : undefined}
                    />
                    {errors.email && <span id="email-error" className="form-error" role="alert">{errors.email}</span>}
                  </div>
                </div>

                <div className="contact__fields-grid">
                  <div className="form-field">
                    <label htmlFor="company" className="form-label">
                      Company Name <span aria-hidden="true" className="form-req">*</span>
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      className={`form-input ${errors.company ? 'form-input--error' : ''}`}
                      value={form.company}
                      onChange={handleChange}
                      placeholder="Acme Enterprises"
                      autoComplete="organization"
                      aria-required="true"
                      aria-describedby={errors.company ? 'company-error' : undefined}
                    />
                    {errors.company && <span id="company-error" className="form-error" role="alert">{errors.company}</span>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="callVolume" className="form-label">
                      Estimated Monthly Calls
                    </label>
                    <select
                      id="callVolume"
                      name="callVolume"
                      className="form-input"
                      value={form.callVolume}
                      onChange={handleChange}
                    >
                      <option value="Under 500 calls/month">Under 500 calls/month</option>
                      <option value="500 - 2,500 calls/month">500 - 2,500 calls/month</option>
                      <option value="2,500 - 10,000 calls/month">2,500 - 10,000 calls/month</option>
                      <option value="10,000+ calls/month">10,000+ calls/month</option>
                    </select>
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="useCase" className="form-label">
                    Primary Telecalling Workflow
                  </label>
                  <select
                    id="useCase"
                    name="useCase"
                    className="form-input"
                    value={form.useCase}
                    onChange={handleChange}
                  >
                    <option value="Speed-to-Lead Follow-Up">Speed-to-Lead Follow-Up (&lt;60s)</option>
                    <option value="Appointment Reminders & Rescheduling">Appointment Reminders &amp; Rescheduling</option>
                    <option value="Inquiry Qualification & Routing">Inquiry Qualification &amp; Routing</option>
                    <option value="Service & Delivery Updates">Service &amp; Delivery Updates</option>
                    <option value="Customer Re-engagement & Feedback">Customer Re-engagement &amp; Feedback</option>
                    <option value="Other Bespoke Voice Scenario">Other Bespoke Voice Scenario</option>
                  </select>
                </div>

                <div className="form-field">
                  <label htmlFor="message" className="form-label">
                    What would you like to automate? <span aria-hidden="true" className="form-req">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    className={`form-input form-textarea ${errors.message ? 'form-input--error' : ''}`}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Describe your current calling process, the software/CRM tools involved, and your target outcomes..."
                    rows={4}
                    aria-required="true"
                    aria-describedby={errors.message ? 'message-error' : undefined}
                  />
                  {errors.message && <span id="message-error" className="form-error" role="alert">{errors.message}</span>}
                </div>

                <button
                  type="submit"
                  className="btn btn--primary btn--lg btn--icon contact__submit-btn"
                  disabled={submitting}
                  aria-busy={submitting}
                  id="contact-submit"
                >
                  {submitting ? (
                    <>
                      <span className="contact__spinner" aria-hidden="true" />
                      Submitting Request...
                    </>
                  ) : (
                    <>
                      Request AI Telecalling Pilot
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

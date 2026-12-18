import React, { useEffect, useId, useState } from 'react';
import {
  CORE_SERVICES,
  SERVICE_AREAS,
  SERVICES,
  SITE_INFO,
  buildWhatsAppUrl,
} from '../data/plumbing';
import { WhatsAppIcon } from './BrandMark';

interface QuoteFormProps {
  selectedService: string;
  onServiceChange: (service: string) => void;
}

interface FormValues {
  name: string;
  phone: string;
  email: string;
  area: string;
  service: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const SERVICE_OPTIONS = [
  ...CORE_SERVICES,
  ...SERVICES.map((s) => s.name),
  'Other plumbing & heating work',
];

export const QuoteForm: React.FC<QuoteFormProps> = ({
  selectedService,
  onServiceChange,
}) => {
  const formId = useId();
  const [values, setValues] = useState<FormValues>({
    name: '',
    phone: '',
    email: '',
    area: '',
    service: selectedService,
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedService, setSubmittedService] = useState<string>('');

  useEffect(() => {
    setValues((prev) =>
      prev.service === selectedService ? prev : { ...prev, service: selectedService }
    );
  }, [selectedService]);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = data.name.trim();
    const digits = data.phone.replace(/\D/g, '');
    const trimmedEmail = data.email.trim();
    const trimmedMessage = data.message.trim();

    if (trimmedName.length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (digits.length < 7) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (trimmedEmail.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address or leave it blank.';
    }
    if (!data.service) {
      nextErrors.service = 'Please select the service you need.';
    }
    if (trimmedMessage.length < 10) {
      nextErrors.message =
        'Please describe the problem, appliance, or installation (at least 10 characters).';
    }

    return nextErrors;
  };

  const updateField = <K extends keyof FormValues>(field: K, value: FormValues[K]) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field === 'service' && typeof value === 'string') {
      onServiceChange(value);
    }
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const copy = { ...prev };
      delete copy[field];
      return copy;
    });
    if (submittedUrl) {
      setSubmittedUrl(null);
    }
  };

  const liveWhatsAppUrl = buildWhatsAppUrl({
    name: values.name.trim() || undefined,
    phone: values.phone.trim() || undefined,
    email: values.email.trim() || undefined,
    area: values.area.trim() || undefined,
    service: values.service || undefined,
    message: values.message.trim() || undefined,
  });

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstErrorKey = Object.keys(validationErrors)[0];
      const el = document.getElementById(`${formId}-${firstErrorKey}`);
      if (el) {
        el.focus();
      }
      return;
    }

    const whatsappUrl = buildWhatsAppUrl({
      name: values.name.trim(),
      phone: values.phone.trim(),
      email: values.email.trim() || undefined,
      area: values.area.trim() || undefined,
      service: values.service,
      message: values.message.trim(),
    });

    setSubmittedUrl(whatsappUrl);
    setSubmittedService(values.service);

    try {
      const anchor = document.createElement('a');
      anchor.href = whatsappUrl;
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
    } catch {
      // Fallback link below the form remains available
    }
  };

  return (
    <div className="quote-card">
      <div className="quote-card-head">
        <h2 className="quote-card-title">Request a Quote</h2>
        <p className="quote-card-sub">
          Fill in your job details below to send your quote request straight to Neil on
          WhatsApp.
        </p>
      </div>

      <form className="quote-form" onSubmit={handleSubmit} noValidate>
        <div className="field-row">
          <div className="field-group">
            <label className="field-label" htmlFor={`${formId}-name`}>
              Full Name
            </label>
            <input
              id={`${formId}-name`}
              className="field-input"
              type="text"
              name="name"
              autoComplete="name"
              placeholder="Your full name"
              value={values.name}
              onChange={(e) => updateField('name', e.target.value)}
              aria-invalid={errors.name ? 'true' : undefined}
              aria-describedby={errors.name ? `${formId}-name-err` : undefined}
              required
            />
            {errors.name && (
              <p id={`${formId}-name-err`} className="field-error" role="alert">
                {errors.name}
              </p>
            )}
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor={`${formId}-phone`}>
              Phone Number
            </label>
            <input
              id={`${formId}-phone`}
              className="field-input"
              type="tel"
              name="phone"
              autoComplete="tel"
              placeholder={SITE_INFO.phoneDisplay}
              value={values.phone}
              onChange={(e) => updateField('phone', e.target.value)}
              aria-invalid={errors.phone ? 'true' : undefined}
              aria-describedby={errors.phone ? `${formId}-phone-err` : undefined}
              required
            />
            {errors.phone && (
              <p id={`${formId}-phone-err`} className="field-error" role="alert">
                {errors.phone}
              </p>
            )}
          </div>
        </div>

        <div className="field-row">
          <div className="field-group">
            <label className="field-label" htmlFor={`${formId}-email`}>
              Email Address <span className="field-optional">(optional)</span>
            </label>
            <input
              id={`${formId}-email`}
              className="field-input"
              type="email"
              name="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={values.email}
              onChange={(e) => updateField('email', e.target.value)}
              aria-invalid={errors.email ? 'true' : undefined}
              aria-describedby={errors.email ? `${formId}-email-err` : undefined}
            />
            {errors.email && (
              <p id={`${formId}-email-err`} className="field-error" role="alert">
                {errors.email}
              </p>
            )}
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor={`${formId}-area`}>
              Area / Postcode
            </label>
            <input
              id={`${formId}-area`}
              className="field-input"
              type="text"
              name="area"
              list={`${formId}-areas`}
              placeholder="e.g. Mossley, Saddleworth, Oldham"
              value={values.area}
              onChange={(e) => updateField('area', e.target.value)}
            />
            <datalist id={`${formId}-areas`}>
              {SERVICE_AREAS.map((area) => (
                <option key={area} value={area} />
              ))}
            </datalist>
          </div>
        </div>

        <div className="field-group">
          <label className="field-label" htmlFor={`${formId}-service`}>
            Service Needed
          </label>
          <select
            id={`${formId}-service`}
            className="field-select"
            name="service"
            value={values.service}
            onChange={(e) => updateField('service', e.target.value)}
            aria-invalid={errors.service ? 'true' : undefined}
            aria-describedby={errors.service ? `${formId}-service-err` : undefined}
            required
          >
            <option value="">Select a service...</option>
            {SERVICE_OPTIONS.map((serviceName) => (
              <option key={serviceName} value={serviceName}>
                {serviceName}
              </option>
            ))}
          </select>
          {errors.service && (
            <p id={`${formId}-service-err`} className="field-error" role="alert">
              {errors.service}
            </p>
          )}
        </div>

        <div className="field-group">
          <label className="field-label" htmlFor={`${formId}-message`}>
            Issue Details
          </label>
          <textarea
            id={`${formId}-message`}
            className="field-textarea"
            name="message"
            rows={4}
            placeholder="Describe the problem, appliance, or installation."
            value={values.message}
            onChange={(e) => updateField('message', e.target.value)}
            aria-invalid={errors.message ? 'true' : undefined}
            aria-describedby={errors.message ? `${formId}-message-err` : undefined}
            required
          />
          {errors.message && (
            <p id={`${formId}-message-err`} className="field-error" role="alert">
              {errors.message}
            </p>
          )}
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary quote-submit-btn">
            <WhatsAppIcon size={18} />
            Send Quote Request via WhatsApp
          </button>
        </div>

        {submittedUrl && (
          <div className="form-status form-status-success" role="status" aria-live="polite">
            <h3 className="form-status-title">Ready to send on WhatsApp</h3>
            <p>
              Your quote request for {submittedService} has been formatted. If WhatsApp did
              not open automatically, tap below to send it now.
            </p>
            <div className="form-actions">
              <a
                className="btn btn-dark"
                href={submittedUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon size={18} />
                Open WhatsApp Chat
              </a>
              <a className="btn btn-light-outline" href={SITE_INFO.phoneHref}>
                Call {SITE_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        )}
      </form>

      <p className="quote-fallback">
        If WhatsApp does not open automatically:{' '}
        <a
          className="quote-fallback-link"
          href={submittedUrl ?? liveWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Open WhatsApp manually
        </a>
      </p>
    </div>
  );
};

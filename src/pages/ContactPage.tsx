import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, Check } from 'lucide-react';
import { siteConfig } from '../data/site';
import {
  submitCommissionInquiry,
  validateCommissionInquiry,
  type CommissionSubmissionResult,
  type CommissionValidationErrors,
} from '../services/commission';
import type { CommissionFormStatus, CommissionInquiryPayload } from '../types/content';
import { RevealText } from '../components/motion/RevealText';
import { Button } from '../components/ui/Button';

const INITIAL_PAYLOAD: CommissionInquiryPayload = {
  fullName: '',
  email: '',
  projectType: 'Private Residence',
  location: '',
  scale: '300 to 800 sqm',
  timeline: '3 to 6 Months',
  brief: '',
  companyWebsite: '',
};

const INPUT_CLASS =
  'mt-2 block w-full h-12 bg-transparent border-b border-[var(--v-hairline)] text-[var(--v-ink)] font-sans text-sm focus:border-b-2 focus:border-[var(--v-accent)] focus:outline-none transition-colors duration-150';

export default function ContactPage() {
  const [formData, setFormData] = useState<CommissionInquiryPayload>(INITIAL_PAYLOAD);
  const [errors, setErrors] = useState<CommissionValidationErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<CommissionFormStatus>('idle');
  const [result, setResult] = useState<CommissionSubmissionResult | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    document.title = 'Contact | VALEORA';
  }, []);

  const handleChange = (field: keyof CommissionInquiryPayload, value: string) => {
    const next = { ...formData, [field]: value };
    setFormData(next);
    if (touched[field]) {
      setErrors(validateCommissionInquiry(next));
    }
  };

  const handleBlur = (field: keyof CommissionInquiryPayload) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validateCommissionInquiry(formData));
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const validation = validateCommissionInquiry(formData);
    setErrors(validation);
    setTouched({ fullName: true, email: true, projectType: true, brief: true });

    if (Object.keys(validation).length > 0) {
      return;
    }

    setStatus('submitting');
    setSubmitError(null);
    try {
      const response = await submitCommissionInquiry(formData);
      setResult(response);
      setStatus('submitted');
    } catch {
      setStatus('error');
      setSubmitError('Unable to send your inquiry right now. Your details have been preserved.');
    }
  };

  const handleReset = () => {
    setFormData(INITIAL_PAYLOAD);
    setErrors({});
    setTouched({});
    setResult(null);
    setSubmitError(null);
    setStatus('idle');
  };

  return (
    <div className="pt-16 lg:pt-[72px]">
      <section className="ground-light v-section">
        <div className="v-container">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            {/* Left Column (5 cols): Invitation & Atelier Coordinates */}
            <div className="order-1 lg:col-span-5">
              <p className="v-label mb-3 text-[var(--v-accent)]">Private Commissions</p>
              <RevealText
                as="h1"
                immediate
                lines={['Begin a', 'Commission.']}
                className="v-display-xl"
              />
              <p className="v-body mt-6 text-[var(--v-ink-soft)]">
                Share the location, architectural stage, and ambitions of your project. A senior
                partner responds personally within two business days.
              </p>

              <div className="mt-10 hidden space-y-6 pt-8 v-hairline-t lg:block">
                {siteConfig.studios.map((studio) => (
                  <div key={studio.city} className="space-y-1">
                    <h2 className="font-display text-xl font-semibold text-[var(--v-display-ink)]">
                      {studio.city}
                    </h2>
                    <p className="text-sm text-[var(--v-ink-soft)]">{studio.address}</p>
                    <p className="v-meta text-xs text-[var(--v-ink)]">
                      {studio.phone} / {studio.hours}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column (7 cols): Raised Intake Form */}
            <div className="order-2 lg:col-span-7">
              <div className="border border-[var(--v-hairline)] bg-[var(--v-surface)] p-6 sm:p-10 shadow-[var(--v-shadow-e1)]">
                {status === 'submitted' && result ? (
                  <div aria-live="polite" className="py-6">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--v-radius-sm)] bg-[var(--v-accent)] text-[var(--v-accent-ink)]">
                      <Check className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h2 className="v-display-md mt-6">Commission inquiry received.</h2>
                    <p className="v-body mt-3 text-[var(--v-ink-soft)]">
                      Thank you, {formData.fullName}. Your brief for a{' '}
                      {formData.projectType.toLowerCase()} has been logged under reference{' '}
                      <span className="v-meta text-[var(--v-ink)]">{result.referenceId}</span>.
                    </p>
                    <div className="mt-8">
                      <Button variant="secondary" onClick={handleReset}>
                        Send Another Inquiry
                      </Button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-7">
                    {/* Invisible honeypot seam for spam protection */}
                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="companyWebsite">Company Website</label>
                      <input
                        id="companyWebsite"
                        name="companyWebsite"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={formData.companyWebsite ?? ''}
                        onChange={(e) => handleChange('companyWebsite', e.target.value)}
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                      <div>
                        <label htmlFor="fullName" className="v-label block text-[var(--v-ink-soft)]">
                          Full Name *
                        </label>
                        <input
                          id="fullName"
                          name="fullName"
                          type="text"
                          required
                          maxLength={120}
                          value={formData.fullName}
                          onChange={(e) => handleChange('fullName', e.target.value)}
                          onBlur={() => handleBlur('fullName')}
                          aria-invalid={Boolean(errors.fullName)}
                          aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                          className={INPUT_CLASS}
                        />
                        {errors.fullName && (
                          <p
                            id="fullName-error"
                            className="mt-2 flex items-center gap-1.5 text-xs text-[var(--v-accent)]"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="email" className="v-label block text-[var(--v-ink-soft)]">
                          Email Address *
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          maxLength={254}
                          value={formData.email}
                          onChange={(e) => handleChange('email', e.target.value)}
                          onBlur={() => handleBlur('email')}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'email-error' : undefined}
                          className={INPUT_CLASS}
                        />
                        {errors.email && (
                          <p
                            id="email-error"
                            className="mt-2 flex items-center gap-1.5 text-xs text-[var(--v-accent)]"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="projectType"
                          className="v-label block text-[var(--v-ink-soft)]"
                        >
                          Project Typology *
                        </label>
                        <select
                          id="projectType"
                          name="projectType"
                          value={formData.projectType}
                          onChange={(e) => handleChange('projectType', e.target.value)}
                          className={INPUT_CLASS}
                        >
                          <option value="Private Residence">Private Residence</option>
                          <option value="Penthouse">Penthouse</option>
                          <option value="Boutique Hospitality">Boutique Hospitality</option>
                          <option value="Cultural / Atelier">Cultural / Atelier</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="location" className="v-label block text-[var(--v-ink-soft)]">
                          Location / City
                        </label>
                        <input
                          id="location"
                          name="location"
                          type="text"
                          maxLength={120}
                          value={formData.location}
                          onChange={(e) => handleChange('location', e.target.value)}
                          placeholder="e.g. Milan, London, Singapore"
                          className={INPUT_CLASS}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                      <div>
                        <label htmlFor="scale" className="v-label block text-[var(--v-ink-soft)]">
                          Approximate Scale
                        </label>
                        <select
                          id="scale"
                          name="scale"
                          value={formData.scale}
                          onChange={(e) => handleChange('scale', e.target.value)}
                          className={INPUT_CLASS}
                        >
                          <option value="Under 300 sqm">Under 300 sqm</option>
                          <option value="300 to 800 sqm">300 to 800 sqm</option>
                          <option value="800+ sqm">800+ sqm</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="timeline" className="v-label block text-[var(--v-ink-soft)]">
                          Target Timeline
                        </label>
                        <select
                          id="timeline"
                          name="timeline"
                          value={formData.timeline}
                          onChange={(e) => handleChange('timeline', e.target.value)}
                          className={INPUT_CLASS}
                        >
                          <option value="Immediate">Immediate</option>
                          <option value="3 to 6 Months">3 to 6 Months</option>
                          <option value="6 to 12+ Months">6 to 12+ Months</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="brief" className="v-label block text-[var(--v-ink-soft)]">
                        Spatial Brief *
                      </label>
                      <textarea
                        id="brief"
                        name="brief"
                        rows={4}
                        required
                        maxLength={2000}
                        value={formData.brief}
                        onChange={(e) => handleChange('brief', e.target.value)}
                        onBlur={() => handleBlur('brief')}
                        aria-invalid={Boolean(errors.brief)}
                        aria-describedby={errors.brief ? 'brief-error' : undefined}
                        className="mt-2 block w-full min-h-[120px] resize-y bg-transparent border-b border-[var(--v-hairline)] py-2 text-[var(--v-ink)] font-sans text-sm focus:border-b-2 focus:border-[var(--v-accent)] focus:outline-none"
                      />
                      {errors.brief && (
                        <p
                          id="brief-error"
                          className="mt-2 flex items-center gap-1.5 text-xs text-[var(--v-accent)]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {errors.brief}
                        </p>
                      )}
                    </div>

                    {submitError && (
                      <p role="alert" className="text-xs text-[var(--v-accent)]">
                        {submitError}
                      </p>
                    )}

                    <div className="pt-2">
                      <Button
                        type="submit"
                        disabled={status === 'submitting'}
                        aria-busy={status === 'submitting'}
                      >
                        {status === 'submitting' ? 'Sending Inquiry...' : siteConfig.primaryCtaLabel}
                      </Button>
                    </div>
                  </form>
                )}
              </div>

              {/* Mobile Studio Coordinates below form */}
              <div className="mt-12 space-y-6 pt-8 v-hairline-t lg:hidden">
                {siteConfig.studios.map((studio) => (
                  <div key={studio.city} className="space-y-1">
                    <h2 className="font-display text-xl font-semibold text-[var(--v-display-ink)]">
                      {studio.city}
                    </h2>
                    <p className="text-sm text-[var(--v-ink-soft)]">{studio.address}</p>
                    <p className="v-meta text-xs text-[var(--v-ink)]">
                      {studio.phone} / {studio.hours}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

import {Star, X} from 'lucide-react';
import {FormEvent, useEffect, useState} from 'react';
import {DEPARTMENTS, Testimonial, TestimonialDepartment} from '../data/testimonials';

interface SubmitFeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (newTestimonial: Testimonial) => void;
}

interface FormErrors {
  name?: string;
  role?: string;
  company?: string;
  headline?: string;
  quote?: string;
}

export function SubmitFeedbackModal({isOpen, onClose, onSubmit}: SubmitFeedbackModalProps) {
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [company, setCompany] = useState('');
  const [location, setLocation] = useState('');
  const [department, setDepartment] = useState<TestimonialDepartment>('Operations');
  const [rating, setRating] = useState(5);
  const [headline, setHeadline] = useState('');
  const [quote, setQuote] = useState('');
  const [metricValue, setMetricValue] = useState('');
  const [metricLabel, setMetricLabel] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    if (!isOpen) {
      return;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};

    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (role.trim().length < 2) {
      nextErrors.role = 'Please enter your role or title.';
    }
    if (company.trim().length < 2) {
      nextErrors.company = 'Please enter your company name.';
    }
    if (headline.trim().length < 8) {
      nextErrors.headline = 'Add a short summary headline (at least 8 characters).';
    }
    if (quote.trim().length < 20) {
      nextErrors.quote = 'Please share at least 20 characters about your experience.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const now = new Date();
    const monthLabel = now.toLocaleString('en-US', {month: 'short', year: 'numeric'});
    const created: Testimonial = {
      id: `review-${Date.now()}`,
      name: name.trim(),
      role: role.trim(),
      company: company.trim(),
      location: location.trim() || 'Remote',
      department,
      rating,
      headline: headline.trim(),
      quote: quote.trim(),
      beforeState: 'Submitted directly via Kestrel Customer Feedback',
      afterOutcome: metricLabel.trim() || 'Team workflow standardized on Kestrel',
      metricValue: metricValue.trim() || `${rating}.0 / 5`,
      metricLabel: metricLabel.trim() || 'Customer satisfaction rating',
      dateLabel: monthLabel,
      isoDate: now.toISOString().slice(0, 10),
      helpfulCount: 1,
      featured: false,
      teamSize: 'Verified team',
      verifiedCustomer: false,
    };

    onSubmit(created);
    setName('');
    setRole('');
    setCompany('');
    setLocation('');
    setDepartment('Operations');
    setRating(5);
    setHeadline('');
    setQuote('');
    setMetricValue('');
    setMetricLabel('');
    setErrors({});
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="submit-feedback-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-200">
          <div>
            <h3
              id="submit-feedback-title"
              className="font-display text-xl font-semibold tracking-tight text-slate-900"
            >
              Share your customer feedback
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Publish your team’s experience and outcome directly to the showcase.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close feedback form"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="fb-name" className="block text-xs font-medium text-slate-700 mb-1.5">
                Full name
              </label>
              <input
                id="fb-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({...prev, name: undefined}));
                }}
                placeholder="Jordan Ellis"
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-800 focus:outline-none"
              />
              {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="fb-role" className="block text-xs font-medium text-slate-700 mb-1.5">
                Role or title
              </label>
              <input
                id="fb-role"
                type="text"
                value={role}
                onChange={(e) => {
                  setRole(e.target.value);
                  if (errors.role) setErrors((prev) => ({...prev, role: undefined}));
                }}
                placeholder="Director of Operations"
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-800 focus:outline-none"
              />
              {errors.role && <p className="mt-1 text-xs text-red-700">{errors.role}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="fb-company"
                className="block text-xs font-medium text-slate-700 mb-1.5"
              >
                Company
              </label>
              <input
                id="fb-company"
                type="text"
                value={company}
                onChange={(e) => {
                  setCompany(e.target.value);
                  if (errors.company) setErrors((prev) => ({...prev, company: undefined}));
                }}
                placeholder="Meridian Freight"
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-800 focus:outline-none"
              />
              {errors.company && <p className="mt-1 text-xs text-red-700">{errors.company}</p>}
            </div>

            <div>
              <label
                htmlFor="fb-department"
                className="block text-xs font-medium text-slate-700 mb-1.5"
              >
                Department
              </label>
              <select
                id="fb-department"
                value={department}
                onChange={(e) => setDepartment(e.target.value as TestimonialDepartment)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-800 focus:outline-none"
              >
                {DEPARTMENTS.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
            <div>
              <span className="block text-xs font-medium text-slate-700 mb-1.5">Overall rating</span>
              <div className="flex items-center gap-1" role="radiogroup" aria-label="Star rating">
                {[1, 2, 3, 4, 5].map((star) => {
                  const active = star <= rating;
                  return (
                    <button
                      key={star}
                      type="button"
                      role="radio"
                      aria-checked={rating === star}
                      aria-label={`Rate ${star} out of 5 stars`}
                      onClick={() => setRating(star)}
                      className="inline-flex h-11 w-10 items-center justify-center rounded-lg hover:bg-slate-100 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
                    >
                      <Star
                        className={`h-5 w-5 ${
                          active
                            ? 'fill-amber-500 text-amber-500'
                            : 'fill-slate-200 text-slate-200'
                        }`}
                      />
                    </button>
                  );
                })}
                <span className="ml-2 font-mono text-xs text-slate-600 tabular-nums">
                  {rating}.0 / 5.0
                </span>
              </div>
            </div>

            <div>
              <label
                htmlFor="fb-location"
                className="block text-xs font-medium text-slate-700 mb-1.5"
              >
                City / Region (optional)
              </label>
              <input
                id="fb-location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="London, UK"
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-800 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="fb-headline" className="block text-xs font-medium text-slate-700 mb-1.5">
              One-line summary headline
            </label>
            <input
              id="fb-headline"
              type="text"
              value={headline}
              onChange={(e) => {
                setHeadline(e.target.value);
                if (errors.headline) setErrors((prev) => ({...prev, headline: undefined}));
              }}
              placeholder="Cut monthly partner reconciliation time in half"
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-800 focus:outline-none"
            />
            {errors.headline && <p className="mt-1 text-xs text-red-700">{errors.headline}</p>}
          </div>

          <div>
            <label htmlFor="fb-quote" className="block text-xs font-medium text-slate-700 mb-1.5">
              Your feedback
            </label>
            <textarea
              id="fb-quote"
              rows={3}
              value={quote}
              onChange={(e) => {
                setQuote(e.target.value);
                if (errors.quote) setErrors((prev) => ({...prev, quote: undefined}));
              }}
              placeholder="Describe what changed for your team after adopting Kestrel..."
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-800 focus:outline-none resize-none"
            />
            {errors.quote && <p className="mt-1 text-xs text-red-700">{errors.quote}</p>}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="fb-metric" className="block text-xs font-medium text-slate-700 mb-1.5">
                Key metric (optional)
              </label>
              <input
                id="fb-metric"
                type="text"
                value={metricValue}
                onChange={(e) => setMetricValue(e.target.value)}
                placeholder="e.g. -38%"
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-800 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="fb-metric-label"
                className="block text-xs font-medium text-slate-700 mb-1.5"
              >
                Metric context (optional)
              </label>
              <input
                id="fb-metric-label"
                type="text"
                value={metricLabel}
                onChange={(e) => setMetricLabel(e.target.value)}
                placeholder="e.g. Weekly close cycle"
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-800 focus:outline-none"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-blue-800 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-900 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
            >
              Publish Feedback
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

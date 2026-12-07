import {ArrowLeft, ArrowRight, ThumbsUp, X} from 'lucide-react';
import {useEffect} from 'react';
import {Testimonial} from '../data/testimonials';
import {CustomerAvatar} from './CustomerAvatar';
import {RatingStars} from './RatingStars';

interface TestimonialModalProps {
  testimonial: Testimonial | null;
  isHelpful: boolean;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onToggleHelpful: (id: string) => void;
  hasMultiple: boolean;
}

export function TestimonialModal({
  testimonial,
  isHelpful,
  onClose,
  onPrev,
  onNext,
  onToggleHelpful,
  hasMultiple,
}: TestimonialModalProps) {
  useEffect(() => {
    if (!testimonial) {
      return;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && hasMultiple) {
        onPrev();
      } else if (e.key === 'ArrowRight' && hasMultiple) {
        onNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [testimonial, onClose, onPrev, onNext, hasMultiple]);

  if (!testimonial) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-story-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-200">
          <div className="flex items-center gap-4 min-w-0">
            <CustomerAvatar name={testimonial.name} avatarUrl={testimonial.avatarUrl} size="lg" />
            <div className="min-w-0">
              <h3 className="font-display text-lg font-semibold text-slate-900 truncate">
                {testimonial.name}
              </h3>
              <p className="text-sm text-slate-600 truncate">
                {testimonial.role}, {testimonial.company}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {testimonial.department} · {testimonial.location} · {testimonial.teamSize} ·{' '}
                {testimonial.dateLabel}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close customer story"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6">
          <div className="flex items-center justify-between gap-4">
            <span className="text-xs font-medium text-slate-500">
              {testimonial.verifiedCustomer ? 'Verified Customer Account' : 'Community Submission'}
            </span>
            <RatingStars rating={testimonial.rating} size="md" />
          </div>

          <h4
            id="modal-story-title"
            className="mt-3 font-display text-2xl font-semibold tracking-tight text-slate-900 leading-snug"
          >
            “{testimonial.headline}”
          </h4>

          <p className="mt-4 text-base text-slate-600 leading-relaxed">{testimonial.quote}</p>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-medium text-slate-500">Before Kestrel</p>
              <p className="mt-1.5 text-sm text-slate-800 leading-relaxed">
                {testimonial.beforeState}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-medium text-blue-800">Measured Outcome</p>
              <p className="mt-1.5 text-sm text-slate-800 leading-relaxed">
                {testimonial.afterOutcome}
              </p>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="font-mono text-2xl font-medium text-blue-800 tabular-nums">
                {testimonial.metricValue}
              </p>
              <p className="text-xs text-slate-500">{testimonial.metricLabel}</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onToggleHelpful(testimonial.id)}
                aria-pressed={isHelpful}
                className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800 ${
                  isHelpful
                    ? 'border-blue-800 bg-blue-50 text-blue-800'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-slate-900'
                }`}
              >
                <ThumbsUp className="h-4 w-4" />
                <span>Helpful</span>
                <span className="font-mono tabular-nums">({testimonial.helpfulCount})</span>
              </button>

              {hasMultiple && (
                <>
                  <button
                    type="button"
                    onClick={onPrev}
                    aria-label="Previous customer story"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-slate-900 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={onNext}
                    aria-label="Next customer story"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-slate-900 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

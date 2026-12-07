import {ArrowUpRight, ThumbsUp} from 'lucide-react';
import {Testimonial} from '../data/testimonials';
import {CustomerAvatar} from './CustomerAvatar';
import {RatingStars} from './RatingStars';

interface TestimonialCardProps {
  testimonial: Testimonial;
  layout: 'grid' | 'list';
  isHelpful: boolean;
  isNew?: boolean;
  onToggleHelpful: (id: string) => void;
  onOpenDetail: (testimonial: Testimonial) => void;
}

export function TestimonialCard({
  testimonial,
  layout,
  isHelpful,
  isNew = false,
  onToggleHelpful,
  onOpenDetail,
}: TestimonialCardProps) {
  const isList = layout === 'list';

  return (
    <article
      className={`group rounded-2xl border bg-white p-6 transition-colors duration-150 ${
        isNew
          ? 'border-blue-800/60'
          : 'border-slate-200 hover:border-slate-300'
      } ${
        isList
          ? 'grid grid-cols-1 lg:grid-cols-12 gap-6 items-start'
          : 'flex flex-col justify-between h-full'
      }`}
    >
      <div className={isList ? 'lg:col-span-8 flex flex-col gap-4' : 'flex flex-col gap-4'}>
        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
            <span className="font-medium text-slate-700">{testimonial.department}</span>
            <span aria-hidden="true">·</span>
            <span>{testimonial.verifiedCustomer ? 'Verified Customer' : 'Community Review'}</span>
            <span aria-hidden="true">·</span>
            <span>{testimonial.dateLabel}</span>
            {isNew && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-blue-800">Just Added</span>
              </>
            )}
          </div>
          <RatingStars rating={testimonial.rating} />
        </div>

        <h3 className="font-display text-lg font-semibold tracking-tight text-slate-900 leading-snug">
          {testimonial.headline}
        </h3>

        <p className="text-[15px] text-slate-600 leading-relaxed">
          “{testimonial.quote}”
        </p>
      </div>

      <div
        className={
          isList
            ? 'lg:col-span-4 lg:border-l lg:border-slate-200 lg:pl-6 flex flex-col justify-between gap-5 h-full'
            : 'mt-6 pt-5 border-t border-slate-200 flex flex-col gap-5'
        }
      >
        <div className="flex items-baseline justify-between gap-3">
          <span className="font-mono text-base font-medium text-blue-800 tabular-nums">
            {testimonial.metricValue}
          </span>
          <span className="text-xs text-slate-500 text-right">{testimonial.metricLabel}</span>
        </div>

        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <CustomerAvatar name={testimonial.name} avatarUrl={testimonial.avatarUrl} size="md" />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-900 truncate">{testimonial.name}</p>
              <p className="text-xs text-slate-500 truncate">
                {testimonial.role}, {testimonial.company}
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-100">
          <button
            type="button"
            onClick={() => onToggleHelpful(testimonial.id)}
            aria-pressed={isHelpful}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800 ${
              isHelpful
                ? 'bg-blue-50 text-blue-800'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <ThumbsUp className="h-3.5 w-3.5" />
            <span>Helpful</span>
            <span className="font-mono tabular-nums">({testimonial.helpfulCount})</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenDetail(testimonial)}
            className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
          >
            <span>Read story</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-slate-700 transition-colors" />
          </button>
        </div>
      </div>
    </article>
  );
}

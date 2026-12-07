import {AnimatePresence, motion} from 'motion/react';
import {ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play} from 'lucide-react';
import {useEffect, useState} from 'react';
import {Testimonial} from '../data/testimonials';
import {CustomerAvatar} from './CustomerAvatar';
import {RatingStars} from './RatingStars';

interface SpotlightCarouselProps {
  stories: Testimonial[];
  onSelectStory: (story: Testimonial) => void;
}

export function SpotlightCarousel({stories, onSelectStory}: SpotlightCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const safeIndex = stories.length > 0 ? activeIndex % stories.length : 0;
  const activeStory = stories[safeIndex];

  useEffect(() => {
    if (!isAutoPlaying || stories.length <= 1) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % stories.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, stories.length]);

  if (!activeStory) {
    return null;
  }

  const handlePrev = () => {
    setIsAutoPlaying(false);
    setActiveIndex((prev) => (prev - 1 + stories.length) % stories.length);
  };

  const handleNext = () => {
    setIsAutoPlaying(false);
    setActiveIndex((prev) => (prev + 1) % stories.length);
  };

  return (
    <section
      id="featured"
      aria-label="Featured customer spotlight"
      className="py-12 sm:py-16"
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') {
          handlePrev();
        } else if (e.key === 'ArrowRight') {
          handleNext();
        }
      }}
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-xs font-medium text-blue-800 tracking-wide">
            Featured Customer Stories
          </p>
          <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
            Measured impact in their own words
          </h2>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="font-mono text-xs text-slate-500 tabular-nums mr-2">
            {String(safeIndex + 1).padStart(2, '0')} / {String(stories.length).padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={() => setIsAutoPlaying((prev) => !prev)}
            aria-label={isAutoPlaying ? 'Pause spotlight rotation' : 'Play spotlight rotation'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-slate-900 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
          >
            {isAutoPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous customer story"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-slate-900 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next customer story"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-slate-900 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStory.id}
            initial={{opacity: 0, y: 6}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -6}}
            transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
            className="grid grid-cols-1 lg:grid-cols-12 items-stretch"
          >
            <div className="lg:col-span-5 relative bg-slate-100 border-b lg:border-b-0 lg:border-r border-slate-200 min-h-[280px] lg:min-h-[400px]">
              {activeStory.avatarUrl ? (
                <img
                  src={activeStory.avatarUrl}
                  alt={`Portrait of ${activeStory.name}, ${activeStory.role} at ${activeStory.company}`}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top max-h-[380px] lg:max-h-none"
                />
              ) : (
                <div className="h-full w-full flex items-center justify-center p-10">
                  <CustomerAvatar name={activeStory.name} size="lg" />
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/45 to-transparent p-6 text-white">
                <p className="font-display text-lg font-semibold leading-tight">
                  {activeStory.name}
                </p>
                <p className="mt-1 text-sm text-slate-200">
                  {activeStory.role} · {activeStory.company}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-slate-200">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-medium text-slate-700">{activeStory.department}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeStory.location}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeStory.teamSize}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeStory.dateLabel}</span>
                  </div>
                  <RatingStars rating={activeStory.rating} size="md" />
                </div>

                <h3 className="mt-6 font-display text-xl sm:text-2xl lg:text-[26px] font-semibold tracking-tight text-slate-900 leading-snug [text-wrap:balance]">
                  “{activeStory.headline}”
                </h3>

                <blockquote className="mt-4 text-base text-slate-600 leading-relaxed max-w-[65ch]">
                  {activeStory.quote}
                </blockquote>
              </div>

              <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-2xl font-medium text-blue-800 tabular-nums">
                    {activeStory.metricValue}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">{activeStory.metricLabel}</p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectStory(activeStory)}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-900 hover:border-slate-400 hover:bg-slate-50 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
                >
                  <span>Read full case story</span>
                  <ArrowUpRight className="h-4 w-4 text-slate-500" />
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div
        className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2"
        role="tablist"
        aria-label="Select featured customer story"
      >
        {stories.map((story, index) => {
          const isActive = index === safeIndex;
          return (
            <button
              key={story.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setIsAutoPlaying(false);
                setActiveIndex(index);
              }}
              className={`text-left px-4 py-3 rounded-xl border transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800 ${
                isActive
                  ? 'border-blue-800 bg-white text-slate-900'
                  : 'border-slate-200 bg-slate-100/60 text-slate-600 hover:bg-white hover:text-slate-900'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs tabular-nums text-slate-400">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="text-xs text-slate-500 truncate">{story.department}</span>
              </div>
              <p className="mt-1 text-sm font-semibold truncate">{story.name}</p>
              <p className="text-xs text-slate-500 truncate">{story.company}</p>
            </button>
          );
        })}
      </div>
    </section>
  );
}

import {CheckCircle2, LayoutGrid, List, Search, X} from 'lucide-react';
import {useMemo, useState} from 'react';
import {
  DEPARTMENTS,
  INITIAL_TESTIMONIALS,
  Testimonial,
  TestimonialDepartment,
} from './data/testimonials';
import {SpotlightCarousel} from './components/SpotlightCarousel';
import {SubmitFeedbackModal} from './components/SubmitFeedbackModal';
import {TestimonialCard} from './components/TestimonialCard';
import {TestimonialModal} from './components/TestimonialModal';

type DepartmentFilter = 'All' | TestimonialDepartment;
type SortOption = 'featured' | 'highest' | 'helpful' | 'newest';
type RatingFilter = 'all' | '5' | '4.8';

export default function App() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(INITIAL_TESTIMONIALS);
  const [helpfulIds, setHelpfulIds] = useState<Record<string, boolean>>({});
  const [newlyAddedId, setNewlyAddedId] = useState<string | null>(null);

  const [selectedDepartment, setSelectedDepartment] = useState<DepartmentFilter>('All');
  const [ratingFilter, setRatingFilter] = useState<RatingFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [searchQuery, setSearchQuery] = useState('');
  const [layoutMode, setLayoutMode] = useState<'grid' | 'list'>('grid');

  const [activeModalId, setActiveModalId] = useState<string | null>(null);
  const [isSubmitOpen, setIsSubmitOpen] = useState(false);

  const featuredStories = useMemo(
    () => testimonials.filter((item) => item.featured),
    [testimonials],
  );

  const filteredTestimonials = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = testimonials.filter((item) => {
      if (selectedDepartment !== 'All' && item.department !== selectedDepartment) {
        return false;
      }
      if (ratingFilter === '5' && item.rating < 5) {
        return false;
      }
      if (ratingFilter === '4.8' && item.rating < 4.8) {
        return false;
      }
      if (query) {
        const haystack = [
          item.name,
          item.role,
          item.company,
          item.department,
          item.headline,
          item.quote,
          item.metricLabel,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(query)) {
          return false;
        }
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      if (a.id === newlyAddedId) return -1;
      if (b.id === newlyAddedId) return 1;

      if (sortBy === 'highest') {
        return b.rating - a.rating || b.helpfulCount - a.helpfulCount;
      }
      if (sortBy === 'helpful') {
        return b.helpfulCount - a.helpfulCount;
      }
      if (sortBy === 'newest') {
        return b.isoDate.localeCompare(a.isoDate);
      }
      if (a.featured !== b.featured) {
        return a.featured ? -1 : 1;
      }
      return b.helpfulCount - a.helpfulCount;
    });
  }, [testimonials, selectedDepartment, ratingFilter, sortBy, searchQuery, newlyAddedId]);

  const averageRating = useMemo(() => {
    if (testimonials.length === 0) return '0.0';
    const sum = testimonials.reduce((acc, item) => acc + item.rating, 0);
    return (sum / testimonials.length).toFixed(1);
  }, [testimonials]);

  const departmentCounts = useMemo(() => {
    const counts: Record<string, number> = {All: testimonials.length};
    for (const dept of DEPARTMENTS) {
      counts[dept] = testimonials.filter((item) => item.department === dept).length;
    }
    return counts;
  }, [testimonials]);

  const activeModalTestimonial = useMemo(
    () => testimonials.find((item) => item.id === activeModalId) ?? null,
    [testimonials, activeModalId],
  );

  const handleToggleHelpful = (id: string) => {
    const currentlyMarked = Boolean(helpfulIds[id]);
    setHelpfulIds((prev) => ({...prev, [id]: !currentlyMarked}));
    setTestimonials((prev) =>
      prev.map((item) =>
        item.id === id
          ? {...item, helpfulCount: item.helpfulCount + (currentlyMarked ? -1 : 1)}
          : item,
      ),
    );
  };

  const handleResetFilters = () => {
    setSelectedDepartment('All');
    setRatingFilter('all');
    setSortBy('featured');
    setSearchQuery('');
  };

  const handleAddFeedback = (newItem: Testimonial) => {
    setTestimonials((prev) => [newItem, ...prev]);
    setHelpfulIds((prev) => ({...prev, [newItem.id]: true}));
    setNewlyAddedId(newItem.id);
    setSelectedDepartment('All');
    setRatingFilter('all');
    setSearchQuery('');
    const reviewsSection = document.getElementById('reviews');
    if (reviewsSection) {
      reviewsSection.scrollIntoView({behavior: 'smooth'});
    }
  };

  const handleModalStep = (direction: -1 | 1) => {
    if (!activeModalTestimonial) return;
    const pool = filteredTestimonials.length > 0 ? filteredTestimonials : testimonials;
    const currentIdx = pool.findIndex((item) => item.id === activeModalTestimonial.id);
    const startIdx = currentIdx === -1 ? 0 : currentIdx;
    const nextIdx = (startIdx + direction + pool.length) % pool.length;
    setActiveModalId(pool[nextIdx].id);
  };

  const hasActiveFilters =
    selectedDepartment !== 'All' || ratingFilter !== 'all' || searchQuery.trim().length > 0;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Top Navigation — Strict 3-Zone Contract */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-slate-50/95 backdrop-blur-sm">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-display text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            Kestrel
          </a>

          <nav
            aria-label="Primary sections"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            <a
              href="#featured"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Featured
            </a>
            <a
              href="#reviews"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              All Reviews
            </a>
            <a
              href="#outcomes"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Outcomes
            </a>
            <a
              href="#share"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Submit Story
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setIsSubmitOpen(true)}
              className="rounded-lg bg-blue-800 px-4 py-2 text-xs sm:text-sm font-medium text-white hover:bg-blue-900 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
            >
              Share Feedback
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero Proof Header + 4-Column Summary Strip */}
        <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-10">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-blue-800 tracking-wide">
              Verified Customer Testimonials
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-semibold tracking-tight text-slate-900 leading-[1.08] [text-wrap:balance]">
              Trusted by operations and product teams worldwide.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-[65ch]">
              Read candid feedback from engineering leads, operations directors, and design teams
              measuring real turnaround gains after moving their workflows onto Kestrel.
            </p>
          </div>

          <div
            id="outcomes"
            className="mt-10 grid grid-cols-2 lg:grid-cols-4 border-y border-slate-200 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 bg-white rounded-xl border-x"
          >
            <div className="p-5 sm:p-6">
              <p className="font-mono text-2xl sm:text-3xl font-medium text-slate-900 tabular-nums">
                {averageRating} / 5.0
              </p>
              <p className="mt-1 text-xs sm:text-sm text-slate-500">
                Average verified rating ({testimonials.length} stories)
              </p>
            </div>

            <div className="p-5 sm:p-6">
              <p className="font-mono text-2xl sm:text-3xl font-medium text-slate-900 tabular-nums">
                96%
              </p>
              <p className="mt-1 text-xs sm:text-sm text-slate-500">
                Customer teams retained after 12 months
              </p>
            </div>

            <div className="p-5 sm:p-6">
              <p className="font-mono text-2xl sm:text-3xl font-medium text-slate-900 tabular-nums">
                11.4 hrs
              </p>
              <p className="mt-1 text-xs sm:text-sm text-slate-500">
                Median weekly reporting time saved
              </p>
            </div>

            <div className="p-5 sm:p-6">
              <p className="font-mono text-2xl sm:text-3xl font-medium text-slate-900 tabular-nums">
                18 days
              </p>
              <p className="mt-1 text-xs sm:text-sm text-slate-500">
                Median rollout from kickoff to adoption
              </p>
            </div>
          </div>
        </section>

        {/* Featured Spotlight Carousel */}
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 border-t border-slate-200">
          <SpotlightCarousel
            stories={featuredStories}
            onSelectStory={(story) => setActiveModalId(story.id)}
          />
        </div>

        {/* Interactive Filterable Card Grid Section */}
        <section
          id="reviews"
          aria-label="Customer feedback directory"
          className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16 border-t border-slate-200"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-medium text-blue-800 tracking-wide">
                All Customer Reviews
              </p>
              <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
                Filter feedback by team and outcome
              </h2>
            </div>

            <div className="flex items-center gap-3 self-start md:self-auto">
              <span className="font-mono text-xs text-slate-500 tabular-nums">
                Showing {filteredTestimonials.length} of {testimonials.length}
              </span>
              <div
                className="inline-flex items-center rounded-lg bg-slate-100 p-1 border border-slate-200"
                role="group"
                aria-label="Card layout mode"
              >
                <button
                  type="button"
                  onClick={() => setLayoutMode('grid')}
                  aria-pressed={layoutMode === 'grid'}
                  aria-label="Grid layout"
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800 ${
                    layoutMode === 'grid'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                  <span>Grid</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLayoutMode('list')}
                  aria-pressed={layoutMode === 'list'}
                  aria-label="List layout"
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800 ${
                    layoutMode === 'list'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <List className="h-3.5 w-3.5" />
                  <span>List</span>
                </button>
              </div>
            </div>
          </div>

          {newlyAddedId && (
            <div
              role="status"
              className="mb-6 flex items-center justify-between gap-4 rounded-xl border border-blue-200 bg-blue-50/70 px-4 py-3 text-sm text-blue-950"
            >
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-blue-800 shrink-0" />
                <span>Your feedback has been published and pinned to the top of the directory.</span>
              </div>
              <button
                type="button"
                onClick={() => setNewlyAddedId(null)}
                aria-label="Dismiss confirmation"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md text-blue-800 hover:bg-blue-100 transition-colors shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* Filter Toolbar */}
          <div className="flex flex-col gap-4 mb-8">
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-xl border border-slate-200 w-fit max-w-full">
              {(['All', ...DEPARTMENTS] as DepartmentFilter[]).map((dept) => {
                const active = selectedDepartment === dept;
                return (
                  <button
                    key={dept}
                    type="button"
                    onClick={() => setSelectedDepartment(dept)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800 ${
                      active
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {dept === 'All' ? 'All Teams' : dept}{' '}
                    <span className="font-mono text-[11px] text-slate-400 tabular-nums ml-1">
                      {departmentCounts[dept]}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
              <div className="md:col-span-6 relative">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by customer, company, role, or outcome..."
                  aria-label="Search customer testimonials"
                  className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-9 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-800 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search query"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex h-7 w-7 items-center justify-center rounded-md text-slate-400 hover:text-slate-700"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <div className="md:col-span-3">
                <label htmlFor="rating-filter" className="sr-only">
                  Filter by rating
                </label>
                <select
                  id="rating-filter"
                  value={ratingFilter}
                  onChange={(e) => setRatingFilter(e.target.value as RatingFilter)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-700 focus:border-blue-800 focus:outline-none"
                >
                  <option value="all">All ratings</option>
                  <option value="5">5.0 stars only</option>
                  <option value="4.8">4.8 stars and above</option>
                </select>
              </div>

              <div className="md:col-span-3">
                <label htmlFor="sort-select" className="sr-only">
                  Sort testimonials
                </label>
                <select
                  id="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-700 focus:border-blue-800 focus:outline-none"
                >
                  <option value="featured">Sort: Featured first</option>
                  <option value="helpful">Sort: Most helpful</option>
                  <option value="highest">Sort: Highest rated</option>
                  <option value="newest">Sort: Most recent</option>
                </select>
              </div>
            </div>
          </div>

          {/* Cards Grid or Empty State */}
          {filteredTestimonials.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
              <h3 className="font-display text-lg font-semibold text-slate-900">
                No matching testimonials found
              </h3>
              <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto">
                No customer stories matched your current search term or rating filter.
              </p>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="mt-5 inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-900 hover:bg-slate-50 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
                >
                  Reset all filters
                </button>
              )}
            </div>
          ) : (
            <div
              className={
                layoutMode === 'grid'
                  ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                  : 'flex flex-col gap-4'
              }
            >
              {filteredTestimonials.map((item) => (
                <TestimonialCard
                  key={item.id}
                  testimonial={item}
                  layout={layoutMode}
                  isHelpful={Boolean(helpfulIds[item.id])}
                  isNew={item.id === newlyAddedId}
                  onToggleHelpful={handleToggleHelpful}
                  onOpenDetail={(story) => setActiveModalId(story.id)}
                />
              ))}
            </div>
          )}
        </section>

        {/* Share Feedback CTA Band */}
        <section
          id="share"
          className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pb-16 pt-4"
        >
          <div className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 [text-wrap:balance]">
                Using Kestrel across your team?
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                Add your team’s review and measured outcome to our customer feedback board in under
                two minutes.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsSubmitOpen(true)}
              className="rounded-lg bg-blue-800 px-5 py-3 text-sm font-medium text-white hover:bg-blue-900 transition-colors duration-150 whitespace-nowrap shrink-0 self-start md:self-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
            >
              Submit Your Feedback
            </button>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-3">
            <span className="font-display text-sm font-bold text-slate-900">Kestrel</span>
            <span aria-hidden="true">·</span>
            <span>Verified Customer Feedback Archive</span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#featured" className="hover:text-slate-900 transition-colors">
              Featured
            </a>
            <a href="#reviews" className="hover:text-slate-900 transition-colors">
              All Reviews
            </a>
            <a href="#outcomes" className="hover:text-slate-900 transition-colors">
              Outcomes
            </a>
            <span>© 2026 Kestrel Systems Inc.</span>
          </div>
        </div>
      </footer>

      {/* Case Story Detail Modal */}
      <TestimonialModal
        testimonial={activeModalTestimonial}
        isHelpful={activeModalTestimonial ? Boolean(helpfulIds[activeModalTestimonial.id]) : false}
        onClose={() => setActiveModalId(null)}
        onPrev={() => handleModalStep(-1)}
        onNext={() => handleModalStep(1)}
        onToggleHelpful={handleToggleHelpful}
        hasMultiple={testimonials.length > 1}
      />

      {/* Interactive Feedback Submission Modal */}
      <SubmitFeedbackModal
        isOpen={isSubmitOpen}
        onClose={() => setIsSubmitOpen(false)}
        onSubmit={handleAddFeedback}
      />
    </div>
  );
}

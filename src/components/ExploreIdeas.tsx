import { useEffect, useMemo, useState } from 'react';
import { ArrowDownRight, Lightbulb, RefreshCw } from 'lucide-react';
import { motion } from 'motion/react';
import { fetchApprovedIdeas } from '../lib/api.ts';
import { INDUSTRY_CATEGORIES, type PublicIdea } from '../types/submission.ts';

interface ExploreIdeasProps {
  onShareIdeaClick: () => void;
}

export function ExploreIdeas({ onShareIdeaClick }: ExploreIdeasProps) {
  const [ideas, setIdeas] = useState<PublicIdea[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedIndustry, setSelectedIndustry] = useState<string>('All');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const loadIdeas = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchApprovedIdeas();
      setIdeas(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load community ideas.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadIdeas();
  }, []);

  const availableCategories = useMemo(() => {
    const used = new Set(ideas.map((idea) => idea.industry));
    return ['All', ...INDUSTRY_CATEGORIES.filter((cat) => used.has(cat))];
  }, [ideas]);

  const filteredIdeas = useMemo(() => {
    if (selectedIndustry === 'All') return ideas;
    return ideas.filter((idea) => idea.industry === selectedIndustry);
  }, [ideas, selectedIndustry]);

  return (
    <section
      id="explore-ideas"
      className="border-b border-neutral-200 bg-white py-20 transition-colors duration-200 dark:border-neutral-800/80 dark:bg-[#0D0E12] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wider text-blue-600 dark:text-blue-400">
              Explore Entrepreneurial Ideas
            </p>
            <h2 className="mt-2 font-display text-balance text-3xl font-bold tracking-tight text-neutral-950 dark:text-white sm:text-4xl">
              Discover Ideas. Inspire Innovation.
            </h2>
            <p className="mt-3 max-w-2xl text-base text-neutral-600 dark:text-neutral-300">
              Reviewed ventures, startup concepts, and local innovations emerging from founders
              and creators across Eluru.
            </p>
          </div>

          {ideas.length > 0 && (
            <div
              role="tablist"
              aria-label="Filter ideas by industry"
              className="flex flex-wrap items-center gap-1.5 rounded-lg bg-neutral-100 p-1 dark:bg-neutral-900"
            >
              {availableCategories.map((category) => {
                const active = selectedIndustry === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedIndustry(category)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-white text-neutral-950 shadow-sm dark:bg-neutral-800 dark:text-white'
                        : 'text-neutral-600 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="mt-12">
          {loading ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[0, 1, 2].map((skeleton) => (
                <div
                  key={skeleton}
                  className="animate-pulse rounded-xl border border-neutral-200 bg-neutral-50 p-6 dark:border-neutral-800 dark:bg-[#111216]"
                >
                  <div className="h-5 w-2/3 rounded bg-neutral-200 dark:bg-neutral-800" />
                  <div className="mt-3 h-3 w-1/2 rounded bg-neutral-200 dark:bg-neutral-800" />
                  <div className="mt-6 space-y-2">
                    <div className="h-3.5 w-full rounded bg-neutral-200 dark:bg-neutral-800" />
                    <div className="h-3.5 w-5/6 rounded bg-neutral-200 dark:bg-neutral-800" />
                    <div className="h-3.5 w-4/6 rounded bg-neutral-200 dark:bg-neutral-800" />
                  </div>
                  <div className="mt-6 h-3 w-1/3 rounded bg-neutral-200 dark:bg-neutral-800" />
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-neutral-200 bg-neutral-50 px-6 py-12 text-center dark:border-neutral-800 dark:bg-[#111216]">
              <p className="text-sm font-medium text-neutral-800 dark:text-neutral-200">{error}</p>
              <button
                type="button"
                onClick={loadIdeas}
                className="mt-4 inline-flex h-10 items-center gap-2 rounded-lg border border-neutral-300 bg-white px-4 text-xs font-semibold text-neutral-900 transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-white dark:hover:bg-neutral-800"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Retry</span>
              </button>
            </div>
          ) : ideas.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35 }}
              className="flex flex-col items-center justify-center rounded-2xl border border-neutral-200 bg-neutral-50 px-6 py-16 text-center dark:border-neutral-800 dark:bg-[#111216]"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-neutral-200 bg-white text-blue-600 dark:border-neutral-700 dark:bg-neutral-900 dark:text-blue-400">
                <Lightbulb className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-neutral-950 dark:text-white">
                Something exciting is coming. Be the first to share your idea!
              </h3>
              <p className="mt-2 max-w-md text-sm text-neutral-600 dark:text-neutral-400">
                Once our team reviews and approves community submissions, featured ideas from
                Eluru entrepreneurs will appear right here.
              </p>
              <button
                type="button"
                onClick={onShareIdeaClick}
                className="mt-6 inline-flex h-11 items-center gap-2 rounded-lg bg-blue-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
              >
                <span>Share Your Business Idea</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </motion.div>
          ) : filteredIdeas.length === 0 ? (
            <div className="rounded-2xl border border-neutral-200 bg-neutral-50 px-6 py-12 text-center dark:border-neutral-800 dark:bg-[#111216]">
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                No approved ideas found in {selectedIndustry} yet.
              </p>
              <button
                type="button"
                onClick={() => setSelectedIndustry('All')}
                className="mt-3 text-sm font-semibold text-blue-600 hover:underline dark:text-blue-400"
              >
                Show all industries
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredIdeas.map((idea) => {
                const isExpanded = expandedId === idea.id;
                return (
                  <motion.article
                    key={idea.id}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col justify-between rounded-xl border border-neutral-200 bg-neutral-50/70 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-neutral-300 dark:border-neutral-800 dark:bg-[#111216] dark:hover:border-neutral-700"
                  >
                    <div>
                      <h3 className="font-display text-lg font-bold tracking-tight text-neutral-950 dark:text-white">
                        {idea.business_name || `${idea.full_name}'s Venture`}
                      </h3>

                      <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-neutral-500 dark:text-neutral-400">
                        <span className="font-medium text-blue-600 dark:text-blue-400">
                          {idea.industry}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{idea.idea_stage}</span>
                        <span aria-hidden="true">·</span>
                        <span>{idea.location}</span>
                      </div>

                      <p
                        className={`mt-4 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300 ${
                          isExpanded ? '' : 'line-clamp-4'
                        }`}
                      >
                        {idea.business_idea}
                      </p>

                      {idea.business_idea.length > 180 && (
                        <button
                          type="button"
                          onClick={() => setExpandedId(isExpanded ? null : idea.id)}
                          className="mt-2 text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
                        >
                          {isExpanded ? 'Show less' : 'Read full idea'}
                        </button>
                      )}
                    </div>

                    <div className="mt-6 border-t border-neutral-200 pt-4 text-xs text-neutral-600 dark:border-neutral-800 dark:text-neutral-400">
                      <p className="font-medium text-neutral-900 dark:text-neutral-200">
                        Submitted by {idea.full_name}
                      </p>
                      {idea.looking_for && idea.looking_for.length > 0 && (
                        <p className="mt-1 truncate">
                          Looking for: {idea.looking_for.join(', ')}
                        </p>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

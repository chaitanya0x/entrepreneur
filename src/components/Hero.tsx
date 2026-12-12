import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Compass } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onShareIdeaClick: () => void;
}

const INSTAGRAM_URL = 'https://www.instagram.com/eluru_entrepreneur_club_2026/';
const HERO_IMAGE = '/src/assets/images/hero_eluru_founders_1797070268335.jpg';

export function Hero({ onShareIdeaClick }: HeroProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-neutral-200 bg-neutral-50 py-16 transition-colors duration-200 dark:border-neutral-800/80 dark:bg-[#09090B] sm:py-24 lg:py-28"
    >
      {/* Subtle Animated Ambient Background Shapes (Compositor-only transforms) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            x: [0, 24, 0],
            y: [0, -18, 0],
            opacity: [0.35, 0.55, 0.35],
          }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl dark:bg-blue-600/15"
        />
        <motion.div
          animate={{
            x: [0, -20, 0],
            y: [0, 22, 0],
            opacity: [0.25, 0.45, 0.25],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-32 right-0 h-[28rem] w-[28rem] rounded-full bg-amber-500/10 blur-3xl dark:bg-amber-500/10"
        />
        <div
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Core Proposition */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <p className="mb-5 text-xs font-semibold tracking-wider text-blue-600 dark:text-blue-400">
              Dreams Meet Opportunities · Proudly Growing Eluru
            </p>

            <h1 className="font-display text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-neutral-950 dark:text-white sm:text-5xl lg:text-[3.4rem]">
              Eluru&apos;s Next Big Idea Starts Here.
            </h1>

            <p className="mt-4 font-display text-base font-semibold text-neutral-800 dark:text-neutral-200 sm:text-lg">
              Uniting Entrepreneurs &amp; Aspiring Student Founders · Inspiring Ideas, Building
              Businesses
            </p>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-neutral-600 dark:text-neutral-300 sm:text-lg">
              Connecting dreamers, innovators, entrepreneurs, and future business leaders across
              Eluru. Share your ideas, discover opportunities, and become part of a growing
              entrepreneurial community.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onShareIdeaClick}
                className="inline-flex h-12 items-center gap-2 rounded-lg bg-blue-600 px-6 text-sm font-semibold text-white transition-all duration-150 hover:bg-blue-700 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500 whitespace-nowrap shrink-0"
              >
                <span>Share Your Business Idea</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-lg border border-neutral-300 bg-white px-6 text-sm font-semibold text-neutral-900 transition-colors duration-150 hover:border-neutral-400 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:border-neutral-700 dark:hover:bg-neutral-800 whitespace-nowrap shrink-0"
              >
                <span>Connect With Us</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Editorial Hero Visual */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900 sm:min-h-[360px]">
              {!imgError ? (
                <img
                  src={HERO_IMAGE}
                  alt="Founders and entrepreneurs in Eluru collaborating at a sunlit architectural studio"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="aspect-video h-full w-full object-cover lg:aspect-auto"
                />
              ) : (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center bg-gradient-to-br from-neutral-100 via-blue-50/50 to-neutral-200 p-8 text-center dark:from-neutral-900 dark:via-blue-950/30 dark:to-neutral-950">
                  <Compass className="mb-3 h-10 w-10 text-blue-600 dark:text-blue-400" />
                  <p className="font-display text-lg font-semibold text-neutral-900 dark:text-white">
                    Eluru Entrepreneur Club
                  </p>
                  <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                    Founders, Builders &amp; Innovators of Eluru
                  </p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-neutral-950/50 via-transparent to-transparent"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-medium text-white/90">
                <span>Eluru, Andhra Pradesh</span>
                <span>Community Initiative</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Audience Strip Below Hero Split */}
        <div className="mt-12 grid grid-cols-2 gap-4 border-t border-neutral-200 pt-8 dark:border-neutral-800/80 sm:grid-cols-4 lg:gap-8">
          <div>
            <p className="font-display text-sm font-semibold text-neutral-950 dark:text-white">
              Startup Founders
            </p>
            <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-400">
              Early-stage builders &amp; tech teams
            </p>
          </div>
          <div>
            <p className="font-display text-sm font-semibold text-neutral-950 dark:text-white">
              Business Owners
            </p>
            <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-400">
              Local enterprises &amp; retail leaders
            </p>
          </div>
          <div>
            <p className="font-display text-sm font-semibold text-neutral-950 dark:text-white">
              Student Innovators
            </p>
            <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-400">
              Campus thinkers with fresh ideas
            </p>
          </div>
          <div>
            <p className="font-display text-sm font-semibold text-neutral-950 dark:text-white">
              Creators &amp; Freelancers
            </p>
            <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-400">
              Independent talent open to collaborate
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

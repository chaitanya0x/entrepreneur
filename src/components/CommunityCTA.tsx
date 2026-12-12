import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';

interface CommunityCTAProps {
  onBecomeMemberClick: () => void;
}

const INSTAGRAM_URL = 'https://www.instagram.com/eluru_entrepreneur_club_2026/';

export function CommunityCTA({ onBecomeMemberClick }: CommunityCTAProps) {
  return (
    <section
      id="community-cta"
      className="border-b border-neutral-200 bg-neutral-50 py-20 transition-colors duration-200 dark:border-neutral-800/80 dark:bg-[#09090B] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-2xl border border-neutral-200 bg-white px-6 py-12 dark:border-neutral-800 dark:bg-[#111216] sm:px-12 sm:py-16"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl dark:bg-blue-600/15"
          />
          <div className="relative max-w-3xl">
            <h2 className="font-display text-balance text-3xl font-bold tracking-tight text-neutral-950 dark:text-white sm:text-4xl">
              Eluru Has Talent. Eluru Has Ideas. Let&apos;s Build the Future Together.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-600 dark:text-neutral-300 sm:text-lg">
              Your next big opportunity could begin with a simple conversation. Join a community
              that believes in ideas, innovation, and entrepreneurship.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBecomeMemberClick}
                className="inline-flex h-12 items-center gap-2 rounded-lg bg-blue-600 px-6 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500 whitespace-nowrap shrink-0"
              >
                <span>Become a Member</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-lg border border-neutral-300 bg-transparent px-6 text-sm font-semibold text-neutral-900 transition-colors duration-150 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-neutral-700 dark:text-neutral-100 dark:hover:bg-neutral-800 whitespace-nowrap shrink-0"
              >
                <span>Follow Us on Instagram</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

import { ArrowUpRight, Instagram } from 'lucide-react';
import { motion } from 'motion/react';

const INSTAGRAM_URL = 'https://www.instagram.com/eluru_entrepreneur_club_2026/';

export function InstagramSection() {
  return (
    <section
      id="contact"
      className="border-b border-neutral-200 bg-white py-16 transition-colors duration-200 dark:border-neutral-800/80 dark:bg-[#0D0E12] sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-neutral-200 bg-neutral-50 p-8 dark:border-neutral-800 dark:bg-[#111216] md:flex-row md:items-center"
        >
          <div className="flex items-start gap-5">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-neutral-200 bg-white text-neutral-900 dark:border-neutral-700 dark:bg-neutral-900 dark:text-white">
              <Instagram className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <p className="font-mono text-sm font-semibold text-blue-600 dark:text-blue-400">
                @eluru_entrepreneur_club_2026
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-neutral-950 dark:text-white">
                Stay Connected With EEC
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-base">
                Follow our journey, discover community updates, and stay connected.
              </p>
            </div>
          </div>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center gap-2 rounded-lg bg-neutral-950 px-6 text-sm font-semibold text-white transition-colors duration-150 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 whitespace-nowrap shrink-0"
          >
            <span>Connect on Instagram</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

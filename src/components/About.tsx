import { useState } from 'react';
import { Users } from 'lucide-react';
import { motion } from 'motion/react';
import { Features } from './Features.tsx';

const COMMUNITY_IMAGE = '/src/assets/images/community_meetup_collab_1797070267096.jpg';

export function About() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="about"
      className="border-b border-neutral-200 bg-white py-20 transition-colors duration-200 dark:border-neutral-800/80 dark:bg-[#0D0E12] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
        >
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wider text-blue-600 dark:text-blue-400">
              About Eluru Entrepreneur Club
            </p>
            <h2 className="mt-3 font-display text-balance text-3xl font-bold tracking-tight text-neutral-950 dark:text-white sm:text-4xl">
              More Than a Community. A Movement.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-neutral-600 dark:text-neutral-300 sm:text-lg">
              Eluru Entrepreneur Club is a community initiative designed to bring together
              ambitious individuals, entrepreneurs, innovators, and aspiring founders from across
              Eluru. Our mission is to create an environment where ideas meet opportunities,
              people connect, and businesses grow.
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-base">
              Whether you are sketching your very first startup concept in college, freelancing
              independently, or scaling an established business in Eluru, EEC gives you a
              trusted space to introduce your work and find aligned collaborators.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900">
              {!imgError ? (
                <img
                  src={COMMUNITY_IMAGE}
                  alt="Entrepreneurs, students, and business owners reviewing product sketches at a roundtable"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="aspect-[4/3] w-full object-cover"
                />
              ) : (
                <div className="flex aspect-[4/3] flex-col items-center justify-center bg-gradient-to-br from-neutral-100 to-neutral-200 p-6 text-center dark:from-neutral-900 dark:to-neutral-950">
                  <Users className="mb-3 h-9 w-9 text-blue-600 dark:text-blue-400" />
                  <p className="font-display text-base font-semibold text-neutral-900 dark:text-white">
                    Collaborative Ecosystem
                  </p>
                </div>
              )}
            </div>
          </div>
        </motion.div>

        <Features />
      </div>
    </section>
  );
}

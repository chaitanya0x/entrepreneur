import { useState } from 'react';
import { ArrowUpRight, User, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { Features } from './Features.tsx';

const COMMUNITY_IMAGE = '/src/assets/images/community_meetup_collab_1797070267096.jpg';
const FOUNDER_IMAGE = '/assets/aistudio/Warm_Portrait_with_Clasped_Hands_cc5c980c.png';
const INSTAGRAM_URL = 'https://www.instagram.com/eluru_entrepreneur_club_2026/';

export function About() {
  const [imgError, setImgError] = useState(false);
  const [founderImgError, setFounderImgError] = useState(false);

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
            <div className="mb-5 flex items-center gap-3.5">
              <div className="h-14 w-14 overflow-hidden rounded-full border border-neutral-200 bg-white dark:border-neutral-700 shrink-0">
                <img
                  src="/assets/aistudio/entreprenuer_586f0da3.jpeg"
                  alt="Eluru Entrepreneur Community official emblem"
                  className="h-full w-full scale-[1.32] object-cover"
                />
              </div>
              <div>
                <p className="text-xs font-semibold tracking-wider text-blue-600 dark:text-blue-400">
                  About Eluru Entrepreneur Club
                </p>
                <p className="mt-0.5 text-xs font-medium text-neutral-500 dark:text-neutral-400">
                  Dreams Meet Opportunities · Proudly Growing Eluru
                </p>
              </div>
            </div>
            <h2 className="font-display text-balance text-3xl font-bold tracking-tight text-neutral-950 dark:text-white sm:text-4xl">
              More Than a Community. A Movement.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-neutral-600 dark:text-neutral-300 sm:text-lg">
              Eluru Entrepreneur Club is a community initiative uniting entrepreneurs and aspiring
              student founders from across Eluru. Our mission is simple: inspiring ideas,
              building businesses, and creating an environment where dreams meet opportunities.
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

        {/* Founder & Account Handler Spotlight (Portrait on Left) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 grid grid-cols-1 items-center gap-8 border-t border-neutral-200 pt-14 dark:border-neutral-800/80 lg:grid-cols-12 lg:gap-12"
        >
          <div className="lg:col-span-4">
            <div className="mx-auto max-w-xs overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900 lg:mx-0 lg:max-w-none">
              {!founderImgError ? (
                <img
                  src={FOUNDER_IMAGE}
                  alt="Founder and Account Handler of Eluru Entrepreneur Club"
                  referrerPolicy="no-referrer"
                  onError={() => setFounderImgError(true)}
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              ) : (
                <div className="flex aspect-[4/5] flex-col items-center justify-center bg-neutral-100 p-6 text-center dark:bg-neutral-900">
                  <User className="mb-3 h-10 w-10 text-blue-600 dark:text-blue-400" />
                  <p className="font-display text-sm font-semibold text-neutral-900 dark:text-white">
                    Founder &amp; Account Handler
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-8">
            <p className="text-xs font-semibold tracking-wider text-blue-600 dark:text-blue-400">
              Community Leadership
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-neutral-950 dark:text-white sm:text-3xl">
              Founder &amp; Account Handler
            </h3>
            <p className="mt-2 text-sm font-medium text-neutral-500 dark:text-neutral-400">
              Eluru Entrepreneur Club · Eluru, Andhra Pradesh
            </p>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-neutral-600 dark:text-neutral-300 sm:text-lg">
              Dedicated to building a welcoming platform where aspiring student founders, local
              business owners, and first-time builders across Eluru can introduce their ventures,
              exchange practical guidance, and turn promising concepts into real businesses.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-neutral-300 bg-white px-4 text-xs font-semibold text-neutral-900 transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-white dark:hover:bg-neutral-800 whitespace-nowrap shrink-0"
              >
                <span>Connect via @eluru_entrepreneur_club_2026</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </motion.div>

        <Features />
      </div>
    </section>
  );
}


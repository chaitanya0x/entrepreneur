import { Instagram, Lock } from 'lucide-react';

interface FooterProps {
  onNavigate: (path: string, sectionId?: string) => void;
}

const INSTAGRAM_URL = 'https://www.instagram.com/eluru_entrepreneur_club_2026/';

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-neutral-50 py-14 transition-colors duration-200 dark:bg-[#09090B]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-neutral-200 pb-12 dark:border-neutral-800/80 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              <div className="h-12 w-12 overflow-hidden rounded-full border border-neutral-200 bg-white dark:border-neutral-700 shrink-0">
                <img
                  src="/assets/aistudio/entreprenuer_586f0da3.jpeg"
                  alt="Eluru Entrepreneur Club Logo"
                  className="h-full w-full scale-[1.32] object-cover"
                />
              </div>
              <div>
                <p className="font-display text-lg font-bold tracking-tight text-neutral-950 dark:text-white">
                  Eluru Entrepreneur Club
                </p>
                <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                  Proudly Growing Eluru
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
              Dreams Meet Opportunities · Uniting Entrepreneurs &amp; Aspiring Student Founders ·
              Inspiring Ideas, Building Businesses.
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-wider text-neutral-500 dark:text-neutral-400">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/', 'home')}
                  className="text-neutral-700 transition-colors hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-white"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/', 'about')}
                  className="text-neutral-700 transition-colors hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-white"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/', 'explore-ideas')}
                  className="text-neutral-700 transition-colors hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-white"
                >
                  Explore Ideas
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/', 'submit-idea')}
                  className="text-neutral-700 transition-colors hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-white"
                >
                  Submit Your Idea
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/', 'contact')}
                  className="text-neutral-700 transition-colors hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-white"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider text-neutral-500 dark:text-neutral-400">
              Community
            </h3>
            <div className="mt-4 space-y-3">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-sm font-medium text-neutral-700 transition-colors hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-white"
              >
                <Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>@eluru_entrepreneur_club_2026</span>
              </a>

              <div className="pt-2">
                <a
                  href="/admin"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/admin');
                  }}
                  className="inline-flex items-center gap-2 text-xs font-medium text-neutral-500 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-200"
                >
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Admin Portal</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 pt-8 text-xs text-neutral-500 dark:text-neutral-400 sm:flex-row sm:items-center">
          <p>© 2026 Eluru Entrepreneur Club. All Rights Reserved.</p>
          <p>Eluru, Andhra Pradesh</p>
        </div>
      </div>
    </footer>
  );
}

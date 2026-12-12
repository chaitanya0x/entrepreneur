import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ThemeToggle } from './ThemeToggle.tsx';
import type { Theme } from '../hooks/useTheme.ts';

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
  onNavigate: (path: string, sectionId?: string) => void;
  currentPath: string;
}

const NAV_ITEMS = [
  { label: 'Home', sectionId: 'home' },
  { label: 'About Us', sectionId: 'about' },
  { label: 'Explore Ideas', sectionId: 'explore-ideas' },
  { label: 'Join Our Community', sectionId: 'community-cta' },
  { label: 'Contact', sectionId: 'contact' },
];

export function Navbar({
  theme,
  onToggleTheme,
  onNavigate,
  currentPath,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigate('/', sectionId);
  };

  const handleJoinClick = () => {
    setMobileOpen(false);
    onNavigate('/', 'submit-idea');
  };

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200/80 bg-white/85 backdrop-blur-md transition-colors duration-200 dark:border-neutral-800/80 dark:bg-[#09090B]/85">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark + Official Logo */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
            onNavigate('/', currentPath === '/' ? 'home' : undefined);
          }}
          className="inline-flex items-center gap-3 font-display text-base font-bold tracking-tight text-neutral-950 transition-opacity hover:opacity-85 dark:text-white whitespace-nowrap shrink-0 sm:text-lg"
        >
          <span className="h-9 w-9 overflow-hidden rounded-full border border-neutral-200 bg-white dark:border-neutral-700 shrink-0">
            <img
              src="/assets/aistudio/entreprenuer_586f0da3.jpeg"
              alt="Eluru Entrepreneur Club Logo"
              className="h-full w-full scale-[1.32] object-cover"
            />
          </span>
          <span>Eluru Entrepreneur Club</span>
        </a>

        {/* Zone 2: Primary Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.sectionId}
              type="button"
              onClick={() => handleLinkClick(item.sectionId)}
              className="relative py-1 text-sm font-medium text-neutral-600 transition-colors duration-150 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:text-neutral-400 dark:hover:text-white whitespace-nowrap shrink-0"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Theme Toggle + Primary Action / Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            type="button"
            onClick={handleJoinClick}
            className="hidden h-10 items-center justify-center rounded-lg bg-blue-600 px-5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500 sm:inline-flex whitespace-nowrap shrink-0"
          >
            Join EEC
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-neutral-200 bg-white text-neutral-800 transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:bg-neutral-800 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="border-b border-neutral-200 bg-white px-4 pb-6 pt-3 dark:border-neutral-800 dark:bg-[#09090B] lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.sectionId}
                  type="button"
                  onClick={() => handleLinkClick(item.sectionId)}
                  className="flex h-11 w-full items-center rounded-lg px-3 text-left text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-100 hover:text-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-900 dark:hover:text-white"
                >
                  {item.label}
                </button>
              ))}
              <div className="mt-3 border-t border-neutral-200 pt-3 dark:border-neutral-800">
                <button
                  type="button"
                  onClick={handleJoinClick}
                  className="flex h-11 w-full items-center justify-center rounded-lg bg-blue-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                >
                  Join EEC
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

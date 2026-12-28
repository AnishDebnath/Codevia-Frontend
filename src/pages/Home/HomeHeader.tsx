import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faImage } from '@fortawesome/free-regular-svg-icons';
import {
  faBell,
  faCirclePlus,
  faClapperboard,
  faMagnifyingGlass,
  faPlus,
  faVideo,
} from '@fortawesome/free-solid-svg-icons';
import logo from '@/assets/logo.png';
import { env } from '@/config/env';

const CREATE_OPTIONS = [
  { id: 'post', label: 'Post', phrase: 'Share Post', hint: 'Share a photo or update', icon: faImage, tone: 'primary' },
  { id: 'reel', label: 'Reel', phrase: 'New Reel', hint: 'Create a short video', icon: faClapperboard, tone: 'accent' },
  { id: 'story', label: 'Story', phrase: 'Add Story', hint: 'Add to your daily story', icon: faCirclePlus, tone: 'accent' },
  { id: 'live', label: 'Live', phrase: 'Go Live', hint: 'Go live with your circle', icon: faVideo, tone: 'primary' },
] as const;

export function HomeHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (menuOpen) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % CREATE_OPTIONS.length);
    }, 2200);
    return () => window.clearInterval(timer);
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [menuOpen]);

  const currentOption = CREATE_OPTIONS[activeIndex];

  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-50 flex items-center justify-between gap-2 bg-[color-mix(in_srgb,var(--bg-primary)_92%,transparent)] px-3 py-3 backdrop-blur-md sm:gap-3 sm:px-4 md:pt-4 md:pb-3 lg:justify-end"
    >
      <a
        href="#top"
        className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-[1.125rem] font-extrabold leading-none tracking-[-0.03em] text-[var(--text-primary)] no-underline select-none sm:text-[1.2rem] lg:hidden"
      >
        <img
          src={logo}
          alt={env.appName}
          className="h-8 w-8 shrink-0 object-contain"
        />
        <span>{env.appName}</span>
      </a>

      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
        {/* Simple fixed-width Create button with cycling 2-word label */}
        <div ref={menuRef} className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-haspopup="menu"
            aria-label="Create new post, reel, or story"
            className={`inline-flex h-8 w-[108px] cursor-pointer items-center justify-between gap-2 rounded-full border px-3 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 active:scale-[0.98] sm:h-[34px] sm:w-[116px] sm:px-3.5 ${
              menuOpen
                ? 'border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-primary)]'
                : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] hover:border-[var(--text-muted)] hover:bg-[var(--bg-secondary)]'
            }`}
          >
            <span className="relative inline-flex h-5 flex-1 items-center justify-center overflow-hidden">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={menuOpen ? 'close' : currentOption.id}
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -10, opacity: 0 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="block whitespace-nowrap text-[0.8rem] font-medium leading-none tracking-[-0.01em] sm:text-[0.82rem]"
                >
                  {menuOpen ? 'Close' : currentOption.phrase}
                </motion.span>
              </AnimatePresence>
            </span>

            <FontAwesomeIcon
              icon={faPlus}
              className={`shrink-0 text-[12px] transition-all duration-200 ${
                menuOpen
                  ? 'rotate-45 text-[var(--bg-primary)]'
                  : currentOption.tone === 'accent'
                    ? 'text-[var(--accent)]'
                    : 'text-[var(--primary)]'
              }`}
            />
          </button>

          <AnimatePresence>
            {menuOpen && (
              <motion.div
                role="menu"
                aria-label="Create menu"
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.96 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="absolute right-0 z-50 mt-2 w-52 origin-top-right overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-1.5"
                style={{
                  boxShadow: '0 12px 32px rgba(15, 23, 42, 0.12)',
                }}
              >
                {CREATE_OPTIONS.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    role="menuitem"
                    onClick={() => setMenuOpen(false)}
                    className="flex w-full cursor-pointer items-center gap-3 rounded-xl border-none bg-transparent px-2.5 py-2 text-left transition-colors hover:bg-[var(--bg-secondary)]"
                  >
                    <span
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                        option.tone === 'accent'
                          ? 'bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] text-[var(--accent)]'
                          : 'bg-[color-mix(in_srgb,var(--primary)_10%,transparent)] text-[var(--primary)]'
                      }`}
                    >
                      <FontAwesomeIcon icon={option.icon} className="text-[14px]" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[0.84rem] font-semibold leading-tight text-[var(--text-primary)]">
                        {option.label}
                      </span>
                      <span className="block truncate text-[0.7rem] text-[var(--text-secondary)]">
                        {option.hint}
                      </span>
                    </span>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <button
          type="button"
          aria-label="Search"
          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-none bg-transparent text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-secondary)] hover:text-[var(--primary)] active:bg-[var(--bg-tertiary)] sm:h-[34px] sm:w-[34px]"
        >
          <FontAwesomeIcon icon={faMagnifyingGlass} className="text-[17px]" />
        </button>

        <button
          type="button"
          aria-label="Notifications"
          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-none bg-transparent text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-secondary)] hover:text-[var(--accent)] active:bg-[var(--bg-tertiary)] sm:h-[34px] sm:w-[34px]"
        >
          <FontAwesomeIcon icon={faBell} className="text-[17px]" />
        </button>
      </div>
    </motion.header>
  );
}

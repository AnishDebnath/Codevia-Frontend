import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBell,
  faMagnifyingGlass,
  faPlus,
} from '@fortawesome/free-solid-svg-icons';
import logo from '@/assets/logo.png';
import { env } from '@/config/env';

interface HomeHeaderProps {
  avatars: string[];
}

export function HomeHeader({ avatars }: HomeHeaderProps) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-20 flex items-center justify-between gap-2 px-3 py-3 sm:gap-3 sm:px-4 bg-[color-mix(in_srgb,var(--bg-primary)_92%,transparent)] backdrop-blur-md md:pt-4 md:pb-3 lg:justify-end"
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

      <div className="flex shrink-0 items-center gap-1 sm:gap-2.5">
        <div className="flex items-center">
          {avatars.map((src, index) => (
            <img
              key={src}
              src={src}
              alt={`Active friend ${index + 1}`}
              className="h-7 w-7 rounded-full object-cover border-2 border-[var(--bg-primary)] bg-[var(--bg-tertiary)] -ml-2.5 first:ml-0 sm:h-[30px] sm:w-[30px]"
            />
          ))}
          <button
            type="button"
            aria-label="Add friend"
            className="-ml-2.5 inline-flex h-[30px] w-[30px] cursor-pointer items-center justify-center rounded-full border-2 border-[var(--bg-primary)] text-white transition-all duration-200 ease-out hover:-translate-y-0.5 hover:brightness-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] active:translate-y-0 active:scale-95 active:brightness-85 sm:h-8 sm:w-8"
            style={{ background: 'var(--eq-gradient)' }}
          >
            <FontAwesomeIcon icon={faPlus} className="text-[14px]" />
          </button>
        </div>

        <button
          type="button"
          aria-label="Search"
          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-none bg-transparent text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-secondary)] active:bg-[var(--bg-tertiary)] sm:h-[34px] sm:w-[34px]"
        >
          <FontAwesomeIcon icon={faMagnifyingGlass} className="text-[18px]" />
        </button>

        <button
          type="button"
          aria-label="Notifications"
          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-none bg-transparent text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-secondary)] active:bg-[var(--bg-tertiary)] sm:h-[34px] sm:w-[34px]"
        >
          <FontAwesomeIcon icon={faBell} className="text-[18px]" />
        </button>
      </div>
    </motion.header>
  );
}

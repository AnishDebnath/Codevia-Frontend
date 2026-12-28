import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCompass as faCompassRegular,
  faCommentDots as faCommentDotsRegular,
  faUser as faUserRegular,
} from '@fortawesome/free-regular-svg-icons';
import {
  faClapperboard,
  faCompass as faCompassSolid,
  faCommentDots as faCommentDotsSolid,
  faHouse,
  faUser as faUserSolid,
} from '@fortawesome/free-solid-svg-icons';
import { cn } from '@/utils/cn';

export type NavTab = 'home' | 'discover' | 'reels' | 'chat' | 'profile';

interface BottomNavbarProps {
  activeTab: NavTab;
  onChangeTab: (tab: NavTab) => void;
}

export function BottomNavbar({
  activeTab,
  onChangeTab,
}: BottomNavbarProps) {
  const renderTab = (
    tab: NavTab,
    label: string,
    icon: typeof faHouse,
    index: number,
  ) => {
    const isActive = activeTab === tab;

    return (
      <motion.button
        key={tab}
        type="button"
        onClick={() => onChangeTab(tab)}
        aria-current={isActive ? 'page' : undefined}
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{
          duration: 0.32,
          delay: 0.06 + index * 0.07,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={cn(
          'relative flex h-12 min-w-[52px] flex-1 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-full border-none bg-transparent px-1.5 text-[0.65rem] transition-colors duration-200',
          isActive
            ? tab === 'reels'
              ? 'font-bold text-[var(--accent)]'
              : 'font-bold text-[var(--primary)]'
            : 'font-medium text-[var(--text-primary)]/75 hover:text-[var(--text-primary)]',
        )}
      >
        {isActive && (
          <motion.span
            layoutId="mobile-nav-pill"
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            className="pointer-events-none absolute inset-0 rounded-full border border-white/70 bg-white/60"
            style={{
              boxShadow:
                'inset 0 1px 0 rgba(255,255,255,0.9), 0 2px 8px rgba(15,23,42,0.08)',
            }}
          />
        )}
        <FontAwesomeIcon
          icon={icon}
          className="relative z-10 text-[18px] leading-none"
        />
        <span className="relative z-10 leading-none">{label}</span>
      </motion.button>
    );
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-[calc(14px+env(safe-area-inset-bottom,0px))] z-40 flex justify-center px-4 md:hidden">
      <nav
        aria-label="Mobile navigation"
        className="pointer-events-auto relative flex w-full max-w-[396px] items-center justify-between gap-0.5 overflow-hidden rounded-full border border-white/55 bg-[color-mix(in_srgb,var(--surface)_58%,transparent)] p-1.5"
        style={{
          backdropFilter: 'blur(24px) saturate(185%)',
          WebkitBackdropFilter: 'blur(24px) saturate(185%)',
          boxShadow:
            'inset 0 1.5px 0 rgba(255,255,255,0.75), inset 0 -1px 0 rgba(255,255,255,0.22), 0 12px 32px rgba(15,23,42,0.14)',
        }}
      >
        {/* Subtle top liquid-glass specular sheen */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent"
        />

        {renderTab('home', 'Home', faHouse, 0)}
        {renderTab(
          'discover',
          'Discover',
          activeTab === 'discover' ? faCompassSolid : faCompassRegular,
          1,
        )}
        {renderTab('reels', 'Reels', faClapperboard, 2)}
        {renderTab(
          'chat',
          'Chat',
          activeTab === 'chat' ? faCommentDotsSolid : faCommentDotsRegular,
          3,
        )}
        {renderTab(
          'profile',
          'Profile',
          activeTab === 'profile' ? faUserSolid : faUserRegular,
          4,
        )}
      </nav>
    </div>
  );
}

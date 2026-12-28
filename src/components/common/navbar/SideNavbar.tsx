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
import logo from '@/assets/logo.png';
import { env } from '@/config/env';
import { cn } from '@/utils/cn';
import type { NavTab } from './BottomNavbar';

interface SideNavbarProps {
  activeTab: NavTab;
  onChangeTab: (tab: NavTab) => void;
}

export function SideNavbar({
  activeTab,
  onChangeTab,
}: SideNavbarProps) {
  const navBtnClass = (tab: NavTab) =>
    cn(
      'inline-flex w-full cursor-pointer flex-col items-center justify-center gap-0.5 rounded-xl border-none bg-transparent px-1.5 py-2.5 text-[0.68rem] transition-colors hover:text-[var(--text-primary)] lg:flex-row lg:justify-start lg:gap-3.5 lg:rounded-[14px] lg:px-3.5 lg:py-3 lg:text-[0.96rem] lg:hover:bg-[var(--bg-secondary)]',
      activeTab === tab
        ? tab === 'reels'
          ? 'font-bold text-[var(--accent)] lg:bg-[var(--bg-secondary)]'
          : 'font-bold text-[var(--primary)] lg:bg-[var(--bg-secondary)]'
        : 'font-medium text-[var(--text-secondary)]',
    );

  return (
    <aside
      aria-label="Sidebar navigation"
      className="sticky top-0 z-30 hidden h-dvh w-20 shrink-0 flex-col items-center gap-2.5 border-r border-[var(--border)] bg-[var(--bg-primary)] px-2.5 py-5 md:flex lg:w-60 lg:items-stretch lg:gap-1.5 lg:px-[18px] lg:py-6"
    >
      <a
        href="#top"
        aria-label={env.appName}
        className="mb-4 flex shrink-0 items-center justify-center gap-2.5 text-[var(--text-primary)] no-underline lg:mb-5 lg:justify-start lg:px-3 lg:py-1.5"
      >
        <img
          src={logo}
          alt={env.appName}
          className="h-10 w-10 shrink-0 object-contain lg:h-9 lg:w-9"
        />
        <span className="hidden text-[1.3rem] font-extrabold leading-none tracking-[-0.03em] lg:inline">
          {env.appName}
        </span>
      </a>

      <button
        type="button"
        className={navBtnClass('home')}
        onClick={() => onChangeTab('home')}
        aria-current={activeTab === 'home' ? 'page' : undefined}
      >
        <FontAwesomeIcon icon={faHouse} className="text-[19px]" />
        <span>Home</span>
      </button>

      <button
        type="button"
        className={navBtnClass('discover')}
        onClick={() => onChangeTab('discover')}
        aria-current={activeTab === 'discover' ? 'page' : undefined}
      >
        <FontAwesomeIcon
          icon={activeTab === 'discover' ? faCompassSolid : faCompassRegular}
          className="text-[19px]"
        />
        <span>Discover</span>
      </button>

      <button
        type="button"
        className={navBtnClass('reels')}
        onClick={() => onChangeTab('reels')}
        aria-current={activeTab === 'reels' ? 'page' : undefined}
      >
        <FontAwesomeIcon icon={faClapperboard} className="text-[19px]" />
        <span>Reels</span>
      </button>

      <button
        type="button"
        className={navBtnClass('chat')}
        onClick={() => onChangeTab('chat')}
        aria-current={activeTab === 'chat' ? 'page' : undefined}
      >
        <FontAwesomeIcon
          icon={
            activeTab === 'chat' ? faCommentDotsSolid : faCommentDotsRegular
          }
          className="text-[19px]"
        />
        <span>Chat</span>
      </button>

      <button
        type="button"
        className={navBtnClass('profile')}
        onClick={() => onChangeTab('profile')}
        aria-current={activeTab === 'profile' ? 'page' : undefined}
      >
        <FontAwesomeIcon
          icon={activeTab === 'profile' ? faUserSolid : faUserRegular}
          className="text-[19px]"
        />
        <span>Profile</span>
      </button>
    </aside>
  );
}

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCompass as faCompassRegular,
  faCommentDots as faCommentDotsRegular,
  faUser as faUserRegular,
} from '@fortawesome/free-regular-svg-icons';
import {
  faCompass as faCompassSolid,
  faCommentDots as faCommentDotsSolid,
  faHouse,
  faPlus,
  faUser as faUserSolid,
} from '@fortawesome/free-solid-svg-icons';
import { cn } from '@/utils/cn';

export type NavTab = 'home' | 'discover' | 'chat' | 'profile';

interface BottomNavbarProps {
  activeTab: NavTab;
  onChangeTab: (tab: NavTab) => void;
  onCreate?: () => void;
}

export function BottomNavbar({
  activeTab,
  onChangeTab,
  onCreate,
}: BottomNavbarProps) {
  const navBtnClass = (tab: NavTab) =>
    cn(
      'inline-flex min-w-[52px] cursor-pointer flex-col items-center justify-center gap-0.5 rounded-xl border-none bg-transparent px-2 py-1 text-[0.68rem] transition-colors hover:text-[var(--text-primary)]',
      activeTab === tab
        ? 'font-bold text-[var(--text-primary)]'
        : 'font-medium text-[var(--text-secondary)]',
    );

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed right-0 bottom-0 left-0 z-30 flex items-center justify-around border-t border-[var(--border)] bg-[color-mix(in_srgb,var(--bg-primary)_95%,transparent)] px-3 pt-2 pb-[calc(10px+env(safe-area-inset-bottom,0px))] backdrop-blur-md md:hidden"
    >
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
        aria-label="Create post"
        onClick={onCreate}
        className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[14px] border-none text-white transition-all duration-200 ease-out hover:-translate-y-0.5 hover:brightness-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 active:translate-y-0 active:scale-95 active:brightness-85"
        style={{ background: 'var(--eq-gradient)' }}
      >
        <FontAwesomeIcon icon={faPlus} className="text-[19px]" />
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
    </nav>
  );
}

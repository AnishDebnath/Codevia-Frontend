import { Link } from 'react-router-dom';
import logo from '@/assets/logo.png';
import { env } from '@/config/env';
import { ROUTES } from '@/routes';
import { cn } from '@/utils/cn';

interface AuthHeaderProps {
  mode: 'login' | 'signup';
}

export function AuthHeader({ mode }: AuthHeaderProps) {
  return (
    <div className="w-full">
      <Link
        to={ROUTES.WELCOME}
        className="mx-auto mb-7 flex w-fit items-center gap-2.5 text-[var(--text-primary)] no-underline select-none"
      >
        <img
          src={logo}
          alt={env.appName}
          className="h-9 w-9 shrink-0 object-contain"
        />
        <span className="text-[1.5rem] font-extrabold leading-none tracking-[-0.025em]">
          {env.appName}
        </span>
      </Link>

      <div className="flex w-full items-center border-b border-[var(--border)]">
        <Link
          to={ROUTES.LOGIN}
          className={cn(
            'relative px-1 pb-2.5 mr-6 text-[0.95rem] font-semibold no-underline transition-colors',
            mode === 'login'
              ? 'text-[var(--text-primary)]'
              : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]',
          )}
        >
          Sign in
          {mode === 'login' && (
            <span className="absolute right-0 -bottom-[1px] left-0 h-[2px] rounded-full bg-[var(--text-primary)]" />
          )}
        </Link>

        <Link
          to={ROUTES.SIGNUP}
          className={cn(
            'relative px-1 pb-2.5 text-[0.95rem] font-semibold no-underline transition-colors',
            mode === 'signup'
              ? 'text-[var(--text-primary)]'
              : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]',
          )}
        >
          Sign up
          {mode === 'signup' && (
            <span className="absolute right-0 -bottom-[1px] left-0 h-[2px] rounded-full bg-[var(--text-primary)]" />
          )}
        </Link>
      </div>
    </div>
  );
}

import type { SuggestedUser } from './types';

interface SuggestedRailProps {
  users: SuggestedUser[];
  followedIds: Record<string, boolean>;
  onToggleFollow: (userId: string) => void;
}

export function SuggestedRail({
  users,
  followedIds,
  onToggleFollow,
}: SuggestedRailProps) {
  return (
    <aside
      aria-label="Suggested people"
      className="sticky top-0 hidden w-[340px] shrink-0 flex-col gap-[18px] px-6 py-5 xl:flex"
    >
      <div className="rounded-[20px] border border-[var(--border)] bg-[var(--bg-secondary)] p-4">
        <h2 className="mb-3.5 text-[0.95rem] font-bold text-[var(--text-primary)]">
          Suggested for you
        </h2>
        <div className="flex flex-col gap-3">
          {users.map((user) => {
            const isFollowing = Boolean(followedIds[user.id]);
            return (
              <div
                key={user.id}
                className="flex items-center justify-between gap-2.5"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="h-[38px] w-[38px] shrink-0 rounded-full object-cover"
                  />
                  <div className="min-w-0">
                    <div className="truncate text-[0.86rem] font-semibold text-[var(--text-primary)]">
                      {user.name}
                    </div>
                    <div className="truncate text-[0.75rem] text-[var(--text-secondary)]">
                      {user.handle}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleFollow(user.id)}
                  className="shrink-0 cursor-pointer rounded-full border-none bg-[var(--primary)] px-3.5 py-1.5 text-[0.78rem] font-semibold text-white transition-colors hover:bg-[var(--primary-hover)]"
                >
                  {isFollowing ? 'Following' : 'Follow'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </aside>
  );
}

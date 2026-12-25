interface SocialAuthButtonsProps {
  label: string;
  onSocialClick?: (provider: 'google' | 'microsoft') => void;
}

export function SocialAuthButtons({
  label,
  onSocialClick,
}: SocialAuthButtonsProps) {
  return (
    <div className="w-full">
      <div className="my-5 flex items-center gap-3">
        <span className="h-px flex-1 bg-[var(--border)]" />
        <span className="text-[0.8rem] font-medium text-[var(--text-secondary)] whitespace-nowrap">
          {label}
        </span>
        <span className="h-px flex-1 bg-[var(--border)]" />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => onSocialClick?.('google')}
          className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 text-[0.86rem] font-medium text-[var(--text-primary)] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[var(--text-muted)] hover:bg-[var(--bg-secondary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] active:translate-y-0 active:scale-[0.985]"
        >
          <span className="text-[1rem] font-extrabold leading-none">
            <span className="text-[#4285F4]">G</span>
          </span>
          <span>Google</span>
        </button>

        <button
          type="button"
          onClick={() => onSocialClick?.('microsoft')}
          className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 text-[0.86rem] font-medium text-[var(--text-primary)] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[var(--text-muted)] hover:bg-[var(--bg-secondary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] active:translate-y-0 active:scale-[0.985]"
        >
          <span
            aria-hidden="true"
            className="grid h-3.5 w-3.5 grid-cols-2 gap-[1.5px]"
          >
            <span className="bg-[#F25022]" />
            <span className="bg-[#7FBA00]" />
            <span className="bg-[#00A4EF]" />
            <span className="bg-[#FFB900]" />
          </span>
          <span>Microsoft</span>
        </button>
      </div>
    </div>
  );
}

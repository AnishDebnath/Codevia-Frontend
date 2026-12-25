import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faEyeSlash } from '@fortawesome/free-regular-svg-icons';

interface FloatingInputProps {
  id: string;
  label: string;
  type?: 'text' | 'email' | 'password';
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  autoComplete?: string;
}

export function FloatingInput({
  id,
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  autoComplete,
}: FloatingInputProps) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const resolvedType = isPassword && showPassword ? 'text' : type;

  return (
    <div className="relative w-full pt-2">
      <label
        htmlFor={id}
        className="absolute top-0 left-3 z-10 bg-[var(--bg-primary)] px-1.5 text-[0.75rem] font-medium text-[var(--text-secondary)] md:bg-[var(--surface)]"
      >
        {label}
      </label>
      <div className="relative flex items-center">
        <input
          id={id}
          type={resolvedType}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className="h-12 w-full rounded-xl border border-[var(--border)] bg-transparent px-4 text-[0.9375rem] text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--primary)]"
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            className="absolute right-3 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-none bg-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          >
            <FontAwesomeIcon
              icon={showPassword ? faEyeSlash : faEye}
              className="text-[15px]"
            />
          </button>
        )}
      </div>
    </div>
  );
}

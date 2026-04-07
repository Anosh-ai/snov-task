import { cn } from '../../utils/cn';

export function AuthDarkInput({
  icon: Icon,
  error,
  className,
  inputClassName,
  rightSlot,
  ...props
}) {
  return (
    <div className={cn('space-y-1.5', className)}>
      <div
        className={cn(
          'flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 transition-colors focus-within:border-[#00D1FF]/40 focus-within:ring-1 focus-within:ring-[#00D1FF]/20',
          error && 'border-red-500/50 ring-1 ring-red-500/20'
        )}
      >
        {Icon ? (
          <Icon className="h-5 w-5 shrink-0 text-white/50" aria-hidden />
        ) : null}
        <input
          className={cn(
            'min-w-0 flex-1 border-0 bg-transparent text-sm text-white placeholder:text-white/45 focus:outline-none focus:ring-0',
            inputClassName
          )}
          {...props}
        />
        {rightSlot}
      </div>
      {error ? <p className="text-xs text-red-400">{error}</p> : null}
    </div>
  );
}

export function AuthOrDivider() {
  return (
    <div className="relative py-1">
      <div className="absolute inset-0 flex items-center" aria-hidden>
        <span className="w-full border-t border-white/10" />
      </div>
      <div className="relative flex justify-center text-xs">
        <span className="bg-[#15131D] px-3 font-medium uppercase tracking-wider text-[#949494]">
          or
        </span>
      </div>
    </div>
  );
}

export function AuthSocialLogin() {
  return (
    <div className="space-y-3">
      <button
        type="button"
        className="flex w-full items-center justify-center gap-3 rounded-xl border border-white/14 bg-white/[0.04] py-3 text-sm font-medium text-white transition-colors hover:border-white/22 hover:bg-white/[0.06]"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-xs font-bold text-[#0B0F19]">
          G
        </span>
        Continue with Google
      </button>
      <button
        type="button"
        className="flex w-full items-center justify-center gap-3 rounded-xl border border-white/14 bg-white/[0.04] py-3 text-sm font-medium text-white transition-colors hover:border-white/22 hover:bg-white/[0.06]"
      >
        <svg
          className="h-5 w-5 text-white"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden
        >
          <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
        </svg>
        Continue with Apple
      </button>
    </div>
  );
}

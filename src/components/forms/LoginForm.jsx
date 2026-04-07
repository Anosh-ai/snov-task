import { useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Mail, Eye, EyeOff, UserRound } from 'lucide-react';
import { useLoginMutation } from '../../store/api/authApi';
import { setCredentials } from '../../store/slices/authSlice';
import { cn } from '../../utils/cn';

const ACCENT = '#D7FF00';
const INPUT_BG = '#2A2D34';

function AiAssistField({ error: errorText, trailing, className, ...props }) {
  const inputRef = useRef(null);
  return (
    <div className={cn('space-y-1.5', className)}>
      <div
        className={cn(
          'flex items-center gap-3 rounded-xl border border-white/[0.08] px-4 py-3.5 transition-colors focus-within:border-[#D7FF00]/35 cursor-text',
          errorText ? 'border-red-500/55' : ''
        )}
        style={{ backgroundColor: INPUT_BG }}
      >
        <input
          ref={inputRef}
          className="min-w-0 flex-1 border-0 bg-transparent text-sm text-white placeholder:text-white/45 outline-none focus:ring-0 w-full"
          {...props}
        />
        <span className="shrink-0 text-white/75 [&_button]:pointer-events-auto [&_button]:text-white/75 [&_svg]:pointer-events-none">
          {trailing}
        </span>
      </div>
      {errorText ? <p className="text-xs text-red-400">{errorText}</p> : null}
    </div>
  );
}

function OrContinueDivider() {
  return (
    <div className="relative py-5">
      <div className="absolute inset-0 flex items-center" aria-hidden>
        <div className="w-full border-t border-white/10" />
      </div>
      <p
        className="relative mx-auto w-max px-4 text-center text-xs text-white/45"
        style={{ backgroundColor: '#0B0E14' }}
      >
        Or continue with
      </p>
    </div>
  );
}

const LoginForm = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [redirecting, setRedirecting] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [login, { isLoading }] = useLoginMutation();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';

    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      const result = await login(formData).unwrap();
      dispatch(setCredentials(result));
      setRedirecting(true);
      setTimeout(() => {
        // Go to main website after login
        navigate('/', { replace: true });
      }, 900);
    } catch {
      setErrors({ submit: 'Invalid email or password' });
    }
  };

  const loginWithDemoUser = async () => {
    if (redirecting || isLoading) return;
    const demo = { email: 'user@demo.com', password: 'user123' };
    setFormData(demo);
    setErrors({});
    try {
      const result = await login(demo).unwrap();
      dispatch(setCredentials(result));
      setRedirecting(true);
      setTimeout(() => {
        navigate('/', { replace: true });
      }, 900);
    } catch {
      setErrors({ submit: 'Invalid email or password' });
    }
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col font-sans">
      <header className="mb-8 text-center md:text-left">
        <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Login
        </h1>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-white/65 sm:text-base">
          Chat, Connect, Cherish - Your AI Bestie Awaits.
        </p>
      </header>

      <div className="mb-4 flex items-center justify-end">
        <button
          type="button"
          onClick={loginWithDemoUser}
          disabled={redirecting || isLoading}
          className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-sm font-semibold text-white/85 transition hover:bg-white/[0.06] disabled:opacity-60"
          title="Login with demo user"
        >
          <span className="grid h-8 w-8 place-items-center rounded-full bg-black/25">
            <UserRound className="h-4 w-4" />
          </span>
          Demo login
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {redirecting ? (
          <div className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white/80">
            Login successful. Redirecting…
          </div>
        ) : null}

        <AiAssistField
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
          placeholder="Enter your email"
          autoComplete="email"
          trailing={<Mail className="h-5 w-5" strokeWidth={1.75} />}
          disabled={redirecting}
        />

        <AiAssistField
          type={showPassword ? 'text' : 'password'}
          name="password"
          value={formData.password}
          onChange={handleChange}
          error={errors.password}
          placeholder="Enter your password"
          autoComplete="current-password"
          trailing={
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              className="rounded-md p-0.5 text-white/75 transition-colors hover:bg-white/10 hover:text-white"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              disabled={redirecting}
            >
              {showPassword ? (
                <EyeOff className="h-5 w-5" strokeWidth={1.75} />
              ) : (
                <Eye className="h-5 w-5" strokeWidth={1.75} />
              )}
            </button>
          }
          disabled={redirecting}
        />

        <div className="flex items-center justify-end pt-1">
          <a
            href="#"
            className="text-sm font-semibold hover:underline"
            style={{ color: ACCENT }}
            onClick={(e) => e.preventDefault()}
          >
            Forgot Password?
          </a>
        </div>

        {errors.submit ? (
          <p className="text-sm text-red-400">{errors.submit}</p>
        ) : null}

        <button
          type="submit"
          disabled={isLoading || redirecting}
          className="mt-2 flex h-12 w-full items-center justify-center rounded-xl text-sm font-bold text-black shadow-[0_12px_32px_-12px_rgba(215,255,0,0.45)] transition hover:brightness-95 disabled:opacity-60"
          style={{ backgroundColor: ACCENT }}
        >
          {isLoading || redirecting ? (
            <span className="inline-flex items-center gap-2 text-black">
              <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden>
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                />
              </svg>
              Redirecting…
            </span>
          ) : (
            'Login'
          )}
        </button>
      </form>

      <OrContinueDivider />

      {/* Desktop / tablet: neon yellow row */}
      <div className="hidden gap-3 sm:grid sm:grid-cols-2">
        <button
          type="button"
          className="flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold text-black transition hover:brightness-95"
          style={{ backgroundColor: ACCENT }}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black/10 text-xs font-extrabold">
            G
          </span>
          Google
        </button>
        <button
          type="button"
          className="flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold text-black transition hover:brightness-95"
          style={{ backgroundColor: ACCENT }}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black/10 text-xs font-extrabold">
            f
          </span>
          Facebook
        </button>
      </div>

      {/* Mobile: stacked dark chips + yellow ring icons */}
      <div className="grid gap-3 sm:hidden">
        <button
          type="button"
          className="flex w-full items-center gap-3 rounded-xl border border-white/10 px-4 py-3.5 text-left text-sm font-semibold text-white transition hover:bg-white/[0.04]"
          style={{ backgroundColor: INPUT_BG }}
        >
          <span
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 bg-black/20 text-sm font-bold text-white"
            style={{ borderColor: ACCENT }}
          >
            G
          </span>
          Continue with Google
        </button>
        <button
          type="button"
          className="flex w-full items-center gap-3 rounded-xl border border-white/10 px-4 py-3.5 text-left text-sm font-semibold text-white transition hover:bg-white/[0.04]"
          style={{ backgroundColor: INPUT_BG }}
        >
          <span
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 bg-black/20 text-sm font-bold text-white"
            style={{ borderColor: ACCENT }}
          >
            f
          </span>
          Continue with Facebook
        </button>
      </div>
    </div>
  );
};

export default LoginForm;

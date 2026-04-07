import { Outlet, Link, useLocation } from 'react-router-dom';
import { Bot, X } from 'lucide-react';
import aiImage5 from '../assets/ai5.png';

/** Marketing shell (register + other auth) */
const BRAND_BG = '#0B0F19';

const siteShellStyle = {
  backgroundColor: BRAND_BG,
  backgroundImage:
    'radial-gradient(1200px 700px at 30% -20%, rgba(108,92,231,0.25), transparent 60%), radial-gradient(900px 600px at 100% 10%, rgba(0,209,255,0.16), transparent 55%), radial-gradient(800px 600px at 0% 90%, rgba(108,92,231,0.18), transparent 55%)',
};

function AuthHeroIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-[280px] md:max-w-[320px]">
      <div
        className="pointer-events-none absolute -inset-8 rounded-full opacity-80 blur-3xl"
        style={{
          background:
            'radial-gradient(closest-side, rgba(108,92,231,0.35), rgba(0,209,255,0.12), transparent 72%)',
        }}
      />
      <svg
        viewBox="0 0 320 300"
        className="relative w-full drop-shadow-[0_24px_60px_rgba(0,0,0,0.5)]"
        aria-hidden
      >
        <defs>
          <radialGradient id="authBotSheenReg" cx="32%" cy="28%" r="68%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="40%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="160" cy="258" rx="118" ry="28" fill="rgba(0,209,255,0.07)" />
        <ellipse cx="160" cy="250" rx="102" ry="22" fill="rgba(108,92,231,0.14)" />
        <path d="M88 210 L232 210 L228 228 L92 228 Z" fill="#8b95a8" />
        <rect
          x="102"
          y="168"
          width="116"
          height="44"
          rx="6"
          fill="#b8c2d4"
          stroke="#0B0F19"
          strokeWidth="3"
        />
        <rect
          x="110"
          y="176"
          width="100"
          height="28"
          rx="4"
          fill="#0B0F19"
          opacity="0.88"
        />
        <circle cx="128" cy="190" r="3.5" fill="#00D1FF" opacity="0.95" />
        <circle cx="160" cy="190" r="3.5" fill="#6C5CE7" opacity="0.95" />
        <circle cx="192" cy="190" r="3.5" fill="#f472b6" opacity="0.9" />
        <ellipse cx="160" cy="204" rx="58" ry="12" fill="rgba(0,0,0,0.38)" />
        <circle
          cx="160"
          cy="118"
          r="74"
          fill="#dce63a"
          stroke="#0B0F19"
          strokeWidth="4"
        />
        <circle cx="160" cy="118" r="74" fill="url(#authBotSheenReg)" opacity="0.55" />
        <line
          x1="160"
          y1="44"
          x2="160"
          y2="56"
          stroke="#0B0F19"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="160" cy="38" r="7" fill="#00D1FF" stroke="#0B0F19" strokeWidth="3" />
        <rect
          x="116"
          y="82"
          width="88"
          height="58"
          rx="16"
          fill="#0B0F19"
          opacity="0.92"
        />
        <rect x="126" y="94" width="26" height="18" rx="6" fill="#00D1FF" opacity="0.92" />
        <rect x="168" y="94" width="26" height="18" rx="6" fill="#f472b6" opacity="0.9" />
        <path
          d="M88 128 Q68 148 76 172"
          stroke="#0B0F19"
          strokeWidth="5"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M232 128 Q252 148 244 172"
          stroke="#0B0F19"
          strokeWidth="5"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

/** AI Assist reference: purple panel + asset, dark form column */
function LoginAiAssistShell() {
  return (
    <div className="min-h-screen bg-[#0B0E14] text-white antialiased">
      <div className="mx-auto flex min-h-screen w-full max-w-5xl items-center justify-center px-3 py-6 sm:px-5 md:py-10 lg:px-8">
        <div className="flex w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0B0E14] shadow-[0_24px_80px_rgba(0,0,0,0.65)] lg:min-h-[560px] lg:flex-row lg:rounded-3xl">
          {/* Illustration — top on mobile, left on desktop */}
          <aside className="relative order-1 flex flex-col items-center justify-end bg-[#302B63] px-5 pb-5 pt-8 sm:px-8 sm:pb-6 sm:pt-10 lg:order-1 lg:w-[47%] lg:justify-between lg:py-10">
            <div
              className="pointer-events-none absolute inset-0 opacity-40"
              style={{
                background:
                  'radial-gradient(500px 280px at 50% 20%, rgba(0,0,0,0.2), transparent 60%)',
              }}
              aria-hidden
            />
            <img
              src={aiImage5}
              alt="AI Assist"
              className="relative z-10 w-full h-[520px] max-w-[260px] object-contain drop-shadow-[0_56px_8px_rgba(0,0,0,0.55)] sm:max-w-[300px] lg:max-w-[min(100%,320px)]"
              width={320}
              height={620}
            />
            {/* <div className="relative z-10 mt-5 flex w-full max-w-[200px] justify-start sm:max-w-[240px] lg:mt-8 lg:max-w-none">
              <div
                className="h-1.5 w-[4.5rem] rounded-full bg-[#22c55e] shadow-[0_0_12px_rgba(34,197,94,0.45)]"
                aria-hidden
              />
            </div> */}
          </aside>

          <div className="order-2 flex min-h-0 flex-1 flex-col bg-[#0B0E14] lg:order-2">
            <div className="flex min-h-0 flex-1 flex-col px-5 py-8 sm:px-8 lg:px-11 lg:py-11">
              <Outlet />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function RegisterMarketingShell() {
  return (
    <div className="min-h-screen text-white" style={siteShellStyle}>
      <div className="flex min-h-screen items-center justify-center p-4 py-8 sm:p-6 md:py-10">
        <div className="flex w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0B0F19]/80 shadow-[0_30px_90px_-40px_rgba(0,209,255,0.35)] ring-1 ring-white/5 backdrop-blur-sm lg:min-h-[600px] lg:flex-row">
          <div className="relative order-2 flex flex-col justify-between overflow-hidden border-white/10 px-8 py-8 sm:px-10 lg:order-1 lg:w-[44%] lg:border-r lg:py-10">
            <div
              className="pointer-events-none absolute inset-0 opacity-90"
              style={{
                background:
                  'radial-gradient(700px 420px at 20% 20%, rgba(108,92,231,0.22), transparent 60%), radial-gradient(600px 400px at 80% 60%, rgba(0,209,255,0.12), transparent 55%)',
              }}
              aria-hidden
            />
            <div className="relative z-10">
              <h2 className="text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl md:text-4xl">
                Unlock the power of AI
              </h2>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/70 sm:text-base">
                Chat with the smartest AI - Experience the power of AI with us
              </p>
            </div>
            <div className="relative z-10 mt-8 flex justify-center lg:mt-10 lg:justify-start">
              <AuthHeroIllustration />
            </div>
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0B0F19] to-transparent opacity-95 lg:h-32"
              aria-hidden
            />
          </div>

          <div className="relative order-1 flex flex-1 flex-col bg-[#0d1222] lg:order-2">
            <div className="flex items-center justify-between px-6 pt-6 sm:px-10 sm:pt-8">
              <Link
                to="/"
                className="group flex items-center gap-3 rounded-xl outline-none ring-offset-2 ring-offset-[#0d1222] focus-visible:ring-2 focus-visible:ring-[#00D1FF]/60"
              >
                <span className="relative grid h-10 w-10 place-items-center rounded-2xl bg-white/[0.06] ring-1 ring-white/10">
                  <span
                    className="absolute inset-0 rounded-2xl opacity-70 blur-md transition-opacity group-hover:opacity-90"
                    style={{
                      background:
                        'radial-gradient(60% 60% at 50% 40%, rgba(108,92,231,0.75), rgba(0,209,255,0.28) 70%, transparent 100%)',
                    }}
                  />
                  <Bot className="relative h-5 w-5 text-white/90" aria-hidden />
                </span>
                <span className="text-lg font-bold tracking-tight text-white">
                  SnovHub
                </span>
              </Link>
              <Link
                to="/"
                className="rounded-lg p-2 text-white/55 transition-colors hover:bg-white/5 hover:text-white"
                aria-label="Close"
              >
                <X className="h-5 w-5" strokeWidth={1.75} />
              </Link>
            </div>
            <div className="flex flex-1 flex-col px-6 pb-8 pt-4 sm:px-10 sm:pb-10">
              <Outlet />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AuthLayout() {
  const { pathname } = useLocation();
  if (pathname === '/login' || pathname === '/register') return <LoginAiAssistShell />;
  return <RegisterMarketingShell />;
}

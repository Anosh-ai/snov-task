import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll } from "framer-motion";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  ArrowRight,
  BarChart3,
  Blocks,
  Bot,
  Brain,
  Check,
  ChevronDown,
  Command,
  CreditCard,
  FileText,
  Gauge,
  Globe,
  GraduationCap,
  Handshake,
  Headphones,
  Lock,
  Menu,
  MessageSquareText,
  Plug,
  Rocket,
  ShieldCheck,
  Sparkles,
  X,
  Zap,
} from "lucide-react";
import { logout, selectIsAuthenticated } from "../store/slices/authSlice";

const BRAND = {
  bg: "#0B0F19",
  primary: "#6C5CE7",
  accent: "#00D1FF",
};

const containerMax = "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8";

function cn(...parts) {
  return parts.filter(Boolean).join(" ");
}

const MotionLink = motion(Link);

function useIsScrolled(threshold = 12) {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const unsub = scrollY.on("change", (v) => setScrolled(v > threshold));
    return () => unsub();
  }, [scrollY, threshold]);

  return scrolled;
}

function useCursorGlow(enabled = true) {
  const ref = useRef(null);
  const rafRef = useRef(0);

  useEffect(() => {
    if (!enabled) return;
    const el = ref.current;
    if (!el) return;

    const onMove = (e) => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        el.style.setProperty("--x", `${x}px`);
        el.style.setProperty("--y", `${y}px`);
      });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [enabled]);

  return ref;
}

function Section({ id, eyebrow, title, description, children }) {
  const reduceMotion = useReducedMotion();

  return (
    <section id={id} className="relative py-16 sm:py-20">
      <div className={containerMax}>
        {(eyebrow || title || description) && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="mx-auto max-w-2xl text-center"
          >
            {eyebrow ? (
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium tracking-wide text-white/70">
                <Sparkles className="h-3.5 w-3.5 text-white/60" />
                <span>{eyebrow}</span>
              </div>
            ) : null}
            {title ? (
              <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                {title}
              </h2>
            ) : null}
            {description ? (
              <p className="mt-3 text-pretty text-base leading-relaxed text-white/70 sm:text-lg">
                {description}
              </p>
            ) : null}
          </motion.div>
        )}
        <div className={cn(title || description ? "mt-10 sm:mt-12" : "", "")}>
          {children}
        </div>
      </div>
    </section>
  );
}

function GradientBorder({ className, children }) {
  return (
    <div
      className={cn(
        "group relative rounded-2xl p-[1px]",
        "bg-gradient-to-b from-white/14 via-white/6 to-white/10",
        "hover:from-white/20 hover:via-white/8 hover:to-white/14",
        className
      )}
    >
      <div className="relative rounded-2xl bg-white/[0.03] backdrop-blur-xl">
        {children}
      </div>
    </div>
  );
}

function PrimaryButton({ children, className, ...props }) {
  return (
    <motion.a
      whileHover={{ y: -1 }}
      whileTap={{ y: 0 }}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold",
        "text-white shadow-[0_12px_30px_-14px_rgba(108,92,231,0.75)]",
        "bg-gradient-to-r from-[#6C5CE7] via-[#6C5CE7] to-[#00D1FF]",
        "hover:shadow-[0_16px_38px_-16px_rgba(0,209,255,0.65)]",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D1FF]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F19]",
        className
      )}
      {...props}
    >
      {children}
      <ArrowRight className="h-4 w-4 opacity-90" />
    </motion.a>
  );
}

function OutlineButton({ children, className, ...props }) {
  return (
    <motion.a
      whileHover={{ y: -1 }}
      whileTap={{ y: 0 }}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white",
        "border border-white/14 bg-white/[0.03] backdrop-blur",
        "hover:border-white/22 hover:bg-white/[0.06]",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F19]",
        className
      )}
      {...props}
    >
      {children}
    </motion.a>
  );
}

function LogoMark() {
  return (
    <div className="flex items-center gap-3">
      <div className="relative grid h-10 w-10 place-items-center rounded-2xl bg-white/[0.06] ring-1 ring-white/10">
        <div
          className="absolute inset-0 rounded-2xl opacity-70 blur-md"
          style={{
            background:
              "radial-gradient(60% 60% at 50% 40%, rgba(108,92,231,0.7), rgba(0,209,255,0.25) 70%, transparent 100%)",
          }}
        />
        <Command className="relative h-5 w-5 text-white/90" />
      </div>
      <div className="leading-tight">
        <div className="text-sm font-semibold tracking-tight text-white">
          AI Agent Platform
        </div>
        <div className="text-xs text-white/55">Agents • RAG • Automation</div>
      </div>
    </div>
  );
}

function Navbar() {
  const scrolled = useIsScrolled(10);
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch();
  const isAuthenticated = useSelector(selectIsAuthenticated);

  const links = [
    { label: "Product", href: "#product" },
    { label: "Solutions", href: "#solutions" },
    { label: "Pricing", href: "#pricing" },
    { label: "Docs", href: "#docs" },
    { label: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div className={cn(containerMax, "pointer-events-auto")}>
        <motion.nav
          initial={false}
          animate={{
            y: 0,
            backgroundColor: scrolled ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.00)",
            borderColor: scrolled ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.00)",
            boxShadow: scrolled ? "0 10px 30px rgba(0,0,0,0.25)" : "0 0 0 rgba(0,0,0,0)",
          }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className={cn(
            "mt-4 flex items-center justify-between rounded-2xl border px-4 py-3 backdrop-blur-xl sm:px-5",
            scrolled ? "" : ""
          )}
        >
          <a href="#top" className="focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30 rounded-xl">
            <LogoMark />
          </a>

          <div className="hidden items-center gap-7 lg:flex">
            <div className="flex items-center gap-6">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="text-sm font-medium text-white/70 hover:text-white transition-colors"
                >
                  {l.label}
                </a>
              ))}
            </div>
            <div className="flex items-center gap-3">
              {isAuthenticated ? (
                <button
                  type="button"
                  onClick={() => dispatch(logout())}
                  className={cn(
                    "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white",
                    "border border-white/14 bg-white/[0.03] backdrop-blur",
                    "hover:border-white/22 hover:bg-white/[0.06]",
                    "focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F19]"
                  )}
                >
                  Logout
                </button>
              ) : (
                <>
                  <MotionLink
                    to="/login"
                    className={cn(
                      "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white",
                      "border border-white/14 bg-white/[0.03] backdrop-blur",
                      "hover:border-white/22 hover:bg-white/[0.06]",
                      "focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F19]"
                    )}
                  >
                    Login
                  </MotionLink>
                  <MotionLink
                    to="/register"
                    className={cn(
                      "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold",
                      "text-white shadow-[0_12px_30px_-14px_rgba(108,92,231,0.75)]",
                      "bg-gradient-to-r from-[#6C5CE7] via-[#6C5CE7] to-[#00D1FF]",
                      "hover:shadow-[0_16px_38px_-16px_rgba(0,209,255,0.65)]",
                      "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D1FF]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F19]"
                    )}
                  >
                    Get Started
                    <ArrowRight className="h-4 w-4 opacity-90" />
                  </MotionLink>
                </>
              )}
            </div>
          </div>

          <button
            type="button"
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.03] text-white/80 hover:bg-white/[0.06] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </motion.nav>
      </div>

      {open ? (
        <div className="pointer-events-auto fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className={cn(containerMax, "relative mt-4")}
          >
            <div className="rounded-2xl border border-white/12 bg-[#0B0F19]/90 p-4 shadow-[0_18px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <LogoMark />
                <button
                  type="button"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.03] text-white/80 hover:bg-white/[0.06]"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-4 grid gap-2">
                {links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-sm font-medium text-white/80 hover:bg-white/[0.05]"
                  >
                    <span>{l.label}</span>
                    <ChevronDown className="h-4 w-4 -rotate-90 opacity-70" />
                  </a>
                ))}
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {isAuthenticated ? (
                  <button
                    type="button"
                    onClick={() => {
                      dispatch(logout());
                      setOpen(false);
                    }}
                    className={cn(
                      "inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white",
                      "border border-white/14 bg-white/[0.03] backdrop-blur",
                      "hover:border-white/22 hover:bg-white/[0.06]"
                    )}
                  >
                    Logout
                  </button>
                ) : (
                  <>
                    <MotionLink
                      to="/login"
                      onClick={() => setOpen(false)}
                      className={cn(
                        "inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white",
                        "border border-white/14 bg-white/[0.03] backdrop-blur",
                        "hover:border-white/22 hover:bg-white/[0.06]"
                      )}
                    >
                      Login
                    </MotionLink>
                    <MotionLink
                      to="/register"
                      onClick={() => setOpen(false)}
                      className={cn(
                        "inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white",
                        "bg-gradient-to-r from-[#6C5CE7] via-[#6C5CE7] to-[#00D1FF]",
                        "shadow-[0_12px_30px_-14px_rgba(108,92,231,0.75)]",
                        "hover:shadow-[0_16px_38px_-16px_rgba(0,209,255,0.65)]"
                      )}
                    >
                      Get Started
                    </MotionLink>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      ) : null}
    </div>
  );
}

function FloatingBlobs() {
  const reduceMotion = useReducedMotion();
  const blobs = useMemo(
    () => [
      {
        className: "left-[-120px] top-[-80px] h-[280px] w-[280px] sm:h-[380px] sm:w-[380px]",
        gradient:
          "radial-gradient(closest-side, rgba(108,92,231,0.55), rgba(108,92,231,0.18), transparent 70%)",
        duration: 16,
      },
      {
        className: "right-[-120px] top-[40px] h-[260px] w-[260px] sm:h-[360px] sm:w-[360px]",
        gradient:
          "radial-gradient(closest-side, rgba(0,209,255,0.42), rgba(0,209,255,0.15), transparent 70%)",
        duration: 18,
      },
      {
        className: "left-[30%] bottom-[-140px] h-[320px] w-[320px] sm:h-[420px] sm:w-[420px]",
        gradient:
          "radial-gradient(closest-side, rgba(108,92,231,0.35), rgba(0,209,255,0.10), transparent 72%)",
        duration: 22,
      },
    ],
    []
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {blobs.map((b, i) => (
        <motion.div
          // eslint-disable-next-line react/no-array-index-key
          key={i}
          className={cn("absolute rounded-full blur-2xl", b.className)}
          style={{ background: b.gradient }}
          animate={
            reduceMotion
              ? undefined
              : { y: [0, -16, 0, 10, 0], x: [0, 10, 0, -8, 0] }
          }
          transition={
            reduceMotion
              ? undefined
              : { duration: b.duration, repeat: Infinity, ease: "easeInOut" }
          }
        />
      ))}
    </div>
  );
}

function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="top" className="relative pt-28 sm:pt-32">
      <div className={containerMax}>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 22 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-white/70">
              <Zap className="h-3.5 w-3.5 text-white/60" />
              <span>RAG + automation + analytics, unified</span>
            </div>
            <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Build Intelligent AI Agents That Work For You
            </h1>
            <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-white/70 sm:text-lg">
              Create, train, and deploy AI agents across channels with automation and analytics.
              Ship confidently with monitoring, escalation, and billing built-in.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <PrimaryButton href="/register">Get Started Free</PrimaryButton>
              <OutlineButton href="#demo" className="group">
                <span className="inline-flex items-center gap-2">
                  <span>Watch Demo</span>
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg border border-white/12 bg-white/[0.03] group-hover:bg-white/[0.06]">
                    <ArrowRight className="h-4 w-4 -rotate-45 opacity-80" />
                  </span>
                </span>
              </OutlineButton>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4 max-w-xl">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 backdrop-blur">
                <div className="text-sm font-semibold text-white">2–6x</div>
                <div className="text-xs text-white/60">faster support resolution</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 backdrop-blur">
                <div className="text-sm font-semibold text-white">95%</div>
                <div className="text-xs text-white/60">deflection with smart routing</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 backdrop-blur">
                <div className="text-sm font-semibold text-white">SOC2-ready</div>
                <div className="text-xs text-white/60">security-first foundation</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 22 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: "easeOut", delay: 0.08 }}
            className="lg:col-span-6"
          >
            <GradientBorder className="shadow-[0_30px_90px_-70px_rgba(0,209,255,0.65)]">
              <div className="relative overflow-hidden rounded-2xl p-5 sm:p-6">
                <div className="absolute inset-0 opacity-80">
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "radial-gradient(1200px 500px at 70% 10%, rgba(108,92,231,0.25), transparent 60%), radial-gradient(900px 500px at 20% 80%, rgba(0,209,255,0.16), transparent 55%)",
                    }}
                  />
                </div>

                <div className="relative">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-2xl bg-white/[0.06] ring-1 ring-white/10 grid place-items-center">
                        <Bot className="h-5 w-5 text-white/90" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-white">
                          Agent Console
                        </div>
                        <div className="text-xs text-white/60">
                          Live • RAG • Actions • Escalation
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90 shadow-[0_0_18px_rgba(52,211,153,0.65)]" />
                      <span className="text-xs text-white/55">Healthy</span>
                    </div>
                  </div>

                  <div className="mt-5 grid gap-4 sm:grid-cols-12">
                    <div className="sm:col-span-5">
                      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                        <div className="flex items-center justify-between">
                          <div className="text-xs font-medium text-white/60">
                            Pipelines
                          </div>
                          <div className="text-xs text-white/50">Last 24h</div>
                        </div>
                        <div className="mt-3 space-y-3">
                          {[
                            { label: "RAG retrieval", value: 92 },
                            { label: "Tool actions", value: 74 },
                            { label: "Human handoff", value: 18 },
                          ].map((m) => (
                            <div key={m.label}>
                              <div className="flex items-center justify-between text-xs text-white/60">
                                <span>{m.label}</span>
                                <span className="text-white/70">{m.value}%</span>
                              </div>
                              <div className="mt-2 h-2 rounded-full bg-white/5">
                                <div
                                  className="h-2 rounded-full"
                                  style={{
                                    width: `${m.value}%`,
                                    background:
                                      "linear-gradient(90deg, rgba(108,92,231,0.95), rgba(0,209,255,0.85))",
                                    boxShadow:
                                      "0 0 18px rgba(0,209,255,0.25)",
                                  }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="sm:col-span-7">
                      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                        <div className="flex items-center justify-between">
                          <div className="text-xs font-medium text-white/60">
                            Live chat preview
                          </div>
                          <div className="inline-flex items-center gap-2 text-xs text-white/55">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#00D1FF]" />
                            <span>Streaming</span>
                          </div>
                        </div>

                        <div className="mt-3 space-y-3">
                          <ChatBubble
                            role="user"
                            title="Customer"
                            text="Can you upgrade me to the Growth plan and add 5 more seats?"
                          />
                          <ChatBubble
                            role="agent"
                            title="Agent"
                            text="Absolutely. I can update your subscription and invoice the prorated amount. Want annual billing for a 15% discount?"
                            streaming
                          />
                          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-3">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2 text-xs text-white/60">
                                <Handshake className="h-4 w-4 text-white/55" />
                                <span>Escalation ready</span>
                              </div>
                              <span className="text-xs text-white/50">
                                SLA: 2 min
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    {[
                      { icon: Plug, label: "Actions", value: "Payments, CRM, Jira" },
                      { icon: Gauge, label: "Latency", value: "p95 740ms" },
                      { icon: ShieldCheck, label: "Safety", value: "PII redaction on" },
                    ].map((s) => (
                      <div
                        key={s.label}
                        className="rounded-2xl border border-white/10 bg-white/[0.03] p-3"
                      >
                        <div className="flex items-center gap-2 text-xs font-medium text-white/65">
                          <s.icon className="h-4 w-4 text-white/60" />
                          <span>{s.label}</span>
                        </div>
                        <div className="mt-2 text-sm font-semibold text-white">
                          {s.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </GradientBorder>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ChatBubble({ role, title, text, streaming }) {
  const reduceMotion = useReducedMotion();
  const isAgent = role === "agent";

  return (
    <div className={cn("flex gap-3", isAgent ? "" : "justify-end")}>
      {!isAgent ? null : (
        <div className="mt-0.5 h-9 w-9 shrink-0 rounded-2xl bg-white/[0.06] ring-1 ring-white/10 grid place-items-center">
          <Bot className="h-4 w-4 text-white/85" />
        </div>
      )}
      <div
        className={cn(
          "max-w-[86%] rounded-2xl border px-3 py-2.5 text-sm",
          isAgent
            ? "border-white/10 bg-white/[0.03] text-white/85"
            : "border-white/10 bg-white/[0.06] text-white/90"
        )}
      >
        <div className="flex items-center justify-between gap-4">
          <div className="text-xs font-medium text-white/60">{title}</div>
          {streaming ? (
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] text-white/45">typing</span>
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#00D1FF]/80">
                <motion.span
                  className="absolute inset-0 rounded-full bg-[#00D1FF]"
                  animate={reduceMotion ? undefined : { opacity: [0.25, 1, 0.25] }}
                  transition={
                    reduceMotion
                      ? undefined
                      : { duration: 1.4, repeat: Infinity, ease: "easeInOut" }
                  }
                />
              </span>
            </div>
          ) : null}
        </div>
        <div className="mt-1.5 leading-relaxed">{text}</div>
      </div>
      {isAgent ? null : (
        <div className="mt-0.5 h-9 w-9 shrink-0 rounded-2xl bg-white/[0.06] ring-1 ring-white/10 grid place-items-center">
          <MessageSquareText className="h-4 w-4 text-white/85" />
        </div>
      )}
    </div>
  );
}

function Trust() {
  const logos = [
    "Atlas",
    "Northwind",
    "Helios",
    "BluePeak",
    "Aperture",
    "Monarch",
  ];

  return (
    <section className="relative py-10 sm:py-12">
      <div className={containerMax}>
        <div className="flex flex-col items-center gap-6">
          <div className="text-xs font-medium tracking-wide text-white/55">
            Trusted by teams worldwide
          </div>
          <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {logos.map((l) => (
              <div
                key={l}
                className="group rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-3 text-center text-sm font-semibold text-white/65 backdrop-blur hover:bg-white/[0.04] transition-colors"
              >
                <span className="bg-gradient-to-r from-white/75 to-white/45 bg-clip-text text-transparent">
                  {l}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ icon: Icon, title, description }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      whileHover={reduceMotion ? undefined : { y: -4 }}
      className="group"
    >
      <GradientBorder className="h-full">
        <div className="relative h-full rounded-2xl p-5 sm:p-6">
          <div className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            <div
              className="absolute inset-0 rounded-2xl"
              style={{
                background:
                  "linear-gradient(120deg, rgba(108,92,231,0.20), rgba(0,209,255,0.10), transparent 55%)",
              }}
            />
          </div>
          <div className="relative">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-white/[0.06] ring-1 ring-white/10">
                <Icon className="h-5 w-5 text-white/85" />
              </div>
              <div className="text-base font-semibold text-white">{title}</div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-white/70">
              {description}
            </p>
            <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white/70 group-hover:text-white transition-colors">
              <span>Explore</span>
              <ArrowRight className="h-4 w-4 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </div>
        </div>
      </GradientBorder>
    </motion.div>
  );
}

function Features() {
  const items = [
    {
      icon: Blocks,
      title: "AI Agent Builder",
      description:
        "Compose system prompts, tools, routing, and guardrails with a clean builder that scales from prototypes to production.",
    },
    {
      icon: Brain,
      title: "Knowledge Training (RAG)",
      description:
        "Index docs, tickets, and databases with citations, versioning, and retrieval controls to keep answers grounded.",
    },
    {
      icon: Globe,
      title: "Multi-Channel Deployment",
      description:
        "Ship agents to web, in-app, email, and Slack. Keep one brain with consistent context everywhere.",
    },
    {
      icon: Plug,
      title: "Automation & Actions",
      description:
        "Trigger workflows: create tickets, update CRM records, run refunds, and call internal APIs with approval rules.",
    },
    {
      icon: BarChart3,
      title: "Analytics Dashboard",
      description:
        "Understand deflection, latency, CSAT, escalations, and cost per resolution—down to prompts and sources.",
    },
    {
      icon: Headphones,
      title: "Human Escalation",
      description:
        "Seamlessly hand off complex cases with full context, summaries, and suggested next steps for agents.",
    },
  ];

  return (
    <Section
      id="product"
      eyebrow="Product"
      title="Everything you need to run AI agents at scale"
      description="Build agents that reason with your knowledge, take actions safely, and improve with clear analytics."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((i) => (
          <FeatureCard key={i.title} icon={i.icon} title={i.title} description={i.description} />
        ))}
      </div>
    </Section>
  );
}

function StepCard({ step, title, description, icon: Icon }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="relative"
    >
      <GradientBorder className="h-full">
        <div className="h-full rounded-2xl p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium text-white/60">
              <span>Step {step}</span>
            </div>
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-white/[0.06] ring-1 ring-white/10">
              <Icon className="h-5 w-5 text-white/85" />
            </div>
          </div>
          <div className="mt-4 text-lg font-semibold text-white">{title}</div>
          <p className="mt-2 text-sm leading-relaxed text-white/70">
            {description}
          </p>
        </div>
      </GradientBorder>
    </motion.div>
  );
}

function HowItWorks() {
  const steps = [
    {
      step: 1,
      title: "Create Agent",
      description:
        "Define goals, tone, policies, tools, and routing. Start from templates or build from scratch.",
      icon: Bot,
    },
    {
      step: 2,
      title: "Train with Data",
      description:
        "Connect docs, tickets, and databases. Tune retrieval, citations, and freshness with versioned sources.",
      icon: GraduationCap,
    },
    {
      step: 3,
      title: "Deploy Anywhere",
      description:
        "Launch on web and messaging channels with consistent sessions, identity, and handoff to humans.",
      icon: Rocket,
    },
    {
      step: 4,
      title: "Automate & Scale",
      description:
        "Let agents take actions with controls: approvals, rate limits, observability, and billing at the workspace level.",
      icon: Zap,
    },
  ];

  return (
    <Section
      id="solutions"
      eyebrow="How it works"
      title="From prototype to production in days"
      description="A simple workflow that keeps quality high: grounded answers, safe actions, and measurable outcomes."
    >
      <div className="grid gap-4 lg:grid-cols-4">
        {steps.map((s) => (
          <StepCard
            key={s.step}
            step={s.step}
            title={s.title}
            description={s.description}
            icon={s.icon}
          />
        ))}
      </div>
    </Section>
  );
}

function LiveDemo() {
  const reduceMotion = useReducedMotion();
  const events = [
    { time: "00:01", label: "User asks billing question" },
    { time: "00:03", label: "RAG retrieves policy + pricing" },
    { time: "00:06", label: "Agent suggests action with approval" },
    { time: "00:10", label: "Escalates with summary when needed" },
  ];

  return (
    <Section
      id="demo"
      eyebrow="Live demo"
      title="A chat experience that feels instant—and stays safe"
      description="Streaming responses, tool actions, and human escalation with full context."
    >
      <div className="grid gap-4 lg:grid-cols-12">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="lg:col-span-7"
        >
          <GradientBorder className="h-full">
            <div className="rounded-2xl p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-2xl bg-white/[0.06] ring-1 ring-white/10">
                    <MessageSquareText className="h-5 w-5 text-white/85" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">
                      Support Agent
                    </div>
                    <div className="text-xs text-white/60">
                      Web • Authenticated • Knowledge v12
                    </div>
                  </div>
                </div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium text-white/60">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/90" />
                  <span>Online</span>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <ChatBubble
                  role="user"
                  title="Customer"
                  text="Our security team needs SSO and audit logs. Can you share what’s included?"
                />
                <ChatBubble
                  role="agent"
                  title="Agent"
                  text="Yes—Enterprise includes SSO (SAML/OAuth), audit logs, and workspace-level controls. I can send a security overview PDF and schedule a review call."
                  streaming
                />

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                    <div className="flex items-center gap-2 text-xs font-medium text-white/60">
                      <FileText className="h-4 w-4 text-white/55" />
                      <span>Action suggestion</span>
                    </div>
                    <div className="mt-2 text-sm font-semibold text-white">
                      Send “Security Overview”
                    </div>
                    <div className="mt-3 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-semibold text-white/80">
                      <Check className="h-4 w-4 text-emerald-300" />
                      <span>Approved</span>
                    </div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                    <div className="flex items-center gap-2 text-xs font-medium text-white/60">
                      <Handshake className="h-4 w-4 text-white/55" />
                      <span>Escalation</span>
                    </div>
                    <div className="mt-2 text-sm font-semibold text-white">
                      Route to Sales Engineer
                    </div>
                    <div className="mt-1 text-xs text-white/60">
                      Summary + sources attached automatically
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </GradientBorder>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: "easeOut", delay: 0.05 }}
          className="lg:col-span-5"
        >
          <GradientBorder className="h-full">
            <div className="rounded-2xl p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-2xl bg-white/[0.06] ring-1 ring-white/10">
                  <Gauge className="h-5 w-5 text-white/85" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">
                    Streaming pipeline
                  </div>
                  <div className="text-xs text-white/60">
                    Retrieval → tools → response → handoff
                  </div>
                </div>
              </div>
              <div className="mt-5 space-y-3">
                {events.map((e, idx) => (
                  <div
                    key={e.time}
                    className="rounded-2xl border border-white/10 bg-white/[0.02] px-4 py-3"
                  >
                    <div className="flex items-center justify-between">
                      <div className="text-xs font-medium text-white/55">
                        {e.time}
                      </div>
                      <motion.div
                        className="h-2 w-2 rounded-full bg-[#00D1FF]/80"
                        animate={reduceMotion ? undefined : { opacity: [0.25, 1, 0.25] }}
                        transition={
                          reduceMotion
                            ? undefined
                            : { duration: 1.8 + idx * 0.2, repeat: Infinity }
                        }
                      />
                    </div>
                    <div className="mt-1 text-sm font-semibold text-white">
                      {e.label}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <div className="text-xs font-medium text-white/60">
                  Guardrails
                </div>
                <div className="mt-2 grid gap-2">
                  {[
                    "PII redaction and retention controls",
                    "Policy checks before tool execution",
                    "Rate limits per workspace + agent",
                  ].map((t) => (
                    <div key={t} className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-white/40" />
                      <div className="text-sm text-white/70">{t}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </GradientBorder>
        </motion.div>
      </div>
    </Section>
  );
}

function Analytics() {
  const reduceMotion = useReducedMotion();
  const cards = [
    { label: "Conversations", value: "148,203", delta: "+18%" },
    { label: "Response time (p95)", value: "0.74s", delta: "-22%" },
    { label: "Escalation rate", value: "9.6%", delta: "-11%" },
  ];

  const chartBars = [42, 54, 48, 66, 72, 58, 78, 84, 76, 92, 88, 96];

  return (
    <Section
      id="docs"
      eyebrow="Analytics"
      title="Measure quality, speed, and ROI"
      description="Track outcomes across agents, prompts, channels, and sources—then improve with confidence."
    >
      <div className="grid gap-4 lg:grid-cols-12">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="lg:col-span-7"
        >
          <GradientBorder className="h-full">
            <div className="rounded-2xl p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-2xl bg-white/[0.06] ring-1 ring-white/10">
                    <BarChart3 className="h-5 w-5 text-white/85" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">
                      Workspace analytics
                    </div>
                    <div className="text-xs text-white/60">
                      Real-time with exportable reports
                    </div>
                  </div>
                </div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium text-white/60">
                  <span>Last 30 days</span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3">
                {cards.map((c) => (
                  <div
                    key={c.label}
                    className="rounded-2xl border border-white/10 bg-white/[0.02] p-4"
                  >
                    <div className="text-xs font-medium text-white/60">
                      {c.label}
                    </div>
                    <div className="mt-2 text-lg font-semibold text-white">
                      {c.value}
                    </div>
                    <div className="mt-1 text-xs text-emerald-300/90">
                      {c.delta}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                <div className="flex items-center justify-between">
                  <div className="text-xs font-medium text-white/60">
                    Conversations over time
                  </div>
                  <div className="text-xs text-white/50">
                    avg. 4.9k/day
                  </div>
                </div>
                <div className="mt-4 flex items-end gap-1.5 h-28">
                  {chartBars.map((v, idx) => (
                    <motion.div
                      // eslint-disable-next-line react/no-array-index-key
                      key={idx}
                      className="w-full rounded-md bg-gradient-to-t from-[#6C5CE7]/70 to-[#00D1FF]/70"
                      initial={reduceMotion ? false : { height: 6, opacity: 0 }}
                      whileInView={reduceMotion ? undefined : { height: `${v}%`, opacity: 1 }}
                      viewport={{ once: true, amount: 0.6 }}
                      transition={{ duration: 0.65, ease: "easeOut", delay: idx * 0.015 }}
                      style={{ boxShadow: "0 0 16px rgba(0,209,255,0.12)" }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </GradientBorder>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: "easeOut", delay: 0.06 }}
          className="lg:col-span-5"
        >
          <GradientBorder className="h-full">
            <div className="rounded-2xl p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-2xl bg-white/[0.06] ring-1 ring-white/10">
                  <Rocket className="h-5 w-5 text-white/85" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">
                    Improve continuously
                  </div>
                  <div className="text-xs text-white/60">
                    Debug with traces and citations
                  </div>
                </div>
              </div>
              <div className="mt-5 space-y-3">
                {[
                  {
                    icon: Brain,
                    title: "Retrieval insights",
                    text: "See what the agent read, why it chose sources, and where it failed.",
                  },
                  {
                    icon: Plug,
                    title: "Tool execution logs",
                    text: "Audit actions with inputs/outputs, approvals, and policy checks.",
                  },
                  {
                    icon: CreditCard,
                    title: "Cost controls",
                    text: "Budgets, caps, and per-agent spend with usage-based billing.",
                  },
                ].map((r) => (
                  <div
                    key={r.title}
                    className="rounded-2xl border border-white/10 bg-white/[0.02] p-4"
                  >
                    <div className="flex items-center gap-2 text-sm font-semibold text-white">
                      <r.icon className="h-4 w-4 text-white/75" />
                      <span>{r.title}</span>
                    </div>
                    <div className="mt-2 text-sm text-white/70">{r.text}</div>
                  </div>
                ))}
              </div>
            </div>
          </GradientBorder>
        </motion.div>
      </div>
    </Section>
  );
}

function Pricing() {
  const [billing, setBilling] = useState("monthly"); // monthly | yearly
  const reduceMotion = useReducedMotion();

  const plans = useMemo(() => {
    const isYearly = billing === "yearly";
    const price = (m) => (isYearly ? Math.round(m * 12 * 0.85) : m);
    const suffix = isYearly ? "/yr" : "/mo";

    return [
      {
        name: "Starter",
        price: price(49),
        suffix,
        description: "For teams validating their first agent.",
        features: [
          "1 production agent",
          "Up to 5k conversations / month",
          "RAG with citations",
          "Basic analytics",
          "Email support",
        ],
        cta: "Start Starter",
        highlighted: false,
      },
      {
        name: "Growth",
        price: price(149),
        suffix,
        description: "For scaling teams shipping across channels.",
        features: [
          "Unlimited agents",
          "50k conversations / month",
          "Multi-channel deployment",
          "Automation + approvals",
          "Advanced analytics + exports",
          "Human escalation routing",
        ],
        cta: "Start Growth",
        highlighted: true,
      },
      {
        name: "Enterprise",
        price: "Custom",
        suffix: "",
        description: "For security, compliance, and custom needs.",
        features: [
          "SSO (SAML/OAuth) + SCIM",
          "Audit logs and data controls",
          "Private deployments",
          "Custom SLAs",
          "Dedicated success",
        ],
        cta: "Contact Sales",
        highlighted: false,
      },
    ];
  }, [billing]);

  return (
    <Section
      id="pricing"
      eyebrow="Pricing"
      title="Plans that scale with your AI workload"
      description="Start small, scale confidently. Switch billing anytime."
    >
      <div className="flex justify-center">
        <div className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] p-1 backdrop-blur">
          <button
            type="button"
            onClick={() => setBilling("monthly")}
            className={cn(
              "rounded-xl px-4 py-2 text-sm font-semibold transition-colors",
              billing === "monthly"
                ? "bg-white/[0.08] text-white"
                : "text-white/70 hover:text-white"
            )}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setBilling("yearly")}
            className={cn(
              "rounded-xl px-4 py-2 text-sm font-semibold transition-colors",
              billing === "yearly"
                ? "bg-white/[0.08] text-white"
                : "text-white/70 hover:text-white"
            )}
          >
            Yearly
            <span className="ml-2 rounded-full bg-emerald-400/15 px-2 py-0.5 text-[11px] font-semibold text-emerald-200">
              Save 15%
            </span>
          </button>
        </div>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        {plans.map((p) => (
          <motion.div
            key={p.name}
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className={cn(p.highlighted ? "lg:-translate-y-2" : "")}
          >
            <GradientBorder
              className={cn(
                p.highlighted
                  ? "bg-gradient-to-b from-[#6C5CE7]/50 via-white/10 to-[#00D1FF]/25"
                  : ""
              )}
            >
              <div className="relative rounded-2xl p-6">
                {p.highlighted ? (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <div className="rounded-full border border-white/14 bg-[#0B0F19]/85 px-3 py-1 text-xs font-semibold text-white/80 backdrop-blur">
                      Most popular
                    </div>
                  </div>
                ) : null}

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-base font-semibold text-white">
                      {p.name}
                    </div>
                    <div className="mt-1 text-sm text-white/65">
                      {p.description}
                    </div>
                  </div>
                  <div className="grid h-10 w-10 place-items-center rounded-2xl bg-white/[0.06] ring-1 ring-white/10">
                    {p.name === "Starter" ? (
                      <Sparkles className="h-5 w-5 text-white/85" />
                    ) : p.name === "Growth" ? (
                      <Rocket className="h-5 w-5 text-white/85" />
                    ) : (
                      <ShieldCheck className="h-5 w-5 text-white/85" />
                    )}
                  </div>
                </div>

                <div className="mt-6 flex items-end gap-2">
                  <div className="text-4xl font-semibold tracking-tight text-white">
                    {typeof p.price === "number" ? `$${p.price}` : p.price}
                  </div>
                  <div className="pb-1 text-sm text-white/60">{p.suffix}</div>
                </div>

                <div className="mt-5 space-y-2">
                  {p.features.map((f) => (
                    <div key={f} className="flex items-start gap-2">
                      <div className="mt-0.5 grid h-5 w-5 place-items-center rounded-lg bg-white/[0.06] ring-1 ring-white/10">
                        <Check className="h-3.5 w-3.5 text-emerald-300" />
                      </div>
                      <div className="text-sm text-white/72">{f}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-6">
                  {p.highlighted ? (
                    <PrimaryButton
                      href={p.name === "Enterprise" ? "#contact" : "/register"}
                      className="w-full justify-center"
                    >
                      {p.cta}
                    </PrimaryButton>
                  ) : (
                    <OutlineButton
                      href={p.name === "Enterprise" ? "#contact" : "/register"}
                      className="w-full justify-center"
                    >
                      {p.cta}
                    </OutlineButton>
                  )}
                </div>
              </div>
            </GradientBorder>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

function Security() {
  const items = [
    {
      icon: Lock,
      title: "Multi-tenant isolation",
      text: "Workspace-level controls with strict boundaries and configurable retention.",
    },
    {
      icon: ShieldCheck,
      title: "99.9% uptime",
      text: "Resilient architecture with observability and incident playbooks.",
    },
    {
      icon: Command,
      title: "Secure auth (JWT/OAuth)",
      text: "Modern authentication flows, optional SSO for enterprise orgs.",
    },
    {
      icon: Rocket,
      title: "Scalable infra",
      text: "Autoscaling workers and caching so agents stay fast under load.",
    },
  ];

  return (
    <Section
      id="security"
      eyebrow="Security & scalability"
      title="Built for production from day one"
      description="Guardrails, controls, and performance—without slowing your team down."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((i) => (
          <div key={i.title} className="group">
            <GradientBorder className="h-full">
              <div className="h-full rounded-2xl p-5">
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-white/[0.06] ring-1 ring-white/10">
                  <i.icon className="h-5 w-5 text-white/85" />
                </div>
                <div className="mt-4 text-sm font-semibold text-white">
                  {i.title}
                </div>
                <div className="mt-2 text-sm leading-relaxed text-white/70">
                  {i.text}
                </div>
              </div>
            </GradientBorder>
          </div>
        ))}
      </div>
    </Section>
  );
}

function CTA() {
  const reduceMotion = useReducedMotion();
  return (
    <section id="contact" className="relative py-16 sm:py-20">
      <div className={containerMax}>
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-7 sm:p-10 backdrop-blur-xl">
            <div
              className="pointer-events-none absolute inset-0 opacity-80"
              style={{
                background:
                  "radial-gradient(900px 300px at 20% 20%, rgba(108,92,231,0.30), transparent 55%), radial-gradient(900px 300px at 80% 70%, rgba(0,209,255,0.22), transparent 55%)",
              }}
            />
            <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-white/70">
                  <Sparkles className="h-3.5 w-3.5 text-white/60" />
                  <span>Launch your first production agent this week</span>
                </div>
                <div className="mt-4 text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  Start Building Your AI Workforce Today
                </div>
                <div className="mt-3 text-sm leading-relaxed text-white/70 sm:text-base">
                  Get your agent live with RAG, actions, analytics, and billing—without stitching together tools.
                </div>
              </div>
              <div className="lg:col-span-5">
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                  <PrimaryButton href="/register" className="w-full justify-center">
                    Get Started
                  </PrimaryButton>
                  <OutlineButton href="#pricing" className="w-full justify-center">
                    View Pricing
                  </OutlineButton>
                </div>
                <div className="mt-4 text-xs text-white/55">
                  No credit card required. Upgrade when you’re ready.
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  const columns = [
    {
      title: "Product",
      links: ["Agent builder", "RAG training", "Automation", "Analytics"],
    },
    {
      title: "Company",
      links: ["About", "Careers", "Security", "Status"],
    },
    { title: "Docs", links: ["Quickstart", "API", "SDKs", "Changelog"] },
    { title: "Privacy", links: ["Privacy policy", "Terms", "DPA", "Cookies"] },
  ];

  return (
    <footer className="relative border-t border-white/10 py-12">
      <div className={containerMax}>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <LogoMark />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/65">
              A premium platform for building, deploying, and managing AI agents with RAG, automation, analytics, and billing.
            </p>
            <div className="mt-5 flex items-center gap-3">
              {[
                { label: "Twitter", icon: Globe },
                { label: "GitHub", icon: Blocks },
                { label: "LinkedIn", icon: Handshake },
              ].map((s) => (
                <a
                  key={s.label}
                  href="#"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-white/70 hover:text-white hover:bg-white/[0.06] transition-colors"
                  aria-label={s.label}
                >
                  <s.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {columns.map((c) => (
                <div key={c.title}>
                  <div className="text-sm font-semibold text-white">
                    {c.title}
                  </div>
                  <div className="mt-4 grid gap-2">
                    {c.links.map((l) => (
                      <a
                        key={l}
                        href="#"
                        className="text-sm text-white/65 hover:text-white transition-colors"
                      >
                        {l}
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-xs text-white/55">
            © {new Date().getFullYear()} AI Agent Platform. All rights reserved.
          </div>
          <div className="text-xs text-white/55">
            Built for teams who care about quality.
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  const reduceMotion = useReducedMotion();
  const glowRef = useCursorGlow(!reduceMotion);

  return (
    <div
      ref={glowRef}
      className="relative min-h-screen text-white"
      style={{
        backgroundColor: BRAND.bg,
        backgroundImage:
          "radial-gradient(1200px 700px at 30% -20%, rgba(108,92,231,0.25), transparent 60%), radial-gradient(900px 600px at 100% 10%, rgba(0,209,255,0.16), transparent 55%), radial-gradient(800px 600px at 0% 90%, rgba(108,92,231,0.18), transparent 55%)",
      }}
    >
      {/* subtle cursor glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(420px 420px at var(--x, 50%) var(--y, 20%), rgba(0,209,255,0.10), transparent 60%)",
        }}
      />

      <FloatingBlobs />
      <Navbar />

      <main className="relative">
        <Hero />
        <Trust />
        <Features />
        <HowItWorks />
        <LiveDemo />
        <Analytics />
        <Pricing />
        <Security />
        <CTA />
      </main>

      <Footer />
    </div>
  );
}

/* ============================================================
   Dembra Dental Clinic — Application
   Component-based React app (no build step: transpiled in-browser
   via Babel standalone, styled with Tailwind + styles.css).
   Content and data live in src/config.tsx — edit that file to
   update text, images, doctors, services, etc.
   ============================================================ */

const { useState, useEffect, useRef, useCallback } = React;

/* ---------------------------------------------------------
   Icons — small inline SVGs, no external icon library needed
   --------------------------------------------------------- */

function IconTooth(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={props.className} aria-hidden="true">
      <path
        d="M12 3c-2.1 0-3 1-4.3 1-1.6 0-3.2-1-4.2 0-1.2 1.2-1 3.4-.6 5.4.5 2.6 1.4 4.7 2.2 7 .4 1.1.8 2.4 2 2.4 1.3 0 1.4-1.7 1.7-3 .2-1 .5-2 1.2-2s1 1 1.2 2c.3 1.3.4 3 1.7 3 1.2 0 1.6-1.3 2-2.4.8-2.3 1.7-4.4 2.2-7 .4-2 .6-4.2-.6-5.4-1-1-2.6 0-4.2 0-1.3 0-2.2-1-4.3-1Z"
        stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"
      />
    </svg>
  );
}
function IconSparkleIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={props.className} aria-hidden="true">
      <path d="M12 3l1.6 4.9L18.5 9l-4.9 1.6L12 15.5l-1.6-4.9L5.5 9l4.9-1.1L12 3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M18.5 15l.7 2.1 2.1.7-2.1.7-.7 2.1-.7-2.1-2.1-.7 2.1-.7.7-2.1Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  );
}
function IconImplant(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={props.className} aria-hidden="true">
      <path d="M8 3h8l-1 5-1.6 2v8.5a1.5 1.5 0 0 1-3 0V10l-1.6-2L8 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M9.5 13h5M9.5 15.5h5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}
function IconBraces(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={props.className} aria-hidden="true">
      <path d="M4 8c2 6 3 10 8 10s6-4 8-10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="7" cy="8.3" r="1.1" fill="currentColor" />
      <circle cx="10.3" cy="10.6" r="1.1" fill="currentColor" />
      <circle cx="13.7" cy="10.6" r="1.1" fill="currentColor" />
      <circle cx="17" cy="8.3" r="1.1" fill="currentColor" />
    </svg>
  );
}
function IconSmileIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={props.className} aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8 13.5c1 1.7 2.4 2.5 4 2.5s3-.8 4-2.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M8.5 9.5h.01M15.5 9.5h.01" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}
function IconChild(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={props.className} aria-hidden="true">
      <circle cx="12" cy="7" r="3.2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M5 21c0-3.9 3.1-6 7-6s7 2.1 7 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
function IconWhatsApp(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={props.className} aria-hidden="true">
      <path d="M12 2.1a9.9 9.9 0 0 0-8.5 15L2 22l5.1-1.4a9.9 9.9 0 1 0 4.9-18.5Zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20.1Zm4.4-5.9c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.6.1-.2.2-.6.8-.8 1-.1.2-.3.2-.5.1-.2-.1-1-.4-2-1.2-.7-.6-1.2-1.4-1.4-1.6-.1-.2 0-.4.1-.5l.4-.4c.1-.1.2-.3.3-.4.1-.2 0-.3 0-.5s-.6-1.5-.9-2c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.2-1 1-1 2.3 0 1.4 1 2.7 1.1 2.9.1.2 2 3 4.8 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.4-.6 1.6-1.1.2-.5.2-1 .1-1.1-.1-.1-.2-.2-.5-.3Z" />
    </svg>
  );
}
function IconMenu(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={props.className} aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
function IconClose(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={props.className} aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
function IconChevronDown(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={props.className} aria-hidden="true">
      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function IconArrowRight(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={props.className} aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function IconMapPin(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={props.className} aria-hidden="true">
      <path d="M12 21s7-6.3 7-11.5A7 7 0 0 0 5 9.5C5 14.7 12 21 12 21Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="12" cy="9.5" r="2.4" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}
function IconCheck(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={props.className} aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function IconMirror(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={props.className} aria-hidden="true">
      <circle cx="9" cy="8" r="4.2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12.2 11.2 19 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
function IconBrush(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={props.className} aria-hidden="true">
      <path d="M5 4l6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M9 6.5 19 3l1.6 1.6L17 15c-1.5 1.5-4.7 2.5-6.4 2.7L9 16c.2-1.7 1.2-4.9 2.7-6.4L15 6.3" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M6 12l6 6-1.5 1.5a3 3 0 0 1-4.2 0L4.5 17.7a3 3 0 0 1 0-4.2L6 12Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

const ICONS_BY_KEY = {
  tooth: IconTooth,
  sparkle: IconSparkleIcon,
  implant: IconImplant,
  braces: IconBraces,
  smile: IconSmileIcon,
  child: IconChild,
};

/* ---------------------------------------------------------
   Small utility hooks
   --------------------------------------------------------- */

function useRevealOnMount() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal'));
    if (!('IntersectionObserver' in window) || els.length === 0) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  return (
    <Tag className={`reveal ${className}`} {...rest}>
      {children}
    </Tag>
  );
}

/* ---------------------------------------------------------
   JellyButton — shared button primitive
   --------------------------------------------------------- */

function JellyButton({ variant = 'primary', size = 'md', href, onClick, children, icon: Icon, className = '', type = 'button', target, rel }) {
  const base = 'jelly-btn font-display font-semibold inline-flex items-center justify-center gap-2 transition-colors';
  const sizes = {
    sm: 'px-5 py-2.5 text-sm',
    md: 'px-7 py-3.5 text-base',
    lg: 'px-9 py-4 text-lg',
  };
  const variants = {
    primary: 'bg-[var(--primary)] text-white shadow-[0_10px_30px_rgba(23,105,224,0.35)] hover:bg-[var(--deep)]',
    secondary: 'bg-white text-[var(--primary)] border-2 border-[var(--primary)] hover:bg-[var(--soft)]',
    whatsapp: 'bg-white text-[var(--deep)] border-2 border-[var(--bright)] hover:bg-[var(--soft)]',
    ghost: 'bg-[var(--soft)] text-[var(--deep)] hover:bg-white',
  };
  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`;
  const content = (
    <>
      {Icon ? <Icon className="w-5 h-5 shrink-0" /> : null}
      <span>{children}</span>
    </>
  );
  if (href) {
    return (
      <a href={href} target={target} rel={rel} className={cls} data-cursor-hover="true">
        {content}
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} className={cls} data-cursor-hover="true">
      {content}
    </button>
  );
}

/* ---------------------------------------------------------
   CustomCursor — desktop-only tooth cursor with jelly hover + click ripple
   --------------------------------------------------------- */

function CustomCursor() {
  const cursorRef = useRef(null);
  const [active, setActive] = useState(false);
  const [clicking, setClicking] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const isCoarse = window.matchMedia && window.matchMedia('(hover: none), (pointer: coarse)').matches;
    setEnabled(!isCoarse);
    if (isCoarse) return;

    const move = (e) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
      }
      const target = e.target;
      if (target && target.closest && target.closest('a, button, [data-cursor-hover], input, select, textarea, .jelly-card')) {
        setActive(true);
      } else {
        setActive(false);
      }
    };
    const down = (e) => {
      setClicking(true);
      const ripple = document.createElement('div');
      ripple.className = 'cursor-ripple';
      ripple.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
      document.body.appendChild(ripple);
      setTimeout(() => ripple.remove(), 650);
    };
    const up = () => setClicking(false);

    window.addEventListener('mousemove', move);
    window.addEventListener('mousedown', down);
    window.addEventListener('mouseup', up);
    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mousedown', down);
      window.removeEventListener('mouseup', up);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      className={`dental-cursor ${active ? 'is-active' : ''} ${clicking ? 'is-clicking' : ''}`}
    >
      <svg viewBox="0 0 24 24" fill="white">
        <path d="M12 3c-2.1 0-3 1-4.3 1-1.6 0-3.2-1-4.2 0-1.2 1.2-1 3.4-.6 5.4.5 2.6 1.4 4.7 2.2 7 .4 1.1.8 2.4 2 2.4 1.3 0 1.4-1.7 1.7-3 .2-1 .5-2 1.2-2s1 1 1.2 2c.3 1.3.4 3 1.7 3 1.2 0 1.6-1.3 2-2.4.8-2.3 1.7-4.4 2.2-7 .4-2 .6-4.2-.6-5.4-1-1-2.6 0-4.2 0-1.3 0-2.2-1-4.3-1Z" />
      </svg>
    </div>
  );
}

/* ---------------------------------------------------------
   FloatingWhatsApp — persistent floating contact button
   --------------------------------------------------------- */

function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor-hover="true"
      aria-label="Chat with Dembra Dental Clinic on WhatsApp"
      className="jelly-btn fixed z-40 bottom-5 right-5 md:bottom-7 md:right-7 w-16 h-16 rounded-full bg-[#1769E0] shadow-[0_14px_34px_rgba(11,59,130,0.45)] flex items-center justify-center text-white"
    >
      <span className="absolute inset-0 rounded-full bg-[#3D8BFF] opacity-60 pulse-bubble" />
      <IconWhatsApp className="w-7 h-7 relative" />
    </a>
  );
}

/* ---------------------------------------------------------
   Header
   --------------------------------------------------------- */

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Our Doctors', href: '#doctors' },
  { label: 'Smile Gallery', href: '#gallery' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#location' },
];

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
  }, [menuOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass shadow-[0_8px_30px_rgba(11,59,130,0.12)]' : 'bg-white/0'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between h-20">
        <a href="#home" className="flex items-center gap-3" data-cursor-hover="true">
          <span className="w-11 h-11 rounded-2xl bg-[var(--soft)] flex items-center justify-center shrink-0 jelly">
            <IconTooth className="w-6 h-6 text-[var(--primary)]" />
          </span>
          <span className="font-display leading-none">
            <span className="block text-lg font-extrabold tracking-tight text-[var(--deep)]">DEMBRA</span>
            <span className="block text-[11px] font-semibold tracking-wide text-[var(--primary)]">DENTAL CLINIC</span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              data-cursor-hover="true"
              className="nav-pill px-4 py-2 text-sm font-medium text-[var(--ink)]/80 hover:bg-[var(--soft)] hover:text-[var(--primary)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <JellyButton variant="whatsapp" size="sm" icon={IconWhatsApp} href={buildWhatsappUrl()} target="_blank" rel="noopener noreferrer">
            WhatsApp Us
          </JellyButton>
          <JellyButton variant="primary" size="sm" href="#appointment">
            Book An Appointment
          </JellyButton>
        </div>

        <button
          className="lg:hidden w-11 h-11 rounded-xl bg-[var(--soft)] flex items-center justify-center text-[var(--deep)] jelly"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <IconClose className="w-6 h-6" /> : <IconMenu className="w-6 h-6" />}
        </button>
      </div>

      {menuOpen && (
        <div className="lg:hidden glass border-t border-[var(--soft)] px-5 pb-6 pt-2">
          <nav className="flex flex-col" aria-label="Mobile">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 text-base font-medium text-[var(--ink)] border-b border-[var(--soft)] last:border-0"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex flex-col gap-3 mt-4">
            <JellyButton variant="whatsapp" icon={IconWhatsApp} href={buildWhatsappUrl()} target="_blank" rel="noopener noreferrer">
              WhatsApp Us
            </JellyButton>
            <JellyButton variant="primary" href="#appointment" onClick={() => setMenuOpen(false)}>
              Book An Appointment
            </JellyButton>
          </div>
        </div>
      )}
    </header>
  );
}

/* ---------------------------------------------------------
   Hero
   --------------------------------------------------------- */

function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-44 md:pb-28 overflow-hidden scroll-mt-24">
      <div className="absolute -top-24 -left-24 w-80 h-80 bg-[var(--soft)] blob blob-morph opacity-80" aria-hidden="true" />
      <div className="absolute top-40 -right-32 w-96 h-96 bg-[var(--xlight)] blob-2 blob-morph opacity-70" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-5 md:px-8 grid lg:grid-cols-2 gap-14 items-center relative">
        <Reveal className="order-2 lg:order-1">
          <p className="text-sm font-semibold tracking-wide text-[var(--primary)] mb-4">Professional Dental Care In Pakistan</p>
          <h1 className="font-display text-4xl sm:text-5xl xl:text-6xl font-extrabold leading-[1.08] text-[var(--deep)]">
            Your smile deserves the best care.
          </h1>
          <p className="mt-6 text-lg text-[var(--ink)]/70 max-w-xl">
            Modern dental care for healthier, happier smiles — from routine checkups to cosmetic and restorative treatment.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <JellyButton variant="primary" size="lg" href="#appointment">Book An Appointment</JellyButton>
            <JellyButton variant="whatsapp" size="lg" icon={IconWhatsApp} href={buildWhatsappUrl()} target="_blank" rel="noopener noreferrer">
              WhatsApp Us
            </JellyButton>
          </div>
        </Reveal>

        <Reveal className="order-1 lg:order-2 relative">
          <div className="relative aspect-[4/3] overflow-hidden shadow-[0_30px_60px_rgba(11,59,130,0.25)]">
            <img
              src={IMAGES.hero}
              alt="Dentist at Dembra Dental Clinic smiling with a patient during a checkup"
              className="w-full h-full object-cover"
              loading="eager"
            />
          </div>

          <div className="hidden sm:flex absolute -top-8 -left-8 w-20 h-20 rounded-full bg-white shadow-[0_14px_30px_rgba(11,59,130,0.25)] items-center justify-center float-slow">
            <IconTooth className="w-10 h-10 text-[var(--primary)]" />
          </div>
          <div className="hidden sm:flex absolute -bottom-6 -right-6 w-16 h-16 rounded-full bg-[var(--primary)] shadow-[0_14px_30px_rgba(11,59,130,0.35)] items-center justify-center float-slow-rev">
            <IconSparkleIcon className="w-8 h-8 text-white" />
          </div>
          <div className="hidden md:flex absolute top-1/2 -right-10 w-12 h-12 rounded-full bg-[var(--soft)] items-center justify-center float-slow">
            <span className="w-3 h-3 rounded-full bg-[var(--bright)]" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   Statistics
   --------------------------------------------------------- */

function AnimatedStat({ value, suffix, label }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) {
      setDisplay(value);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const duration = 1200;
            const start = performance.now();
            const isDecimal = value % 1 !== 0;
            const step = (now) => {
              const p = Math.min((now - start) / duration, 1);
              const eased = 1 - Math.pow(1 - p, 3);
              const current = value * eased;
              setDisplay(isDecimal ? Math.round(current * 10) / 10 : Math.round(current));
              if (p < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="jelly bg-white rounded-[28px] px-6 py-7 text-center shadow-[0_10px_30px_rgba(11,59,130,0.08)] border border-[var(--soft)]">
      <div className="font-display text-3xl md:text-4xl font-extrabold text-[var(--primary)]">
        {display}{suffix}
      </div>
      <div className="mt-2 text-sm text-[var(--ink)]/60">{label}</div>
    </div>
  );
}

function Statistics() {
  return (
    <section className="relative -mt-10 md:-mt-14 z-10">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <Reveal className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {STATS.map((s) => (
            <AnimatedStat key={s.id} value={s.value} suffix={s.suffix} label={s.label} />
          ))}
        </Reveal>
        <p className="text-center text-xs text-[var(--ink)]/40 mt-4">Demonstration figures — replace with your clinic's verified statistics.</p>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   SmileQuiz
   --------------------------------------------------------- */

function SmileQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const total = QUIZ_QUESTIONS.length;
  const finished = step >= total;

  const selectAnswer = (qId, option) => {
    setAnswers((a) => ({ ...a, [qId]: option }));
    setTimeout(() => setStep((s) => s + 1), 260);
  };

  const restart = () => {
    setAnswers({});
    setStep(0);
  };

  return (
    <section className="py-20 md:py-28 scroll-mt-24">
      <div className="max-w-2xl mx-auto px-5 md:px-8">
        <Reveal className="text-center">
          <h2 className="font-display text-3xl md:text-4xl font-extrabold text-[var(--deep)]">What does your smile need?</h2>
          <p className="mt-3 text-[var(--ink)]/65">A quick, educational quiz — not a diagnosis.</p>
        </Reveal>

        <Reveal className="mt-10 jelly-card bg-white border border-[var(--soft)] p-7 md:p-9 shadow-[0_16px_40px_rgba(11,59,130,0.1)]">
          <div className="quiz-progress mb-8">
            <div className="quiz-progress-fill" style={{ width: `${Math.min((step / total) * 100, 100)}%` }} />
          </div>

          {!finished ? (
            <div>
              <p className="text-xs font-semibold tracking-wide text-[var(--primary)] mb-2">Question {step + 1} of {total}</p>
              <h3 className="font-display text-xl font-bold text-[var(--deep)] mb-6">{QUIZ_QUESTIONS[step].question}</h3>
              <div className="grid gap-3">
                {QUIZ_QUESTIONS[step].options.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => selectAnswer(QUIZ_QUESTIONS[step].id, opt)}
                    data-cursor-hover="true"
                    className="jelly-btn w-full text-left px-5 py-3.5 rounded-2xl bg-[var(--xlight)] hover:bg-[var(--soft)] font-medium text-[var(--deep)]"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center">
              <span className="inline-flex w-14 h-14 rounded-full bg-[var(--soft)] items-center justify-center mx-auto mb-5">
                <IconSmileIcon className="w-8 h-8 text-[var(--primary)]" />
              </span>
              <h3 className="font-display text-xl font-bold text-[var(--deep)] mb-2">Thanks for sharing.</h3>
              <p className="text-[var(--ink)]/70 max-w-sm mx-auto">
                Based on your answers, consider booking a dental consultation to discuss your smile goals with our team.
              </p>
              <div className="mt-6 flex flex-wrap gap-3 justify-center">
                <JellyButton variant="primary" href="#appointment">Book An Appointment</JellyButton>
                <JellyButton variant="ghost" onClick={restart}>Retake Quiz</JellyButton>
              </div>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   WhyChooseUs
   --------------------------------------------------------- */

const WHY_ITEMS = [
  { id: 'experienced', title: 'Experienced Care', text: 'Professional dental care with a patient-first approach.', icon: IconTooth },
  { id: 'modern', title: 'Modern Treatments', text: 'Contemporary dental treatment options.', icon: IconSparkleIcon },
  { id: 'comfortable', title: 'Comfortable Environment', text: 'A clean and welcoming dental experience.', icon: IconSmileIcon },
  { id: 'personalized', title: 'Personalized Attention', text: 'Treatment discussions focused on individual patient needs.', icon: IconChild },
];

function WhyChooseUs() {
  return (
    <section id="about" className="py-20 md:py-28 bg-[var(--xlight)] scroll-mt-24">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <Reveal className="max-w-2xl mx-auto text-center">
          <h2 className="font-display text-3xl md:text-4xl font-extrabold text-[var(--deep)]">Care designed around you.</h2>
        </Reveal>
        <div className="mt-14 grid sm:grid-cols-2 gap-6">
          {WHY_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.id} className="jelly-card bg-white p-8 shadow-[0_12px_32px_rgba(11,59,130,0.08)] flex items-start gap-5" data-cursor-hover="true">
                <span className="w-14 h-14 shrink-0 rounded-2xl bg-[var(--soft)] flex items-center justify-center">
                  <Icon className="w-7 h-7 text-[var(--primary)]" />
                </span>
                <div>
                  <h3 className="font-display font-bold text-lg text-[var(--deep)]">{item.title}</h3>
                  <p className="text-sm text-[var(--ink)]/65 mt-2">{item.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   Doctors
   --------------------------------------------------------- */

function DoctorCard({ doctor }) {
  return (
    <div className="jelly-card group bg-white border border-[var(--soft)] overflow-hidden shadow-[0_12px_32px_rgba(11,59,130,0.08)]" data-cursor-hover="true">
      <div className="relative aspect-[4/5] overflow-hidden bg-[var(--soft)]">
        <img
          src={doctor.image}
          alt={`${doctor.name}, ${doctor.specialty} at Dembra Dental Clinic`}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      <div className="p-6">
        <h3 className="font-display font-bold text-lg text-[var(--deep)]">{doctor.name}</h3>
        <p className="text-sm font-semibold text-[var(--primary)] mt-1">{doctor.specialty}</p>
        <p className="text-sm text-[var(--ink)]/60 mt-2">{doctor.bio}</p>
      </div>
    </div>
  );
}

function Doctors() {
  return (
    <section id="doctors" className="py-20 md:py-28 scroll-mt-24">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <Reveal className="max-w-2xl mx-auto text-center">
          <h2 className="font-display text-3xl md:text-4xl font-extrabold text-[var(--deep)]">Meet our dental team</h2>
          <p className="mt-3 text-[var(--ink)]/65 text-sm">Names, specialties, and experience shown are demonstration content pending clinic confirmation.</p>
        </Reveal>

        {/* Desktop / tablet grid */}
        <Reveal className="hidden sm:grid mt-14 grid-cols-2 lg:grid-cols-4 gap-6">
          {DOCTORS.map((doc) => (
            <DoctorCard key={doc.id} doctor={doc} />
          ))}
        </Reveal>

        {/* Mobile swipeable carousel */}
        <div className="sm:hidden mt-10 -mx-5 px-5 flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory">
          {DOCTORS.map((doc) => (
            <div key={doc.id} className="snap-center shrink-0 w-[78%]">
              <DoctorCard doctor={doc} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   BeforeAfterSlider
   --------------------------------------------------------- */

function BeforeAfterSlider() {
  const wrapRef = useRef(null);
  const [percent, setPercent] = useState(50);
  const dragging = useRef(false);

  const updateFromClientX = useCallback((clientX) => {
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const p = ((clientX - rect.left) / rect.width) * 100;
    setPercent(Math.min(100, Math.max(0, p)));
  }, []);

  useEffect(() => {
    const move = (e) => {
      if (!dragging.current) return;
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      updateFromClientX(clientX);
    };
    const stop = () => { dragging.current = false; };
    window.addEventListener('mousemove', move);
    window.addEventListener('touchmove', move, { passive: true });
    window.addEventListener('mouseup', stop);
    window.addEventListener('touchend', stop);
    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('touchmove', move);
      window.removeEventListener('mouseup', stop);
      window.removeEventListener('touchend', stop);
    };
  }, [updateFromClientX]);

  return (
    <div
      ref={wrapRef}
      className="ba-wrap shadow-[0_24px_60px_rgba(11,59,130,0.2)]"
      onMouseDown={(e) => { dragging.current = true; updateFromClientX(e.clientX); }}
      onTouchStart={(e) => { dragging.current = true; updateFromClientX(e.touches[0].clientX); }}
      role="slider"
      aria-label="Before and after comparison slider"
      aria-valuenow={Math.round(percent)}
      aria-valuemin={0}
      aria-valuemax={100}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') setPercent((p) => Math.max(0, p - 5));
        if (e.key === 'ArrowRight') setPercent((p) => Math.min(100, p + 5));
      }}
    >
      <img src={IMAGES.smileBeforeAfter} alt="After: brighter, whiter smile" className="ba-img" />
      <img
        src={IMAGES.smileBeforeAfter}
        alt="Before: original smile"
        className="ba-img"
        style={{ clipPath: `inset(0 ${100 - percent}% 0 0)`, filter: 'saturate(0.5) sepia(0.4) brightness(0.92)' }}
      />

      <span className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-white/90 text-xs font-bold text-[var(--deep)] tracking-wide">BEFORE</span>
      <span className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-[var(--primary)]/90 text-xs font-bold text-white tracking-wide">AFTER</span>

      <div className="ba-handle" style={{ left: `${percent}%` }}>
        <div className="ba-grip jelly">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
            <path d="M9 6L4 12l5 6M15 6l5 6-5 6" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function BeforeAfterSection() {
  return (
    <section className="py-20 md:py-28 bg-[var(--soft)] scroll-mt-24">
      <div className="max-w-4xl mx-auto px-5 md:px-8">
        <Reveal className="max-w-2xl mx-auto text-center">
          <h2 className="font-display text-3xl md:text-4xl font-extrabold text-[var(--deep)]">See the difference</h2>
          <p className="mt-3 text-[var(--ink)]/65">Drag the divider to compare.</p>
        </Reveal>
        <Reveal className="mt-10">
          <BeforeAfterSlider />
          <p className="text-center text-xs text-[var(--ink)]/45 mt-4">Individual results may vary.</p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   ClinicSection
   --------------------------------------------------------- */

const CLINIC_BUBBLES = [
  { id: 'space', label: 'Modern Treatment Space', pos: 'top-6 left-6' },
  { id: 'comfort', label: 'Patient Comfort', pos: 'top-6 right-6' },
  { id: 'equipment', label: 'Dental Equipment', pos: 'bottom-6 left-6' },
  { id: 'clean', label: 'Clean Clinical Environment', pos: 'bottom-6 right-6' },
];

function ClinicSection() {
  return (
    <section id="gallery" className="py-20 md:py-28 scroll-mt-24">
      <div className="max-w-6xl mx-auto px-5 md:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <Reveal className="relative">
          <div className="relative rounded-[36px] overflow-hidden shadow-[0_24px_60px_rgba(11,59,130,0.2)] aspect-[4/5] max-w-md mx-auto">
            <img src={IMAGES.clinic} alt="Treatment room at Dembra Dental Clinic" className="w-full h-full object-cover" loading="lazy" />
          </div>
          {CLINIC_BUBBLES.map((b) => (
            <span
              key={b.id}
              className={`hidden md:inline-flex absolute ${b.pos} glass px-3.5 py-2 rounded-full text-xs font-semibold text-[var(--deep)] shadow-[0_10px_24px_rgba(11,59,130,0.2)] items-center gap-1.5`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--bright)]" />
              {b.label}
            </span>
          ))}
        </Reveal>

        <Reveal>
          <h2 className="font-display text-3xl md:text-4xl font-extrabold text-[var(--deep)]">A modern space for better dental care</h2>
          <p className="mt-4 text-[var(--ink)]/65 max-w-md">
            Our clinic is designed to feel calm and welcoming, with a focus on cleanliness and patient comfort at every step of your visit.
          </p>
          <ul className="mt-6 space-y-3">
            {CLINIC_BUBBLES.map((b) => (
              <li key={b.id} className="flex items-center gap-3 text-sm text-[var(--ink)]/75">
                <span className="w-6 h-6 rounded-full bg-[var(--soft)] flex items-center justify-center shrink-0">
                  <IconCheck className="w-3.5 h-3.5 text-[var(--primary)]" />
                </span>
                {b.label}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   Testimonials
   --------------------------------------------------------- */

function Testimonials() {
  const [index, setIndex] = useState(0);
  const total = TESTIMONIALS.length;
  const touchX = useRef(null);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % total), 6000);
    return () => clearInterval(id);
  }, [total]);

  const go = (dir) => setIndex((i) => (i + dir + total) % total);

  return (
    <section id="testimonials" className="py-20 md:py-28 bg-[var(--xlight)] scroll-mt-24">
      <div className="max-w-2xl mx-auto px-5 md:px-8 text-center">
        <Reveal>
          <h2 className="font-display text-3xl md:text-4xl font-extrabold text-[var(--deep)]">Patients share their experience</h2>
          <p className="mt-3 text-xs text-[var(--ink)]/45">Demonstration testimonials — to be replaced with verified patient reviews.</p>
        </Reveal>

        <Reveal
          className="mt-10 jelly-card bg-white p-8 md:p-10 shadow-[0_16px_40px_rgba(11,59,130,0.12)] relative"
          onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            if (touchX.current == null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 40) go(dx > 0 ? -1 : 1);
            touchX.current = null;
          }}
        >
          <p className="font-display text-lg md:text-xl text-[var(--deep)] leading-relaxed">
            &ldquo;{TESTIMONIALS[index].quote}&rdquo;
          </p>
          <p className="mt-5 font-semibold text-[var(--primary)]">{TESTIMONIALS[index].name}</p>
          <p className="text-sm text-[var(--ink)]/50">{TESTIMONIALS[index].city}</p>

          <div className="mt-7 flex items-center justify-center gap-4">
            <button onClick={() => go(-1)} aria-label="Previous testimonial" data-cursor-hover="true" className="jelly w-10 h-10 rounded-full bg-[var(--soft)] flex items-center justify-center rotate-180">
              <IconArrowRight className="w-5 h-5 text-[var(--primary)]" />
            </button>
            <div className="flex gap-2">
              {TESTIMONIALS.map((t, i) => (
                <button
                  key={t.id}
                  aria-label={`Go to testimonial ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${i === index ? 'bg-[var(--primary)] w-6' : 'bg-[var(--soft)]'}`}
                />
              ))}
            </div>
            <button onClick={() => go(1)} aria-label="Next testimonial" data-cursor-hover="true" className="jelly w-10 h-10 rounded-full bg-[var(--soft)] flex items-center justify-center">
              <IconArrowRight className="w-5 h-5 text-[var(--primary)]" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   WhatsAppCTA banner
   --------------------------------------------------------- */

function WhatsAppCTA() {
  return (
    <section className="py-16">
      <div className="max-w-5xl mx-auto px-5 md:px-8">
        <Reveal className="rounded-[36px] bg-gradient-to-br from-[var(--primary)] to-[var(--deep)] px-8 py-12 md:py-14 text-center relative overflow-hidden">
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/10 blob blob-morph" aria-hidden="true" />
          <div className="absolute -bottom-14 -right-10 w-48 h-48 bg-white/10 blob-2 blob-morph" aria-hidden="true" />
          <h2 className="font-display text-2xl md:text-3xl font-extrabold text-white relative">Questions about your smile?</h2>
          <p className="mt-3 text-white/80 max-w-md mx-auto relative">Message us directly on WhatsApp — our team typically replies quickly.</p>
          <div className="mt-7 relative">
            <JellyButton variant="whatsapp" size="lg" icon={IconWhatsApp} href={buildWhatsappUrl()} target="_blank" rel="noopener noreferrer">
              WhatsApp Us
            </JellyButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   FAQ
   --------------------------------------------------------- */

function FAQItem({ item, open, onToggle }) {
  return (
    <div className="border-b border-[var(--soft)] last:border-0">
      <button
        onClick={onToggle}
        aria-expanded={open}
        data-cursor-hover="true"
        className="w-full flex items-center justify-between gap-4 py-5 text-left"
      >
        <span className="font-display font-semibold text-[var(--deep)]">{item.question}</span>
        <span className={`shrink-0 w-8 h-8 rounded-full bg-[var(--soft)] flex items-center justify-center transition-transform duration-300 ${open ? 'rotate-180' : ''}`}>
          <IconChevronDown className="w-4 h-4 text-[var(--primary)]" />
        </span>
      </button>
      <div className={`accordion-panel ${open ? 'is-open' : ''}`}>
        <div>
          <p className="text-sm text-[var(--ink)]/65 pb-5 pr-10">{item.answer}</p>
        </div>
      </div>
    </div>
  );
}

function FAQ() {
  const [openId, setOpenId] = useState(FAQS[0].id);
  return (
    <section className="py-20 md:py-28 scroll-mt-24">
      <div className="max-w-3xl mx-auto px-5 md:px-8">
        <Reveal className="text-center">
          <h2 className="font-display text-3xl md:text-4xl font-extrabold text-[var(--deep)]">Frequently asked questions</h2>
        </Reveal>
        <Reveal className="mt-10 jelly-card bg-white border border-[var(--soft)] px-6 md:px-8 shadow-[0_12px_32px_rgba(11,59,130,0.06)]">
          {FAQS.map((item) => (
            <FAQItem key={item.id} item={item} open={openId === item.id} onToggle={() => setOpenId(openId === item.id ? null : item.id)} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   AppointmentWizard
   --------------------------------------------------------- */

function AppointmentWizard() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ service: '', date: '', time: '', name: '', phone: '', notes: '' });
  const [submitted, setSubmitted] = useState(false);

  const steps = ['Service', 'Date', 'Time', 'Details'];

  const canNext = () => {
    if (step === 0) return !!form.service;
    if (step === 1) return !!form.date;
    if (step === 2) return !!form.time;
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.phone) return;
    const message = [
      `Hello Dembra Dental Clinic, I would like to book a dental appointment.`,
      `Service: ${form.service}`,
      `Preferred Date: ${form.date}`,
      `Preferred Time: ${form.time}`,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      form.notes ? `Notes: ${form.notes}` : null,
    ].filter(Boolean).join('\n');
    window.open(buildWhatsappUrl(message), '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  const reset = () => {
    setForm({ service: '', date: '', time: '', name: '', phone: '', notes: '' });
    setStep(0);
    setSubmitted(false);
  };

  return (
    <section id="appointment" className="py-20 md:py-28 bg-[var(--xlight)] scroll-mt-24">
      <div className="max-w-2xl mx-auto px-5 md:px-8">
        <Reveal className="text-center">
          <h2 className="font-display text-3xl md:text-4xl font-extrabold text-[var(--deep)]">Ready to take care of your smile?</h2>
          <p className="mt-3 text-[var(--ink)]/65">Tell us what you need — we'll confirm details over WhatsApp.</p>
        </Reveal>

        <Reveal className="mt-10 jelly-card bg-white border border-[var(--soft)] p-6 md:p-9 shadow-[0_16px_40px_rgba(11,59,130,0.1)]">
          {!submitted ? (
            <>
              <div className="flex items-center justify-between mb-8">
                {steps.map((label, i) => (
                  <div key={label} className="flex-1 flex flex-col items-center">
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                        i <= step ? 'bg-[var(--primary)] text-white' : 'bg-[var(--soft)] text-[var(--ink)]/40'
                      }`}
                    >
                      {i < step ? <IconCheck className="w-4 h-4" /> : i + 1}
                    </div>
                    <span className="text-[11px] mt-1.5 text-[var(--ink)]/50 hidden sm:block">{label}</span>
                  </div>
                ))}
              </div>

              {step === 0 && (
                <div>
                  <h3 className="font-display font-bold text-[var(--deep)] mb-4">Choose a service</h3>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {APPOINTMENT_SERVICES.map((s) => (
                      <button
                        key={s}
                        onClick={() => setForm((f) => ({ ...f, service: s }))}
                        data-cursor-hover="true"
                        className={`jelly-btn px-4 py-3 text-sm font-medium border-2 ${
                          form.service === s ? 'bg-[var(--primary)] text-white border-[var(--primary)]' : 'bg-white text-[var(--deep)] border-[var(--soft)]'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 1 && (
                <div>
                  <h3 className="font-display font-bold text-[var(--deep)] mb-4">Choose a preferred date</h3>
                  <label htmlFor="apt-date" className="sr-only">Preferred date</label>
                  <input
                    id="apt-date"
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-5 py-3.5 rounded-2xl border-2 border-[var(--soft)] focus:border-[var(--primary)] outline-none text-[var(--deep)]"
                  />
                </div>
              )}

              {step === 2 && (
                <div>
                  <h3 className="font-display font-bold text-[var(--deep)] mb-4">Choose a preferred time</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {APPOINTMENT_TIMES.map((t) => (
                      <button
                        key={t}
                        onClick={() => setForm((f) => ({ ...f, time: t }))}
                        data-cursor-hover="true"
                        className={`jelly-btn px-3 py-3 text-sm font-medium border-2 ${
                          form.time === t ? 'bg-[var(--primary)] text-white border-[var(--primary)]' : 'bg-white text-[var(--deep)] border-[var(--soft)]'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 3 && (
                <form onSubmit={handleSubmit}>
                  <h3 className="font-display font-bold text-[var(--deep)] mb-4">Your contact details</h3>
                  <div className="grid gap-4">
                    <div>
                      <label htmlFor="apt-name" className="text-sm font-medium text-[var(--ink)]/70">Full name</label>
                      <input
                        id="apt-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                        className="mt-1.5 w-full px-5 py-3.5 rounded-2xl border-2 border-[var(--soft)] focus:border-[var(--primary)] outline-none text-[var(--deep)]"
                      />
                    </div>
                    <div>
                      <label htmlFor="apt-phone" className="text-sm font-medium text-[var(--ink)]/70">Phone number</label>
                      <input
                        id="apt-phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                        className="mt-1.5 w-full px-5 py-3.5 rounded-2xl border-2 border-[var(--soft)] focus:border-[var(--primary)] outline-none text-[var(--deep)]"
                      />
                    </div>
                    <div>
                      <label htmlFor="apt-notes" className="text-sm font-medium text-[var(--ink)]/70">Notes (optional)</label>
                      <textarea
                        id="apt-notes"
                        rows={3}
                        value={form.notes}
                        onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                        className="mt-1.5 w-full px-5 py-3.5 rounded-2xl border-2 border-[var(--soft)] focus:border-[var(--primary)] outline-none text-[var(--deep)] resize-none"
                      />
                    </div>
                  </div>
                  <div className="mt-7 flex justify-between">
                    <JellyButton variant="ghost" onClick={() => setStep((s) => s - 1)}>Back</JellyButton>
                    <JellyButton variant="primary" type="submit">Send Appointment Request</JellyButton>
                  </div>
                </form>
              )}

              {step < 3 && (
                <div className="mt-8 flex justify-between">
                  <JellyButton variant="ghost" onClick={() => setStep((s) => Math.max(0, s - 1))} className={step === 0 ? 'invisible' : ''}>
                    Back
                  </JellyButton>
                  <JellyButton variant="primary" onClick={() => canNext() && setStep((s) => s + 1)}>
                    Continue
                  </JellyButton>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-6">
              <span className="inline-flex w-16 h-16 rounded-full bg-[var(--soft)] items-center justify-center mb-5">
                <IconCheck className="w-8 h-8 text-[var(--primary)]" />
              </span>
              <h3 className="font-display text-xl font-bold text-[var(--deep)]">Thank you. Your appointment request has been received.</h3>
              <p className="text-[var(--ink)]/65 mt-2 max-w-sm mx-auto">
                We've opened WhatsApp with your details pre-filled — send the message and our team will confirm your appointment there.
              </p>
              <p className="text-xs text-[var(--ink)]/40 mt-2">This request is not confirmed until the clinic responds on WhatsApp.</p>
              <div className="mt-6 flex flex-wrap gap-3 justify-center">
                <JellyButton variant="whatsapp" icon={IconWhatsApp} href={buildWhatsappUrl()} target="_blank" rel="noopener noreferrer">
                  Contact Us On WhatsApp
                </JellyButton>
                <JellyButton variant="ghost" onClick={reset}>Book Another</JellyButton>
              </div>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   Location
   --------------------------------------------------------- */

function Location() {
  return (
    <section id="location" className="py-20 md:py-28 scroll-mt-24">
      <div className="max-w-4xl mx-auto px-5 md:px-8 text-center">
        <Reveal>
          <h2 className="font-display text-3xl md:text-4xl font-extrabold text-[var(--deep)]">Visit Dembra Dental Clinic</h2>
          <p className="mt-3 text-[var(--ink)]/65">{CLINIC.addressLine}</p>
        </Reveal>

        <Reveal className="mt-10 jelly-card bg-gradient-to-br from-[var(--soft)] to-white border border-[var(--soft)] p-10 md:p-14">
          <span className="inline-flex w-16 h-16 rounded-full bg-white shadow-[0_12px_30px_rgba(11,59,130,0.2)] items-center justify-center mb-6 float-slow">
            <IconMapPin className="w-8 h-8 text-[var(--primary)]" />
          </span>
          <h3 className="font-display text-xl font-bold text-[var(--deep)]">{CLINIC.name}</h3>
          <p className="text-[var(--ink)]/60 mt-1">{CLINIC.addressLine}</p>
          <div className="mt-8 flex flex-wrap gap-4 justify-center">
            <JellyButton variant="primary" size="lg" icon={IconMapPin} href={CLINIC.googleMapsUrl} target="_blank" rel="noopener noreferrer">
              Get Directions
            </JellyButton>
            <JellyButton variant="whatsapp" size="lg" icon={IconWhatsApp} href={buildWhatsappUrl()} target="_blank" rel="noopener noreferrer">
              WhatsApp Us
            </JellyButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------
   Footer
   --------------------------------------------------------- */

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-[var(--deep)] text-white pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-5 md:px-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <span className="font-display font-extrabold text-lg block">DEMBRA</span>
          <span className="text-xs tracking-wide text-white/60">DENTAL CLINIC</span>
          <p className="text-sm text-white/60 mt-4 max-w-xs">Modern dental care for healthier, happier smiles.</p>
        </div>
        <div>
          <h4 className="font-display font-semibold mb-4 text-sm tracking-wide">Quick Links</h4>
          <ul className="space-y-2.5 text-sm text-white/70">
            {NAV_LINKS.slice(0, 6).map((l) => (
              <li key={l.href}><a href={l.href} className="hover:text-white">{l.label}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-display font-semibold mb-4 text-sm tracking-wide">Services</h4>
          <ul className="space-y-2.5 text-sm text-white/70">
            {SERVICES.map((s) => (
              <li key={s.id}>{s.name}</li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-display font-semibold mb-4 text-sm tracking-wide">Contact</h4>
          <ul className="space-y-2.5 text-sm text-white/70">
            <li>WhatsApp: {CLINIC.whatsappDisplay}</li>
            <li>Location: {CLINIC.addressLine}</li>
          </ul>
          <div className="mt-5 flex flex-col gap-3">
            <JellyButton variant="secondary" size="sm" icon={IconMapPin} href={CLINIC.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="!bg-transparent !border-white !text-white hover:!bg-white/10">
              Get Directions
            </JellyButton>
            <JellyButton variant="secondary" size="sm" icon={IconWhatsApp} href={buildWhatsappUrl()} target="_blank" rel="noopener noreferrer" className="!bg-transparent !border-white !text-white hover:!bg-white/10">
              WhatsApp Us
            </JellyButton>
          </div>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-5 md:px-8 mt-14 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
        <p>© {year} Dembra Dental Clinic. All rights reserved.</p>
        <div className="flex gap-5">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms &amp; Conditions</a>
        </div>
      </div>
    </footer>
  );
}

/* ---------------------------------------------------------
   App
   --------------------------------------------------------- */

function App() {
  useRevealOnMount();

  return (
    <>
      <a href="#home" className="skip-link">Skip to content</a>
      <CustomCursor />
      <Header />
      <main>
        <Hero />
        <Statistics />
        <Doctors />
        <SmileQuiz />
        <WhyChooseUs />
        <BeforeAfterSection />
        <ClinicSection />
        <Testimonials />
        <WhatsAppCTA />
        <FAQ />
        <AppointmentWizard />
        <Location />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}

const rootEl = document.getElementById('root');
const root = ReactDOM.createRoot(rootEl);
root.render(<App />);

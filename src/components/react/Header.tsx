import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { MenuItem } from '../../data/site';

interface Props { menu: MenuItem[]; logo: string; phone: string; bookingUrl: string }

const link = 'text-lg font-semibold tracking-wide text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.65)] transition-colors hover:text-gold-soft';

export default function Header({ menu, logo, phone, bookingUrl }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [mobileSub, setMobileSub] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setActive(null);
    window.addEventListener('keydown', esc);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('keydown', esc); };
  }, []);

  const enter = (l: string) => { clearTimeout(timer.current); setActive(l); };
  const leave = () => { clearTimeout(timer.current); timer.current = window.setTimeout(() => setActive(null), 160); };
  const panelOpen = active !== null;
  const cur = menu.find((m) => m.label === active);

  return (
    <header
      onMouseLeave={leave}
      onMouseEnter={() => clearTimeout(timer.current)}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || panelOpen || open ? 'bg-[#1d2a47]/75 shadow-lg backdrop-blur-xl' : 'bg-gradient-to-b from-black/75 via-black/40 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-24 max-w-7xl items-center justify-between px-5">
        <a href="/" aria-label="Metropolitan Gastroenterology Consultants - home">
          <img src={logo} alt="Metropolitan Gastroenterology Consultants logo" className="h-16 w-auto brightness-0 invert sm:h-[72px]" />
        </a>

        <nav className="hidden items-center gap-6 lg:flex xl:gap-9" aria-label="Main">
          {menu.map((m) =>
            m.children ? (
              <div key={m.label} onMouseEnter={() => enter(m.label)} className="relative">
                <button
                  aria-haspopup="true"
                  aria-expanded={active === m.label}
                  onFocus={() => enter(m.label)}
                  onClick={() => setActive(active === m.label ? null : m.label)}
                  className={`${link} flex items-center gap-1.5 ${active === m.label ? 'text-gold-soft' : ''}`}
                >
                  {m.label}
                  <svg viewBox="0 0 12 12" className={`h-3 w-3 transition-transform duration-300 ${active === m.label ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M2 4.5 6 8.5l4-4" /></svg>
                </button>
                <span className={`absolute -bottom-2 left-0 h-px bg-gold transition-all duration-300 ${active === m.label ? 'w-full' : 'w-0'}`} />
              </div>
            ) : (
              <a key={m.label} href={m.href} onMouseEnter={() => setActive(null)} className={link}>{m.label}</a>
            ),
          )}
        </nav>

        <div className="flex items-center gap-4">
          <a href={`tel:${phone.replace(/-/g, '')}`} className="hidden text-base font-semibold text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.65)] 2xl:block">{phone}</a>
          <a href={bookingUrl} className="btn-appointment hidden sm:inline-flex">Appointment</a>
          <button aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen((v) => !v)} className="rounded-md border border-white/40 px-3 py-2 text-white lg:hidden">
            {open ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* desktop mega panel: same dark colour as the header so it feels like one piece */}
      <AnimatePresence>
        {cur?.children && (
          <motion.div
            key="panel"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="hidden border-t border-gold/30 lg:block"
          >
            <div className="mx-auto grid max-w-7xl grid-cols-[18rem_1fr] gap-12 px-5 py-10">
              <div className="border-r border-white/10 pr-8">
                <p className="eyebrow">{cur.label}</p>
                <p className="mt-3 font-serif text-2xl leading-snug text-white">{cur.blurb}</p>
                <div className="mt-4 h-px w-12 bg-gold" />
                {cur.href && <a href={cur.href} onClick={() => setActive(null)} className="mt-5 inline-block text-sm font-bold text-gold-soft underline-offset-4 hover:underline">View all {cur.label.toLowerCase()} →</a>}
                <a href={bookingUrl} className="btn mt-6 border-gold/60 text-white hover:border-gold">Book a visit</a>
              </div>
              <ul className={`grid gap-x-8 gap-y-1 ${cur.cols === 2 ? 'grid-cols-2' : 'grid-cols-1 max-w-xl'}`}>
                {cur.children.map((c) => (
                  <li key={c.label}>
                    <a
                      href={c.href}
                      onClick={() => setActive(null)}
                      {...(c.external ? { target: '_blank', rel: 'noopener' } : {})}
                      className="group flex items-center justify-between rounded-md border border-transparent px-4 py-3 transition hover:border-gold/40 hover:bg-white/5"
                    >
                      <span>
                        <span className="block text-lg font-semibold text-white transition group-hover:text-gold-soft">{c.label}</span>
                        {c.text && <span className="block text-sm text-white/55">{c.text}</span>}
                      </span>
                      <span aria-hidden="true" className="text-gold opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100">→</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* mobile: accordion */}
      <AnimatePresence>
        {open && (
          <motion.nav initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="max-h-[75vh] overflow-y-auto bg-[#1d2a47]/90 backdrop-blur-xl px-5 pb-6 lg:hidden">
            {menu.map((m) =>
              m.children ? (
                <div key={m.label} className="border-b border-white/10">
                  <button onClick={() => setMobileSub(mobileSub === m.label ? null : m.label)} aria-expanded={mobileSub === m.label} className="flex w-full items-center justify-between py-3 text-lg font-semibold text-white">
                    {m.label}<span className="text-gold">{mobileSub === m.label ? '−' : '+'}</span>
                  </button>
                  {mobileSub === m.label && (
                    <ul className="pb-3 pl-3">
                      {m.children.map((c) => (
                        <li key={c.label}>
                          <a href={c.href} onClick={() => setOpen(false)} {...(c.external ? { target: '_blank', rel: 'noopener' } : {})} className="block py-2 text-white/80">{c.label}</a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : (
                <a key={m.label} href={m.href} onClick={() => setOpen(false)} className="block border-b border-white/10 py-3 text-lg font-semibold text-white">{m.label}</a>
              ),
            )}
            <a href={bookingUrl} className="btn-appointment mt-4">Appointment</a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

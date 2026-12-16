import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface T { name: string; text: string }
interface Props { items: T[]; reviewsUrl: string }

const initials = (n: string) => n.split(' ').map((p) => p[0]).join('').slice(0, 2).toUpperCase();
const INTERVAL = 7000;

export default function Testimonials({ items, reviewsUrl }: Props) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setI((n) => (n + 1) % items.length), INTERVAL);
    return () => clearTimeout(t);
  }, [i, paused, items.length]);

  const cur = items[i];

  return (
    <div className="testi-grid mt-14">
      {/* main quote */}
      <div
        className="relative overflow-hidden rounded-md border border-gold/30 bg-gradient-to-br from-white/10 to-white/[0.03] p-8 md:p-12"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <span aria-hidden="true" className="pointer-events-none absolute -left-2 -top-10 select-none font-serif text-[14rem] leading-none text-gold/15">“</span>
        <div className="relative min-h-[260px]">
          <div className="text-gold" aria-label="5 stars">★★★★★</div>
          <AnimatePresence mode="wait">
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
            >
              <blockquote className="mt-5 font-serif text-2xl leading-snug text-white md:text-[1.7rem]">{cur.text}</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold bg-gold/10 font-semibold text-gold-soft">{initials(cur.name)}</span>
                <span>
                  <span className="block font-semibold text-gold-soft">{cur.name}</span>
                  <span className="text-xs uppercase tracking-widest text-white/50">Verified Google review</span>
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        {/* controls + progress */}
        <div className="relative mt-8 flex items-center justify-between">
          <div className="flex gap-2">
            <button aria-label="Previous review" onClick={() => setI((i - 1 + items.length) % items.length)} className="h-10 w-10 rounded-md border border-white/25 text-white transition hover:border-gold hover:text-gold">←</button>
            <button aria-label="Next review" onClick={() => setI((i + 1) % items.length)} className="h-10 w-10 rounded-md border border-white/25 text-white transition hover:border-gold hover:text-gold">→</button>
          </div>
          <span className="text-sm text-white/50">{i + 1} / {items.length}</span>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-white/10">
          <motion.div key={`${i}-${paused}`} initial={{ width: 0 }} animate={{ width: paused ? '0%' : '100%' }} transition={{ duration: paused ? 0 : INTERVAL / 1000, ease: 'linear' }} className="h-full bg-gold" />
        </div>
      </div>

      {/* rating panel + reviewer list */}
      <div className="flex flex-col gap-5">
        <div className="rounded-md border border-gold/30 bg-white/10 p-7 text-center">
          <p className="gold-text font-serif text-6xl font-bold">4.5</p>
          <div className="mt-1 text-xl text-gold" aria-label="4.5 out of 5 stars">★★★★★</div>
          <p className="mt-2 text-sm text-white/65">Average from 51 Google reviews</p>
        </div>
        <ul className="flex flex-1 flex-col gap-3">
          {items.map((t, idx) => (
            <li key={t.name}>
              <button
                onClick={() => setI(idx)}
                aria-current={idx === i}
                className={`flex w-full items-center gap-3 rounded-md border p-4 text-left transition ${idx === i ? 'border-gold bg-gold/10' : 'border-white/10 hover:border-gold/60'}`}
              >
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${idx === i ? 'bg-gold text-ink' : 'bg-white/10 text-white/80'}`}>{initials(t.name)}</span>
                <span className="min-w-0">
                  <span className="block font-semibold text-white">{t.name}</span>
                  <span className="block truncate text-sm text-white/55">{t.text}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
        <a href={reviewsUrl} className="btn border-white/40 text-white">Read more reviews</a>
      </div>
    </div>
  );
}

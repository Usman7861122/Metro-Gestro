import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion, type MotionValue } from 'framer-motion';

// A gold wave that draws itself on scroll, like a digestive tract.
// It passes three stops in a real order: today -> the plan -> the long run.
const stops = [
  { x: 167, at: 0.17, title: 'Today', text: 'Clear answers for what hurts now: colitis, Crohn’s, heartburn, IBS.' },
  { x: 500, at: 0.5, title: 'The plan', text: 'Personal care with modern tools, in our office or by video visit.' },
  { x: 833, at: 0.83, title: 'The long run', text: 'Steady follow-up and metabolic health, so relief lasts.' },
];

const PATH = 'M0 60 Q 83 0 167 60 T 500 60 T 833 60 T 1000 60';

function Dot({ s, progress, still }: { s: (typeof stops)[number]; progress: MotionValue<number>; still: boolean }) {
  const o = useTransform(progress, [s.at - 0.1, s.at], [0.25, 1]);
  const sc = useTransform(progress, [s.at - 0.1, s.at], [0.6, 1]);
  return (
    <>
      <motion.circle cx={s.x} cy="60" r="9" fill="#c9a24b" style={still ? undefined : { opacity: o, scale: sc, transformOrigin: `${s.x}px 60px` }} />
      <circle cx={s.x} cy="60" r="16" fill="none" stroke="#c9a24b" strokeOpacity="0.35" />
    </>
  );
}

function Label({ s, progress, still }: { s: (typeof stops)[number]; progress: MotionValue<number>; still: boolean }) {
  const o = useTransform(progress, [s.at - 0.12, s.at], [0.3, 1]);
  return (
    <motion.div className="text-center" style={still ? undefined : { opacity: o }}>
      <h3 className="font-serif text-xl font-semibold">{s.title}</h3>
      <p className="mx-auto mt-1 max-w-[260px] text-[15px] leading-snug text-black/65">{s.text}</p>
    </motion.div>
  );
}

export default function CareJourney() {
  const ref = useRef<HTMLDivElement>(null);
  const still = !!useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 60%'] });

  return (
    <div ref={ref} className="w-full">
      {/* wave: desktop and tablet */}
      <svg viewBox="0 0 1000 120" className="hidden h-auto w-full md:block" fill="none" aria-hidden="true">
        <path d={PATH} stroke="#c9a24b" strokeOpacity="0.22" strokeWidth="2" strokeLinecap="round" />
        <motion.path d={PATH} stroke="#c9a24b" strokeWidth="2.5" strokeLinecap="round" pathLength={still ? 1 : undefined} style={still ? undefined : { pathLength: scrollYProgress }} />
        {stops.map((s) => <Dot key={s.title} s={s} progress={scrollYProgress} still={still} />)}
      </svg>
      <div className="grid gap-8 md:mt-4 md:grid-cols-3">
        {stops.map((s) => <Label key={s.title} s={s} progress={scrollYProgress} still={still} />)}
      </div>
    </div>
  );
}

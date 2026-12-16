import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

// The last part of the title changes with animation.
// The first word is also rendered on the server, so search engines see a full title.
export default function HeroWords({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % words.length), 2800);
    return () => clearInterval(t);
  }, [words.length]);

  return (
    <span className="relative inline-block align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={words[i]}
          initial={{ y: '55%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-55%', opacity: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="gold-text relative inline-block pb-1"
        >
          {words[i]}
          {/* thin gold line that draws itself under each new word */}
          <motion.span
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.25, ease: 'easeOut' }}
            style={{ transformOrigin: 'left' }}
            className="absolute inset-x-0 bottom-0 h-px bg-gold"
          />
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

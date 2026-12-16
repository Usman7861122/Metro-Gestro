import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface Item { label: string; href: string }

export default function MobileMenu({ items }: { items: Item[] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="md:hidden">
      <button
        aria-label="Toggle menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="rounded-md p-2 hover:bg-black/5"
      >
        {open ? '✕' : '☰'}
      </button>
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="absolute inset-x-0 top-16 flex flex-col gap-4 border-b border-black/5 bg-white p-4"
          >
            {items.map((item) => (
              <a key={item.href} href={item.href} className="font-medium" onClick={() => setOpen(false)}>
                {item.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}

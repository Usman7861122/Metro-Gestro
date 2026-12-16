import { motion } from 'framer-motion';

interface Props {
  title: string;
  subtitle: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export default function Hero({ title, subtitle, ctaLabel = 'Get started', ctaHref = '/contact' }: Props) {
  return (
    <div className="text-center">
      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="text-4xl font-bold tracking-tight md:text-6xl"
      >
        {title}
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
        className="mx-auto mt-4 max-w-xl text-lg text-black/60"
      >
        {subtitle}
      </motion.p>
      <motion.a
        href={ctaHref}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        className="btn mt-8"
      >
        {ctaLabel}
      </motion.a>
    </div>
  );
}

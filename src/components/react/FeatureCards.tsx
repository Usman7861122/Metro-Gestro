import { motion } from 'framer-motion';

interface Feature { title: string; text: string }

export default function FeatureCards({ features }: { features: Feature[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {features.map((f, i) => (
        <motion.div
          key={f.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          whileHover={{ y: -6 }}
          className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm"
        >
          <h3 className="text-lg font-semibold">{f.title}</h3>
          <p className="mt-2 text-black/60">{f.text}</p>
        </motion.div>
      ))}
    </div>
  );
}

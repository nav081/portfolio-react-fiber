// src/components/Section.jsx
import { motion } from 'framer-motion';

export default function Section({ id, title, children, wide = false }) {
  return (
    <section id={id} className={`section ${wide ? 'section-wide' : ''}`}>
      <motion.header
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        viewport={{ once: true, margin: '0px 0px -20% 0px' }}
      >
        <h2 className="section-title">{title}</h2>
      </motion.header>
      <motion.div
        className="section-body"
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.05 }}
        viewport={{ once: true }}
      >
        {children}
      </motion.div>
    </section>
  );
}
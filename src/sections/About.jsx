import { motion } from 'framer-motion'

export default function About() {
  return (
    <section className="about">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        About
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        viewport={{ once: true }}
      >
        I’m a video editor focused on emotion, rhythm, and impact.
        I turn raw footage into cinematic stories that people feel.
      </motion.p>
    </section>
  )
}

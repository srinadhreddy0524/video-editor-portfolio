import useMagnetic from '../hooks/useMagnetic'
import { motion } from 'framer-motion'

export default function ProjectCard({ title, onClick }) {
  const magnetic = useMagnetic(0.25)

  return (
    <motion.div
      ref={magnetic}
      className="card"
      whileHover={{ scale: 1.03 }}
      onClick={onClick}
    >
      <h3>{title}</h3>
      <p>View Case Study</p>
    </motion.div>
  )
}

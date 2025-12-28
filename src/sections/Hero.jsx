import { useState } from 'react'
import { motion } from 'framer-motion'
import HeroScene from '../three/HeroScene'
import ShowreelModal from '../components/ShowreelModal'
import useMagnetic from '../hooks/useMagnetic'

export default function Hero() {
  const [open, setOpen] = useState(false)
  const magnetic = useMagnetic(0.35)
  const isMobile = window.innerWidth < 900


  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            Srinadh Reddy
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Video Editor & Motion Designer
          </motion.p>

          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 0.7, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            Cinematic edits for YouTube, Reels & Brands
          </motion.span>

          <motion.button
            ref={magnetic}
            className="cta"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setOpen(true)}
          >
            ▶ Watch Showreel
          </motion.button>
        </div>

     {!isMobile && (
  <div className="hero-canvas">
    <HeroScene />
  </div>
)}

      </section>

      <ShowreelModal open={open} onClose={() => setOpen(false)} />
    </>
  )
}

import { motion } from 'framer-motion'
import BeforeAfter from './BeforeAfter'

export default function ProjectPage({ project, onClose }) {
  return (
    <motion.div
      className="project-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <button className="close-btn" onClick={onClose}>
        ✕
      </button>

      <video
        src={project.heroVideo}
        autoPlay
        loop
        muted
        playsInline
        className="project-hero"
      />

      <div className="project-content">
        <h1>{project.title}</h1>

        <section>
          <h3>Problem</h3>
          <p>{project.problem}</p>
        </section>

        <section>
          <h3>Solution</h3>
          <p>{project.solution}</p>
        </section>

        <section>
          <h3>Result</h3>
          <p>{project.result}</p>
        </section>

        <section>
          <h3>Before / After</h3>
          <BeforeAfter
            before={project.beforeVideo}
            after={project.afterVideo}
          />
        </section>

        <section>
          <h3>Tools Used</h3>
          <div className="tool-list">
            {project.tools.map((tool) => (
              <span key={tool}>{tool}</span>
            ))}
          </div>
        </section>

        <section>
          <h3>Impact</h3>
          <div className="metric-list">
            {project.metrics.map((m) => (
              <span key={m}>{m}</span>
            ))}
          </div>
        </section>
      </div>
    </motion.div>
  )
}

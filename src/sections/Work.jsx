import { useState } from 'react'
import ProjectCard from '../components/ProjectCard'
import ProjectPage from '../components/ProjectPage'
import { projects } from '../data/projects'

export default function Work() {
  const [activeProject, setActiveProject] = useState(null)

  return (
    <>
      <section className="work">
        <h2>Selected Works</h2>

        <div className="grid">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              onClick={() => setActiveProject(project)}
            />
          ))}
        </div>
      </section>

      {activeProject && (
        <ProjectPage
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      )}
    </>
  )
}

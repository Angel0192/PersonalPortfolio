import { projectData, projectSections } from '../../data/projectData'
import ProjectCard from '../../components/ProjectCard/projectCard'
import './Projects.css'

export default function Projects() {
    return (
        <section id='projects' className="projects-container">
            <h2 className="section-heading">Projects</h2>

            {projectSections.map((section) => {
                const projects = projectData.filter((p) => p.section === section.key)
                if (projects.length === 0) return null

                return (
                    <div key={section.key} className="projects-group">
                        <h3 className="projects-subheading">{section.heading}</h3>
                        <div className="projects-grid">
                            {projects.map((project) => (
                                <ProjectCard
                                    key={project.id}
                                    title={project.title}
                                    tech={project.tech}
                                    description={project.description}
                                    media={project.media}
                                    link={project.link}
                                    status={project.status}
                                    hideView={project.hideView}
                                    caseStudy={project.caseStudy}
                                />
                            ))}
                        </div>
                    </div>
                )
            })}
        </section>
    )
}

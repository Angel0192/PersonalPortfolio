
import { useState } from 'react';
import './projectCard.css';
import { ProjectCardProps } from '../ProjectCard/types'
import ProjectSheet from '@/views/ProjectSheet/projectSheet';

const STATUS_LABELS = {
    "in-progress": "In Progress",
    "coming-soon": "Coming Soon",
}

const ProjectCard = ({ title, tech, description, media, link, status, hideView, caseStudy }: ProjectCardProps) => {
    const [sheetOpen, setSheetOpen] = useState(false)
    const statusLabel = STATUS_LABELS[status]

    return (
        <div className='project-card'>
            <div className='project-card-content'>
                {statusLabel && <span className='project-status'>{statusLabel}</span>}
                <h3 className='project-card-title'>{title}</h3>
                <div className='project-card-top'>
                    <span className='tech-tag'>{tech}</span>
                </div>
                <p className='project-card-description'>{description}</p>
                <br />

                {!hideView && (
                    <button className='view-project' onClick={() => setSheetOpen(true)}>
                        View
                    </button>
                )}

                {sheetOpen && (
                    <ProjectSheet
                        title={title}
                        tech={tech}
                        description={description}
                        link={link}
                        media={media}
                        caseStudy={caseStudy}
                        onClose={() => setSheetOpen(false)}
                    />
                )}
            </div>
        </div>
    )
}

export default ProjectCard

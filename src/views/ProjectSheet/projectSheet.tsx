import { ProjectSheetProps } from "./types"
import './projectSheet.css'
import { createPortal } from "react-dom"
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"
import CarouselDots from "../../components/ui/carouselDots"

const ProjectSheet = ({ title, tech, description, link, media, caseStudy, onClose }: ProjectSheetProps) => {
    return createPortal(
        <div className="project-sheet-overlay">
            <div className="project-sheet">
                <div className="project-sheet-content">
                    {/* Header */}
                    <div className="project-sheet-header">
                        <button className="project-sheet-close" onClick={onClose}>X</button>
                        <div className="project-sheet-title">{title}</div>
                        <div className="tech-tag">{tech}</div>
                    </div>

                    {/* Carousel */}
                    {media.length >= 1 ? (
                        <Carousel className="project-sheet-images">
                        <div className="project-sheet-images-clip">
                            <CarouselContent>
                                {media.map((item, index) => (
                                    <CarouselItem key={index}>
                                        <div className="project-sheet-media">
                                            {item.type === "video" ? (
                                                <video src={item.src} controls />
                                            ) : (
                                                <img src={item.src} alt={`${title} screenshot ${index + 1}`} />
                                            )}
                                        </div>
                                    </CarouselItem>
                                ))}
                            </CarouselContent>
                        </div>
                        <CarouselPrevious className="project-sheet-carousel-btn" />
                        <CarouselNext className="project-sheet-carousel-btn" />
                        <CarouselDots />
                    </Carousel>
                    ): (
                        <div className="project-sheet-description" >[No screenshots yet. Check back soon!]</div>
                    )}
                    

                    {/* Description */}
                    <div className="project-sheet-description">{description}</div>

                    {/* Case Study */}
                    {caseStudy && (
                        <div className="case-study">
                            {caseStudy.sections.map((section) => {
                                const List = section.numbered ? 'ol' : 'ul'
                                return (
                                    <section key={section.heading} className="case-study-section">
                                        <h4 className="case-study-heading">{section.heading}</h4>
                                        {section.body && <p className="case-study-body">{section.body}</p>}
                                        {section.bullets && (
                                            <List className="case-study-list">
                                                {section.bullets.map((item) => <li key={item}>{item}</li>)}
                                            </List>
                                        )}
                                    </section>
                                )
                            })}
                            {caseStudy.note && <p className="case-study-note">{caseStudy.note}</p>}
                        </div>
                    )}

                    {/* GitHub Button */}
                    {link && (
                        <div className="project-sheet-gitlink">
                            <a href={link} target="_blank" rel="noopener noreferrer" className="view-project">
                                GitHub Link
                            </a>
                        </div>
                    )}
                </div>
            </div>
        </div>,
        document.body
    )
}

export default ProjectSheet
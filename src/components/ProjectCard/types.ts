export interface ProjectMedia {
    type: "image" | "video"
    src: string
}

export interface CaseStudySection {
    heading: string
    body?: string
    bullets?: string[]
    numbered?: boolean
}

export interface CaseStudy {
    sections: CaseStudySection[]
    note?: string
}

export type ProjectStatus = "in-progress" | "coming-soon" | "done"

export interface ProjectCardProps {
    title: string
    tech: string
    description: string
    link?: string
    media: ProjectMedia[]
    status?: ProjectStatus
    hideView?: boolean
    caseStudy?: CaseStudy
}

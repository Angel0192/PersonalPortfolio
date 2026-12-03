export interface ProjectMedia {
    type: "image" | "video"
    src: string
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
}

import { ServicesCardProps } from "./types"
import "./ServicesCard.css"

export default function ServicesCard({ serviceTitle, serviceDescription, serviceDetails }: ServicesCardProps) {
    return (
        <div className="service-card">
            <h2 className="service-title">{serviceTitle}</h2>
            <h3>{serviceDescription}</h3>
            <ul className="service-list">
                {serviceDetails.map((detail) => (
                    <li key={detail}>{detail}</li>
                ))}
            </ul>
        </div>
    )
}
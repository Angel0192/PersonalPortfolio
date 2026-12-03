import { Trophy } from 'lucide-react'
import ExperienceCard from '../../components/ExperienceCard/ExperienceCard'
import { leadershipData, honorsData } from '../../data/leadershipData'
import './Leadership.css'

export default function Leadership() {
  return (
    <section id='leadership' className='leadership-container'>
      <h2 className='section-heading'>Leadership & Honors</h2>

      <h3 className='leadership-subheading'>Campus Engagement</h3>
      <div className='leadership-grid'>
        {leadershipData.map((item) => (
          <ExperienceCard
            key={item.id}
            title={item.title}
            role={item.role}
            timeline={item.timeline}
            description={item.description}
          />
        ))}
      </div>

      <h3 className='leadership-subheading'>Honors & Awards</h3>
      <ul className='honors-list'>
        {honorsData.map((honor) => (
          <li key={honor} className='honor-item'>
            <Trophy size={20} className='honor-icon' aria-hidden='true' />
            <span>{honor}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

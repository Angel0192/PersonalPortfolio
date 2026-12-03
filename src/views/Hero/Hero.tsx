import linkedIn from '../../assets/pictures/linkedin.JPG'
import resumePdf from '../../assets/Angel_Lopez_Master_Resume.pdf';
import './Hero.css'


export default function Hero() {
  return (

    <section id='about' className="hero-section">
      {/* Hero Section*/}
      <div className="hero-content">
        {/* Hero Text*/}
        <div className="hero-text">
          {/* Hero Title*/}
          <h1 className="hero-title">Hello, there!</h1>
          <h2 className="hero-name">My name is <br /> Angel Lopez</h2>

          {/* Hero Lower Section*/}
          <div className='resumeH'>
            <p className="hero-description">
              I build simple websites and sales dashboards that help restaurants and small businesses get found and know their numbers.
            </p>

            <p className="hero-subtitle">
              Computer Science @ USI • President of ACM <br/> Bilingual (English/Spanish)
            </p>

            {/* Resume download and GitHub button*/}
            <div className='hero-btn-group'>

              <a className='hero-quote-btn' href={'#services'}>
                Get a Free Quote
              </a>
              
              <a className='hero-work-btn' href={"https://github.com/Angel0192"} target="_blank" rel="noopener noreferrer">
                See My Work
              </a>
            </div>
            
            <div className='hero-resume'>
              <a href={resumePdf} download>
                Download Resume (PDF)
              </a>
            </div>
          </div>
        </div>

        {/* Hero Image */}
        <div className="hero-image-wrapper">
          <img src={linkedIn} className="hero-photo" alt='Angel Ortega-Lopez' />
        </div>
      </div>
    </section>
  )
}
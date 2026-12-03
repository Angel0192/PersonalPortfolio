import { socialLinks } from './data'
import './Contact.css'

export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      <h2 className="section-heading">Let's Work together.</h2>
      <div className="contact-container">

        <div className="contact-info">
          <h3>Need a clearer a website or a look at your sales?</h3>
          <br />
          <p>
            Tell me a little about your business and what you need. I'll get back to you within a couple of days with ideas and a free quote. No pressure, no jargon.
          </p>

          <div className="contact-grid">
            {socialLinks.map((item, index) => (
              <a key={index} href={item.link} target="_blank" rel="noopener noreferrer" className="contact-card">
                <span className="contact-icon">{item.icon} </span>
                <span className="contact-label">{item.label}</span>
              </a>
            ))}
          </div>
        </div>

        <form name='contact' method='POST' data-netlify="true" className='contact-form'>
          <div className='name-section'>
            <label>Your name</label>
            <input type="text" name="name" />
          </div>

          <div className='businessName-section'>
            <label>Business name</label>
            <input type="text" name="businessName" />
          </div>

          <div className='email-section'>
            <label>Email</label>
            <input type="email" name="email" />
          </div>

          <div className='phone-section'>
            <label>Phone (optional)</label>
            <input type="phone" name="phone" />
          </div>

          <div className='need-section'>
            <label>What do you need?</label>
            <select>
              <option>Website</option>
              <option>Sales Dashboard</option>
              <option>Website + Dashboard</option>
              <option>Updates to an existing site</option>
              <option>Something else</option>
            </select>
          </div>

          <div className='details-section'>
            <label>Tell me about it!</label>
            <textarea/>
          </div>


          <p>
            <button type="submit">Request a Free Quote</button>
          </p>
        </form>

      </div>
    </section>
  )
}
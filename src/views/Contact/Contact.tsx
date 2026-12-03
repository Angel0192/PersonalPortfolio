import { useState, SyntheticEvent } from 'react'
import { socialLinks } from './data'
import './Contact.css'

type FormStatus = 'idle' | 'sending' | 'success' | 'error'

export default function Contact() {
  const [status, setStatus] = useState<FormStatus>('idle')

  // Send the form to Netlify in the background so the page doesn't navigate away
  async function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    setStatus('sending')

    try {
      const body = new URLSearchParams(new FormData(form) as unknown as Record<string, string>)
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      })
      if (!response.ok) throw new Error(`Status ${response.status}`)

      form.reset()
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="contact-section">
      <h2 className="section-heading">Let's Work together.</h2>
      <div className="contact-container">

        <div className="contact-info">
          <h3>Need a website or a clearer look at your sales?</h3>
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

        <form
          name='contact'
          method='POST'
          data-netlify="true"
          netlify-honeypot="bot-field"
          className='contact-form'
          onSubmit={handleSubmit}
        >
          {/* Tells Netlify which form this is */}
          <input type="hidden" name="form-name" value="contact" />

          {/* Spam trap: hidden from people, bots fill it in */}
          <p hidden>
            <label>Don't fill this out: <input name="bot-field" /></label>
          </p>

          <div className='name-section'>
            <label htmlFor="contact-name">Your name</label>
            <input id="contact-name" type="text" name="name" required />
          </div>

          <div className='businessName-section'>
            <label htmlFor="contact-business">Business name</label>
            <input id="contact-business" type="text" name="businessName" />
          </div>

          <div className='email-section'>
            <label htmlFor="contact-email">Email</label>
            <input id="contact-email" type="email" name="email" required />
          </div>

          <div className='phone-section'>
            <label htmlFor="contact-phone">Phone (optional)</label>
            <input id="contact-phone" type="tel" name="phone" />
          </div>

          <div className='need-section'>
            <label htmlFor="contact-service">What do you need?</label>
            <select id="contact-service" name="service">
              <option>Website</option>
              <option>Sales Dashboard</option>
              <option>Website + Dashboard</option>
              <option>Updates to an existing site</option>
              <option>Something else</option>
            </select>
          </div>

          <div className='details-section'>
            <label htmlFor="contact-message">Tell me about it!</label>
            <textarea id="contact-message" name="message" />
          </div>

          <p>
            <button type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Request a Free Quote'}
            </button>
          </p>

          {status === 'success' && (
            <p className='form-status form-status-success' role='status'>
              Thanks! Your request was sent. I'll get back to you within a couple of days.
            </p>
          )}
          {status === 'error' && (
            <p className='form-status form-status-error' role='alert'>
              Something went wrong sending your request. Please try again, or reach out on LinkedIn.
            </p>
          )}
        </form>

      </div>
    </section>
  )
}
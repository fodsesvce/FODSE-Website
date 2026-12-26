import { motion } from 'framer-motion'
import { ArrowRight, Headphones, Mail, Phone } from 'lucide-react'
import useContactReducedMotion from './useContactReducedMotion'
import './ContactSection.css'

const channels = [
  { icon: Mail, label: 'EVENT ENQUIRIES' },
  { icon: Phone, label: 'PHONE' },
  { icon: Headphones, label: 'PARTICIPANT SUPPORT' },
]

function FormDots() {
  return <div className="contact-form-dots" aria-hidden="true" />
}

export default function ContactSection() {
  const reducedMotion = useContactReducedMotion()
  const reveal = (delay: number) => ({
    initial: reducedMotion ? false as const : { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.1 },
    transition: { duration: reducedMotion ? 0 : 0.65, delay: reducedMotion ? 0 : delay },
  })

  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-title">
      <div className="contact-inner">
        <header className="contact-heading">
          <motion.span className="contact-kicker" {...reveal(0)}>
            CONTACT / COMMUNICATIONS DESK
          </motion.span>
          <motion.h2 id="contact-title" {...reveal(0.1)}>
            ESTABLISH <em>CONTACT</em>
          </motion.h2>
          <motion.p {...reveal(0.2)}>
            Questions about the mission? Find the ETE 007 communications desk here.
          </motion.p>
        </header>

        <div className="contact-layout">
          <motion.div className="contact-information" {...reveal(0.15)}>
            <div>
              <span className="contact-file-label">01 / OPEN A CHANNEL</span>
              <h3>Get in touch</h3>
              <p>Questions about the event? Send us a message or email our team.</p>
            </div>
            <div className="contact-channels">
              {channels.map(({ icon: Icon, label }) => (
                <div className="contact-channel" key={label}>
                  <div className="contact-channel-icon"><Icon size={17} aria-hidden="true" /></div>
                  <div>
                    <span className="contact-file-label">{label}</span>
                    <p>{label === 'EVENT ENQUIRIES' ? <a href="mailto:fodse@svce.ac.in">fodse@svce.ac.in</a> : 'Contact details coming soon.'}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div className="contact-form-card" {...reveal(0.25)}>
            <div>
              <span className="contact-file-label">02 / MESSAGE DOSSIER</span>
              <h3>Send a message</h3>
              <p id="contact-form-notice" className="contact-form-notice">
                Send your enquiry to the ETE 007 team.
              </p>
            </div>
            <FormDots />
            <form
              className="contact-form"
              aria-describedby="contact-form-notice"
              action="https://formsubmit.co/fodse@svce.ac.in"
              method="POST"
            >
              <div className="contact-field-row">
                <div className="contact-field">
                  <label htmlFor="contact-name">Full name</label>
                  <input id="contact-name" name="name" required maxLength={120} autoComplete="name" placeholder="Your full name" />
                </div>
                <div className="contact-field">
                  <label htmlFor="contact-company">Company / institution</label>
                  <input id="contact-company" name="company" maxLength={160} autoComplete="organization" placeholder="Your organisation (optional)" />
                </div>
              </div>
              <div className="contact-field">
                <label htmlFor="contact-email">Email address</label>
                <input id="contact-email" name="email" type="email" required maxLength={254} autoComplete="email" placeholder="Your email address" />
              </div>
              <div className="contact-field">
                <label htmlFor="contact-message">Message</label>
                <textarea id="contact-message" name="message" required maxLength={4000} rows={3} placeholder="Type your message here" />
              </div>
              <div className="contact-honeypot" aria-hidden="true"><label htmlFor="contact-website">Website</label><input id="contact-website" name="_honey" tabIndex={-1} autoComplete="off" /></div>
              <input type="hidden" name="_subject" value="ETE 007 website enquiry" />
              <button className="contact-submit" type="submit">
                SEND MESSAGE <ArrowRight size={16} aria-hidden="true" />
              </button>
              <p className="contact-local-note">Your message will be submitted securely through FormSubmit.</p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}



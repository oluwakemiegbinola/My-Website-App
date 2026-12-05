import { useState } from 'react'
import Header from '../components/Header'

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    organization: '',
    role: '',
    services: [] as string[],
    budget: '',
    deadline: '',
    details: '',
  })

  const services = ['Website', 'Ecommerce', 'Web App', 'Splash Page', 'Other']

  const toggleService = (service: string) => {
    setForm((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service],
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log(form)
    alert('Thanks! I’ll get back to you soon.')
  }

  return (
    <div className="contact-page-wrapper">
      <Header />

      <section className="contact-page">
        <div className="form-label">0_INQUIRY_FORM</div>

        <div className="form-container">
          <p className="intro">
            Interested in working with me? I'd love to hear a bit more about your
            project! Fill out the form below and I'll get back to you as soon as
            possible.
          </p>

          <form onSubmit={handleSubmit}>
            {/* ABOUT YOU */}
            <div className="section">
              <h2 className="section-title">ABOUT YOU</h2>

              <div className="fields-grid">
                <div className="field">
                  <label>YOUR NAME</label>
                  <input
                    type="text"
                    placeholder="What should I call you?"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>

                <div className="field">
                  <label>YOUR EMAIL ADDRESS</label>
                  <input
                    type="email"
                    placeholder="How I’ll contact you"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>

                <div className="field">
                  <label>YOUR ORGANIZATION</label>
                  <input
                    type="text"
                    placeholder="What company are you with?"
                    value={form.organization}
                    onChange={(e) =>
                      setForm({ ...form, organization: e.target.value })
                    }
                  />
                </div>

                <div className="field">
                  <label>YOUR ROLE</label>
                  <input
                    type="text"
                    placeholder="Are you the client?"
                    value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value })}
                  />
                </div>
              </div>
            </div>

            {/* ABOUT THE PROJECT */}
            <div className="section">
              <h2 className="section-title">ABOUT THE PROJECT</h2>

              <div className="field full">
                <label>WHAT DEVELOPMENT SERVICES DO YOU NEED?</label>
                <div className="service-chips">
                  {services.map((service) => (
                    <button
                      key={service}
                      type="button"
                      className={`chip ${
                        form.services.includes(service) ? 'active' : ''
                      }`}
                      onClick={() => toggleService(service)}
                    >
                      {service}
                    </button>
                  ))}
                </div>
              </div>

              <div className="fields-grid">
                <div className="field">
                  <label>PROJECT BUDGET</label>
                  <select
                    value={form.budget}
                    onChange={(e) =>
                      setForm({ ...form, budget: e.target.value })
                    }
                  >
                    <option value="">Select allocation</option>
                    <option value="<5k">Under $5k</option>
                    <option value="5-15k">$5k – $15k</option>
                    <option value="15-40k">$15k – $40k</option>
                    <option value="40k+">$40k+</option>
                  </select>
                </div>

                <div className="field">
                  <label>TARGET DEADLINE</label>
                  <input
                    type="text"
                    placeholder="When do you need this?"
                    value={form.deadline}
                    onChange={(e) =>
                      setForm({ ...form, deadline: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="field full">
                <label>PROJECT DETAILS</label>
                <textarea
                  rows={5}
                  placeholder="Tell me about the project, goals, and any constraints..."
                  value={form.details}
                  onChange={(e) =>
                    setForm({ ...form, details: e.target.value })
                  }
                />
              </div>
            </div>

            <button type="submit" className="submit-btn">
              SEND PROJECT REQUEST
            </button>
          </form>
        </div>

        <aside className="direct-contact">
          <p className="connection">CONNECTION 869.05.532</p>
          <p className="you-can-also">YOU CAN ALSO</p>
          <p className="contact-me">CONTACT ME DIRECTLY</p>

          <div className="links">
            <a href="mailto:your-email@example.com">EMAIL</a>
            <a
              href="https://www.linkedin.com/in/oluwakemi-egbinola-222792127/"
              target="_blank"
              rel="noreferrer"
            >
              LINKEDIN
            </a>
            <a
              href="https://github.com/oluwakemiebinola"
              target="_blank"
              rel="noreferrer"
            >
              GITHUB
            </a>
          </div>
        </aside>
      </section>
    </div>
  )
}
import './Contact.css';

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="section-inner">
        <div className="contact-grid">
          <div className="contact-left">
            <div className="section-label">Contact</div>
            <h2 className="section-title">Let's work together</h2>
            <p className="contact-desc">
              I'm currently open to freelance projects and full-time remote opportunities.
              Whether you have a project in mind or just want to connect — my inbox is always open.
            </p>
            <div className="contact-links">
              <a href="mailto:caleb.akpan16@gmail.com" className="contact-link-item">
                <div className="cli-icon">✉</div>
                <div>
                  <div className="cli-label">Email</div>
                  <div className="cli-value">caleb.akpan16@gmail.com</div>
                </div>
              </a>
              <a href="https://github.com/Calebakpan" target="_blank" rel="noreferrer" className="contact-link-item">
                <div className="cli-icon">⌥</div>
                <div>
                  <div className="cli-label">GitHub</div>
                  <div className="cli-value">github.com/Calebakpan</div>
                </div>
              </a>
              <a href="https://linkedin.com/in/calebakpan" target="_blank" rel="noreferrer" className="contact-link-item">
                <div className="cli-icon">in</div>
                <div>
                  <div className="cli-label">LinkedIn</div>
                  <div className="cli-value">linkedin.com/in/calebakpan</div>
                </div>
              </a>
            </div>
          </div>
          <div className="contact-right">
            <div className="contact-card">
              <h3 className="cc-title">Send a message</h3>
              <form className="contact-form" onSubmit={e => { e.preventDefault(); alert('Message sent! (Connect a form service like Formspree to make this live)'); }}>
                <div className="cf-group">
                  <label className="cf-label">Name</label>
                  <input className="cf-input" placeholder="Your name" required />
                </div>
                <div className="cf-group">
                  <label className="cf-label">Email</label>
                  <input className="cf-input" type="email" placeholder="your@email.com" required />
                </div>
                <div className="cf-group">
                  <label className="cf-label">Message</label>
                  <textarea className="cf-input cf-textarea" placeholder="Tell me about your project..." required />
                </div>
                <button type="submit" className="cf-submit">Send Message →</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

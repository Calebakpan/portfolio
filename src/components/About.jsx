import './About.css';

export default function About() {
  return (
    <section id="about" className="about">
      <div className="section-inner">
        <div className="about-grid">
          <div className="about-left">
            <div className="section-label">About</div>
            <h2 className="section-title">Building for the web, driven by data</h2>
            <p className="about-text">
              I'm Caleb Akpan, a Computer Science graduate and Fullstack Developer based in Lagos, Nigeria.
              I combine strong frontend skills with backend engineering to build complete, production-ready applications.
            </p>
            <p className="about-text">
              My background in data tools like Power BI, Excel and MySQL means I don't just build interfaces —
              I build applications that turn data into decisions. I'm currently seeking remote fullstack or frontend
              roles where I can make a real impact.
            </p>
            <div className="about-highlights">
              <div className="ah-item">
                <span className="ah-icon">🎓</span>
                <div>
                  <div className="ah-title">Computer Science</div>
                  <div className="ah-sub">NYSC Graduate</div>
                </div>
              </div>
              <div className="ah-item">
                <span className="ah-icon">📍</span>
                <div>
                  <div className="ah-title">Lagos, Nigeria</div>
                  <div className="ah-sub">Open to remote work globally</div>
                </div>
              </div>
              <div className="ah-item">
                <span className="ah-icon">💼</span>
                <div>
                  <div className="ah-title">Available Now</div>
                  <div className="ah-sub">Freelance & full-time</div>
                </div>
              </div>
            </div>
          </div>
          <div className="about-right">
            <div className="about-card">
              <div className="ac-header">What I bring to the table</div>
              {[
                { title: 'Frontend Engineering', desc: 'React, component architecture, responsive design, and pixel-perfect UI.' },
                { title: 'Backend Development', desc: 'Node.js, Express REST APIs, JWT authentication and file handling.' },
                { title: 'Data Visualisation', desc: 'Chart.js dashboards, Power BI reports, Excel and MySQL analysis.' },
                { title: 'Real-World Projects', desc: 'Every project in my portfolio is fully deployed and production-ready.' },
              ].map((item, i) => (
                <div key={i} className="ac-item">
                  <div className="ac-num">0{i + 1}</div>
                  <div>
                    <div className="ac-title">{item.title}</div>
                    <div className="ac-desc">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

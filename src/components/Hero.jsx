import './Hero.css';

export default function Hero() {
  const scrollTo = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-tag fade-up" style={{ animationDelay: '0.1s' }}>
          Available for work · Lagos, Nigeria
        </div>
        <h1 className="hero-title fade-up" style={{ animationDelay: '0.2s' }}>
          Caleb Akpan
        </h1>
        <p className="hero-role fade-up" style={{ animationDelay: '0.3s' }}>
          Fullstack Developer
        </p>
        <p className="hero-desc fade-up" style={{ animationDelay: '0.4s' }}>
          I build fast, beautiful web applications — from interactive frontends to robust backends.
          Specialising in React, Node.js and data-driven interfaces.
        </p>
        <div className="hero-btns fade-up" style={{ animationDelay: '0.5s' }}>
          <button className="hero-btn-primary" onClick={() => scrollTo('#projects')}>
            View My Work
          </button>
          <button className="hero-btn-secondary" onClick={() => scrollTo('#contact')}>
            Get In Touch
          </button>
        </div>
        <div className="hero-stats fade-up" style={{ animationDelay: '0.6s' }}>
          <div className="hs-item">
            <span className="hs-num">3</span>
            <span className="hs-label">Projects Built</span>
          </div>
          <div className="hs-divider" />
          <div className="hs-item">
            <span className="hs-num">8+</span>
            <span className="hs-label">Technologies</span>
          </div>
          <div className="hs-divider" />
          <div className="hs-item">
            <span className="hs-num">CS</span>
            <span className="hs-label">Graduate</span>
          </div>
        </div>
      </div>
      <div className="hero-scroll-hint">
        <span>Scroll</span>
        <div className="hero-scroll-line" />
      </div>
    </section>
  );
}

import './Projects.css';

const PROJECTS = [
  {
    num: '01',
    title: 'WatchNow',
    type: 'Streaming App',
    desc: 'A Netflix-inspired streaming application with real movie data from the TMDB API. Features an auto-rotating hero banner, horizontal scrollable rows, movie detail modals with live YouTube trailer playback, and full search functionality.',
    tech: ['React', 'React Router', 'TMDB API', 'CSS'],
    highlights: ['14 movie categories', 'Live trailer playback', 'Fully responsive', 'Deployed on Netlify'],
    live: 'https://watchnw.netlify.app',
    github: 'https://github.com/Calebakpan/watchnow',
    color: '#e50914',
    bg: '#0a0a0a',
    textLight: true,
  },
  {
    num: '02',
    title: 'DataPulse',
    type: 'Analytics Dashboard',
    desc: 'An interactive analytics dashboard tracking GDP, FDI, inflation and trade volumes across African markets. Includes an SVG Africa map, animated KPI counters, bar/donut/line charts, sortable tables and a region comparison tool.',
    tech: ['React', 'Chart.js', 'D3 SVG', 'React Router'],
    highlights: ['2025 IMF data', 'Africa choropleth map', 'Compare regions', '6 full pages'],
    live: 'https://dtaplse.netlify.app',
    github: 'https://github.com/Calebakpan/datapulse',
    color: '#1D9E75',
    bg: '#0f1117',
    textLight: true,
  },
  {
    num: '03',
    title: 'SpendWise',
    type: 'Fullstack App',
    desc: 'A fullstack expense manager with JWT authentication, MySQL database, receipt uploads and spending visualisations. Built with a React frontend and a Node.js/Express REST API — demonstrating complete full-stack capability.',
    tech: ['React', 'Node.js', 'Express', 'MySQL', 'JWT', 'Multer'],
    highlights: ['JWT auth', 'REST API', 'Receipt uploads', 'MySQL database'],
    live: 'https://spndwise.netlify.app',
    github: 'https://github.com/Calebakpan/spendwise',
    color: '#10b981',
    bg: '#0f172a',
    textLight: true,
  },
  {
    num: '04',
    title: 'Exodus Music Group',
    type: 'Client Website',
    desc: 'A real client project — a marketing website for a music distribution company. Features music distribution, publishing and production pages, testimonials, platform integrations and a lead capture form.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Netlify'],
    highlights: ['Real client', 'Live and deployed', 'Multi-page site', 'Mobile responsive'],
    live: 'https://stately-sawine-83c8fa.netlify.app/',
    github: '#',
    color: '#7c3aed',
    bg: '#0d0a1a',
    textLight: true,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="section-inner">
        <div className="projects-header">
          <div className="section-label">Projects</div>
          <h2 className="section-title">Selected work</h2>
          <p className="projects-sub">Four production-ready projects demonstrating frontend, fullstack and data skills.</p>
        </div>
        <div className="projects-list">
          {PROJECTS.map((p, i) => (
            <div key={i} className="project-item">
              <div className="pi-meta">
                <span className="pi-num">{p.num}</span>
                <span className="pi-type">{p.type}</span>
              </div>
              <div className="pi-content">
                <h3 className="pi-title">{p.title}</h3>
                <p className="pi-desc">{p.desc}</p>
                <div className="pi-highlights">
                  {p.highlights.map((h, j) => (
                    <span key={j} className="pi-highlight">✓ {h}</span>
                  ))}
                </div>
                <div className="pi-tech">
                  {p.tech.map((t, j) => <span key={j} className="pi-tag">{t}</span>)}
                </div>
                <div className="pi-links">
                  {p.live !== '#' && (
                    <a href={p.live} target="_blank" rel="noreferrer" className="pi-link-primary">
                      Live Site ↗
                    </a>
                  )}
                  {p.github !== '#' && (
                    <a href={p.github} target="_blank" rel="noreferrer" className="pi-link-secondary">
                      GitHub ↗
                    </a>
                  )}
                </div>
              </div>
              <div className="pi-preview" style={{ background: p.bg }}>
                <div className="pi-preview-inner">
                  <div className="pi-preview-dot" style={{ background: p.color }} />
                  <div className="pi-preview-title" style={{ color: p.textLight ? '#fff' : p.color }}>
                    {p.title}
                  </div>
                  <div className="pi-preview-type" style={{ color: p.textLight ? 'rgba(255,255,255,0.5)' : '#999' }}>
                    {p.type}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

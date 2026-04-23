import './Skills.css';

const SKILLS = [
  { category: 'Frontend', items: ['React', 'JavaScript', 'HTML5', 'CSS3', 'React Router', 'Chart.js'] },
  { category: 'Backend', items: ['Node.js', 'Express', 'REST APIs', 'JWT Auth', 'Multer'] },
  { category: 'Database', items: ['MySQL', 'SQL Queries', 'Database Design'] },
  { category: 'Data & Analytics', items: ['Power BI', 'Excel', 'Data Visualisation', 'Chart.js'] },
  { category: 'Tools & Workflow', items: ['Git', 'GitHub', 'VS Code', 'Netlify', 'npm'] },
  { category: 'Currently Learning', items: ['TypeScript', 'Next.js', 'PostgreSQL', 'Docker'] },
];

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="section-inner">
        <div className="skills-header">
          <div className="section-label">Skills</div>
          <h2 className="section-title">Technologies I work with</h2>
        </div>
        <div className="skills-grid">
          {SKILLS.map((group, i) => (
            <div key={i} className="skill-group">
              <div className="sg-category">{group.category}</div>
              <div className="sg-items">
                {group.items.map((skill, j) => (
                  <span key={j} className={`sg-tag${group.category === 'Currently Learning' ? ' learning' : ''}`}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="skills-note">
          <div className="sn-line" />
          <p>Computer Science degree · NYSC completed · Open to remote roles worldwide</p>
          <div className="sn-line" />
        </div>
      </div>
    </section>
  );
}

import { Anchor, ExternalLink, Github, Linkedin } from 'lucide-react';
import { PROJECT_META } from '../data/projectData';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand" style={{ marginBottom: '0.85rem' }}>
              <span className="brand-mark">
                <Anchor size={18} />
              </span>
              <span className="brand-text">
                <span className="brand-title">{PROJECT_META.fullTitle}</span>
                <span className="brand-sub">Developed by {PROJECT_META.developer}</span>
              </span>
            </div>
            <p style={{ margin: 0, fontSize: '0.88rem', color: '#94a3b8', maxWidth: '46ch' }}>
              Dark-mode interactive Data Science analytics showcase powered by client-side CSV
              parsing, Recharts visualizations, and Scikit-learn classification metrics.
            </p>
          </div>

          <div>
            <h4 style={{ marginBottom: '0.8rem' }}>Developer &amp; Links</h4>
            <div className="footer-links">
              <span style={{ fontSize: '0.92rem', fontWeight: 700, color: '#ffffff' }}>
                {PROJECT_META.developer}
              </span>
              <a
                href={PROJECT_META.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="footer-link"
              >
                <Github size={16} />
                GitHub: Titanic-Dataset-EDA
                <ExternalLink size={13} />
              </a>
              <a
                href={PROJECT_META.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="footer-link"
              >
                <Linkedin size={16} />
                LinkedIn Profile
                <ExternalLink size={13} />
              </a>
            </div>
          </div>

          <div>
            <h4 style={{ marginBottom: '0.8rem' }}>Technology Stack</h4>
            <div className="footer-pills">
              {PROJECT_META.techStack.map((tech) => (
                <span key={tech} className="footer-pill">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {PROJECT_META.developer}. Portfolio &amp; Internship Showcase.</span>
          <span>React + Vite • Recharts • PapaParse • Lucide Icons</span>
        </div>
      </div>
    </footer>
  );
}

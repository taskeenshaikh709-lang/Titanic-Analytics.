import { useState } from 'react';
import { Anchor, Github, Menu, X } from 'lucide-react';
import { PROJECT_META } from '../data/projectData';

const NAV_ITEMS = [
  { label: 'Overview', href: '#overview' },
  { label: 'EDA', href: '#eda' },
  { label: 'Cleaning', href: '#cleaning' },
  { label: 'Machine Learning', href: '#ml-results' },
  { label: 'Feature Importance', href: '#feature-importance' },
  { label: 'Insights', href: '#insights' },
  { label: 'Workflow', href: '#workflow' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container">
        <div className="navbar-inner">
          <a href="#top" className="brand" aria-label="Titanic Survival Prediction Home">
            <span className="brand-mark">
              <Anchor size={19} />
            </span>
            <span className="brand-text">
              <span className="brand-title">Titanic Analytics</span>
              <span className="brand-sub">{PROJECT_META.developer}</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions-desktop">
            <a
              href={PROJECT_META.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="nav-cta"
            >
              <Github size={15} />
              GitHub
            </a>
          </div>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {menuOpen && (
          <nav className="mobile-drawer" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
            <a
              href={PROJECT_META.githubUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMenuOpen(false)}
            >
              GitHub Repository
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}

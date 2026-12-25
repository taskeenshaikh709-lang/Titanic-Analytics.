import { CLEANING_STEPS } from '../data/projectData';
import { useReveal } from '../hooks/useReveal';
import SectionHeader from './SectionHeader';

export default function CleaningSection() {
  const { ref, isVisible } = useReveal();

  return (
    <section id="cleaning" className="section">
      <div className="container">
        <div ref={ref} className={`reveal ${isVisible ? 'is-visible' : ''}`}>
          <SectionHeader
            eyebrow="Data Cleaning &amp; Feature Engineering"
            title="From Sparse Historical Logs to Zero-Null ML Features"
            description="Every preprocessing transformation executed to clean missing values, drop noisy attributes, and engineer predictive domain features."
          />

          <div className="cleaning-grid">
            {CLEANING_STEPS.map((item) => (
              <article key={item.id} className="glass-card cleaning-card">
                <div className="cleaning-head">
                  <span className="cleaning-num">{item.step}</span>
                  <span className="cleaning-badge">{item.badge}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { WORKFLOW_STAGES } from '../data/projectData';
import { useReveal } from '../hooks/useReveal';
import SectionHeader from './SectionHeader';

export default function WorkflowSection() {
  const { ref, isVisible } = useReveal();

  return (
    <section id="workflow" className="section">
      <div className="container">
        <div ref={ref} className={`reveal ${isVisible ? 'is-visible' : ''}`}>
          <SectionHeader
            eyebrow="Project Workflow"
            title="Dataset to Validated Machine Learning Model"
            description="Six structured engineering stages taking raw Titanic passenger records through cleaning, feature creation, and model evaluation."
          />

          <div className="workflow-grid">
            {WORKFLOW_STAGES.map((item) => (
              <article key={item.stage} className="glass-card workflow-card">
                <div className="workflow-num">{item.stage}</div>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

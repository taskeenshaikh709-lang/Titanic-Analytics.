export default function SectionHeader({ eyebrow, title, description }) {
  return (
    <div className="section-header">
      <div className="section-eyebrow">{eyebrow}</div>
      <h2 className="section-title">{title}</h2>
      {description && <p className="section-desc">{description}</p>}
    </div>
  );
}

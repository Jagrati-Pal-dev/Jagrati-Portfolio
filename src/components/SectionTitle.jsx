export default function SectionTitle({ number, label, title, description }) {
  return (
    <div className="section-title reveal">
      <div className="section-kicker">
        <span className="section-index">{number}</span>
        <span>{label}</span>
      </div>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

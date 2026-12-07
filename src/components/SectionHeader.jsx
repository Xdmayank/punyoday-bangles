export default function SectionHeader({ eyebrow, title, subtitle }) {
  return (
    <div className="section-header">
      {eyebrow && <div className="section-eyebrow">{eyebrow}</div>}
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
      <div className="ornament-divider" aria-hidden="true">
        <span />
        <div className="ornament-diamond" />
        <span />
      </div>
    </div>
  );
}

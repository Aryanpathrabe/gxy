export default function Section({
  id,
  number,
  eyebrow,
  title,
  description,
  children,
  className = '',
}) {
  const headingId = `${id}-title`;
  const sectionClasses = ['section', className].filter(Boolean).join(' ');

  return (
    <section id={id} className={sectionClasses} aria-labelledby={headingId}>
      <div className="section-header">
        {(number || eyebrow) && (
          <div className="section-kicker">
            {number && <span className="section-number">{number}</span>}
            {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
          </div>
        )}
        <h2 id={headingId} className="section-title">{title}</h2>
        {description && <p className="section-description">{description}</p>}
      </div>
      <div className="section-body">{children}</div>
    </section>
  );
}

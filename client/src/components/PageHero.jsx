import { Link } from '../context/RouterContext';

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumbs = [],
  actions = null,
}) {
  return (
    <section className="page-hero">
      <div className="container">
        {breadcrumbs.length > 0 && (
          <nav className="page-breadcrumbs" aria-label="Breadcrumb">
            {breadcrumbs.map((crumb, idx) => (
              <span key={crumb.label} className="breadcrumb-item">
                {idx > 0 && <span className="breadcrumb-sep" aria-hidden="true">/</span>}
                {crumb.to ? (
                  <Link to={crumb.to}>{crumb.label}</Link>
                ) : (
                  <span className="breadcrumb-current">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <div className="page-hero-grid">
          <div className="page-hero-copy">
            {eyebrow && <span className="eyebrow">{eyebrow}</span>}
            <h1 className="page-hero-title">{title}</h1>
            {subtitle && <p className="page-hero-subtitle">{subtitle}</p>}
          </div>
          {actions && <div className="page-hero-actions">{actions}</div>}
        </div>
      </div>
    </section>
  );
}

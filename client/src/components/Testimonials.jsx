import { HEALTH_ARTICLES } from '../data/clinicData';

export default function Testimonials() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="eyebrow">Health Articles &amp; News</span>
            <h2 className="section-title">Published guidance from Addlife Physiotherapy Clinic, Balasore.</h2>
          </div>
          <a
            href="https://addlifehealthcare.in/health-article/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            All Health Articles ↗
          </a>
        </div>

        <div className="testimonials-grid">
          {HEALTH_ARTICLES.map((item) => (
            <article key={item.title} className="quote-card">
              <div>
                <span
                  className="quote-mark"
                  style={{
                    fontSize: '0.78rem',
                    fontFamily: 'var(--font-mono)',
                    letterSpacing: '0.06em',
                  }}
                >
                  {item.date}
                </span>
                <h3
                  className="quote-text"
                  style={{
                    marginTop: 10,
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.22rem',
                    fontWeight: 600,
                    lineHeight: 1.3,
                  }}
                >
                  {item.title}
                </h3>
                {item.excerpt && (
                  <p
                    style={{
                      margin: '10px 0 0',
                      fontSize: '0.92rem',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.58,
                    }}
                  >
                    {item.excerpt}
                  </p>
                )}
              </div>
              <div className="quote-author">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--border-active)' }}
                >
                  Read Full Article ↗
                </a>
                <span>{item.tag}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

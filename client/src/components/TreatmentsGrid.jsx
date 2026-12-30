import { TREATMENTS } from '../data/treatmentsData';

function TreatmentIcon({ id }) {
  switch (id) {
    case 'manual':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M18 11V6a2 2 0 0 0-4 0v4" />
          <path d="M14 10V4a2 2 0 0 0-4 0v6" />
          <path d="M10 10.5V6a2 2 0 0 0-4 0v8" />
          <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-5.9-2.5L3.3 15.7a2 2 0 0 1 2.9-2.8L8 15" />
        </svg>
      );
    case 'neuro':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 4a6 6 0 0 0-6 6c0 4 6 10 6 10s6-6 6-10a6 6 0 0 0-6-6Z" />
          <circle cx="12" cy="10" r="2" />
        </svg>
      );
    case 'posture':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 12h18" />
          <path d="M7 8v8" />
          <path d="M17 8v8" />
        </svg>
      );
    case 'ortho':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m21 21-4.3-4.3" />
        </svg>
      );
    case 'spine':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3v18" />
          <path d="M8 7h8" />
          <path d="M7 12h10" />
          <path d="M8 17h8" />
        </svg>
      );
    case 'post-surgery':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        </svg>
      );
    default:
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      );
  }
}

export default function TreatmentsGrid({ onSelectTreatment }) {
  return (
    <section id="treatments" className="section bg-sand-section">
      <div className="container">
        <div className="services-editorial-grid">
          {/* Slot 1: Editorial Intro Cell (matches What We Offer layout) */}
          <div className="services-intro-cell">
            <div>
              <span className="eyebrow">What We Offer</span>
              <h2 className="section-title">Comprehensive Care for a Healthier You</h2>
              <p className="section-lead" style={{ fontSize: '0.96rem' }}>
                Select any service to pre-fill your consultation request with our Balasore clinical team.
              </p>
            </div>
            <a href="#appointment" className="btn btn-accent" style={{ alignSelf: 'flex-start' }}>
              Book Consultation
            </a>
          </div>

          {/* Slots 2–8: The Exact 7 Services from addlifehealthcare.in */}
          {TREATMENTS.map((item) => (
            <article
              key={item.id}
              className={`treatment-cell ${item.featured ? 'is-featured' : ''}`}
            >
              <div className="treatment-media">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="treatment-body">
                <div>
                  <div className="treatment-top">
                    <TreatmentIcon id={item.id} />
                    <span className="treatment-num">{item.num}</span>
                  </div>
                  <h3 className="treatment-title">{item.title}</h3>
                  <p className="treatment-desc">{item.description}</p>
                </div>
                <button
                  type="button"
                  className="treatment-link"
                  onClick={() => onSelectTreatment(item.bookingValue)}
                >
                  Book this service →
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

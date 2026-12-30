import { Link, useRouter } from '../context/RouterContext';
import PageHero from '../components/PageHero';
import ClinicVideoShowcase from '../components/ClinicVideoShowcase';
import Commitments from '../components/Commitments';
import { TREATMENTS } from '../data/treatmentsData';

export default function ServicesPage({ onBookTreatment }) {
  const { navigate } = useRouter();

  return (
    <main className="inner-page-main">
      <PageHero
        eyebrow="What We Offer"
        title="Comprehensive Care for a Healthier You"
        subtitle="Explore all 7 clinical departments at Addlife Physiotherapy Clinic, Balasore. Open any service for detailed treatment pathways or book a consultation directly."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
        actions={
          <>
            <Link to="/book" className="btn btn-accent">
              Book Consultation
            </Link>
            <a
              href="https://wa.me/917735147178?text=Hello%20Addlife%20Physiotherapy%20Clinic%20Balasore%2C%20I%20would%20like%20to%20inquire%20about%20your%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              WhatsApp Clinic Desk
            </a>
          </>
        }
      />

      <section className="section">
        <div className="container">
          <div className="services-editorial-grid">
            {/* Slot 1: Editorial Intro Cell */}
            <div className="services-intro-cell">
              <div>
                <span className="eyebrow">Addlife Physiotherapy Clinic</span>
                <h2 className="section-title">7 Integrated Care Departments</h2>
                <p className="section-lead" style={{ fontSize: '0.96rem' }}>
                  Every service opens its own dedicated page with focus areas, clinical steps, and instant booking.
                </p>
              </div>
              <Link to="/first-visit" className="btn btn-secondary" style={{ alignSelf: 'flex-start' }}>
                First Visit &amp; Care Plans →
              </Link>
            </div>

            {/* Slots 2-8: Exact 7 Verified Services */}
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
                      <span className="service-cat-pill">{item.category}</span>
                      <span className="treatment-num">{item.num}</span>
                    </div>
                    <h3 className="treatment-title">{item.title}</h3>
                    <p className="treatment-desc">{item.description}</p>
                  </div>
                  <div className="treatment-card-footer">
                    <Link to={`/services/${item.slug}`} className="treatment-link">
                      Learn More →
                    </Link>
                    <button
                      type="button"
                      className="treatment-book-chip"
                      onClick={() => {
                        onBookTreatment(item.bookingValue);
                        navigate('/book');
                      }}
                    >
                      Book
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-sand-section">
        <div className="container">
          <ClinicVideoShowcase />
        </div>
      </section>

      <Commitments />
    </main>
  );
}

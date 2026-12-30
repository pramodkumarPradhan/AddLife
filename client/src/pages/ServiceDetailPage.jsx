import { Link, useRouter } from '../context/RouterContext';
import PageHero from '../components/PageHero';
import { getTreatmentBySlug, TREATMENTS } from '../data/treatmentsData';

export default function ServiceDetailPage({ slug, onBookTreatment }) {
  const { navigate } = useRouter();
  const service = getTreatmentBySlug(slug);

  if (!service) {
    return (
      <main className="inner-page-main">
        <PageHero
          eyebrow="Services"
          title="Service Not Found"
          subtitle="Choose one of our 7 clinical services below."
          breadcrumbs={[
            { label: 'Home', to: '/' },
            { label: 'Services', to: '/services' },
          ]}
          actions={
            <Link to="/services" className="btn btn-accent">
              Browse All Services
            </Link>
          }
        />
      </main>
    );
  }

  function handleBookThisService() {
    onBookTreatment(service.bookingValue);
    navigate('/book');
  }

  return (
    <main className="inner-page-main">
      <PageHero
        eyebrow={`${service.num} • ${service.category}`}
        title={service.title}
        subtitle={service.description}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          { label: service.title },
        ]}
        actions={
          <>
            <button type="button" className="btn btn-accent" onClick={handleBookThisService}>
              Book {service.title}
            </button>
            <Link to="/services" className="btn btn-secondary">
              All 7 Services
            </Link>
          </>
        }
      />

      <section className="section">
        <div className="container service-detail-layout">
          {/* Main Clinical Detail Column */}
          <div className="service-detail-main">
            <div className="service-detail-hero-img">
              <img src={service.image} alt={service.alt} />
            </div>

            <div className="service-detail-block">
              <span className="eyebrow">Department Overview</span>
              <h2>How {service.title} Helps You</h2>
              <p className="section-lead">{service.overview}</p>
            </div>

            <div className="service-detail-block">
              <span className="eyebrow">Key Focus Areas</span>
              <div className="focus-areas-grid">
                {service.focusAreas.map((area, idx) => (
                  <div key={area} className="focus-area-card">
                    <span className="focus-area-idx">0{idx + 1}</span>
                    <p>{area}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="service-detail-block">
              <span className="eyebrow">Care Pathway</span>
              <div className="care-steps-stack">
                {service.careSteps.map((stepText, idx) => (
                  <div key={stepText} className="care-step-item">
                    <span className="care-step-badge">Step {idx + 1}</span>
                    <p>{stepText}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sticky Action Sidebar */}
          <aside className="service-detail-sidebar">
            <div className="service-sidebar-card is-action">
              <span className="eyebrow">Schedule Visit</span>
              <h3>Book {service.title}</h3>
              <p>
                Open Mon – Sun from 08 AM to 10 PM near Ajikali Press, Gopalgoan, Balasore.
              </p>
              <button
                type="button"
                className="btn btn-accent"
                style={{ width: '100%' }}
                onClick={handleBookThisService}
              >
                Book An Appointment
              </button>
              <a
                href={`https://wa.me/917735147178?text=${encodeURIComponent(
                  `Hello Addlife Physiotherapy Clinic Balasore, I would like information about ${service.title}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
                style={{ width: '100%', marginTop: 10 }}
              >
                Ask on WhatsApp ↗
              </a>
              <div className="sidebar-contact-meta">
                <span>Call: +91-7735147178</span>
                <span>Email: info@addlifehealthcare.in</span>
              </div>
            </div>

            <div className="service-sidebar-card">
              <span className="eyebrow">All Departments</span>
              <div className="sidebar-service-list">
                {TREATMENTS.map((srv) => (
                  <Link
                    key={srv.id}
                    to={`/services/${srv.slug}`}
                    className={`sidebar-service-link ${srv.slug === service.slug ? 'is-active' : ''}`}
                  >
                    <span>{srv.num}</span>
                    <span>{srv.title}</span>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}

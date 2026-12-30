import { Link } from '../context/RouterContext';
import PageHero from '../components/PageHero';
import Testimonials from '../components/Testimonials';

export default function ArticlesPage() {
  return (
    <main className="inner-page-main">
      <PageHero
        eyebrow="Health Articles"
        title="Patient Education & Clinical Insights"
        subtitle="Read physiotherapy, spine care, chiropractic, and nutrition guidance published by Addlife Physiotherapy Clinic, Balasore."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Health Articles' }]}
        actions={
          <a
            href="https://addlifehealthcare.in/health-article/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-accent"
          >
            Open Clinic Blog Archive ↗
          </a>
        }
      />

      <Testimonials />

      <section className="section">
        <div className="container">
          <div className="multipage-cta-banner">
            <div>
              <span className="eyebrow">Need Personalized Guidance?</span>
              <h3>Speak with our clinical desk about your symptoms</h3>
              <p>Explore our 3D joint guide or schedule an in-clinic evaluation in Balasore.</p>
            </div>
            <div className="multipage-cta-buttons">
              <Link to="/" className="btn btn-secondary">
                3D Anatomy Guide
              </Link>
              <Link to="/book" className="btn btn-accent">
                Book Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

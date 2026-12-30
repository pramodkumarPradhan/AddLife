import { Link } from '../context/RouterContext';
import PageHero from '../components/PageHero';
import AboutClinic from '../components/AboutClinic';
import ClinicVideoShowcase from '../components/ClinicVideoShowcase';
import Commitments from '../components/Commitments';

export default function AboutPage() {
  return (
    <main className="inner-page-main">
      <PageHero
        eyebrow="About Addlife Physiotherapy Clinic"
        title="Patient-Centered Rehabilitation in Balasore"
        subtitle="Helping individuals regain mobility, manage pain, and achieve a healthier lifestyle with integrated medical and holistic care."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
        actions={
          <>
            <Link to="/doctors" className="btn btn-accent">
              Meet Our Doctors
            </Link>
            <Link to="/services" className="btn btn-secondary">
              Explore Services
            </Link>
          </>
        }
      />

      <AboutClinic />
      <section className="section bg-sand-section">
        <div className="container">
          <ClinicVideoShowcase />
        </div>
      </section>
      <Commitments />
    </main>
  );
}

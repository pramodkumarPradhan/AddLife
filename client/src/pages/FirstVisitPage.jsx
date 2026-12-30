import { Link, useRouter } from '../context/RouterContext';
import PageHero from '../components/PageHero';
import FirstVisitSection from '../components/FirstVisitSection';
import Commitments from '../components/Commitments';

export default function FirstVisitPage() {
  const { navigate } = useRouter();

  return (
    <main className="inner-page-main">
      <PageHero
        eyebrow="Membership & First Visit"
        title="Structured Clinical Care & Consultation Pathways"
        subtitle="Clear evaluation steps and dedicated care plans at Addlife Physiotherapy Clinic, Balasore — open 7 days a week."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Care Plans & First Visit' }]}
        actions={
          <>
            <Link to="/book" className="btn btn-accent">
              Schedule First Visit
            </Link>
            <Link to="/services" className="btn btn-secondary">
              Explore Services
            </Link>
          </>
        }
      />

      <FirstVisitSection onBookFirstVisit={() => navigate('/book')} />
      <Commitments />
    </main>
  );
}

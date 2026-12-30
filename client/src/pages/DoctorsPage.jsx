import { Link, useRouter } from '../context/RouterContext';
import PageHero from '../components/PageHero';
import Specialists from '../components/Specialists';
import Commitments from '../components/Commitments';

export default function DoctorsPage({ onBookSpecialist }) {
  const { navigate } = useRouter();

  function handleSelectSpecialist(name) {
    onBookSpecialist(name);
    navigate('/book');
  }

  return (
    <main className="inner-page-main">
      <PageHero
        eyebrow="Our Doctors"
        title="Meet Your Specialist Team in Balasore"
        subtitle="Multidisciplinary consultants across Physiotherapy, Neurosurgery, and Surgical Care working together under one roof."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Our Doctors' }]}
        actions={
          <Link to="/book" className="btn btn-accent">
            Book Consultation
          </Link>
        }
      />

      <Specialists onSelectSpecialist={handleSelectSpecialist} />
      <Commitments />
    </main>
  );
}

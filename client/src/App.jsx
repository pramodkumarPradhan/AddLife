import { useEffect, useState } from 'react';
import { RouterProvider, useRouter } from './context/RouterContext';
import { getTreatmentBySlug } from './data/treatmentsData';
import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppPopup from './components/WhatsAppPopup';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import DoctorsPage from './pages/DoctorsPage';
import FirstVisitPage from './pages/FirstVisitPage';
import ArticlesPage from './pages/ArticlesPage';
import AboutPage from './pages/AboutPage';
import ContactBookingPage from './pages/ContactBookingPage';

function getSeoMeta(pathname) {
  const baseUrl = 'https://addlifephysiotherapyclinic.com';
  if (pathname === '/services') {
    return {
      title: 'Physiotherapy, Chiropractic & Rehab Services in Balasore | Addlife Physiotherapy Clinic',
      description:
        'Explore 7 specialized services at Addlife Physiotherapy Clinic, Balasore: Physiotherapy & Rehabilitation, Occupational & Speech Therapy, Nutritional Counselling, Full Body Scan, Panchakarma & Chiropractic, In-Patient Rehab & Home Nursing, and Obesity Care.',
      canonical: `${baseUrl}/services`,
    };
  }
  if (pathname.startsWith('/services/')) {
    const slug = pathname.replace('/services/', '').split('/')[0];
    const srv = getTreatmentBySlug(slug);
    if (srv) {
      return {
        title: `${srv.title} in Balasore | Addlife Physiotherapy Clinic`,
        description: `${srv.title} at Addlife Physiotherapy Clinic, Gopalgoan, Balasore — ${srv.description} Book your visit (+91-7735147178).`,
        canonical: `${baseUrl}/services/${srv.slug}`,
      };
    }
  }
  if (pathname === '/doctors') {
    return {
      title: 'Best Physiotherapist & Specialist Doctors in Balasore | Addlife Physiotherapy Clinic',
      description:
        'Meet Dr. Jyotirmay Choudhary (BPT, MPT), Dr. Sumanta Mishra (CMC Vellore), and Dr. Atmaranjan Dash (AIIMS New Delhi) at Addlife Physiotherapy Clinic, Balasore.',
      canonical: `${baseUrl}/doctors`,
    };
  }
  if (pathname === '/first-visit' || pathname === '/membership') {
    return {
      title: 'First Visit & Care Plans in Balasore | Addlife Physiotherapy Clinic',
      description:
        'What to expect on your first physiotherapy consultation and care tiers at Addlife Physiotherapy Clinic, Gopalgoan, Balasore.',
      canonical: `${baseUrl}/first-visit`,
    };
  }
  if (pathname === '/articles') {
    return {
      title: 'Physiotherapy & Health Articles | Addlife Physiotherapy Clinic Balasore',
      description:
        'Patient recovery guides on physiotherapy, inpatient rehabilitation, panchakarma & chiropractic care, and nutrition from Addlife Physiotherapy Clinic, Balasore.',
      canonical: `${baseUrl}/articles`,
    };
  }
  if (pathname === '/about') {
    return {
      title: 'About Best Physiotherapy Centre in Balasore | Addlife Physiotherapy Clinic',
      description:
        'Serving Balasore near Ajikali Press, Gopalgoan with 19k happy clients, 7+ expert team members, and integrated physiotherapy & rehabilitation care.',
      canonical: `${baseUrl}/about`,
    };
  }
  if (pathname === '/contact') {
    return {
      title: 'Contact Addlife Physiotherapy Clinic Balasore | +91-7735147178',
      description:
        'Visit Addlife Physiotherapy Clinic near Ajikali Press, Gopalgoan, Balasore (Open Mon–Sun 08 AM–10 PM). Call +91-7735147178 or chat on WhatsApp.',
      canonical: `${baseUrl}/contact`,
    };
  }
  if (pathname === '/book') {
    return {
      title: 'Book Physiotherapy Appointment in Balasore | Addlife Physiotherapy Clinic',
      description:
        'Book your one-on-one physiotherapy, spine care, or rehabilitation appointment online at Addlife Physiotherapy Clinic, Gopalgoan, Balasore.',
      canonical: `${baseUrl}/book`,
    };
  }
  return {
    title: 'Best Physiotherapy Clinic in Balasore | Addlife Physiotherapy Clinic — Gopalgoan',
    description:
      'Addlife Physiotherapy Clinic in Gopalgoan, Balasore offers expert physiotherapy, sciatica & slip disc relief, sports injury rehab, chiropractic & panchakarma care, speech therapy, and home nursing.',
    canonical: `${baseUrl}/`,
  };
}

function AppShell() {
  const { pathname, navigate } = useRouter();
  const [selectedRegionId, setSelectedRegionId] = useState('lower-back');
  const [bookingPrefill, setBookingPrefill] = useState(null);

  useEffect(() => {
    const seo = getSeoMeta(pathname);
    document.title = seo.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', seo.description);
    const canonEl = document.querySelector('link[rel="canonical"]');
    if (canonEl) canonEl.setAttribute('href', seo.canonical);
  }, [pathname]);

  function handleBookRegion(region) {
    setBookingPrefill({
      bodyPart: region.bookingValue,
      treatment: region.bookingTreatment,
      ts: Date.now(),
    });
    navigate('/book');
  }

  function handleBookTreatment(treatmentName) {
    setBookingPrefill({
      treatment: treatmentName,
      ts: Date.now(),
    });
  }

  function handleBookSpecialist(specialistName) {
    setBookingPrefill({
      specialist: specialistName,
      ts: Date.now(),
    });
  }

  function renderPage() {
    if (pathname === '/' || pathname === '') {
      return (
        <HomePage
          selectedRegionId={selectedRegionId}
          onSelectRegion={setSelectedRegionId}
          onBookRegion={handleBookRegion}
          onBookTreatment={handleBookTreatment}
        />
      );
    }

    if (pathname === '/services') {
      return <ServicesPage onBookTreatment={handleBookTreatment} />;
    }

    if (pathname.startsWith('/services/')) {
      const slug = pathname.replace('/services/', '').split('/')[0];
      return <ServiceDetailPage slug={slug} onBookTreatment={handleBookTreatment} />;
    }

    if (pathname === '/doctors') {
      return <DoctorsPage onBookSpecialist={handleBookSpecialist} />;
    }

    if (pathname === '/first-visit' || pathname === '/membership') {
      return <FirstVisitPage />;
    }

    if (pathname === '/articles') {
      return <ArticlesPage />;
    }

    if (pathname === '/about') {
      return <AboutPage />;
    }

    if (pathname === '/contact') {
      return <ContactBookingPage prefill={bookingPrefill} isBookRoute={false} />;
    }

    if (pathname === '/book') {
      return <ContactBookingPage prefill={bookingPrefill} isBookRoute={true} />;
    }

    // Fallback: return HomePage if unknown path
    return (
      <HomePage
        selectedRegionId={selectedRegionId}
        onSelectRegion={setSelectedRegionId}
        onBookRegion={handleBookRegion}
        onBookTreatment={handleBookTreatment}
      />
    );
  }

  return (
    <div className="app-3d-shell">
      <Header />
      {renderPage()}
      <Footer />
      <WhatsAppPopup selectedRegionId={selectedRegionId} />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}

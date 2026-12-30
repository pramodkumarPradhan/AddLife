import { useEffect, useState } from 'react';
import { Link, useRouter } from '../context/RouterContext';
import Anatomy3DCanvas from '../components/Anatomy3DCanvas';
import ScrollChapters from '../components/ScrollChapters';
import ClinicalSidePanels from '../components/ClinicalSidePanels';
import ClinicVideoShowcase from '../components/ClinicVideoShowcase';
import { ANATOMY_REGIONS } from '../data/anatomyData';
import { TREATMENTS } from '../data/treatmentsData';

const CHAPTER_RAIL = [
  { id: 'home', label: '01 Intro' },
  { id: 'cervical', label: '02 Neck' },
  { id: 'shoulder', label: '03 Shoulder' },
  { id: 'elbow', label: '04 Elbow' },
  { id: 'hand', label: '05 Wrist & Hand' },
  { id: 'thoracic', label: '06 Thoracic' },
  { id: 'lumbar', label: '07 Lumbar' },
  { id: 'hip', label: '08 Hip' },
  { id: 'thigh', label: '09 Thigh' },
  { id: 'knee', label: '10 Knee' },
  { id: 'lower-limb', label: '11 Ankle' },
  { id: 'explorer', label: '12 All Regions' },
  { id: 'home-services-gateway', label: '13 Services' },
];

export default function HomePage({
  selectedRegionId,
  onSelectRegion,
  onBookRegion,
  onBookTreatment,
}) {
  const { navigate } = useRouter();
  const [activeNavId, setActiveNavId] = useState('home');
  const [isServicesGatewayInView, setIsServicesGatewayInView] = useState(false);
  const [pendingBooking, setPendingBooking] = useState(null);

  function clearPendingBooking() {
    setPendingBooking(null);
  }

  function handleJointPointClick(regionId) {
    const region = ANATOMY_REGIONS[regionId];
    if (!region) return;
    setPendingBooking({ region, secondsLeft: 3, key: Date.now() });
  }

  useEffect(() => {
    if (!pendingBooking) return undefined;
    const timerId = window.setTimeout(() => {
      if (pendingBooking.secondsLeft <= 1) {
        const target = pendingBooking.region;
        setPendingBooking(null);
        onBookRegion(target);
      } else {
        setPendingBooking((prev) =>
          prev ? { ...prev, secondsLeft: prev.secondsLeft - 1 } : null
        );
      }
    }, 1000);
    return () => window.clearTimeout(timerId);
  }, [pendingBooking, onBookRegion]);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('[data-chapter]'));
    if (!sections.length) return;

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-inview');
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.02 }
    );

    sections.forEach((sec) => revealObserver.observe(sec));

    const track = document.getElementById('scroll-progress-track');
    const bar = document.getElementById('scroll-progress-fill');
    let rafId = 0;
    let lastActiveId = '';

    function updateScrollSync() {
      rafId = 0;
      const vh = window.innerHeight || 800;
      const mobileMode = window.innerWidth < 960;

      if (bar) {
        const total = Math.max(1, document.documentElement.scrollHeight - vh);
        const pct = Math.min(1, Math.max(0, window.scrollY / total));
        bar.style.transform = `scaleX(${pct})`;
        if (track) {
          track.style.setProperty('--scroll-pct', `${(pct * 100).toFixed(2)}%`);
        }
      }

      // Deterministic focal line: measure actual card center, not chapter wrapper padding
      const focalY = vh * (mobileMode ? 0.66 : 0.52);
      let bestSection = sections[0];
      let bestDistance = Infinity;

      for (let i = 0; i < sections.length; i++) {
        const sec = sections[i];
        const cardEl = sec.querySelector('.story-card, .story-hero-content') || sec;
        const rect = cardEl.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > vh * 1.15) continue;
        const center = rect.top + rect.height * 0.5;
        const dist = Math.abs(center - focalY);
        if (dist < bestDistance) {
          bestDistance = dist;
          bestSection = sec;
        }
      }

      if (bestSection) {
        const nextId = bestSection.id || 'home-services-gateway';
        if (nextId !== lastActiveId) {
          lastActiveId = nextId;
          setActiveNavId(nextId);
          const defaultRegion = bestSection.getAttribute('data-region');
          if (defaultRegion) {
            onSelectRegion(defaultRegion);
          }
        }
      }
    }

    function onScroll() {
      if (!rafId) rafId = requestAnimationFrame(updateScrollSync);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateScrollSync();

    return () => {
      revealObserver.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [onSelectRegion]);

  useEffect(() => {
    const gateway = document.getElementById('home-services-gateway');
    if (!gateway) return undefined;

    const observer = new IntersectionObserver(([entry]) => {
      setIsServicesGatewayInView(entry.isIntersecting);
    });
    observer.observe(gateway);

    return () => observer.disconnect();
  }, []);

  function scrollToElement(id) {
    const el = document.getElementById(id);
    if (!el) return;
    const isChapter = el.classList.contains('story-chapter');
    el.scrollIntoView({
      behavior: 'smooth',
      block: isChapter && window.innerWidth >= 960 ? 'center' : 'start',
    });
  }

  return (
    <div className="home-3d-wrap">
      <ClinicalSidePanels
        selectedRegionId={selectedRegionId}
        activeNavId={activeNavId}
        isServicesGatewayInView={isServicesGatewayInView}
        onJumpToChapter={scrollToElement}
        onBookRegion={onBookRegion}
      />

      {pendingBooking && (
        <div className="joint-redirect-toast" role="status" aria-live="polite">
          <div className="joint-toast-top">
            <span className="joint-toast-dot" aria-hidden="true" />
            <div className="joint-toast-text">
              <strong>
                {pendingBooking.region.code} • {pendingBooking.region.name}
              </strong>
              <span>
                Opening appointment form in {pendingBooking.secondsLeft}s…
              </span>
            </div>
            <button
              type="button"
              className="joint-toast-now"
              onClick={() => {
                const target = pendingBooking.region;
                clearPendingBooking();
                onBookRegion(target);
              }}
            >
              Book Now
            </button>
            <button
              type="button"
              className="joint-toast-cancel"
              aria-label="Cancel auto-open"
              onClick={clearPendingBooking}
            >
              ×
            </button>
          </div>
          <div key={pendingBooking.key} className="joint-toast-bar" />
        </div>
      )}

      <nav className="chapter-rail" aria-label="3D anatomy chapters">
        {CHAPTER_RAIL.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`chapter-dot-btn ${activeNavId === item.id ? 'is-active' : ''}`}
            onClick={() => scrollToElement(item.id)}
            title={item.label}
          >
            <span className="chapter-dot-label">{item.label}</span>
            <span className="chapter-dot" aria-hidden="true" />
          </button>
        ))}
      </nav>

      <main className="scrolly-main">
        {/* Sticky scope: on mobile (<960px), keeps 3D hologram cleanly pinned at top 41vh while chapters scroll beneath */}
        <div className="anatomy-tour-scope">
          <Anatomy3DCanvas
            selectedRegionId={selectedRegionId}
            activeChapter={activeNavId}
            onSelectRegion={onSelectRegion}
            onJointClick={handleJointPointClick}
          />

          <ScrollChapters
            selectedRegionId={selectedRegionId}
            onSelectRegion={onSelectRegion}
            onBookRegion={onBookRegion}
            onJumpToChapter={scrollToElement}
          />
        </div>

        {/* Clean Multi-Page Gateway Band at end of 3D Tour */}
        <section
          id="home-services-gateway"
          data-chapter="ambient"
          className="ambient-content-band home-gateway-band"
        >
          <div className="section">
            <div className="container">
              <div className="section-header-row home-services-header">
                <div>
                  <span className="eyebrow">Explore Departments</span>
                  <h2 className="section-title">7 Specialized Care Services</h2>
                  <p className="section-lead" style={{ maxWidth: '52ch' }}>
                    View Physiotherapy, Occupational &amp; Speech Therapy, Nutritional Counselling, Full Body Scan, Panchakarma &amp; Chiropractic, In-Patient Rehab, and Obesity Care on our dedicated Services page.
                  </p>
                </div>
                <div className="gateway-header-actions">
                  <Link to="/services" className="btn btn-accent">
                    Open Services Page →
                  </Link>
                  <Link to="/doctors" className="btn btn-secondary">
                    Meet Our Doctors
                  </Link>
                </div>
              </div>

              <div className="gateway-services-grid">
                {TREATMENTS.map((srv) => (
                  <article
                    key={srv.id}
                    className={`gateway-service-card ${srv.featured ? 'is-featured' : ''}`}
                  >
                    <div className="gateway-card-top">
                      <span className="gateway-num">{srv.num}</span>
                      <span className="gateway-cat">{srv.category}</span>
                    </div>
                    <h3>{srv.title}</h3>
                    <p>{srv.description}</p>
                    <div className="gateway-card-actions">
                      <Link to={`/services/${srv.slug}`} className="gateway-learn-link">
                        Learn More →
                      </Link>
                      <button
                        type="button"
                        className="gateway-book-link"
                        onClick={() => {
                          onBookTreatment(srv.bookingValue);
                          navigate('/book');
                        }}
                      >
                        Book
                      </button>
                    </div>
                  </article>
                ))}
              </div>

              {/* Real Clinic Moments Showcase */}
              <div className="clinic-gallery-strip">
                <div className="clinic-gallery-header">
                  <div>
                    <span className="eyebrow">Inside Our Balasore Centre</span>
                    <h3 className="clinic-gallery-heading">Real Team &amp; Patient Rehabilitation</h3>
                  </div>
                  <Link to="/about" className="btn btn-secondary">
                    About Our Clinic →
                  </Link>
                </div>
                <div className="clinic-gallery-grid">
                  <figure className="clinic-gallery-card">
                    <img
                      src="/assets/clinic/addlife-team-balasore.jpg"
                      alt="Dr. Jyotirmay Choudhary with Addlife Physiotherapy Clinic physiotherapy and nursing staff in Balasore"
                      loading="lazy"
                      decoding="async"
                    />
                    <figcaption>
                      <strong>Clinical &amp; Rehab Team</strong>
                      <span>Dr. Jyotirmay Choudhary &amp; Addlife Physiotherapy Clinic staff, Balasore</span>
                    </figcaption>
                  </figure>
                  <figure className="clinic-gallery-card">
                    <img
                      src="/assets/clinic/addlife-rehab-balasore.jpg"
                      alt="Patient guided balance and lumbar physiotherapy at Addlife Physiotherapy Clinic Balasore"
                      loading="lazy"
                      decoding="async"
                    />
                    <figcaption>
                      <strong>Active Recovery &amp; Membership Care</strong>
                      <span>Guided balance &amp; lumbar therapy inside our Gopalgoan clinic</span>
                    </figcaption>
                  </figure>
                </div>

                <ClinicVideoShowcase compact />
              </div>

              {/* Quick Multi-Page Navigation Strip */}
              <div className="multipage-cta-banner">
                <div>
                  <span className="eyebrow">Addlife Physiotherapy Clinic • Balasore</span>
                  <h3>Ready to schedule your consultation or explore care plans?</h3>
                  <p>
                    Open daily 08 AM – 10 PM near Ajikali Press, Gopalgoan, Balasore.
                  </p>
                </div>
                <div className="multipage-cta-buttons">
                  <Link to="/book" className="btn btn-accent">
                    Book An Appointment
                  </Link>
                  <Link to="/about" className="btn btn-ghost">
                    About Our Clinic
                  </Link>
                  <Link to="/contact" className="btn btn-ghost">
                    Contact &amp; Location
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

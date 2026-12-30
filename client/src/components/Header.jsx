import { useEffect, useRef, useState } from 'react';
import { Link, useRouter } from '../context/RouterContext';
import { TREATMENTS } from '../data/treatmentsData';

export default function Header() {
  const { pathname, navigate } = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setServicesOpen(false);
      }
    };
    const onClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setServicesOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  const isServicesActive = pathname === '/services' || pathname.startsWith('/services/');

  return (
    <header className="site-header">
      {/* Top Utility Bar */}
      <div className="top-utility-bar">
        <div className="container top-utility-inner">
          <span className="top-utility-note">
            Start Your Healthy Journey Here – Schedule Your Consultation Today!
          </span>
          <div className="top-utility-meta">
            <a href="mailto:support@addlifehealthcare.in" className="top-utility-link">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              <span>support@addlifehealthcare.in</span>
            </a>
            <a href="tel:+917735147178" className="top-utility-link">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span>+91-7735147178</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="container header-inner">
        <Link to="/" className="brand">
          <img
            src="/assets/clinic/addlife-logo.jpg"
            alt="Addlife Physiotherapy Clinic logo"
            className="brand-logo-img"
            width="44"
            height="44"
          />
          <span className="brand-text">
            <span className="brand-name">Addlife</span>
            <span className="brand-sub">Physiotherapy Clinic • Balasore</span>
          </span>
        </Link>

        <nav className="nav-links" aria-label="Primary Navigation">
          <Link to="/" className={pathname === '/' ? 'is-nav-active' : ''}>
            Home
          </Link>

          {/* Services Dropdown */}
          <div
            ref={dropdownRef}
            className={`nav-dropdown ${servicesOpen ? 'is-open' : ''}`}
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <div className="nav-dropdown-trigger-group">
              <Link
                to="/services"
                className={`nav-dropdown-link ${isServicesActive ? 'is-nav-active' : ''}`}
              >
                Services
              </Link>
              <button
                type="button"
                className="nav-dropdown-caret"
                aria-label="Toggle Services Menu"
                aria-expanded={servicesOpen}
                onClick={() => setServicesOpen((prev) => !prev)}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
            </div>

            {servicesOpen && (
              <div className="nav-dropdown-menu" role="menu">
                <div className="nav-dropdown-header">
                  <span>Clinical Departments</span>
                  <Link to="/services" className="nav-dropdown-all">
                    All Services →
                  </Link>
                </div>
                {TREATMENTS.map((srv) => (
                  <Link
                    key={srv.id}
                    to={`/services/${srv.slug}`}
                    className={`nav-dropdown-item ${pathname === `/services/${srv.slug}` ? 'is-active' : ''}`}
                    role="menuitem"
                  >
                    <span className="nav-dropdown-num">{srv.num}</span>
                    <span>{srv.title}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link to="/doctors" className={pathname === '/doctors' ? 'is-nav-active' : ''}>
            Our Doctors
          </Link>
          <Link to="/first-visit" className={pathname === '/first-visit' ? 'is-nav-active' : ''}>
            Care Plans
          </Link>
          <Link to="/articles" className={pathname === '/articles' ? 'is-nav-active' : ''}>
            Health Articles
          </Link>
          <Link to="/about" className={pathname === '/about' ? 'is-nav-active' : ''}>
            About Us
          </Link>
          <Link to="/contact" className={pathname === '/contact' ? 'is-nav-active' : ''}>
            Contact Us
          </Link>
        </nav>

        <div className="header-actions">
          <Link to="/book" className="btn btn-primary header-book-btn">
            Book An Appointment
          </Link>
          <button
            type="button"
            className="menu-toggle"
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <line x1="4" y1="7" x2="20" y2="7" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="17" x2="20" y2="17" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}>
        <div className="mobile-drawer-links">
          <Link to="/" className={pathname === '/' ? 'is-nav-active' : ''} onClick={() => setMenuOpen(false)}>
            Home (3D Anatomy)
          </Link>

          <div className="mobile-services-group">
            <div className="mobile-services-row">
              <Link to="/services" className={isServicesActive ? 'is-nav-active' : ''} onClick={() => setMenuOpen(false)}>
                Services (All 7)
              </Link>
              <button
                type="button"
                className="mobile-sub-toggle"
                aria-expanded={mobileServicesOpen}
                onClick={() => setMobileServicesOpen((prev) => !prev)}
              >
                {mobileServicesOpen ? '−' : '+'}
              </button>
            </div>
            {mobileServicesOpen && (
              <div className="mobile-services-sub">
                {TREATMENTS.map((srv) => (
                  <button
                    key={srv.id}
                    type="button"
                    className="mobile-sub-link"
                    onClick={() => {
                      setMenuOpen(false);
                      navigate(`/services/${srv.slug}`);
                    }}
                  >
                    {srv.title}
                  </button>
                ))}
              </div>
            )}
          </div>

          <Link to="/doctors" className={pathname === '/doctors' ? 'is-nav-active' : ''} onClick={() => setMenuOpen(false)}>
            Our Doctors
          </Link>
          <Link to="/first-visit" className={pathname === '/first-visit' ? 'is-nav-active' : ''} onClick={() => setMenuOpen(false)}>
            Care Plans &amp; First Visit
          </Link>
          <Link to="/articles" className={pathname === '/articles' ? 'is-nav-active' : ''} onClick={() => setMenuOpen(false)}>
            Health Articles
          </Link>
          <Link to="/about" className={pathname === '/about' ? 'is-nav-active' : ''} onClick={() => setMenuOpen(false)}>
            About Us
          </Link>
          <Link to="/contact" className={pathname === '/contact' ? 'is-nav-active' : ''} onClick={() => setMenuOpen(false)}>
            Contact Us
          </Link>

          <Link
            to="/book"
            className="btn btn-primary"
            style={{ marginTop: 10 }}
            onClick={() => setMenuOpen(false)}
          >
            Book An Appointment
          </Link>
        </div>
      </div>

      {pathname === '/' && (
        <div id="scroll-progress-track" className="scroll-progress-track" aria-hidden="true">
          <div className="scroll-progress-ticks" />
          <div id="scroll-progress-fill" className="scroll-progress-fill" />
          <span className="scroll-progress-bead" />
        </div>
      )}
    </header>
  );
}

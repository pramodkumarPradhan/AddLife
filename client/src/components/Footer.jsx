import { Link } from '../context/RouterContext';
import { TREATMENTS } from '../data/treatmentsData';

export default function Footer() {
  return (
    <footer id="contact" className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <div className="brand footer-brand-head">
              <img
                src="/assets/clinic/addlife-logo.jpg"
                alt="Addlife Physiotherapy Clinic logo"
                className="brand-logo-img"
                width="46"
                height="46"
              />
              <span className="brand-text">
                <span className="brand-name" style={{ color: '#0B3B2B' }}>Addlife</span>
                <span className="brand-sub" style={{ color: '#235342' }}>Physiotherapy Clinic • Balasore</span>
              </span>
            </div>
            <p className="footer-text">
              Near Ajikali Press, Gopalgoan<br />
              Balasore, Odisha
            </p>
            <p className="footer-text footer-blurb" style={{ marginTop: 10, fontSize: '0.84rem' }}>
              Our dedicated team provides patient-centered care, helping individuals regain mobility, manage pain, and achieve a healthier lifestyle.
            </p>
          </div>

          <div className="footer-services-col">
            <h3 className="footer-heading">Services</h3>
            <ul className="footer-list">
              {TREATMENTS.map((srv) => (
                <li key={srv.id}>
                  <Link to={`/services/${srv.slug}`}>{srv.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-links-col">
            <h3 className="footer-heading">Explore Clinic</h3>
            <ul className="footer-list">
              <li><Link to="/">3D Interactive Anatomy</Link></li>
              <li><Link to="/services">All Services</Link></li>
              <li><Link to="/doctors">Our Doctors</Link></li>
              <li><Link to="/first-visit">Care Plans &amp; First Visit</Link></li>
              <li><Link to="/articles">Health Articles</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/book">Book An Appointment</Link></li>
            </ul>
          </div>

          <div className="footer-contact-col">
            <h3 className="footer-heading">Contact &amp; Hours</h3>
            <ul className="footer-list" style={{ marginBottom: 14 }}>
              <li><a href="tel:+917735147178">+91-7735147178</a></li>
              <li>
                <a
                  href="https://wa.me/917735147178?text=Hello%20Addlife%20Physiotherapy%20Clinic%20Balasore%2C%20I%20would%20like%20to%20inquire%20about%20a%20consultation."
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#0E7C61', fontWeight: 700 }}
                >
                  WhatsApp: +91-7735147178 ↗
                </a>
              </li>
              <li><a href="tel:+919937390156">Fax: +91-9937390156</a></li>
              <li><a href="mailto:jyotirmaych@gmail.com">jyotirmaych@gmail.com</a></li>
              <li><a href="mailto:info@addlifehealthcare.in">info@addlifehealthcare.in</a></li>
              <li><a href="mailto:support@addlifehealthcare.in">support@addlifehealthcare.in</a></li>
              <li className="footer-text" style={{ paddingTop: 4 }}>Mon – Sun: 08 AM – 10 PM</li>
            </ul>

            <a
              href="https://maps.app.goo.gl/9vgaWW9Y1RBUHyB9A"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-map-card"
            >
              <strong style={{ display: 'block', fontSize: '0.94rem', marginBottom: 4, color: '#0B3B2B' }}>
                Near Ajikali Press, Gopalgoan ↗
              </strong>
              <span className="footer-text" style={{ fontSize: '0.85rem' }}>
                Open in Google Maps — Balasore
              </span>
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Addlife Physiotherapy Clinic, Balasore. All rights reserved.</span>
          <span className="footer-bottom-tags">Physiotherapy • Chiropractic • Rehabilitation • Home Nursing</span>
        </div>
      </div>
    </footer>
  );
}

import { useState } from 'react';
import PageHero from '../components/PageHero';
import BookingSection from '../components/BookingSection';
import {
  buildWhatsAppUrl,
  formatAppointmentMessage,
  submitClinicRequest,
} from '../services/api';

const MAP_LINK = 'https://maps.app.goo.gl/9vgaWW9Y1RBUHyB9A';

export default function ContactBookingPage({ prefill, isBookRoute = false }) {
  const [msgName, setMsgName] = useState('');
  const [msgPhone, setMsgPhone] = useState('');
  const [msgEmail, setMsgEmail] = useState('');
  const [msgText, setMsgText] = useState('');
  const [sending, setSending] = useState(false);
  const [msgStatus, setMsgStatus] = useState(null);
  const [msgError, setMsgError] = useState('');

  async function handleContactSubmit(e) {
    e.preventDefault();
    setSending(true);
    setMsgError('');
    setMsgStatus(null);

    try {
      const today = new Date().toISOString().split('T')[0];
      const res = await submitClinicRequest({
        patientName: msgName,
        phone: msgPhone,
        email: msgEmail,
        bodyPart: 'General Inquiry',
        treatment: 'Contact Message',
        specialist: 'First Available Specialist',
        appointmentDate: today,
        preferredTime: 'Mon–Sun (08 AM – 10 PM)',
        message: msgText,
      });

      setMsgStatus({
        id: res.id,
        name: msgName,
        phone: msgPhone,
        text: msgText,
        emailDelivered: res.emailDelivered,
        whatsappUrl: res.whatsappUrl,
        mailtoUrl: res.mailtoUrl,
      });
      setMsgName('');
      setMsgPhone('');
      setMsgEmail('');
      setMsgText('');
    } catch (err) {
      setMsgError(err.message || 'Unable to send message right now.');
    } finally {
      setSending(false);
    }
  }

  const quickMessageWaHref = buildWhatsAppUrl(
    formatAppointmentMessage({
      patientName: msgName || 'Visitor',
      phone: msgPhone || 'Will share in chat',
      email: msgEmail,
      treatment: 'Contact Message',
      message: msgText || 'I would like to inquire about Addlife Physiotherapy Clinic Balasore.',
    })
  );

  if (isBookRoute) {
    return (
      <main className="inner-page-main booking-page-main">
        <BookingSection prefill={prefill} centered />
      </main>
    );
  }

  return (
    <main className="inner-page-main">
      <PageHero
        eyebrow="Get In Touch"
        title="Seamless Communication, Patient-First Care."
        subtitle="Open Monday to Sunday, 08 AM – 10 PM at Near Ajikali Press, Gopalgoan, Balasore."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Contact Us' },
        ]}
        actions={
          <>
            <a href="tel:+917735147178" className="btn btn-secondary">
              Call +91-7735147178
            </a>
            <a
              href={MAP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              Google Maps ↗
            </a>
            <a
              href="https://wa.me/917735147178?text=Hello%20Addlife%20Physiotherapy%20Clinic%20Balasore%2C%20I%20would%20like%20to%20book%20a%20consultation."
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-accent"
            >
              WhatsApp Desk ↗
            </a>
          </>
        }
      />

      {!isBookRoute && (
        <section className="section">
          <div className="container">
            {/* 3 Contact Info Cards */}
            <div className="contact-cards-grid">
              <div className="contact-info-card">
                <span className="eyebrow">Head Office</span>
                <h3>Clinic Address</h3>
                <p>Near Ajikali Press, Gopalgoan, Balasore, Odisha</p>
                <a
                  href={MAP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-card-link"
                >
                  Open exact location on Google Maps ↗
                </a>
              </div>

              <div className="contact-info-card">
                <span className="eyebrow">Email Us</span>
                <h3>Direct &amp; Clinic Support</h3>
                <div className="contact-links-stack">
                  <a href="mailto:jyotirmaych@gmail.com">jyotirmaych@gmail.com</a>
                  <a href="mailto:info@addlifehealthcare.in">info@addlifehealthcare.in</a>
                  <a href="mailto:support@addlifehealthcare.in">support@addlifehealthcare.in</a>
                </div>
              </div>

              <div className="contact-info-card">
                <span className="eyebrow">Let’s Talk</span>
                <h3>Phone, Fax &amp; Hours</h3>
                <div className="contact-links-stack">
                  <a href="tel:+917735147178">Phone: +91-7735147178</a>
                  <a href="tel:+919937390156">Fax: +91-9937390156</a>
                  <span className="contact-hours-note">Mon – Sun: 08 AM – 10 PM</span>
                </div>
              </div>
            </div>

            {/* Quick Message Form + Map Box */}
            <div className="contact-message-grid">
              <form className="booking-form" onSubmit={handleContactSubmit}>
                <div>
                  <span className="eyebrow">Send us a message</span>
                  <h2 className="contact-form-title">Let’s start talking with us</h2>
                </div>

                <div className="form-row-2">
                  <label className="field">
                    <span className="field-label">Name</span>
                    <input
                      type="text"
                      required
                      placeholder="Your full name"
                      className="field-control"
                      value={msgName}
                      onChange={(e) => setMsgName(e.target.value)}
                    />
                  </label>
                  <label className="field">
                    <span className="field-label">Phone</span>
                    <input
                      type="tel"
                      required
                      placeholder="+91 77XXX XXXXX"
                      className="field-control"
                      value={msgPhone}
                      onChange={(e) => setMsgPhone(e.target.value)}
                    />
                  </label>
                </div>

                <label className="field">
                  <span className="field-label">Email</span>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="field-control"
                    value={msgEmail}
                    onChange={(e) => setMsgEmail(e.target.value)}
                  />
                </label>

                <label className="field">
                  <span className="field-label">Message</span>
                  <textarea
                    rows="4"
                    required
                    placeholder="How can our Balasore physiotherapy or medical team help you?"
                    className="field-control"
                    value={msgText}
                    onChange={(e) => setMsgText(e.target.value)}
                  />
                </label>

                <div className="form-action-row">
                  <button
                    type="submit"
                    disabled={sending}
                    className="btn btn-primary"
                    style={{ paddingInline: 26 }}
                  >
                    {sending ? 'Sending...' : 'Send Message'}
                  </button>
                  <a
                    href={quickMessageWaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                  >
                    Send via WhatsApp ↗
                  </a>
                </div>

                {msgError && (
                  <div className="error-banner" role="alert">
                    {msgError}
                  </div>
                )}

                {msgStatus && (
                  <div className="confirmation-banner" role="status">
                    <strong>
                      {msgStatus.emailDelivered
                        ? `Message Emailed to Clinic (Ref: ${msgStatus.id})`
                        : `Message Ready (Ref: ${msgStatus.id})`}
                    </strong>
                    <p>
                      Thank you, {msgStatus.name}. Send instantly on WhatsApp or await our reply on {msgStatus.phone}.
                    </p>
                    <div className="confirmation-actions">
                      <a
                        href={msgStatus.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="wa-confirm-btn"
                      >
                        Open in WhatsApp (+91-7735147178) ↗
                      </a>
                      {!msgStatus.emailDelivered && (
                        <a href={msgStatus.mailtoUrl} className="mailto-confirm-link">
                          Open in Email App ↗
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </form>

              <div className="contact-location-panel">
                <div className="contact-map-embed">
                  <iframe
                    title="Addlife Physiotherapy Clinic Balasore Location Map"
                    src="https://maps.google.com/maps?q=Addlife%20Healthcare%20Gopalgoan%20Balasore&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="contact-location-footer">
                  <div>
                    <strong>Addlife Physiotherapy Clinic — Balasore</strong>
                    <span>Near Ajikali Press, Gopalgoan, Balasore</span>
                  </div>
                  <a
                    href={MAP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                  >
                    Directions ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      <BookingSection prefill={prefill} />
    </main>
  );
}

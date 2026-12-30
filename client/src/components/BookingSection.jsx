import { useEffect, useState } from 'react';
import { SPECIALISTS } from '../data/clinicData';
import {
  buildWhatsAppUrl,
  formatAppointmentMessage,
  sendEmailCopyBackground,
} from '../services/api';

const BODY_OPTIONS = [
  'Head & Neck',
  'Shoulder',
  'Elbow',
  'Wrist & Hand',
  'Upper Back',
  'Lower Back',
  'Hip',
  'Thigh',
  'Knee',
  'Ankle & Foot',
];

const TREATMENT_OPTIONS = [
  'Physiotherapy & Rehabilitation',
  'Occupational & Speech Therapy',
  'Nutritional Counselling',
  'Full Body Scan',
  'Panchakarma & Chiropractic Care',
  'In-Patient Rehab & Home Nursing',
  'Obesity Care & Kangen Water Therapy',
];

const TIME_SLOTS = [
  'Morning (08:00 AM – 12:00 PM)',
  'Afternoon (12:00 PM – 05:00 PM)',
  'Evening (05:00 PM – 10:00 PM)',
];

export default function BookingSection({ prefill, centered = false }) {
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [bodyPart, setBodyPart] = useState('Lower Back');
  const [treatment, setTreatment] = useState('Physiotherapy & Rehabilitation');
  const [specialist, setSpecialist] = useState('First Available Specialist');
  const [appointmentDate, setAppointmentDate] = useState('');
  const [preferredTime, setPreferredTime] = useState(TIME_SLOTS[0]);
  const [message, setMessage] = useState('');
  const [confirmation, setConfirmation] = useState(null);

  useEffect(() => {
    if (!prefill) return;
    if (prefill.bodyPart) setBodyPart(prefill.bodyPart);
    if (prefill.treatment) setTreatment(prefill.treatment);
    if (prefill.specialist) setSpecialist(prefill.specialist);
  }, [prefill]);

  const todayMin = new Date().toISOString().split('T')[0];

  function handleSubmit(e) {
    e.preventDefault();

    const payload = {
      patientName: patientName.trim(),
      phone: phone.trim(),
      bodyPart,
      treatment,
      specialist,
      appointmentDate,
      preferredTime,
      message: message.trim(),
    };

    const whatsappUrl = buildWhatsAppUrl(formatAppointmentMessage(payload));
    const refId = `AL-${String(Date.now()).slice(-6)}`;

    // Send email copy in background without blocking synchronous WhatsApp navigation
    sendEmailCopyBackground(payload);

    // Move directly to WhatsApp synchronously on click (avoids browser popup blockers)
    const opened = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    if (!opened) {
      window.location.assign(whatsappUrl);
    }

    setConfirmation({
      id: refId,
      patientName: payload.patientName,
      bodyPart,
      treatment,
      appointmentDate,
      preferredTime,
      whatsappUrl,
    });

    setPatientName('');
    setPhone('');
    setAppointmentDate('');
    setMessage('');
  }

  const compactFormCard = (
    <form className="booking-compact-card" onSubmit={handleSubmit}>
      <div className="booking-compact-head">
        <div>
          <span className="booking-compact-kicker">Instant Clinic Booking</span>
          <strong className="booking-compact-focus">
            {bodyPart} • {treatment}
          </strong>
        </div>
        <span className="booking-compact-badge" aria-label="Direct WhatsApp Booking">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.26-1.38c1.45.79 3.08 1.21 4.78 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2z" />
          </svg>
          WhatsApp
        </span>
      </div>

      <div className="booking-compact-grid">
        <label className="c-field">
          <span className="c-label">Patient Name *</span>
          <input
            type="text"
            required
            placeholder="Full name"
            className="c-input"
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
          />
        </label>

        <label className="c-field">
          <span className="c-label">Phone Number *</span>
          <input
            type="tel"
            required
            placeholder="+91 98XXX XXXXX"
            className="c-input"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </label>

        <label className="c-field">
          <span className="c-label">Body Region</span>
          <select
            className="c-input"
            value={bodyPart}
            onChange={(e) => setBodyPart(e.target.value)}
          >
            {BODY_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>

        <label className="c-field">
          <span className="c-label">Preferred Doctor</span>
          <select
            className="c-input"
            value={specialist}
            onChange={(e) => setSpecialist(e.target.value)}
          >
            <option value="First Available Specialist">First Available</option>
            {SPECIALISTS.map((doc) => (
              <option key={doc.name} value={doc.name}>
                {doc.name}
              </option>
            ))}
          </select>
        </label>

        <label className="c-field">
          <span className="c-label">Preferred Date *</span>
          <input
            type="date"
            required
            min={todayMin}
            className="c-input"
            value={appointmentDate}
            onChange={(e) => setAppointmentDate(e.target.value)}
          />
        </label>

        <label className="c-field">
          <span className="c-label">Time Slot</span>
          <select
            className="c-input"
            value={preferredTime}
            onChange={(e) => setPreferredTime(e.target.value)}
          >
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="c-field">
        <span className="c-label">Service / Department</span>
        <select
          className="c-input"
          value={treatment}
          onChange={(e) => setTreatment(e.target.value)}
        >
          {TREATMENT_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </label>

      <label className="c-field">
        <span className="c-label">Symptoms / Notes (Optional)</span>
        <input
          type="text"
          placeholder="Brief note about your pain or scan reports..."
          className="c-input"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </label>

      <button type="submit" className="btn btn-primary booking-submit-full">
        <span>Request Appointment</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg>
      </button>

      <p className="booking-compact-note">
        Clicking <strong>Request Appointment</strong> opens WhatsApp (+91-7735147178) directly with your filled details.
      </p>

      {confirmation && (
        <div className="confirmation-banner" role="status">
          <strong>Booking Prepared (Ref: {confirmation.id})</strong>
          <p>
            If WhatsApp didn’t open automatically,{' '}
            <a
              href={confirmation.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: 'underline', fontWeight: 700 }}
            >
              tap here to send on WhatsApp ↗
            </a>
          </p>
        </div>
      )}
    </form>
  );

  if (centered) {
    return (
      <section id="appointment" className="booking-centered-section">
        <div className="container">
          <div className="booking-top-split">
            <div className="booking-left-top">
              <span className="eyebrow">Book Appointment</span>
              <h1 className="booking-centered-title">Addlife Physiotherapy Clinic</h1>
              <p className="booking-centered-sub">
                Mon – Sun (08 AM – 10 PM) • Near Ajikali Press, Gopalgoan, Balasore
              </p>

              <div className="booking-left-meta">
                <a
                  href="https://maps.app.goo.gl/9vgaWW9Y1RBUHyB9A"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="booking-left-chip"
                >
                  <span>📍</span>
                  <span>Near Ajikali Press, Gopalgoan ↗</span>
                </a>
                <a href="tel:+917735147178" className="booking-left-chip">
                  <span>📞</span>
                  <span>+91-7735147178</span>
                </a>
                <div className="booking-left-chip is-static">
                  <span>✓</span>
                  <span>Instant WhatsApp Confirmation</span>
                </div>
              </div>
            </div>

            <div className="booking-compact-shell">{compactFormCard}</div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="appointment" className="section bg-sand-section">
      <div className="container">
        <div className="booking-centered-header" style={{ marginBottom: 22 }}>
          <span className="eyebrow">Book a Consultation</span>
          <h2 className="section-title" style={{ marginTop: 4 }}>
            Request Your Appointment
          </h2>
        </div>
        <div className="booking-compact-shell">{compactFormCard}</div>
      </div>
    </section>
  );
}

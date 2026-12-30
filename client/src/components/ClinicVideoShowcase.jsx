import { Link } from '../context/RouterContext';

export default function ClinicVideoShowcase({ compact = false }) {
  return (
    <div className={`clinic-video-showcase ${compact ? 'is-compact' : ''}`}>
      <div className="clinic-video-frame">
        <video
          controls
          playsInline
          preload="metadata"
          poster="/assets/clinic/addlife-team-balasore.jpg"
          aria-label="Inside Addlife Physiotherapy Clinic video in Balasore"
        >
          <source src="/assets/clinic/addlife-clinic-video.mp4" type="video/mp4" />
          Your browser does not support embedded video playback.
        </video>
      </div>

      <div className="clinic-video-copy">
        <span className="eyebrow">Clinic Video • Balasore</span>
        <h3>Experience Addlife Physiotherapy Clinic in Action</h3>
        <p>
          Take a real look inside our Gopalgoan, Balasore rehabilitation centre — structured physiotherapy care, multidisciplinary support, and patient-focused recovery.
        </p>
        <div className="clinic-video-actions">
          <Link to="/book" className="btn btn-accent">
            Book An Appointment
          </Link>
          <a
            href="https://wa.me/917735147178?text=Hello%20Addlife%20Physiotherapy%20Clinic%20Balasore%2C%20I%20watched%20your%20clinic%20video%20and%20would%20like%20to%20schedule%20a%20visit."
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            WhatsApp Desk ↗
          </a>
        </div>
      </div>
    </div>
  );
}

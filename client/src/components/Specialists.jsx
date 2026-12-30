import { SPECIALISTS } from '../data/clinicData';

export default function Specialists({ onSelectSpecialist }) {
  return (
    <section id="specialists" className="section bg-sand-section">
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="eyebrow">Our Doctors</span>
            <h2 className="section-title">Meet your specialist team.</h2>
          </div>
          <p className="section-lead" style={{ marginTop: 0, maxWidth: '44ch' }}>
            Experienced physiotherapy, neurosurgery, and surgical consultants supported by our dedicated Balasore clinical &amp; nursing staff.
          </p>
        </div>

        {/* 1. Primary 3 Specialist Consultants */}
        <div className="specialists-grid">
          {SPECIALISTS.map((doc) => (
            <article key={doc.name} className="specialist-card">
              <div>
                {doc.image ? (
                  <div className="specialist-photo-banner">
                    <img
                      src={doc.image}
                      alt={`${doc.name}, ${doc.role}`}
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="specialist-inst-pill specialist-inst-overlay">
                      {doc.institution}
                    </span>
                  </div>
                ) : (
                  <div className="specialist-monogram-banner">
                    <span className="specialist-monogram">{doc.initials}</span>
                    <span className="specialist-inst-pill">{doc.institution}</span>
                  </div>
                )}
                <div className="specialist-body">
                  <span className="specialist-role">{doc.role}</span>
                  <h3 className="specialist-name">{doc.name}</h3>
                  <p className="specialist-bio">{doc.bio}</p>
                </div>
              </div>
              <div className="specialist-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  style={{ width: '100%' }}
                  onClick={() => onSelectSpecialist(doc.name)}
                >
                  {doc.buttonLabel}
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* 2. Clinical & Nursing Support Team assisting our Doctors */}
        <div className="team-group-banner">
          <div className="team-group-photo">
            <img
              src="/assets/clinic/addlife-team-balasore.jpg"
              alt="Dr. Jyotirmay Choudhary with the Addlife Physiotherapy Clinic physiotherapy assistants and nursing staff in Balasore"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="team-group-copy">
            <span className="eyebrow">Clinical &amp; Nursing Support Team</span>
            <h3>Therapy Assistants &amp; Nursing Care Team Supporting Our Doctors</h3>
            <p>
              Working alongside our specialist consultants, our trained nursing staff and therapy assistants provide hands-on outpatient support, in-patient care, and compassionate home nursing across Balasore.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function AboutClinic() {
  return (
    <section id="about" className="section">
      <div className="container about-grid">
        <div className="about-photo-collage">
          <div className="about-media real-photo-frame">
            <img
              src="/assets/clinic/addlife-team-balasore.jpg"
              alt="Dr. Jyotirmay Choudhary and the Addlife Physiotherapy Clinic clinical rehabilitation team in Balasore"
              loading="lazy"
              decoding="async"
              style={{ objectPosition: 'center top' }}
            />
            <span className="real-photo-caption">
              Clinical &amp; Rehab Team • Addlife Physiotherapy Clinic, Balasore
            </span>
          </div>

          <div className="about-rehab-inset real-photo-frame">
            <img
              src="/assets/clinic/addlife-rehab-balasore.jpg"
              alt="Guided lumbar and balance physiotherapy rehabilitation inside Addlife Physiotherapy Clinic Balasore"
              loading="lazy"
              decoding="async"
              style={{ objectPosition: 'center 22%' }}
            />
            <span className="real-photo-caption">
              In-Clinic Rehabilitation • Room 301 &amp; Membership Desk
            </span>
          </div>
        </div>

        <div>
          <span className="eyebrow">About Addlife Physiotherapy Clinic</span>
          <h2 className="section-title">Patient-centered care built around mobility and pain relief.</h2>
          <p className="section-lead">
            Our dedicated team at Addlife Physiotherapy Clinic, Balasore has been providing patient-centered care — helping individuals regain mobility, manage pain, and achieve a healthier lifestyle through integrated physiotherapy, neurosurgical consultation, chiropractic care, and holistic rehabilitation.
          </p>

          <div className="about-stats">
            <div>
              <div className="stat-value">19k</div>
              <div className="stat-label">Happy Clients</div>
            </div>
            <div>
              <div className="stat-value">5k</div>
              <div className="stat-label">Members Active</div>
            </div>
            <div>
              <div className="stat-value">7+</div>
              <div className="stat-label">Expert Team</div>
            </div>
            <div>
              <div className="stat-value">89+</div>
              <div className="stat-label">Award Winning</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

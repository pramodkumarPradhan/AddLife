const FIRST_VISIT_STEPS = [
  {
    step: '01',
    duration: 'Step 1',
    title: 'Clinical Evaluation & History',
    detail:
      'Review your pain history, joint mobility, and any diagnostic scan reports with our team.',
  },
  {
    step: '02',
    duration: 'Step 2',
    title: 'Targeted Therapy Session',
    detail:
      'Hands-on physiotherapy, chiropractic alignment, or integrative pain-relief modalities tailored to your diagnosis.',
  },
  {
    step: '03',
    duration: 'Step 3',
    title: 'Recovery & Continuity Plan',
    detail:
      'Receive a structured rehabilitation roadmap with home exercises or inpatient/home nursing options if needed.',
  },
];

const CARE_PLANS = [
  {
    name: 'Basic Wellness',
    duration: 'Outpatient Consultation',
    price: '[TO CONFIRM]',
    note: 'Initial physiotherapy or clinical assessment & guided care plan',
  },
  {
    name: 'Standard Health',
    duration: 'Rehab & Therapy Plan',
    price: '[TO CONFIRM]',
    note: 'Ongoing physiotherapy, chiropractic, or nutritional follow-ups',
  },
  {
    name: 'Premium Care',
    duration: 'Comprehensive Recovery',
    price: '[TO CONFIRM]',
    note: 'Integrated in-patient rehab, full body scan, or home nursing care',
  },
];

export default function FirstVisitSection({ onBookFirstVisit }) {
  return (
    <section id="first-visit" className="section">
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="eyebrow">First Visit &amp; Care Plans</span>
            <h2 className="section-title">What to expect on your first consultation.</h2>
          </div>
          <p className="section-lead" style={{ marginTop: 0, maxWidth: '42ch' }}>
            Don’t hesitate to schedule a consultation — open daily from 08 AM to 10 PM in Balasore.
          </p>
        </div>

        <div className="first-visit-grid">
          <div className="visit-steps-card">
            <div className="visit-card-header">
              <span className="visit-kicker">Your First Consultation</span>
              <h3>Structured care pathway</h3>
            </div>
            <div className="visit-steps-list">
              {FIRST_VISIT_STEPS.map((item) => (
                <div key={item.step} className="visit-step-row">
                  <div className="visit-step-meta">
                    <span className="visit-step-num">{item.step}</span>
                    <span className="visit-step-time">{item.duration}</span>
                  </div>
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="fees-card">
            <div className="visit-card-header">
              <span className="visit-kicker">Membership &amp; Packages</span>
              <h3>Care Tiers</h3>
            </div>
            <div className="membership-clinic-preview">
              <img
                src="/assets/clinic/addlife-rehab-balasore.jpg"
                alt="Addlife Physiotherapy Clinic Balasore reception membership card notice and guided patient balance rehabilitation"
                loading="lazy"
                decoding="async"
              />
              <span>Inquire at our Balasore reception for Membership Card details</span>
            </div>
            <div className="fees-list">
              {CARE_PLANS.map((tier) => (
                <div key={tier.name} className="fee-row">
                  <div>
                    <strong>{tier.name}</strong>
                    <span className="fee-note">{tier.duration} • {tier.note}</span>
                  </div>
                  <span className="fee-price">{tier.price}</span>
                </div>
              ))}
            </div>
            <button
              type="button"
              className="btn btn-primary"
              style={{ width: '100%', marginTop: 8 }}
              onClick={onBookFirstVisit}
            >
              Book Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

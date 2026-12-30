import { Link } from '../context/RouterContext';
import { ANATOMY_REGIONS } from '../data/anatomyData';

const QUICK_INDEX = [
  { id: 'home', label: 'Overview', type: 'scroll' },
  { id: 'cervical', label: 'Cervical & Upper', type: 'scroll' },
  { id: 'lumbar', label: 'Lumbar Spine', type: 'scroll' },
  { id: 'explorer', label: 'All 10 Zones', type: 'scroll' },
  { id: '/services', label: 'All 7 Services', type: 'route' },
  { id: '/doctors', label: 'Our Doctors', type: 'route' },
];

export default function ClinicalSidePanels({
  selectedRegionId,
  activeNavId,
  isServicesGatewayInView,
  onJumpToChapter,
  onBookRegion,
}) {
  const activeRegion = ANATOMY_REGIONS[selectedRegionId] || ANATOMY_REGIONS['lower-back'];
  const isHidden = activeNavId === 'home-services-gateway' || isServicesGatewayInView;

  return (
    <>
      {/* Far-Left Clinical Trust & Index Rail */}
      <aside
        className={`hud-rail hud-left-rail ${isHidden ? 'is-hidden' : ''}`}
        aria-label="Clinic highlights and quick index"
      >
        <div className="hud-card hud-metrics-card">
          <div className="hud-metric-item">
            <strong className="hud-metric-val">19k</strong>
            <span className="hud-metric-sub">Happy Clients</span>
          </div>
          <div className="hud-metric-item">
            <strong className="hud-metric-val">5k</strong>
            <span className="hud-metric-sub">Members Active</span>
          </div>
          <div className="hud-metric-item">
            <strong className="hud-metric-val">7+</strong>
            <span className="hud-metric-sub">Expert Team</span>
          </div>
          <div className="hud-metric-item">
            <strong className="hud-metric-val">89+</strong>
            <span className="hud-metric-sub">Award Winning</span>
          </div>
        </div>

        <div className="hud-card hud-badges-card">
          <div className="hud-badge-row">
            <span className="hud-badge-icon" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </span>
            <span>Non-Surgical Rehab</span>
          </div>
          <div className="hud-badge-row">
            <span className="hud-badge-icon" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </span>
            <span>Verified Doctors</span>
          </div>
          <div className="hud-badge-row">
            <span className="hud-badge-icon" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
            </span>
            <span>In-Clinic &amp; Home</span>
          </div>
        </div>

        <nav className="hud-card hud-index-card" aria-label="Quick section index">
          {QUICK_INDEX.map((item) =>
            item.type === 'route' ? (
              <Link key={item.id} to={item.id} className="hud-index-item">
                {item.label} →
              </Link>
            ) : (
              <button
                key={item.id}
                type="button"
                className={`hud-index-item ${activeNavId === item.id ? 'is-active' : ''}`}
                onClick={() => onJumpToChapter(item.id)}
              >
                {item.label}
              </button>
            )
          )}
        </nav>
      </aside>

      {/* Far-Right Live Diagnostic Insight HUD */}
      <aside
        className={`hud-rail hud-right-rail ${isHidden ? 'is-hidden' : ''}`}
        aria-label="Live selected region clinical details"
        aria-live="polite"
      >
        <div className="hud-card hud-insight-card">
          <div className="hud-kicker-row">
            <span className="hud-kicker">DIAGNOSTIC INSIGHT</span>
          </div>

          <div className="hud-active-region-title">
            <span className="hud-coral-dot" aria-hidden="true" />
            <strong>
              ACTIVE: {activeRegion.code} {activeRegion.name}
            </strong>
          </div>

          <div className="hud-insight-row">
            <div className="hud-insight-copy">
              <span className="hud-row-label">Anatomical Zone</span>
              <span className="hud-pill-tag">{activeRegion.vertebraRange}</span>
            </div>
            <svg width="36" height="22" viewBox="0 0 36 22" fill="none" aria-hidden="true">
              <polyline
                points="1,17 9,10 17,14 25,6 35,9"
                stroke="#E85D3F"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="hud-insight-row">
            <div className="hud-insight-copy">
              <span className="hud-row-label">Recommended Protocol</span>
              <strong className="hud-row-value">{activeRegion.treatments}</strong>
            </div>
            <svg width="32" height="22" viewBox="0 0 32 22" fill="none" aria-hidden="true">
              <polyline
                points="2,18 11,12 19,14 30,4"
                stroke="#0E7C61"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="hud-insight-row">
            <div className="hud-insight-copy">
              <span className="hud-row-label">Typical Session</span>
              <strong className="hud-row-value">
                {activeRegion.sessionTime} • {activeRegion.focus}
              </strong>
            </div>
            <svg width="30" height="22" viewBox="0 0 30 22" fill="none" aria-hidden="true">
              <rect x="2" y="13" width="4" height="7" rx="1" fill="#A9DDD0" />
              <rect x="9" y="9" width="4" height="11" rx="1" fill="#52B69A" />
              <rect x="16" y="6" width="4" height="14" rx="1" fill="#0E7C61" />
              <rect x="23" y="3" width="4" height="17" rx="1" fill="#0B3B2B" />
            </svg>
          </div>
        </div>

        <div className="hud-card hud-care-card">
          <span className="hud-kicker">CLINICAL FOCUS &amp; CONDITIONS</span>
          <h3 className="hud-care-heading">{activeRegion.symptomLabel}</h3>

          <div className="hud-condition-chips">
            {activeRegion.conditions.map((cond) => (
              <span key={cond} className="hud-condition-chip">
                {cond}
              </span>
            ))}
          </div>

          {/* <div className="hud-focus-rows">
            <div className="hud-focus-item">
              <div className="hud-focus-top">
                <span>Primary Focus</span>
                <strong>{activeRegion.focus}</strong>
              </div>
              <div className="hud-bar-track">
                <div className="hud-bar-fill" style={{ width: '78%' }} />
              </div>
            </div>

            <div className="hud-focus-item">
              <div className="hud-focus-top">
                <span>Care Department</span>
                <strong>{activeRegion.bookingTreatment}</strong>
              </div>
              <div className="hud-bar-track">
                <div className="hud-bar-fill is-teal" style={{ width: '92%' }} />
              </div>
            </div>
          </div> */}

          <div className="hud-card-actions">
            <button
              type="button"
              className="hud-book-cta"
              onClick={() => onBookRegion(activeRegion)}
            >
              Book {activeRegion.name} Visit →
            </button>
            <Link to="/services" className="hud-sub-link">
              View All 7 Services →
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}

import { Link } from '../context/RouterContext';
import { ANATOMY_REGIONS, REGION_ORDER } from '../data/anatomyData';

const QUICK_SYMPTOMS = [
  { regionId: 'head-neck', label: 'Neck Pain & Headaches', target: 'cervical' },
  { regionId: 'wrist-hand', label: 'Shoulder, Elbow & Hand', target: 'hand' },
  { regionId: 'lower-back', label: 'Lower Back & Down the Leg', target: 'lumbar' },
  { regionId: 'thigh', label: 'Hip, Thigh, Knee & Ankle', target: 'thigh' },
];

function ChapterCard({ regionId, stepCode, headline, body, onBookRegion }) {
  const region = ANATOMY_REGIONS[regionId];
  if (!region) return null;

  return (
    <div className="story-card">
      <div className="story-card-top">
        <span className="story-step-code">{stepCode}</span>
        <span className="story-level-badge">{region.code}</span>
      </div>

      <h2 className="story-title">{headline}</h2>
      <p className="story-desc">{body}</p>

      <div className="story-plate-row">
        <div className="story-plate-thumb">
          <img src={region.image} alt={region.imageAlt} loading="lazy" decoding="async" />
        </div>
        <div className="story-plate-info">
          <span className="story-meta-label">Recommended Care</span>
          <strong>{region.treatments}</strong>
          <span className="story-session-tag">{region.sessionTime} • {region.focus}</span>
        </div>
      </div>

      <div className="story-tags">
        {region.conditions.map((c) => (
          <span key={c} className="story-tag">{c}</span>
        ))}
      </div>

      <button
        type="button"
        className="btn btn-accent story-book-btn"
        onClick={() => onBookRegion(region)}
      >
        Book Assessment for {region.name}
      </button>
    </div>
  );
}

export default function ScrollChapters({
  selectedRegionId,
  onSelectRegion,
  onBookRegion,
  onJumpToChapter,
}) {
  const activeRegion = ANATOMY_REGIONS[selectedRegionId] || ANATOMY_REGIONS['lower-back'];

  function handleTabKeyDown(e, index) {
    let nextIndex = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      nextIndex = (index + 1) % REGION_ORDER.length;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      nextIndex = (index - 1 + REGION_ORDER.length) % REGION_ORDER.length;
    }
    if (nextIndex !== null) {
      e.preventDefault();
      const nextId = REGION_ORDER[nextIndex];
      onSelectRegion(nextId);
      const nextBtn = e.currentTarget.parentElement?.querySelector(`[data-region-id="${nextId}"]`);
      if (nextBtn) nextBtn.focus();
    }
  }

  return (
    <>
      {/* Hero */}
      <section
        id="home"
        className="story-chapter story-hero"
        data-chapter="hero"
        data-region="lower-back"
      >
        <div className="container story-grid-left">
          <div className="story-hero-content">
            <div className="hero-top-row">
              <span className="eyebrow" style={{ marginBottom: 0 }}>3D Clinical Anatomy</span>
              <span className="hero-live-pill">
                <span className="hero-live-dot" aria-hidden="true" />
                10 Interactive Regions
              </span>
            </div>

            <h1 className="story-hero-title">
              YOUR BODY &amp; JOINTS, <em>EXPLAINED.</em>
            </h1>

            <p className="story-hero-subtitle">
              Scroll from head to ankle or tap any glowing point on the body to inspect causes and targeted physiotherapy.
            </p>

            {/* Live Selected Joint Visual Spotlight */}
            <div className="hero-live-preview" aria-live="polite">
              <div className="hero-preview-thumb">
                <img
                  src={activeRegion.image}
                  alt={activeRegion.imageAlt}
                  width="1280"
                  height="720"
                  decoding="async"
                />
              </div>
              <div className="hero-preview-meta">
                <div className="hero-preview-top">
                  <span className="hero-preview-kicker">Active Focus</span>
                  <span className="hero-preview-code">{activeRegion.code}</span>
                </div>
                <strong className="hero-preview-title">{activeRegion.name}</strong>
                <span className="hero-preview-sub">{activeRegion.conditions.slice(0, 2).join(' • ')}</span>
              </div>
              <svg
                className="hero-bio-wave"
                width="54"
                height="28"
                viewBox="0 0 54 28"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 15h10l4-10 5 19 5-13 4 7 4-3h18"
                  stroke="url(#alWaveGrad)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <defs>
                  <linearGradient id="alWaveGrad" x1="2" y1="15" x2="52" y2="15" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#54b8a6" />
                    <stop offset="1" stopColor="#ff6b4a" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {/* <div className="symptom-quick-box">
              <span className="symptom-box-title">Where does it hurt?</span>
              <div className="symptom-quick-grid">
                {QUICK_SYMPTOMS.map((item) => {
                  const itemRegion = ANATOMY_REGIONS[item.regionId];
                  return (
                    <button
                      key={item.regionId}
                      type="button"
                      className={`symptom-quick-btn ${selectedRegionId === item.regionId ? 'is-active' : ''}`}
                      onClick={() => {
                        onSelectRegion(item.regionId);
                        onJumpToChapter(item.target);
                      }}
                    >
                      <span className="symptom-btn-left">
                        <img
                          src={itemRegion?.image}
                          alt=""
                          className="symptom-mini-img"
                          loading="lazy"
                          decoding="async"
                        />
                        <span>{item.label}</span>
                      </span>
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </button>
                  );
                })}
              </div>
            </div> */}

            <div className="hero-cta-row">
              <Link to="/book" className="btn btn-accent">Book a Consultation</Link>
              <Link to="/services" className="btn btn-ghost">Explore All 7 Services</Link>
            </div>

            <div className="hero-trust-micro">
              <span>• Gopalgoan, Balasore</span>
              <span>• Non-Surgical Rehab</span>
              <span>• Mon–Sun 08 AM–10 PM</span>
            </div>

            <div className="mobile-stats-strip" aria-label="Clinic highlights">
              <div>
                <strong>19k</strong>
                <span>Happy Clients</span>
              </div>
              <div>
                <strong>5k</strong>
                <span>Active Members</span>
              </div>
              <div>
                <strong>7+</strong>
                <span>Expert Team</span>
              </div>
              <div>
                <strong>89+</strong>
                <span>Awards</span>
              </div>
            </div>

            <div className="scroll-cue">
              <svg
                className="scroll-cue-mouse"
                width="16"
                height="24"
                viewBox="0 0 16 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <rect x="1" y="1" width="14" height="22" rx="7" />
                <line x1="8" y1="6" x2="8" y2="10" strokeLinecap="round" />
              </svg>
              <span>Scroll down for a guided 10-region tour &bull; Drag 3D view to tilt</span>
            </div>
          </div>
        </div>
      </section>

      {/* 01 / 10: Head & Neck */}
      <section
        id="cervical"
        className="story-chapter"
        data-chapter="cervical"
        data-region="head-neck"
      >
        <div className="container story-grid-left">
          <ChapterCard
            regionId="head-neck"
            stepCode="01 / 10 · CERVICAL SPINE (C1–C7)"
            headline="Seven cervical vertebrae carry the weight of your focus."
            body={ANATOMY_REGIONS['head-neck'].description}
            onBookRegion={onBookRegion}
          />
        </div>
      </section>

      {/* 02 / 10: Shoulder */}
      <section
        id="shoulder"
        className="story-chapter"
        data-chapter="shoulder"
        data-region="shoulder"
      >
        <div className="container story-grid-left">
          <ChapterCard
            regionId="shoulder"
            stepCode="02 / 10 · SHOULDER JOINT"
            headline="Overhead reach without shoulder impingement."
            body={ANATOMY_REGIONS.shoulder.description}
            onBookRegion={onBookRegion}
          />
        </div>
      </section>

      {/* 03 / 10: Elbow */}
      <section
        id="elbow"
        className="story-chapter"
        data-chapter="elbow"
        data-region="elbow"
      >
        <div className="container story-grid-left">
          <ChapterCard
            regionId="elbow"
            stepCode="03 / 10 · ELBOW & FOREARM"
            headline="Tendon relief for grip, lifting, and racquet sports."
            body={ANATOMY_REGIONS.elbow.description}
            onBookRegion={onBookRegion}
          />
        </div>
      </section>

      {/* 04 / 10: Wrist & Hand */}
      <section
        id="hand"
        className="story-chapter"
        data-chapter="hand"
        data-region="wrist-hand"
      >
        <div className="container story-grid-left">
          <ChapterCard
            regionId="wrist-hand"
            stepCode="04 / 10 · WRIST & HAND (CARPAL)"
            headline="Nerve gliding for comfortable typing and fine grip."
            body={ANATOMY_REGIONS['wrist-hand'].description}
            onBookRegion={onBookRegion}
          />
        </div>
      </section>

      {/* 05 / 10: Upper Back / Thoracic */}
      <section
        id="thoracic"
        className="story-chapter"
        data-chapter="thoracic"
        data-region="upper-back"
      >
        <div className="container story-grid-left">
          <ChapterCard
            regionId="upper-back"
            stepCode="05 / 10 · THORACIC SPINE (T1–T12)"
            headline="Between the shoulders, posture meets breath."
            body={ANATOMY_REGIONS['upper-back'].description}
            onBookRegion={onBookRegion}
          />
        </div>
      </section>

      {/* 06 / 10: Lower Back / Lumbar */}
      <section
        id="lumbar"
        className="story-chapter"
        data-chapter="lumbar"
        data-region="lower-back"
      >
        <div className="container story-grid-left">
          <ChapterCard
            regionId="lower-back"
            stepCode="06 / 10 · LUMBAR & SCIATIC TRACT (L1–L5)"
            headline="Where load meets nerve pathways down the leg."
            body={ANATOMY_REGIONS['lower-back'].description}
            onBookRegion={onBookRegion}
          />
        </div>
      </section>

      {/* 07 / 10: Hip */}
      <section
        id="hip"
        className="story-chapter"
        data-chapter="hip"
        data-region="hip"
      >
        <div className="container story-grid-left">
          <ChapterCard
            regionId="hip"
            stepCode="07 / 10 · HIP & PELVIS SOCKET"
            headline="Balanced pelvis stability for pain-free strides."
            body={ANATOMY_REGIONS.hip.description}
            onBookRegion={onBookRegion}
          />
        </div>
      </section>

      {/* 08 / 10: Thigh */}
      <section
        id="thigh"
        className="story-chapter"
        data-chapter="thigh"
        data-region="thigh"
      >
        <div className="container story-grid-left">
          <ChapterCard
            regionId="thigh"
            stepCode="08 / 10 · THIGH, QUAD & HAMSTRING"
            headline="Restore muscle load, power, and stride length."
            body={ANATOMY_REGIONS.thigh.description}
            onBookRegion={onBookRegion}
          />
        </div>
      </section>

      {/* 09 / 10: Knee */}
      <section
        id="knee"
        className="story-chapter"
        data-chapter="knee"
        data-region="knee"
      >
        <div className="container story-grid-left">
          <ChapterCard
            regionId="knee"
            stepCode="09 / 10 · KNEE JOINT & ACL"
            headline="Built for stairs, pivoting, and return to sport."
            body={ANATOMY_REGIONS.knee.description}
            onBookRegion={onBookRegion}
          />
        </div>
      </section>

      {/* 10 / 10: Ankle & Foot */}
      <section
        id="lower-limb"
        className="story-chapter"
        data-chapter="lower-limb"
        data-region="ankle-foot"
      >
        <div className="container story-grid-left">
          <ChapterCard
            regionId="ankle-foot"
            stepCode="10 / 10 · ANKLE, HEEL & ARCH"
            headline="Stable foundations from heel strike to toe-off."
            body={ANATOMY_REGIONS['ankle-foot'].description}
            onBookRegion={onBookRegion}
          />
        </div>
      </section>

      {/* Full 10-Region Inspector */}
      <section
        id="explorer"
        className="story-chapter"
        data-chapter="explorer"
      >
        <div className="container story-grid-left">
          <div className="story-card explorer-card">
            <div className="story-card-top">
              <span className="story-step-code">FULL 10-REGION INSPECTOR</span>
              <span className="story-level-badge">{activeRegion.code}</span>
            </div>

            <h2 className="story-title" style={{ fontSize: '1.75rem' }}>
              Select any body region
            </h2>

            <div className="region-pills" role="tablist" aria-label="All 10 anatomical regions">
              {REGION_ORDER.map((regionId, idx) => {
                const region = ANATOMY_REGIONS[regionId];
                const isActive = regionId === selectedRegionId;
                return (
                  <button
                    key={regionId}
                    type="button"
                    role="tab"
                    data-region-id={regionId}
                    aria-selected={isActive}
                    tabIndex={isActive ? 0 : -1}
                    className={`region-pill ${isActive ? 'is-active' : ''}`}
                    onClick={() => onSelectRegion(regionId)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  >
                    {region.name}
                  </button>
                );
              })}
            </div>

            <div className="story-plate-row">
              <div className="story-plate-thumb">
                <img
                  src={activeRegion.image}
                  alt={activeRegion.imageAlt}
                  width="1280"
                  height="720"
                  decoding="async"
                />
              </div>
              <div className="story-plate-info">
                <span className="story-meta-label">{activeRegion.vertebraRange}</span>
                <strong>{activeRegion.name}</strong>
                <span className="story-session-tag">{activeRegion.symptomLabel}</span>
              </div>
            </div>

            <p className="story-desc">{activeRegion.description}</p>

            <div className="story-tags">
              {activeRegion.conditions.map((c) => (
                <span key={c} className="story-tag">{c}</span>
              ))}
            </div>

            <button
              type="button"
              className="btn btn-accent story-book-btn"
              onClick={() => onBookRegion(activeRegion)}
            >
              Book Assessment for {activeRegion.name}
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

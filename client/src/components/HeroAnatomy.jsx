import { useEffect, useState } from 'react';
import { ANATOMY_REGIONS, REGION_ORDER } from '../data/anatomyData';
import Anatomy3DCanvas from './Anatomy3DCanvas';

export default function HeroAnatomy({ selectedRegionId, onSelectRegion, onBookRegion }) {
  const [viewMode, setViewMode] = useState('skeleton'); // 'skeleton' | 'spine'
  const activeRegion = ANATOMY_REGIONS[selectedRegionId] || ANATOMY_REGIONS['lower-back'];

  useEffect(() => {
    Object.values(ANATOMY_REGIONS).forEach((region) => {
      const img = new Image();
      img.src = region.image;
    });
  }, []);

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
    <section id="home" className="hero">
      <div className="container hero-grid">
        {/* Left Column: Symptom-First Entry */}
        <div className="hero-copy">
          <span className="eyebrow">Interactive 3D Joint &amp; Spine Guide</span>
          <h1 className="hero-title">
            Point to where it hurts. <em>Move freely</em> again.
          </h1>
          <p className="hero-subtitle">
            Rotate the 3D skeleton, tap any joint, or pick your symptom below to inspect the levels involved and how we treat them.
          </p>

          <div className="region-selector">
            <span className="region-selector-label">Where Does It Hurt?</span>
            <div className="region-pills" role="tablist" aria-label="Body regions and symptoms">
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
            <p className="symptom-caption" aria-live="polite">
              <span>Common complaint:</span> {activeRegion.symptomLabel}
            </p>
          </div>

          <div className="hero-cta-row">
            <a href="#appointment" className="btn btn-primary">Book Assessment</a>
            <a href="#first-visit" className="btn btn-secondary">First Visit &amp; Fees</a>
          </div>

          <div className="trust-strip">
            <span className="trust-item"><span className="trust-dot" />45-min 1:1 sessions</span>
            <span className="trust-item"><span className="trust-dot" />Same-week slots</span>
            <span className="trust-item"><span className="trust-dot" />Hands-on + rehab gym</span>
          </div>
        </div>

        {/* Center Column: Interactive Three.js WebGL Stage */}
        <div>
          <div className="skeleton-stage webgl-stage">
            <div className="webgl-stage-topbar">
              <span className="webgl-badge">3D WEBGL • {activeRegion.vertebraRange}</span>
              <div className="webgl-mode-switch" role="group" aria-label="3D camera mode">
                <button
                  type="button"
                  className={`mode-btn ${viewMode === 'skeleton' ? 'is-active' : ''}`}
                  onClick={() => setViewMode('skeleton')}
                >
                  Full Body
                </button>
                <button
                  type="button"
                  className={`mode-btn ${viewMode === 'spine' ? 'is-active' : ''}`}
                  onClick={() => setViewMode('spine')}
                >
                  33 Spine
                </button>
              </div>
            </div>

            <Anatomy3DCanvas
              selectedRegionId={selectedRegionId}
              onSelectRegion={onSelectRegion}
              viewMode={viewMode}
            />

            <div className="webgl-stage-footer">
              <span>Drag to rotate • Scroll or tap any joint</span>
            </div>
          </div>
        </div>

        {/* Right Column: Live Joint Assessment Card */}
        <div>
          <aside className="anatomy-panel" aria-live="polite">
            <div className="panel-header">
              <div>
                <span className="panel-kicker">Selected Region</span>
                <h2 className="panel-title">{activeRegion.name}</h2>
              </div>
              <span className="panel-code">{activeRegion.code}</span>
            </div>

            <div className="panel-visual">
              <img
                src={activeRegion.image}
                alt={activeRegion.imageAlt}
                width="1280"
                height="720"
                decoding="async"
              />
            </div>

            <div>
              <div className="panel-section-label">Common Conditions Treated</div>
              <div className="condition-tags">
                {activeRegion.conditions.map((condition) => (
                  <span key={condition} className="condition-tag">
                    {condition}
                  </span>
                ))}
              </div>
            </div>

            <div className="panel-treatment-box">
              <div className="panel-section-label" style={{ marginBottom: 4 }}>Recommended Care</div>
              <p className="panel-treatment-text">{activeRegion.treatments}</p>
            </div>

            <p className="panel-description">{activeRegion.description}</p>

            <div className="panel-meta">
              <div className="panel-meta-item">
                <span>Typical Session</span>
                <strong>{activeRegion.sessionTime}</strong>
              </div>
              <div className="panel-meta-item">
                <span>Primary Goal</span>
                <strong>{activeRegion.focus}</strong>
              </div>
            </div>

            <button
              type="button"
              className="btn btn-accent"
              style={{ width: '100%' }}
              onClick={() => onBookRegion(activeRegion)}
            >
              Book Assessment for {activeRegion.name}
            </button>
          </aside>
        </div>
      </div>
    </section>
  );
}

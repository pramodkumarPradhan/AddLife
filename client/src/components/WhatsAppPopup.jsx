import { useEffect, useState } from 'react';
import { ANATOMY_REGIONS } from '../data/anatomyData';

const WHATSAPP_NUMBER = '917735147178';

const QUICK_TOPICS = [
  'Book Physiotherapy Consultation',
  'Spine / Back Pain Relief',
  'Post-Surgery or Home Nursing',
  'Full Body Scan & Fees',
];

function WhatsAppIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.26-1.38c1.45.79 3.08 1.21 4.78 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.78 14.07c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.19-1.18-1.57-1.18-2.99 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.15.12.32.02.51-.1.19-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.15.48.22.55.34.07.12.07.7-.17 1.38z" />
    </svg>
  );
}

export default function WhatsAppPopup({ selectedRegionId }) {
  const [isOpen, setIsOpen] = useState(false);
  const [showTeaser, setShowTeaser] = useState(false);
  const [customMsg, setCustomMsg] = useState('');

  const regionName = ANATOMY_REGIONS[selectedRegionId]?.name || 'Physiotherapy';

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowTeaser(true);
    }, 2400);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === 'Escape') setIsOpen(false);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  function buildWhatsAppUrl(text) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  }

  const defaultText =
    customMsg.trim() ||
    `Hello Addlife Physiotherapy Clinic Balasore, I would like to book a consultation for ${regionName}.`;

  return (
    <div className="wa-widget">
      {isOpen && (
        <div className="wa-popup-card" role="dialog" aria-label="WhatsApp Consultation">
          <div className="wa-popup-header">
            <div className="wa-popup-brand">
              <span className="wa-avatar" aria-hidden="true">
                <WhatsAppIcon size={20} />
              </span>
              <div>
                <strong>Addlife Physiotherapy Clinic</strong>
                <span>+91-7735147178 • Open 08 AM – 10 PM</span>
              </div>
            </div>
            <button
              type="button"
              className="wa-close-btn"
              aria-label="Close WhatsApp popup"
              onClick={() => setIsOpen(false)}
            >
              ×
            </button>
          </div>

          <div className="wa-popup-body">
            <p className="wa-greeting">
              Hi! Tap a topic or write your concern to chat directly with our Balasore clinic desk on WhatsApp.
            </p>

            <div className="wa-topic-list">
              <a
                href={buildWhatsAppUrl(
                  `Hello Addlife Physiotherapy Clinic, I want help with ${regionName} pain / physiotherapy.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="wa-topic-chip is-highlight"
              >
                <span>Inspecting: {regionName}</span>
                <span aria-hidden="true">→</span>
              </a>
              {QUICK_TOPICS.map((topic) => (
                <a
                  key={topic}
                  href={buildWhatsAppUrl(`Hello Addlife Physiotherapy Clinic Balasore, I would like to inquire about: ${topic}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="wa-topic-chip"
                >
                  <span>{topic}</span>
                  <span aria-hidden="true">→</span>
                </a>
              ))}
            </div>

            <div className="wa-compose">
              <input
                type="text"
                className="wa-input"
                placeholder="Type your message..."
                value={customMsg}
                onChange={(e) => setCustomMsg(e.target.value)}
                aria-label="Custom WhatsApp message"
              />
              <a
                href={buildWhatsAppUrl(defaultText)}
                target="_blank"
                rel="noopener noreferrer"
                className="wa-send-btn"
              >
                <WhatsAppIcon size={17} />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {!isOpen && showTeaser && (
        <div className="wa-teaser">
          <button
            type="button"
            className="wa-teaser-text"
            onClick={() => {
              setIsOpen(true);
              setShowTeaser(false);
            }}
          >
            Need help? Chat on WhatsApp
          </button>
          <button
            type="button"
            className="wa-teaser-dismiss"
            aria-label="Dismiss WhatsApp prompt"
            onClick={() => setShowTeaser(false)}
          >
            ×
          </button>
        </div>
      )}

      <button
        type="button"
        className="wa-fab"
        aria-label={isOpen ? 'Close WhatsApp chat' : 'Open WhatsApp chat'}
        aria-expanded={isOpen}
        onClick={() => {
          setIsOpen((prev) => !prev);
          setShowTeaser(false);
        }}
      >
        <span className="wa-fab-pulse" aria-hidden="true" />
        <WhatsAppIcon size={26} />
      </button>
    </div>
  );
}

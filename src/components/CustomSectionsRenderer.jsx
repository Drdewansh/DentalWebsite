import React from 'react';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

export default function CustomSectionsRenderer({ targetPage, positionSlot, onNavigateHome }) {
  const { getCustomSectionsFor, siteConfig } = useSiteData();
  const sections = getCustomSectionsFor(targetPage, positionSlot);

  if (!sections || sections.length === 0) return null;

  const waNumber = siteConfig?.floatingWhatsApp?.whatsappNumber || '919208430808';

  const handleCta = (sec) => {
    if (sec.ctaAction === 'whatsapp') {
      const text = encodeURIComponent(`Hello Dr. Aditi's Clinic, regarding: ${sec.title}`);
      window.open(`https://wa.me/${waNumber}?text=${text}`, '_blank', 'noopener,noreferrer');
      return;
    }
    if (sec.ctaAction === 'url' && sec.ctaUrl) {
      if (sec.ctaUrl.startsWith('#')) {
        if (onNavigateHome) onNavigateHome(sec.ctaUrl);
        else window.location.hash = sec.ctaUrl;
      } else {
        window.open(sec.ctaUrl, '_blank', 'noopener,noreferrer');
      }
      return;
    }
    window.dispatchEvent(
      new CustomEvent('prefillBooking', {
        detail: { service: 'general', notes: `Inquiry from: ${sec.title}` }
      })
    );
    if (onNavigateHome) onNavigateHome('#booking');
    else window.location.hash = '#booking';
  };

  return (
    <div className="cms-custom-sections-group">
      {sections.map((sec, idx) => {
        const hasImage = sec.image && sec.imagePosition !== 'none';
        const key = sec._id || `${sec.title}-${idx}`;

        return (
          <section
            key={key}
            className={`cms-custom-section section-padding style-${sec.styleVariant || 'clean-card'}`}
          >
            <div className="container">
              <div
                className={`cms-custom-grid ${
                  !hasImage
                    ? 'no-image'
                    : sec.imagePosition === 'left'
                    ? 'img-left'
                    : sec.imagePosition === 'top'
                    ? 'img-top'
                    : 'img-right'
                }`}
              >
                {hasImage && (sec.imagePosition === 'left' || sec.imagePosition === 'top') && (
                  <div className="cms-custom-media">
                    <img src={sec.image} alt={sec.title} />
                  </div>
                )}

                <div className="cms-custom-content">
                  {sec.badge && (
                    <span className="cms-custom-badge">
                      <Sparkles size={13} />
                      <span>{sec.badge}</span>
                    </span>
                  )}
                  <h2 className="cms-custom-title">{sec.title}</h2>
                  {sec.subtitle && <p className="cms-custom-subtitle">{sec.subtitle}</p>}
                  {sec.body && (
                    <div className="cms-custom-body">
                      {sec.body.split('\n').map((para, pIdx) =>
                        para.trim() ? <p key={pIdx}>{para}</p> : null
                      )}
                    </div>
                  )}

                  {Array.isArray(sec.bullets) && sec.bullets.filter(Boolean).length > 0 && (
                    <ul className="cms-custom-bullets">
                      {sec.bullets.filter(Boolean).map((b, bIdx) => (
                        <li key={bIdx}>
                          <CheckCircle2 size={16} />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.ctaText && (
                    <div className="cms-custom-actions">
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => handleCta(sec)}
                      >
                        <span>{sec.ctaText}</span>
                        <ArrowRight size={16} />
                      </button>
                    </div>
                  )}
                </div>

                {hasImage && sec.imagePosition === 'right' && (
                  <div className="cms-custom-media">
                    <img src={sec.image} alt={sec.title} />
                  </div>
                )}
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}

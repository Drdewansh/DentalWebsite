import React, { useState, useEffect } from 'react';
import { Sparkles, X, Copy, Check, ArrowRight, Gift, Tag } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

function useOfferAction(onBookOffer) {
  const { siteConfig } = useSiteData();
  const waNum = siteConfig?.floatingWhatsApp?.whatsappNumber || '919208430808';

  return (offer) => {
    if (offer.ctaAction === 'whatsapp') {
      const msg = encodeURIComponent(
        `Hello Dr. Aditi's Clinic, I would like to claim the "${offer.title}" offer${
          offer.promoCode ? ` (Code: ${offer.promoCode})` : ''
        }.`
      );
      window.open(`https://wa.me/${waNum}?text=${msg}`, '_blank', 'noopener,noreferrer');
      return;
    }
    if (offer.ctaAction === 'url' && offer.ctaUrl) {
      if (offer.ctaUrl.startsWith('#')) {
        window.location.hash = offer.ctaUrl;
      } else {
        window.open(offer.ctaUrl, '_blank', 'noopener,noreferrer');
      }
      return;
    }
    // Default: prefill booking form & navigate
    window.dispatchEvent(
      new CustomEvent('prefillBooking', {
        detail: {
          service: 'general',
          notes: `Offer Claim: ${offer.title}${offer.promoCode ? ` (Promo: ${offer.promoCode})` : ''}`
        }
      })
    );
    if (onBookOffer) {
      onBookOffer(offer);
    } else {
      window.location.hash = '#booking';
    }
  };
}

export function OfferTopBar({ onBookOffer }) {
  const { getOffersForPlacement } = useSiteData();
  const [dismissed, setDismissed] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const handleAction = useOfferAction(onBookOffer);

  const topOffers = getOffersForPlacement('top-bar');
  if (dismissed || topOffers.length === 0) return null;

  const offer = topOffers[0];

  const handleCopy = (code) => {
    navigator.clipboard?.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1800);
  };

  return (
    <div className={`cms-offer-topbar theme-${offer.themeVariant || 'gold-luxury'}`}>
      <div className="container cms-offer-topbar-inner">
        <div className="cms-offer-topbar-left">
          <span className="cms-offer-pill">
            <Sparkles size={13} />
            <span>{offer.badge || 'Special Offer'}</span>
          </span>
          <strong className="cms-offer-topbar-title">{offer.title}</strong>
          {offer.discountText && (
            <span className="cms-offer-discount-chip">{offer.discountText}</span>
          )}
          {offer.promoCode && (
            <button
              type="button"
              onClick={() => handleCopy(offer.promoCode)}
              className="cms-promo-copy-btn"
              title="Copy promo code"
            >
              <Tag size={12} />
              <span>{offer.promoCode}</span>
              {copiedCode ? <Check size={12} /> : <Copy size={12} />}
            </button>
          )}
        </div>

        <div className="cms-offer-topbar-actions">
          <button
            type="button"
            onClick={() => handleAction(offer)}
            className="cms-offer-topbar-cta"
          >
            <span>{offer.ctaText || 'Claim Offer'}</span>
            <ArrowRight size={14} />
          </button>
          <button
            type="button"
            className="cms-offer-topbar-close"
            onClick={() => setDismissed(true)}
            aria-label="Close announcement"
          >
            <X size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

export function OfferPopupModal({ onBookOffer }) {
  const { getOffersForPlacement } = useSiteData();
  const [isOpen, setIsOpen] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const handleAction = useOfferAction(onBookOffer);

  const popupOffers = getOffersForPlacement('popup');
  const offer = popupOffers[0];

  useEffect(() => {
    if (!offer) return;
    const seenKey = `aditi_offer_seen_${offer._id || offer.title}`;
    if (sessionStorage.getItem(seenKey)) return;

    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 1800);
    return () => clearTimeout(timer);
  }, [offer]);

  if (!offer || !isOpen) return null;

  const closePopup = () => {
    const seenKey = `aditi_offer_seen_${offer._id || offer.title}`;
    sessionStorage.setItem(seenKey, '1');
    setIsOpen(false);
  };

  return (
    <div className="cms-offer-modal-backdrop" onClick={closePopup}>
      <div
        className={`cms-offer-modal-card theme-${offer.themeVariant || 'gold-luxury'}`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="cms-offer-modal-close"
          onClick={closePopup}
          aria-label="Close Offer"
        >
          <X size={20} />
        </button>

        {offer.image && (
          <div className="cms-offer-modal-media">
            <img src={offer.image} alt={offer.title} />
          </div>
        )}

        <div className="cms-offer-modal-body">
          <span className="cms-offer-badge">
            <Gift size={14} />
            <span>{offer.badge || 'Festival Special'}</span>
          </span>
          <h3 className="cms-offer-modal-title">{offer.title}</h3>
          {offer.subtitle && <p className="cms-offer-modal-sub">{offer.subtitle}</p>}
          {offer.discountText && (
            <div className="cms-offer-modal-highlight">{offer.discountText}</div>
          )}
          {offer.description && <p className="cms-offer-modal-desc">{offer.description}</p>}

          <div className="cms-offer-modal-footer">
            {offer.promoCode && (
              <button
                type="button"
                className="cms-promo-copy-btn large"
                onClick={() => {
                  navigator.clipboard?.writeText(offer.promoCode);
                  setCopiedCode(true);
                  setTimeout(() => setCopiedCode(false), 1800);
                }}
              >
                <span>Code: {offer.promoCode}</span>
                {copiedCode ? <Check size={14} /> : <Copy size={14} />}
              </button>
            )}
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                closePopup();
                handleAction(offer);
              }}
            >
              <span>{offer.ctaText || 'Claim Offer Now'}</span>
              <ArrowRight size={16} />
            </button>
          </div>
          {offer.endDate && (
            <p className="cms-offer-validity">Valid until {offer.endDate}</p>
          )}
        </div>
      </div>
    </div>
  );
}

export function OfferPlacementBanners({ placement, onBookOffer }) {
  const { getOffersForPlacement } = useSiteData();
  const [copiedId, setCopiedId] = useState(null);
  const handleAction = useOfferAction(onBookOffer);

  const items = getOffersForPlacement(placement);
  if (items.length === 0) return null;

  return (
    <div className="cms-offer-banners-stack">
      {items.map((offer, idx) => {
        const key = offer._id || `${offer.title}-${idx}`;
        return (
          <section key={key} className="cms-offer-banner-section">
            <div className="container">
              <div className={`cms-offer-banner-card theme-${offer.themeVariant || 'gold-luxury'}`}>
                <div className="cms-offer-banner-content">
                  <div className="cms-offer-banner-top">
                    <span className="cms-offer-badge">
                      <Sparkles size={13} />
                      <span>{offer.badge || 'Limited Time Offer'}</span>
                    </span>
                    {offer.discountText && (
                      <span className="cms-offer-discount-pill">{offer.discountText}</span>
                    )}
                  </div>

                  <h3 className="cms-offer-banner-title">{offer.title}</h3>
                  {offer.subtitle && <p className="cms-offer-banner-sub">{offer.subtitle}</p>}
                  {offer.description && (
                    <p className="cms-offer-banner-desc">{offer.description}</p>
                  )}

                  <div className="cms-offer-banner-actions">
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => handleAction(offer)}
                    >
                      <span>{offer.ctaText || 'Book This Offer'}</span>
                      <ArrowRight size={16} />
                    </button>

                    {offer.promoCode && (
                      <button
                        type="button"
                        className="cms-promo-copy-btn large"
                        onClick={() => {
                          navigator.clipboard?.writeText(offer.promoCode);
                          setCopiedId(key);
                          setTimeout(() => setCopiedId(null), 1800);
                        }}
                      >
                        <Tag size={14} />
                        <span>Code: {offer.promoCode}</span>
                        {copiedId === key ? <Check size={14} /> : <Copy size={14} />}
                      </button>
                    )}

                    {offer.endDate && (
                      <span className="cms-offer-banner-date">Valid till {offer.endDate}</span>
                    )}
                  </div>
                </div>

                {offer.image && (
                  <div className="cms-offer-banner-image-wrap">
                    <img src={offer.image} alt={offer.title} className="cms-offer-banner-image" />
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

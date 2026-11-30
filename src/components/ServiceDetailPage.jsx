import React, { useEffect } from 'react';
import { ChevronRight, ArrowLeft, Phone, Calendar, Sparkles, HeartPulse } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { OfferPlacementBanners } from './OfferSlots';

export default function ServiceDetailPage({ serviceId, onSelectService, onBack, onBookService }) {
  const { treatmentsMap, servicesNavList, siteConfig } = useSiteData();
  const contact = siteConfig?.contactSettings || {};
  const treatment =
    treatmentsMap[serviceId] ||
    treatmentsMap['teeth-braces'] ||
    Object.values(treatmentsMap)[0];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [serviceId]);

  if (!treatment) return null;

  const handleSelectServiceClick = (srvId) => {
    if (onSelectService) onSelectService(srvId);
    else window.location.hash = `#/treatment/${srvId}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBookingClick = () => {
    window.dispatchEvent(
      new CustomEvent('prefillBooking', {
        detail: {
          service: treatment.id,
          notes: `Interested in ${treatment.name} consultation`
        }
      })
    );
    if (onBookService) {
      onBookService(treatment.name);
    } else {
      onBack();
      setTimeout(() => {
        const bookingEl = document.querySelector('#booking');
        if (bookingEl) bookingEl.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  const conditions = treatment.benefitSection?.conditions || [];
  const hasIndividualBenefitImages = conditions.some((c) => c.image);
  const features = treatment.whyChoose?.features || [];
  const phoneHref = contact.phoneHref || 'tel:09208430808';
  const phoneShort = (contact.phoneDisplay || '092084 30808').split('/')[0].trim();

  return (
    <div className="treatment-detail-page animate-fade-in">
      <div className="treatment-breadcrumb-bar">
        <div className="container breadcrumb-container">
          <div className="breadcrumb-path">
            <button onClick={onBack} className="breadcrumb-link" type="button">
              Home
            </button>
            <ChevronRight size={14} className="breadcrumb-separator" />
            <button onClick={onBack} className="breadcrumb-link" type="button">
              Specialties
            </button>
            <ChevronRight size={14} className="breadcrumb-separator" />
            <span className="breadcrumb-current">{treatment.name}</span>
          </div>

          <button onClick={onBack} className="btn-back-treatments" type="button">
            <ArrowLeft size={16} />
            <span>Back to Treatments</span>
          </button>
        </div>
      </div>

      <OfferPlacementBanners placement={`treatment:${treatment.id}`} onBookOffer={handleBookingClick} />

      <div className="container treatment-page-container">
        <div className="treatment-layout-grid">
          <aside className="treatment-left-sidebar" aria-label="Services Navigation">
            <div className="sidebar-sticky-inner">
              <div className="treatment-sidebar-card">
                <div className="sidebar-heading-row">
                  <div className="sidebar-badge">Specialties</div>
                  <h3 className="sidebar-title">All Services</h3>
                  <span className="sidebar-count">({servicesNavList.length})</span>
                </div>

                <nav className="treatment-sidebar-list">
                  {servicesNavList.map((srv) => {
                    const isActive = srv.id === (serviceId || treatment.id);
                    return (
                      <button
                        key={srv.id}
                        type="button"
                        onClick={() => handleSelectServiceClick(srv.id)}
                        className={`treatment-sidebar-item ${isActive ? 'active' : ''}`}
                        aria-current={isActive ? 'page' : undefined}
                      >
                        <span className="sidebar-item-name">{srv.name}</span>
                        <ChevronRight size={16} className="sidebar-item-arrow" />
                      </button>
                    );
                  })}
                </nav>
              </div>

              <div className="sidebar-help-card">
                <div className="sidebar-help-header">
                  <HeartPulse size={20} className="sidebar-help-icon" />
                  <h4>Expert Consultation</h4>
                </div>
                <p>Consult directly with KGMU alumna Dr. Aditi Mishra for tailored diagnosis.</p>
                <div className="sidebar-help-actions">
                  <button
                    onClick={handleBookingClick}
                    className="sidebar-help-book-btn"
                    type="button"
                  >
                    <Calendar size={15} />
                    <span>Book Appointment</span>
                  </button>
                  <a href={phoneHref} className="sidebar-help-call-btn">
                    <Phone size={15} />
                    <span>{phoneShort}</span>
                  </a>
                </div>
              </div>
            </div>
          </aside>

          <div className="treatment-right-content">
            <section className="treatment-hero-section">
              <div className="container treatment-hero-grid">
                <div className="treatment-hero-left">
                  <h1 className="treatment-hero-title">{treatment.hero?.title || treatment.name}</h1>
                  <p className="treatment-hero-subtitle">{treatment.hero?.subtitle || ''}</p>
                  <button onClick={handleBookingClick} className="btn-begin-journey" type="button">
                    {treatment.hero?.ctaText || 'Begin Your Smile Journey'}
                  </button>
                </div>

                <div className="treatment-hero-right">
                  <div className="treatment-hero-frame">
                    <img
                      src={treatment.hero?.image || treatment.cardImage || '/assets/clinic_interior.png'}
                      alt={treatment.name}
                      className="treatment-hero-img"
                      onError={(e) => {
                        if (treatment.hero?.onlineImage && e.target.src !== treatment.hero.onlineImage) {
                          e.target.src = treatment.hero.onlineImage;
                        }
                      }}
                    />
                  </div>
                </div>
              </div>
            </section>

            {treatment.quote?.headline && (
              <section className="treatment-quote-section">
                <div className="container">
                  <div className="treatment-quote-card">
                    <div className="quote-patient-col">
                      <img
                        src={treatment.quote.patientImage || '/assets/client_photo_1.webp'}
                        alt="Patient Smile Transformation"
                        className="quote-patient-img"
                        onError={(e) => {
                          if (
                            treatment.quote.onlinePatientImage &&
                            e.target.src !== treatment.quote.onlinePatientImage
                          ) {
                            e.target.src = treatment.quote.onlinePatientImage;
                          }
                        }}
                      />
                    </div>

                    <div className="quote-content-col">
                      <div className="quote-mark-top">&ldquo;</div>
                      <h2 className="quote-headline">{treatment.quote.headline}</h2>
                      <p className="quote-text">{treatment.quote.p1}</p>
                      {treatment.quote.p2 && <p className="quote-text">{treatment.quote.p2}</p>}
                      <div className="quote-mark-bottom">&rdquo;</div>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {conditions.length > 0 && (
              <section className="treatment-benefit-section">
                <div className="container">
                  <div className="benefit-header-block">
                    <h2 className="benefit-main-title">
                      {treatment.benefitSection?.title || 'Who Can Benefit'}
                    </h2>
                    <p className="benefit-sub-title">
                      {treatment.benefitSection?.subtitle || 'People who have:'}
                    </p>
                  </div>

                  {hasIndividualBenefitImages ? (
                    <div className="benefit-conditions-strip-bar">
                      {conditions.map((item, idx) => (
                        <div key={idx} className="benefit-strip-item">
                          <div className="benefit-strip-visual">
                            <img
                              src={item.image}
                              alt={item.title}
                              className="benefit-condition-svg"
                              onError={(e) => {
                                if (item.onlineUrl && e.target.src !== item.onlineUrl) {
                                  e.target.src = item.onlineUrl;
                                }
                              }}
                            />
                          </div>
                          <h4 className="benefit-strip-label">{item.title}</h4>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="benefit-conditions-grid">
                      {conditions.map((item, idx) => (
                        <div key={idx} className="benefit-condition-card">
                          <div className="condition-number-badge">{idx + 1}</div>
                          <h4 className="condition-card-title">{item.title}</h4>
                          <p className="condition-card-desc">{item.desc}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </section>
            )}

            {features.length > 0 && (
              <section className="treatment-why-section">
                <div className="container">
                  <div className="why-header-block">
                    <h2 className="why-main-title">{treatment.whyChoose?.title}</h2>
                    <p className="why-main-subtitle">{treatment.whyChoose?.subtitle}</p>
                  </div>

                  <div className="why-content-grid">
                    <div className="why-cards-matrix">
                      {features.map((feat, idx) => (
                        <div key={idx} className="why-feature-card">
                          <div className="why-icon-badge-box">
                            {feat.iconImage ? (
                              <img
                                src={feat.iconImage}
                                alt={feat.title}
                                className="why-feat-custom-icon"
                                onError={(e) => {
                                  if (feat.onlineUrl && e.target.src !== feat.onlineUrl) {
                                    e.target.src = feat.onlineUrl;
                                  }
                                }}
                              />
                            ) : (
                              <Sparkles size={22} className="why-gold-icon" />
                            )}
                          </div>
                          <div className="why-text-box">
                            <h4 className="why-feat-title">{feat.title}</h4>
                            <p className="why-feat-desc">{feat.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="why-image-wrapper">
                      <img
                        src={treatment.whyChoose?.image || '/assets/client_photo_2.webp'}
                        alt={`${treatment.name} Clinical Study`}
                        className="why-model-img"
                        onError={(e) => {
                          if (
                            treatment.whyChoose?.onlineImage &&
                            e.target.src !== treatment.whyChoose.onlineImage
                          ) {
                            e.target.src = treatment.whyChoose.onlineImage;
                          }
                        }}
                      />
                    </div>
                  </div>
                </div>
              </section>
            )}

            <section className="treatment-cta-strip">
              <div className="container cta-strip-container">
                <div className="cta-strip-text">
                  <span className="cta-strip-tag">
                    {siteConfig?.header?.clinicTitle || "Dr. Aditi's"}{' '}
                    {siteConfig?.header?.clinicSubtitle || 'Dental & Maxillofacial Clinic'}
                  </span>
                  <h3 className="cta-strip-heading">
                    Schedule Your {treatment.shortName || treatment.name} Consultation
                  </h3>
                  <p className="cta-strip-desc">
                    KGMU Alumna &bull; 10+ Years Experience &bull;{' '}
                    {contact.address || '2/457, Vivek Khand 2, Gomti Nagar, Lucknow'}
                  </p>
                </div>

                <div className="cta-strip-buttons">
                  <button onClick={handleBookingClick} className="btn-cta-primary" type="button">
                    <Calendar size={18} />
                    <span>Book Appointment</span>
                  </button>

                  <a href={phoneHref} className="btn-cta-phone">
                    <Phone size={18} />
                    <span>Call: {phoneShort}</span>
                  </a>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>

      <section className="treatment-bottom-services-section">
        <div className="container">
          <div className="bottom-services-card-wrapper">
            <div className="bottom-services-header">
              <span className="bottom-services-badge">Specialties</span>
              <h3 className="bottom-services-title">All Dental Services</h3>
              <p className="bottom-services-desc">
                Select any treatment below to view full details and clinical care.
              </p>
            </div>

            <div className="bottom-services-grid">
              {servicesNavList.map((srv) => {
                const isActive = srv.id === (serviceId || treatment.id);
                return (
                  <button
                    key={srv.id}
                    type="button"
                    onClick={() => handleSelectServiceClick(srv.id)}
                    className={`bottom-service-item-btn ${isActive ? 'active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <span className="bottom-service-btn-name">{srv.name}</span>
                    <ChevronRight size={16} className="bottom-service-btn-arrow" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

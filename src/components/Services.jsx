import React, { useState } from 'react';
import { Calendar, ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

export default function Services({ onSelectService }) {
  const { treatments, siteConfig } = useSiteData();
  const [isExpanded, setIsExpanded] = useState(false);

  const pageHeaders = siteConfig?.pageHeaders || {};

  const treatmentsList = treatments
    .filter((t) => t.isActive !== false && t.isFeaturedOnHome !== false)
    .map((t) => ({
      id: t.id,
      name: t.name,
      image: t.cardImage || t.hero?.image || '/assets/treatments/root-canal.jpg',
      desc: t.cardShortDesc || t.hero?.subtitle || '',
      fullDesc: t.cardFullDesc || t.hero?.subtitle || ''
    }));

  const displayedTreatments = isExpanded ? treatmentsList : treatmentsList.slice(0, 8);

  const handleCardClick = (id) => {
    if (onSelectService) onSelectService(id);
  };

  const handleBookAppointment = (service, e) => {
    e.stopPropagation();

    let serviceCategory = service.id || 'general';
    window.dispatchEvent(
      new CustomEvent('prefillBooking', {
        detail: {
          service: serviceCategory,
          notes: `Interested in ${service.name} treatment consultation.`
        }
      })
    );

    const bookingEl = document.querySelector('#booking');
    if (bookingEl) {
      const headerOffset = 95;
      const elementPosition = bookingEl.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  const handleToggleExpand = () => {
    if (isExpanded) {
      setIsExpanded(false);
      const section = document.querySelector('#services');
      if (section) {
        const headerOffset = 95;
        const elementPosition = section.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      }
    } else {
      setIsExpanded(true);
    }
  };

  return (
    <section id="services" className="services-treatments-section section-padding">
      <div className="container treatments-container">
        <div className="treatments-header-center">
          <span className="section-tag" style={{ marginBottom: '0.6rem', display: 'inline-block' }}>
            {pageHeaders.servicesTag || 'Clinical Specialties'}
          </span>
          <h2 className="treatments-main-heading-teal">
            {pageHeaders.servicesTitle || 'How Can I Help You?'}
          </h2>
          <p className="treatments-sub-heading-clean">
            {pageHeaders.servicesDesc ||
              "Dr. Aditi's Dental Clinic provides all kinds of treatment services including Single Visit RCT, Dental Implants, Cosmetic Dentistry, and Braces Treatment at very affordable prices."}
          </p>
        </div>

        <div className="services-cards-grid">
          {displayedTreatments.map((item) => (
            <div
              key={item.id}
              className="service-card-item"
              onClick={() => handleCardClick(item.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') handleCardClick(item.id);
              }}
              aria-label={`Learn more about ${item.name}`}
            >
              <div className="service-card-img-wrap">
                <img
                  src={item.image}
                  alt={item.name}
                  className="service-card-img"
                  loading="lazy"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = '/assets/treatments/root-canal.jpg';
                  }}
                />
              </div>

              <div className="service-card-body">
                <h3 className="service-card-title">{item.name}</h3>
                <p className="service-card-desc">{item.desc}</p>
                <button
                  type="button"
                  className="service-card-readmore-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCardClick(item.id);
                  }}
                >
                  Read More
                </button>
              </div>

              <div className="service-card-hover-overlay">
                <div className="service-hover-content">
                  <span className="service-hover-tag">Specialized Care</span>
                  <h4 className="service-hover-title">{item.name}</h4>
                  <p className="service-hover-desc">{item.fullDesc}</p>

                  <button
                    type="button"
                    className="service-book-appointment-btn"
                    onClick={(e) => handleBookAppointment(item, e)}
                  >
                    <Calendar size={16} />
                    <span>Book Appointment</span>
                  </button>

                  <button
                    type="button"
                    className="service-hover-details-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCardClick(item.id);
                    }}
                  >
                    <span>Read More</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {treatmentsList.length > 8 && (
          <div className="services-more-actions">
            <button
              type="button"
              className="services-view-more-btn"
              onClick={handleToggleExpand}
              aria-expanded={isExpanded}
            >
              <span>{isExpanded ? 'Show Less' : 'More'}</span>
              {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

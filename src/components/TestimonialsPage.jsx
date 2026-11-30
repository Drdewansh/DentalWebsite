import React, { useState, useEffect } from 'react';
import { ArrowLeft, ChevronRight, Star, Calendar, ExternalLink } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { OfferPlacementBanners } from './OfferSlots';
import CustomSectionsRenderer from './CustomSectionsRenderer';

export default function TestimonialsPage({ onBack, onBookAppointment }) {
  const { testimonials, siteConfig } = useSiteData();
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const reviewsList = testimonials.filter((r) => r.isActive !== false);
  const filteredReviews = reviewsList.filter((rev) => {
    if (activeFilter === 'all') return true;
    return rev.category === activeFilter;
  });

  const pageHeaders = siteConfig?.pageHeaders || {};

  return (
    <div className="testimonials-page animate-fade-in" style={{ paddingBottom: '4rem' }}>
      <div className="treatment-breadcrumb-bar">
        <div className="container breadcrumb-container">
          <div className="breadcrumb-path">
            <button onClick={onBack} className="breadcrumb-link" type="button">
              Home
            </button>
            <ChevronRight size={14} className="breadcrumb-separator" />
            <span className="breadcrumb-current">Patient Stories &amp; Google Reviews</span>
          </div>

          <button onClick={onBack} className="btn-back-treatments" type="button">
            <ArrowLeft size={16} />
            <span>Back to Home</span>
          </button>
        </div>
      </div>

      <OfferPlacementBanners placement="testimonials" onBookOffer={onBookAppointment} />
      <CustomSectionsRenderer targetPage="testimonials" positionSlot="top" />

      <div className="container" style={{ marginTop: '2.5rem' }}>
        <div
          style={{
            background: 'linear-gradient(135deg, #2D1A12 0%, #3F2418 100%)',
            borderRadius: '24px',
            padding: '3rem 2rem',
            color: '#ffffff',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '2rem',
            marginBottom: '3rem'
          }}
        >
          <div>
            <span
              style={{
                background: 'rgba(192, 160, 112, 0.3)',
                color: '#FFDF9E',
                padding: '6px 14px',
                borderRadius: '50px',
                fontSize: '0.85rem',
                fontWeight: '700',
                display: 'inline-block',
                marginBottom: '0.8rem'
              }}
            >
              Verified Google Business Reviews
            </span>
            <h1 style={{ fontSize: '2.4rem', color: '#ffffff', marginBottom: '0.5rem' }}>
              {pageHeaders.testimonialsRatingText || '5.0 Star Dental Clinic'} in Lucknow
            </h1>
            <p style={{ color: '#E0D0C0', maxWidth: '520px', lineHeight: '1.6' }}>
              Over {pageHeaders.testimonialsCountText || '87+ patients'} have shared their genuine
              clinical experiences with Dr. Aditi Mishra. Known for zero-pain treatments, honest
              guidance, and natural aesthetics.
            </p>
          </div>

          <div
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              borderRadius: '20px',
              padding: '2rem',
              textAlign: 'center',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              minWidth: '220px'
            }}
          >
            <div style={{ fontSize: '3.5rem', fontWeight: '800', color: '#FFDF9E', lineHeight: '1' }}>
              5.0
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '4px', margin: '8px 0' }}>
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} fill="#FFDF9E" color="#FFDF9E" />
              ))}
            </div>
            <span style={{ fontSize: '0.85rem', color: '#fff', opacity: 0.9 }}>100% Recommended</span>
            <div style={{ marginTop: '1.2rem' }}>
              <a
                href="https://www.google.com/search?q=Dr+Aditi%27s+Dental+%26+Maxillofacial+Clinic"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-gold"
                style={{
                  fontSize: '0.85rem',
                  padding: '8px 16px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <span>Write Google Review</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.6rem',
            justifyContent: 'center',
            marginBottom: '2.5rem'
          }}
        >
          {[
            { id: 'all', label: 'All Reviews' },
            { id: 'implants', label: 'Dental Implants' },
            { id: 'cosmetic', label: 'Cosmetic & Veneers' },
            { id: 'reconstruction', label: 'Crowns & Full Mouth' },
            { id: 'general', label: 'Root Canal & Care' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              type="button"
              style={{
                padding: '8px 20px',
                borderRadius: '50px',
                fontSize: '0.9rem',
                fontWeight: '600',
                cursor: 'pointer',
                border: activeFilter === tab.id ? '1px solid #926B43' : '1px solid #E5DFD5',
                background: activeFilter === tab.id ? '#2D1A12' : '#ffffff',
                color: activeFilter === tab.id ? '#ffffff' : '#555',
                transition: 'all 0.2s ease'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '1.8rem'
          }}
        >
          {filteredReviews.map((rev, idx) => (
            <div
              key={rev._id || rev.id || idx}
              style={{
                background: '#ffffff',
                borderRadius: '20px',
                padding: '2rem',
                boxShadow: '0 4px 16px rgba(0,0,0,0.05)',
                border: '1px solid rgba(192, 160, 112, 0.2)',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '1.2rem'
                }}
              >
                <div style={{ display: 'flex', gap: '3px' }}>
                  {[...Array(rev.rating || 5)].map((_, i) => (
                    <Star key={i} size={16} fill="#C0A070" color="#C0A070" />
                  ))}
                </div>
                <span
                  style={{
                    background: 'rgba(192, 160, 112, 0.15)',
                    color: '#926B43',
                    padding: '4px 10px',
                    borderRadius: '50px',
                    fontSize: '0.75rem',
                    fontWeight: '700'
                  }}
                >
                  {rev.badge}
                </span>
              </div>

              <p
                style={{
                  color: '#444',
                  fontSize: '0.95rem',
                  lineHeight: '1.7',
                  fontStyle: 'italic',
                  flexGrow: 1,
                  marginBottom: '1.5rem'
                }}
              >
                &ldquo;{rev.text}&rdquo;
              </p>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  borderTop: '1px solid #F5EFEB',
                  paddingTop: '1rem'
                }}
              >
                {rev.avatarImage ? (
                  <img
                    src={rev.avatarImage}
                    alt={rev.author}
                    style={{ width: '42px', height: '42px', borderRadius: '50%', objectFit: 'cover' }}
                  />
                ) : (
                  <div
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '50%',
                      background: rev.avatarColor || '#2D1A12',
                      color: '#ffffff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: '700',
                      fontSize: '1rem'
                    }}
                  >
                    {(rev.author || 'P').charAt(0)}
                  </div>
                )}
                <div>
                  <h4 style={{ margin: 0, fontSize: '0.95rem', color: '#2D1A12' }}>{rev.author}</h4>
                  <span style={{ fontSize: '0.8rem', color: '#999' }}>
                    {rev.time} &bull; Google Verified
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: '4rem',
            background: '#FBF9F5',
            borderRadius: '24px',
            padding: '3rem 2rem',
            border: '1px solid #EFE8DE',
            textAlign: 'center'
          }}
        >
          <h2 style={{ fontSize: '1.8rem', color: '#2D1A12', marginBottom: '0.8rem' }}>
            Join Hundreds of Satisfied Patients
          </h2>
          <p style={{ maxWidth: '600px', margin: '0 auto 1.5rem', color: '#666', lineHeight: '1.6' }}>
            Book your consultation with Dr. Aditi Mishra today and experience patient-first dental
            care.
          </p>
          <button onClick={onBookAppointment} className="btn btn-primary" type="button">
            <Calendar size={18} />
            <span>Book Your Appointment Today</span>
          </button>
        </div>
      </div>

      <CustomSectionsRenderer targetPage="testimonials" positionSlot="before-footer" />
    </div>
  );
}

import React, { useEffect } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  Heart,
  ShieldCheck,
  Sparkles,
  Phone,
  Calendar,
  Microscope
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { OfferPlacementBanners } from './OfferSlots';
import CustomSectionsRenderer from './CustomSectionsRenderer';

const clinicIcons = [
  <ShieldCheck className="highlight-icon" size={24} key="s" />,
  <Microscope className="highlight-icon" size={24} key="m" />,
  <Sparkles className="highlight-icon" size={24} key="sp" />,
  <Heart className="highlight-icon" size={24} key="h" />
];

export default function AboutPage({ onBack, onBookAppointment }) {
  const { siteConfig } = useSiteData();
  const about = siteConfig?.aboutPage || {};
  const contact = siteConfig?.contactSettings || {};

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const milestones = Array.isArray(about.milestones) ? about.milestones : [];
  const clinicHighlights = Array.isArray(about.clinicHighlights) ? about.clinicHighlights : [];
  const bioParagraphs = Array.isArray(about.bioParagraphs) ? about.bioParagraphs : [];

  return (
    <div className="about-page animate-fade-in" style={{ paddingBottom: '4rem' }}>
      <div className="treatment-breadcrumb-bar">
        <div className="container breadcrumb-container">
          <div className="breadcrumb-path">
            <button onClick={onBack} className="breadcrumb-link" type="button">
              Home
            </button>
            <ChevronRight size={14} className="breadcrumb-separator" />
            <span className="breadcrumb-current">
              About {about.doctorName || 'Dr. Aditi Mishra'} &amp; Clinic
            </span>
          </div>

          <button onClick={onBack} className="btn-back-treatments" type="button">
            <ArrowLeft size={16} />
            <span>Back to Home</span>
          </button>
        </div>
      </div>

      <OfferPlacementBanners placement="about" onBookOffer={onBookAppointment} />
      <CustomSectionsRenderer targetPage="about" positionSlot="top" />

      <div className="container" style={{ marginTop: '2rem' }}>
        <div className="about-container" style={{ alignItems: 'center' }}>
          <div className="about-image-column">
            <div className="about-photo-wrapper">
              <img
                src={about.heroImage || '/assets/about-section.jpeg'}
                alt={about.doctorName || 'Dr. Aditi Mishra'}
                className="about-photo"
              />
              <div className="experience-badge">
                <span className="exp-years">{about.badgeTitle || 'KGMU'}</span>
                <span className="exp-text">{about.badgeSubtitle || 'Alumna & Specialist'}</span>
              </div>
            </div>
          </div>

          <div className="about-content-column">
            <span className="section-tag">{about.tag || 'Senior Prosthodontist & Implantologist'}</span>
            <h1 className="about-name" style={{ fontSize: '2.4rem', marginBottom: '0.5rem' }}>
              {about.doctorName || 'Dr. Aditi Mishra'}
            </h1>
            <p
              className="about-sub"
              style={{
                fontSize: '1.1rem',
                color: '#C0A070',
                fontWeight: '600',
                marginBottom: '1.2rem'
              }}
            >
              {about.credentials || 'BDS, MDS (Prosthodontics & Crown-Bridge, KGMU Lucknow)'}
            </p>

            <div className="about-bio" style={{ lineHeight: '1.8' }}>
              {bioParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', flexWrap: 'wrap' }}>
              <button onClick={onBookAppointment} className="btn btn-primary" type="button">
                <Calendar size={18} />
                <span>Book Appointment</span>
              </button>
              <a
                href={contact.phoneHref || 'tel:09208430808'}
                className="btn btn-outline"
                style={{ textDecoration: 'none' }}
              >
                <Phone size={18} />
                <span>
                  Call Clinic ({(contact.phoneDisplay || '+91 92084 30808').split('/')[0].trim()})
                </span>
              </a>
            </div>
          </div>
        </div>

        <div style={{ marginTop: '4rem' }}>
          <div className="section-header" style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <span className="section-tag">Clinical Background</span>
            <h2 className="section-title">Academic Pedigree &amp; Specializations</h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '1.5rem'
            }}
          >
            {milestones.map((item, index) => (
              <div
                key={index}
                style={{
                  background: '#ffffff',
                  borderRadius: '16px',
                  padding: '1.8rem',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
                  border: '1px solid rgba(192, 160, 112, 0.2)'
                }}
              >
                <span
                  style={{
                    display: 'inline-block',
                    background: 'rgba(192, 160, 112, 0.15)',
                    color: '#926B43',
                    padding: '4px 12px',
                    borderRadius: '50px',
                    fontSize: '0.85rem',
                    fontWeight: '700',
                    marginBottom: '0.8rem'
                  }}
                >
                  {item.year}
                </span>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: '#1a1a1a' }}>
                  {item.title}
                </h3>
                <p style={{ color: '#666', fontSize: '0.95rem', lineHeight: '1.6' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            marginTop: '4.5rem',
            background: '#FBF9F5',
            borderRadius: '24px',
            padding: '3rem 2rem',
            border: '1px solid #EFE8DE'
          }}
        >
          <div className="section-header" style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <span className="section-tag">Clinic Standards</span>
            <h2 className="section-title">Safe, Modern &amp; Patient-Centric Facility</h2>
            <p className="section-desc" style={{ maxWidth: '650px', margin: '0 auto' }}>
              Located at {contact.address || '2/457, Vivek Khand 2, Gomti Nagar, Lucknow'}, our clinic is
              equipped with global-standard sterilization, digital diagnostics, and a peaceful treatment
              environment.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '1.5rem'
            }}
          >
            {clinicHighlights.map((feat, idx) => (
              <div
                key={idx}
                style={{
                  background: '#ffffff',
                  borderRadius: '16px',
                  padding: '1.6rem',
                  boxShadow: '0 2px 12px rgba(0,0,0,0.04)'
                }}
              >
                <div style={{ color: '#C0A070', marginBottom: '1rem' }}>
                  {clinicIcons[idx % clinicIcons.length]}
                </div>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', color: '#2D1A12' }}>
                  {feat.title}
                </h3>
                <p style={{ color: '#666', fontSize: '0.9rem', lineHeight: '1.6' }}>{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <CustomSectionsRenderer targetPage="about" positionSlot="before-footer" />
    </div>
  );
}

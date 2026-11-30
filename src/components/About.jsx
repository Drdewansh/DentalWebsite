import React from 'react';
import { Award, GraduationCap, Heart, CheckCircle, ArrowRight } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

const iconsPool = [
  <GraduationCap size={20} key="g" />,
  <Award size={20} key="a" />,
  <CheckCircle size={20} key="c" />,
  <Heart size={20} key="h" />
];

export default function About() {
  const { siteConfig } = useSiteData();
  const about = siteConfig?.homeAbout || {};
  const highlights = Array.isArray(about.highlights) ? about.highlights : [];
  const paragraphs = Array.isArray(about.paragraphs) ? about.paragraphs : [];

  return (
    <section id="about" className="about-section section-padding">
      <div className="container about-container animate-fade-in">
        <div className="about-image-column">
          <div className="about-photo-wrapper">
            <img
              src={about.image || '/assets/about-section.jpeg'}
              alt={about.name || 'Dr. Aditi Mishra'}
              className="about-photo"
            />
            <div className="experience-badge">
              <span className="exp-years">{about.badgeTitle || 'KGMU'}</span>
              <span className="exp-text">{about.badgeSubtitle || 'Alumna & Specialist'}</span>
            </div>
          </div>
        </div>

        <div className="about-content-column">
          <span className="section-tag">{about.tag || 'About the Specialist'}</span>
          <h2 className="about-name">{about.name || 'Meet Dr. Aditi Mishra'}</h2>
          <p className="about-sub">
            {about.subtitle || 'BDS, MDS (Prosthodontics & Crown-Bridge, KGMU Lucknow)'}
          </p>

          <div className="about-bio">
            {paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <div className="about-highlights-list">
            {highlights.map((item, index) => (
              <div key={index} className="about-highlight-item">
                <div className="highlight-icon-wrapper">{iconsPool[index % iconsPool.length]}</div>
                <div className="highlight-text-wrapper">
                  <h4 className="highlight-item-title">{item.title}</h4>
                  <p className="highlight-item-desc">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '1.8rem' }}>
            <a
              href="#/about"
              className="btn btn-outline"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                textDecoration: 'none'
              }}
            >
              <span>{about.buttonText || 'Read Full Doctor Profile & Clinic Standards'}</span>
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

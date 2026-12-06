import React, { useState, useEffect, useRef } from 'react';
import { Phone, Clock, MapPin, CalendarCheck } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

export default function Hero({ onBookAppointment }) {
  const { siteConfig } = useSiteData();
  const heroSlides =
    Array.isArray(siteConfig?.heroSlides) && siteConfig.heroSlides.length > 0
      ? siteConfig.heroSlides
      : [];
  const contact = siteConfig?.contactSettings || {};

  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isContentFading, setIsContentFading] = useState(false);
  const [boxTransitionStep, setBoxTransitionStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef(null);

  const safeIndex = currentSlideIndex < heroSlides.length ? currentSlideIndex : 0;
  const currentSlide = heroSlides[safeIndex];
  const isSecondSlide = safeIndex === 1;

  const handleBookClick = () => {
    if (typeof onBookAppointment === 'function') {
      onBookAppointment();
      return;
    }
    const bookingEl = document.querySelector('#booking');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNextSlide = () => {
    if (heroSlides.length <= 1) return;
    setIsContentFading(true);
    setBoxTransitionStep(1);

    setTimeout(() => setBoxTransitionStep(2), 140);
    setTimeout(() => setBoxTransitionStep(3), 280);
    setTimeout(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % heroSlides.length);
      setIsContentFading(false);
      setBoxTransitionStep(0);
    }, 480);
  };

  const goToSlide = (index) => {
    if (index === safeIndex) return;
    setIsContentFading(true);
    setBoxTransitionStep(1);
    setTimeout(() => setBoxTransitionStep(2), 140);
    setTimeout(() => setBoxTransitionStep(3), 280);
    setTimeout(() => {
      setCurrentSlideIndex(index);
      setIsContentFading(false);
      setBoxTransitionStep(0);
    }, 480);
  };

  useEffect(() => {
    if (isPaused || heroSlides.length <= 1) return;
    timerRef.current = setInterval(() => {
      handleNextSlide();
    }, 6000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [safeIndex, isPaused, heroSlides.length]);

  if (!currentSlide) return null;

  const box1 = currentSlide.images?.box1 || {};
  const box2 = currentSlide.images?.box2 || {};
  const box3 = currentSlide.images?.box3 || {};
  const firstHours = contact.hours?.[0]?.time || 'Mon – Sat: 10:00am – 2:00pm, 4:00pm – 7:00pm';

  return (
    <section
      id="home"
      className="hero-section"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="container hero-container animate-fade-in">
        {/* Left Side: Animated Rotating Content */}
        <div className={`hero-content ${isContentFading ? 'content-fading' : 'content-active'}`}>
          <h1 className="hero-title">
            {currentSlide.titleMain} <br />
            <span className="text-highlight">{currentSlide.titleHighlight}</span>
          </h1>

          <p className="hero-desc">{currentSlide.description}</p>

          {/* 3-Column Info Box */}
          <div className="hero-info-card-wrapper">
            <div className="card-decor-dots" aria-hidden="true">
              {[...Array(12)].map((_, i) => (
                <span
                  key={i}
                  className="card-decor-dot"
                  style={{ animationDelay: `${(i % 6) * 0.16 + Math.floor(i / 6) * 0.08}s` }}
                ></span>
              ))}
            </div>

            <div className="hero-info-card">
              <a href={contact.phoneHref || 'tel:09208430808'} className="info-card-col">
                <div className="info-icon-badge">
                  <Phone size={20} />
                </div>
                <div className="info-text-group">
                  <h4 className="info-title">Contact us</h4>
                  <p className="info-line">{(contact.phoneDisplay || '+91 92084 30808').split('/')[0].trim()}</p>
                  <p className="info-line">{contact.email || 'draditisdental@gmail.com'}</p>
                </div>
              </a>

              <div className="info-divider"></div>

              <div className="info-card-col">
                <div className="info-icon-badge">
                  <Clock size={20} />
                </div>
                <div className="info-text-group">
                  <h4 className="info-title">Our Hours</h4>
                  <p className="info-line">{contact.hours?.[0]?.days || 'Mon – Sat'}</p>
                  <p className="info-line">{firstHours}</p>
                </div>
              </div>

              <div className="info-divider"></div>

              <div className={`info-card-col ${isSecondSlide ? 'hero-location-desktop-only' : ''}`}>
                <div className="info-icon-badge">
                  <MapPin size={20} />
                </div>
                <div className="info-text-group">
                  <h4 className="info-title">Location</h4>
                  <p className="info-line">{contact.address || '2/457, Vivek Khand 2, Gomti Nagar, Lucknow'}</p>
                </div>
              </div>

              {isSecondSlide && (
                <div className="info-card-col hero-book-mobile-only">
                  <button
                    type="button"
                    onClick={handleBookClick}
                    className="btn btn-primary hero-mobile-book-btn"
                  >
                    <CalendarCheck size={18} />
                    <span>Book Appointment</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {heroSlides.length > 1 && (
            <div className="hero-slide-dots">
              {heroSlides.map((slide, idx) => (
                <button
                  key={slide.id || idx}
                  onClick={() => goToSlide(idx)}
                  className={`hero-slide-dot ${idx === safeIndex ? 'active' : ''}`}
                  aria-label={`Switch to Hero Slide ${idx + 1}`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Right Side: 3-Image Collage */}
        <div className="hero-collage-wrapper">
          <div className="collage-decor-dots" aria-hidden="true">
            {[...Array(30)].map((_, i) => (
              <span
                key={i}
                className="decor-dot"
                style={{ animationDelay: `${(i % 6) * 0.14 + Math.floor(i / 6) * 0.1}s` }}
              ></span>
            ))}
          </div>

          <div className="collage-backdrop-shape shape-top" aria-hidden="true"></div>
          <div className="collage-backdrop-shape shape-bottom" aria-hidden="true"></div>

          <div className="hero-collage-grid">
            <div className={`collage-box collage-box-main ${boxTransitionStep >= 1 ? 'box-fading' : 'box-active'}`}>
              <img
                src={box1.src || '/assets/dental_chair.png'}
                alt={box1.alt || 'Dental Chair'}
                className="collage-img"
                loading="eager"
                referrerPolicy="no-referrer"
              />
              {box1.tag && (
                <div className="collage-box-tag">
                  <span>{box1.tag}</span>
                </div>
              )}
            </div>

            <div className="collage-column-right">
              <div className={`collage-box collage-box-top ${boxTransitionStep >= 2 ? 'box-fading' : 'box-active'}`}>
                <img
                  src={box2.src || '/assets/client_photo_2.webp'}
                  alt={box2.alt || 'Sterile Operatory'}
                  className="collage-img"
                  loading="eager"
                  referrerPolicy="no-referrer"
                />
                {box2.tag && (
                  <div className="collage-box-tag">
                    <span>{box2.tag}</span>
                  </div>
                )}
              </div>

              <div className={`collage-box collage-box-bottom ${boxTransitionStep >= 3 ? 'box-fading' : 'box-active'}`}>
                <img
                  src={box3.src || '/assets/client_photo_1.webp'}
                  alt={box3.alt || 'Treatment Suite'}
                  className="collage-img"
                  loading="eager"
                  referrerPolicy="no-referrer"
                />
                {box3.tag && (
                  <div className="collage-box-tag">
                    <span>{box3.tag}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

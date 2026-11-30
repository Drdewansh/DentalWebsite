import React, { useState } from 'react';
import { Star, Quote, Pause, Play } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

export default function Testimonials() {
  const { testimonials, siteConfig } = useSiteData();
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const pageHeaders = siteConfig?.pageHeaders || {};
  const reviews = testimonials.filter((r) => r.isActive !== false && r.isFeaturedOnHome !== false);
  const activeReviews = reviews.length > 0 ? reviews : testimonials;

  if (activeReviews.length === 0) return null;

  return (
    <section id="testimonials" className="testimonials-section section-padding">
      <div className="container">
        <div className="section-header animate-fade-in">
          <span className="section-tag">{pageHeaders.testimonialsTag || 'Patient Stories'}</span>
          <h2 className="section-title">{pageHeaders.testimonialsTitle || 'Loved by Our Patients'}</h2>
          <p className="section-desc">
            We are proud to maintain a{' '}
            <strong>{pageHeaders.testimonialsRatingText || '5.0 Google Rating'}</strong> based on{' '}
            {pageHeaders.testimonialsCountText || '87+ patient reviews'}. Here is what our patients say
            about their experience.
          </p>
        </div>
      </div>

      <div
        className="testimonials-carousel-wrapper"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onTouchStart={() => setIsHovered(true)}
        onTouchEnd={() => setIsHovered(false)}
      >
        <div className="carousel-fade-edge left"></div>
        <div className="carousel-fade-edge right"></div>

        <div className={`testimonials-marquee-track ${isPaused || isHovered ? 'is-paused' : ''}`}>
          {[...activeReviews, ...activeReviews].map((rev, index) => (
            <div key={`${rev._id || rev.id || index}-${index}`} className="testimonial-card">
              <div className="card-top">
                <div className="stars-gold">
                  {[...Array(rev.rating || 5)].map((_, i) => (
                    <Star key={i} size={15} fill="#C0A070" color="#C0A070" />
                  ))}
                </div>
                <div className="quote-icon-container">
                  <Quote size={18} className="quote-icon" />
                </div>
              </div>

              <p className="testimonial-text">&ldquo;{rev.text}&rdquo;</p>

              <div className="testimonial-footer">
                <div className="author-row">
                  {rev.avatarImage ? (
                    <img
                      src={rev.avatarImage}
                      alt={rev.author}
                      className="author-avatar"
                      style={{ objectFit: 'cover' }}
                    />
                  ) : (
                    <div
                      className="author-avatar"
                      style={{ backgroundColor: rev.avatarColor || '#2D1A12' }}
                    >
                      {(rev.author || 'P').charAt(0)}
                    </div>
                  )}
                  <div className="author-info">
                    <h4 className="author-name">{rev.author}</h4>
                    <span className="review-date">{rev.time}</span>
                  </div>
                </div>
                <span className="treatment-tag">{rev.badge}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="container">
        <div className="testimonials-bottom-bar">
          <button
            type="button"
            className="btn-pause-ticker"
            onClick={() => setIsPaused(!isPaused)}
            aria-label={isPaused ? 'Resume scrolling' : 'Pause scrolling'}
          >
            {isPaused ? <Play size={14} /> : <Pause size={14} />}
            <span>{isPaused ? 'Resume Auto-Slide' : 'Pause on Hover / Tap'}</span>
          </button>
        </div>

        <div className="reviews-cta animate-fade-in delay-2">
          <p className="reviews-cta-text">Want to read more stories or write a review?</p>
          <a
            href="https://www.google.com/search?q=Dr+Aditi%27s+Dental+%26+Maxillofacial+Clinic"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline-gold"
          >
            <span>View All Google Reviews</span>
          </a>
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { resolveSafeMapEmbedUrl } from '../utils/maps';

export default function ContactInfo() {
  const { siteConfig } = useSiteData();
  const c = siteConfig?.contactSettings || {};

  const contactDetails = [
    {
      icon: <MapPin className="contact-icon-svg" size={24} />,
      title: 'Our Location',
      content: c.address || '2/457, Vivek Khand 2, Gomti Nagar, Lucknow, Uttar Pradesh 226010',
      link: c.mapsLink || 'https://maps.app.goo.gl/1ye8ETHSimo9SPKZn'
    },
    {
      icon: <Phone className="contact-icon-svg" size={24} />,
      title: 'Phone Number',
      content: c.phoneDisplay || '+91 92084 30808 / 092084 30808',
      link: c.phoneHref || 'tel:09208430808'
    },
    {
      icon: <Mail className="contact-icon-svg" size={24} />,
      title: 'Email Address',
      content: c.email || 'draditisdental@gmail.com',
      link: `mailto:${c.email || 'draditisdental@gmail.com'}`
    }
  ];

  const hours = Array.isArray(c.hours)
    ? c.hours
    : [
        { days: 'Monday – Saturday', time: '10:00 AM – 02:00 PM, 04:00 PM – 07:00 PM' },
        { days: 'Sunday', time: 'Closed (By Appointment)' }
      ];

  return (
    <section id="contact" className="contact-section section-padding">
      <div className="container contact-container animate-fade-in">
        <div className="contact-details-column">
          <span className="section-tag">{c.tag || 'Find Us'}</span>
          <h2 className="contact-title">{c.homeTitle || 'Get In Touch'}</h2>
          <p className="contact-desc">
            {c.homeDesc ||
              'Have questions about a treatment or need help finding us? Reach out directly via phone, email, or visit our clinic.'}
          </p>

          <div className="contact-info-list">
            {contactDetails.map((item, idx) => (
              <a
                key={idx}
                href={item.link}
                target={item.link.startsWith('http') ? '_blank' : '_self'}
                rel="noopener noreferrer"
                className="contact-info-card"
              >
                <div className="contact-icon-container">{item.icon}</div>
                <div className="contact-text-container">
                  <h4 className="contact-card-title">{item.title}</h4>
                  <p className="contact-card-text">{item.content}</p>
                </div>
              </a>
            ))}
          </div>

          <div className="hours-container">
            <h4 className="hours-title">
              <Clock size={18} className="clock-icon" />
              <span>Clinic Hours</span>
            </h4>
            <div className="hours-list">
              {hours.map((h, idx) => (
                <div key={idx} className="hours-row">
                  <span className="hours-days">{h.days}</span>
                  <span className={`hours-time ${h.time === 'Closed' ? 'closed-time' : ''}`}>
                    {h.time}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="contact-map-column">
          <div className="map-wrapper">
            <iframe
              src={resolveSafeMapEmbedUrl(c.mapsEmbedUrl, c.address)}
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Dr. Aditi's Dental Clinic Map Location"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}

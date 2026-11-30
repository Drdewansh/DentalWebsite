import React, { useState, useEffect, useRef } from 'react';
import { Phone, Calendar, Menu, X, ChevronDown } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

export default function Header({ onNavigateHome, onSelectService, activePage = 'home' }) {
  const { siteConfig, servicesNavList } = useSiteData();
  const headerCfg = siteConfig?.header || {};

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const dropdownTimeoutRef = useRef(null);

  const handleMouseEnterServices = () => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    setIsServicesDropdownOpen(true);
  };

  const handleMouseLeaveServices = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setIsServicesDropdownOpen(false);
    }, 160);
  };

  const handleServiceSelect = (e, serviceId) => {
    e.preventDefault();
    setIsServicesDropdownOpen(false);
    setIsMobileMenuOpen(false);
    setIsMobileServicesOpen(false);
    if (onSelectService) {
      onSelectService(serviceId);
    } else if (onNavigateHome) {
      onNavigateHome(`#/treatment/${serviceId}`);
    } else {
      window.location.hash = `#/treatment/${serviceId}`;
    }
  };

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.touchAction = 'none';
    } else {
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = (headerCfg.navLinks || [
    { name: 'Home', href: '#home', page: 'home', visible: true },
    { name: 'About Dr. Aditi', href: '#/about', page: 'about', visible: true },
    { name: 'Services', href: '#/services', page: 'services', visible: true },
    { name: 'Gallery', href: '#/gallery', page: 'gallery', visible: true },
    { name: 'Testimonials', href: '#/testimonials', page: 'testimonials', visible: true },
    { name: 'Blog', href: '#/blog', page: 'blog', visible: true },
    { name: 'Contact', href: '#/contact', page: 'contact', visible: true }
  ]).filter((l) => l.visible !== false);

  const handleNavClick = (e, link) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    if (onNavigateHome) {
      onNavigateHome(link.href);
      return;
    }
    const targetElement = document.querySelector(link.href);
    if (targetElement) {
      const headerOffset = 95;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  const logoSrc = headerCfg.logo || '/assets/clinic-logo.png';
  const clinicTitle = headerCfg.clinicTitle || "Dr. Aditi's";
  const clinicSubtitle = headerCfg.clinicSubtitle || 'Dental & Maxillofacial Clinic';
  const phoneDisplay = headerCfg.phoneDisplay || '092084 30808';
  const phoneHref = headerCfg.phoneHref || 'tel:09208430808';

  return (
    <div className={`site-header-wrapper ${isScrolled ? 'scrolled' : ''}`}>
      <header className={`site-header ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container header-container">
          <button
            type="button"
            className="mobile-hamburger-btn"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open Navigation Menu"
          >
            <Menu size={24} />
          </button>

          <a href="#home" onClick={(e) => handleNavClick(e, { href: '#home' })} className="logo-area">
            <img src={logoSrc} alt={clinicTitle} className="header-logo" />
            <div className="logo-text">
              <span className="logo-title">{clinicTitle}</span>
              <span className="logo-subtitle">{clinicSubtitle}</span>
            </div>
          </a>

          <nav className="desktop-nav">
            {navLinks.map((link) => {
              if (link.page === 'services') {
                const isServicesActive = activePage === 'services' || activePage === 'treatment';
                return (
                  <div
                    key={link.page || link.name}
                    className={`nav-dropdown-wrapper ${isServicesDropdownOpen ? 'open' : ''}`}
                    onMouseEnter={handleMouseEnterServices}
                    onMouseLeave={handleMouseLeaveServices}
                  >
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link)}
                      className={`nav-link ${isServicesActive ? 'active' : ''} nav-link-dropdown`}
                      aria-expanded={isServicesDropdownOpen}
                      aria-haspopup="true"
                    >
                      <span>{link.name}</span>
                      <ChevronDown
                        size={14}
                        className={`nav-dropdown-caret ${isServicesDropdownOpen ? 'rotated' : ''}`}
                      />
                    </a>

                    <div className="services-dropdown-menu">
                      <div className="services-dropdown-header">
                        <span className="dropdown-header-title">Our Dental Services</span>
                        <a
                          href="#/services"
                          onClick={(e) => handleNavClick(e, link)}
                          className="dropdown-all-link"
                        >
                          View All ({servicesNavList.length}) →
                        </a>
                      </div>

                      <div className="services-dropdown-grid">
                        {servicesNavList.map((srv) => (
                          <a
                            key={srv.id}
                            href={`#/treatment/${srv.id}`}
                            onClick={(e) => handleServiceSelect(e, srv.id)}
                            className="dropdown-service-item"
                          >
                            <span className="dropdown-bullet">›</span>
                            <span className="dropdown-service-name">{srv.name}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }

              const isActive =
                activePage === link.page || (link.page === 'home' && (!activePage || activePage === 'home'));
              return (
                <a
                  key={link.page || link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link)}
                  className={`nav-link ${isActive ? 'active' : ''} ${
                    link.href === '#/blog' ? 'nav-link-blog' : ''
                  }`}
                >
                  <span>{link.name}</span>
                  {link.href === '#/blog' && (
                    <span className="blog-nav-pill-dot" title="Clinical Cases & Guides" />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="header-actions">
            <a href={phoneHref} className="btn btn-outline btn-phone">
              <Phone size={18} />
              <span>Call Now</span>
            </a>
            <a
              href="#booking"
              onClick={(e) => handleNavClick(e, { href: '#booking' })}
              className="btn btn-primary btn-book"
            >
              <Calendar size={18} />
              <span>{headerCfg.bookBtnText || 'Book Appointment'}</span>
            </a>

            <a href={phoneHref} className="mobile-quick-call-btn" aria-label="Call Clinic">
              <Phone size={18} />
            </a>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="mobile-drawer-portal">
            <div
              className="mobile-drawer-backdrop animate-fade-in"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-hidden="true"
            />

            <aside className="mobile-left-sidebar-drawer" aria-label="Mobile Navigation">
              <div className="mobile-drawer-header">
                <div className="drawer-logo-group">
                  <img src={logoSrc} alt={clinicTitle} className="drawer-logo" />
                  <div className="drawer-logo-text">
                    <span className="drawer-title">{clinicTitle}</span>
                    <span className="drawer-sub">{clinicSubtitle}</span>
                  </div>
                </div>
                <button
                  type="button"
                  className="drawer-close-btn"
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-label="Close Navigation Menu"
                >
                  <X size={22} />
                </button>
              </div>

              <div className="mobile-drawer-scrollable-body">
                <nav className="mobile-drawer-nav">
                  {navLinks.map((link) => {
                    if (link.page === 'services') {
                      const isServicesActive = activePage === 'services' || activePage === 'treatment';
                      return (
                        <div key={link.page || link.name} className="mobile-nav-service-group">
                          <div className="mobile-service-header-row">
                            <a
                              href={link.href}
                              onClick={(e) => handleNavClick(e, link)}
                              className={`mobile-nav-link ${isServicesActive ? 'active' : ''}`}
                            >
                              <span>{link.name}</span>
                            </a>
                            <button
                              type="button"
                              className="mobile-services-accordion-toggle"
                              onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
                              aria-label="Toggle Services List"
                            >
                              <ChevronDown
                                size={18}
                                className={`mobile-acc-caret ${isMobileServicesOpen ? 'rotated' : ''}`}
                              />
                            </button>
                          </div>

                          {isMobileServicesOpen && (
                            <div className="mobile-services-accordion-list animate-fade-in">
                              {servicesNavList.map((srv) => (
                                <a
                                  key={srv.id}
                                  href={`#/treatment/${srv.id}`}
                                  onClick={(e) => handleServiceSelect(e, srv.id)}
                                  className="mobile-service-item-link"
                                >
                                  <span className="mobile-bullet">•</span>
                                  <span>{srv.name}</span>
                                </a>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    }

                    const isActive =
                      activePage === link.page ||
                      (link.page === 'home' && (!activePage || activePage === 'home'));
                    return (
                      <a
                        key={link.page || link.name}
                        href={link.href}
                        onClick={(e) => handleNavClick(e, link)}
                        className={`mobile-nav-link ${isActive ? 'active' : ''} ${
                          link.href === '#/blog' ? 'mobile-nav-link-blog' : ''
                        }`}
                      >
                        <span>{link.name}</span>
                        {link.href === '#/blog' && (
                          <span className="mobile-blog-badge">Cases & Insights</span>
                        )}
                      </a>
                    );
                  })}

                  <div className="mobile-drawer-actions">
                    <a href={phoneHref} className="btn btn-outline mobile-btn btn-phone">
                      <Phone size={18} />
                      <span>Call Now: {phoneDisplay}</span>
                    </a>
                    <a
                      href="#booking"
                      onClick={(e) => handleNavClick(e, { href: '#booking' })}
                      className="btn btn-primary mobile-btn btn-book"
                    >
                      <Calendar size={18} />
                      <span>Book Appointment</span>
                    </a>
                  </div>
                </nav>
              </div>
            </aside>
          </div>
        )}
      </header>
    </div>
  );
}

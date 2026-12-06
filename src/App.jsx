import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import WhyAditiDental from './components/WhyAditiDental';
import About from './components/About';
import Testimonials from './components/Testimonials';
import BookingForm from './components/BookingForm';
import ContactInfo from './components/ContactInfo';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import ServiceDetailPage from './components/ServiceDetailPage';
import BlogPage from './components/BlogPage';
import AboutPage from './components/AboutPage';
import ServicesPage from './components/ServicesPage';
import GalleryPage from './components/GalleryPage';
import TestimonialsPage from './components/TestimonialsPage';
import ContactPage from './components/ContactPage';
import ThankYouPage from './components/ThankYouPage';
import { OfferTopBar, OfferPopupModal, OfferPlacementBanners } from './components/OfferSlots';
import CustomSectionsRenderer from './components/CustomSectionsRenderer';
import { useSiteData } from './context/SiteDataContext';

const AdminPanel = lazy(() => import('./components/admin/AdminPanel'));

export default function App() {
  const { treatmentsMap, siteConfig } = useSiteData();
  const [currentPage, setCurrentPage] = useState('home');
  const [activeServiceId, setActiveServiceId] = useState(null);
  const lastTrackedPathRef = useRef(null);

  const vis = siteConfig?.sectionVisibility || {};

  useEffect(() => {
    const trackPageView = () => {
      const pagePath = window.location.pathname + (window.location.hash || '');
      if (lastTrackedPathRef.current === pagePath) return;
      lastTrackedPathRef.current = pagePath;

      if (typeof window.gtag === 'function') {
        window.gtag('config', 'G-V0BLS230GR', {
          page_path: pagePath
        });
      }

      if (Array.isArray(window.dataLayer)) {
        window.dataLayer.push({
          event: 'virtual_pageview',
          page_path: pagePath,
          page_location: window.location.href
        });
      }
    };

    const resolveRoute = (hash) => {
      if (hash === '#/admin' || hash.startsWith('#/admin')) {
        return { page: 'admin', serviceId: null };
      }

      if (hash.startsWith('#/treatment/') || hash.startsWith('#/service/')) {
        const id = hash.replace('#/treatment/', '').replace('#/service/', '').trim();
        if (treatmentsMap[id]) {
          return { page: 'treatment', serviceId: id };
        }
      }

      const staticPages = ['about', 'services', 'gallery', 'testimonials', 'blog', 'contact', 'thank-you'];
      for (const pg of staticPages) {
        if (hash === `#/${pg}` || hash.startsWith(`#/${pg}`)) {
          return { page: pg, serviceId: null };
        }
      }

      return { page: 'home', serviceId: null };
    };

    const handleHashCheck = () => {
      const { page, serviceId } = resolveRoute(window.location.hash);
      setCurrentPage(page);
      setActiveServiceId(serviceId);
      if (page === 'thank-you') {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
      trackPageView();
    };

    handleHashCheck();
    window.addEventListener('hashchange', handleHashCheck);
    return () => window.removeEventListener('hashchange', handleHashCheck);
  }, [treatmentsMap]);

  const handleSelectService = (id) => {
    setActiveServiceId(id);
    setCurrentPage('treatment');
    window.location.hash = `#/treatment/${id}`;
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleBackToHome = () => {
    setActiveServiceId(null);
    setCurrentPage('home');
    window.location.hash = '#home';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateHome = (targetHref) => {
    if (targetHref === '#/admin') {
      setActiveServiceId(null);
      setCurrentPage('admin');
      window.location.hash = '#/admin';
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    if (targetHref.startsWith('#/treatment/') || targetHref.startsWith('#/service/')) {
      const id = targetHref.replace('#/treatment/', '').replace('#/service/', '').trim();
      handleSelectService(id);
      return;
    }

    const staticPages = ['about', 'services', 'gallery', 'testimonials', 'blog', 'contact', 'thank-you'];
    for (const pg of staticPages) {
      if (targetHref === `#/${pg}`) {
        setActiveServiceId(null);
        setCurrentPage(pg);
        window.location.hash = `#/${pg}`;
        window.scrollTo({ top: 0, behavior: 'instant' });
        return;
      }
    }

    setActiveServiceId(null);
    setCurrentPage('home');
    window.location.hash = targetHref;

    setTimeout(() => {
      if (targetHref === '#home' || !targetHref) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const targetElement = document.querySelector(targetHref);
      if (targetElement) {
        const headerOffset = 95;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 60);
  };

  const handleBookFromAnywhere = () => {
    setActiveServiceId(null);
    setCurrentPage('home');
    window.location.hash = '#booking';
    setTimeout(() => {
      const bookingEl = document.querySelector('#booking');
      if (bookingEl) {
        const headerOffset = 95;
        const elementPosition = bookingEl.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      }
    }, 80);
  };

  // Dedicated Admin Panel Route (#/admin)
  if (currentPage === 'admin') {
    return (
      <Suspense
        fallback={
          <div style={{ padding: '4rem', textAlign: 'center', fontFamily: 'var(--font-sans)' }}>
            Loading Doctor Admin Panel...
          </div>
        }
      >
        <AdminPanel onExitAdmin={handleBackToHome} />
      </Suspense>
    );
  }

  // Dedicated Standalone Thank You Page Route (#/thank-you) without Header/Footer
  if (currentPage === 'thank-you') {
    return <ThankYouPage onBackToHome={handleBackToHome} onBookAnother={handleBookFromAnywhere} />;
  }

  return (
    <>
      <OfferTopBar onBookOffer={handleBookFromAnywhere} />
      <OfferPopupModal onBookOffer={handleBookFromAnywhere} />
      <Header
        onNavigateHome={handleNavigateHome}
        onSelectService={handleSelectService}
        activePage={currentPage}
      />

      {currentPage === 'about' ? (
        <main className="about-page-wrapper" style={{ flexGrow: 1, minHeight: '80vh' }}>
          <AboutPage onBack={handleBackToHome} onBookAppointment={() => handleNavigateHome('#booking')} />
          <Footer onNavigate={handleNavigateHome} />
        </main>
      ) : currentPage === 'services' ? (
        <main className="services-page-wrapper" style={{ flexGrow: 1, minHeight: '80vh' }}>
          <ServicesPage
            onBack={handleBackToHome}
            onSelectService={handleSelectService}
            onBookAppointment={() => handleNavigateHome('#booking')}
          />
          <Footer onNavigate={handleNavigateHome} />
        </main>
      ) : currentPage === 'gallery' ? (
        <main className="gallery-page-wrapper" style={{ flexGrow: 1, minHeight: '80vh' }}>
          <GalleryPage onBack={handleBackToHome} onBookAppointment={() => handleNavigateHome('#booking')} />
          <Footer onNavigate={handleNavigateHome} />
        </main>
      ) : currentPage === 'testimonials' ? (
        <main className="testimonials-page-wrapper" style={{ flexGrow: 1, minHeight: '80vh' }}>
          <TestimonialsPage
            onBack={handleBackToHome}
            onBookAppointment={() => handleNavigateHome('#booking')}
          />
          <Footer onNavigate={handleNavigateHome} />
        </main>
      ) : currentPage === 'blog' ? (
        <main className="blog-page-wrapper" style={{ flexGrow: 1, minHeight: '80vh' }}>
          <BlogPage onBack={handleBackToHome} onBookAppointment={handleBookFromAnywhere} />
          <Footer onNavigate={handleNavigateHome} />
        </main>
      ) : currentPage === 'contact' ? (
        <main className="contact-page-wrapper" style={{ flexGrow: 1, minHeight: '80vh' }}>
          <ContactPage onBack={handleBackToHome} />
          <Footer onNavigate={handleNavigateHome} />
        </main>
      ) : currentPage === 'treatment' && activeServiceId ? (
        <main className="treatment-page-wrapper" style={{ flexGrow: 1, minHeight: '80vh' }}>
          <ServiceDetailPage
            serviceId={activeServiceId}
            onSelectService={handleSelectService}
            onBack={() => handleNavigateHome('#/services')}
            onBookService={() => handleNavigateHome('#booking')}
          />
          <Footer onNavigate={handleNavigateHome} />
        </main>
      ) : (
        <main className="site-main" style={{ flexGrow: 1 }}>
          <CustomSectionsRenderer targetPage="home" positionSlot="top" onNavigateHome={handleNavigateHome} />
          <OfferPlacementBanners placement="home-hero" onBookOffer={handleBookFromAnywhere} />
          {vis.showHero !== false && <Hero onBookAppointment={handleBookFromAnywhere} />}
          <OfferPlacementBanners placement="home-banner" onBookOffer={handleBookFromAnywhere} />
          <CustomSectionsRenderer targetPage="home" positionSlot="after-hero" onNavigateHome={handleNavigateHome} />
          {vis.showServices !== false && <Services onSelectService={handleSelectService} />}
          <CustomSectionsRenderer targetPage="home" positionSlot="after-services" onNavigateHome={handleNavigateHome} />
          {vis.showWhyAditi !== false && <WhyAditiDental />}
          <CustomSectionsRenderer targetPage="home" positionSlot="after-why-aditi" onNavigateHome={handleNavigateHome} />
          {vis.showAbout !== false && <About />}
          <CustomSectionsRenderer targetPage="home" positionSlot="after-about" onNavigateHome={handleNavigateHome} />
          {vis.showTestimonials !== false && <Testimonials />}
          <CustomSectionsRenderer targetPage="home" positionSlot="after-testimonials" onNavigateHome={handleNavigateHome} />
          {vis.showBooking !== false && <BookingForm sourcePage="home-booking" />}
          {vis.showContact !== false && <ContactInfo />}
          <CustomSectionsRenderer targetPage="home" positionSlot="before-footer" onNavigateHome={handleNavigateHome} />
          <Footer onNavigate={handleNavigateHome} />
        </main>
      )}

      <FloatingWhatsApp />
    </>
  );
}

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { api } from '../utils/api';
import { treatmentIdAtPath, treatmentPages, treatmentTitle } from '../../treatment-pages.js';
import { blogsData } from '../data/blogsData';
import { showcaseItems as defaultShowcaseItems } from '../data/showcaseData';
import {
  defaultSiteConfig,
  defaultTreatments,
  defaultTestimonials
} from '../data/defaultSiteConfig';

const SiteDataContext = createContext(null);

export function SiteDataProvider({ children }) {
  const [siteConfig, setSiteConfig] = useState(defaultSiteConfig);
  const [blogs, setBlogs] = useState(blogsData);
  const [treatments, setTreatments] = useState(defaultTreatments);
  const [offers, setOffers] = useState([]);
  const [customSections, setCustomSections] = useState([]);
  const [showcaseItems, setShowcaseItems] = useState(defaultShowcaseItems);
  const [testimonials, setTestimonials] = useState(defaultTestimonials);
  const [isLoadedFromServer, setIsLoadedFromServer] = useState(false);

  const refreshSiteData = useCallback(async () => {
    try {
      const data = await api.getPublicBootstrap();
      if (data.siteConfig) setSiteConfig((prev) => ({ ...prev, ...data.siteConfig }));
      if (Array.isArray(data.blogs)) setBlogs(data.blogs);
      if (Array.isArray(data.treatments) && data.treatments.length > 0) {
        setTreatments(data.treatments);
      }
      if (Array.isArray(data.offers)) setOffers(data.offers);
      if (Array.isArray(data.customSections)) setCustomSections(data.customSections);
      if (Array.isArray(data.showcaseItems) && data.showcaseItems.length > 0) {
        setShowcaseItems(data.showcaseItems);
      }
      if (Array.isArray(data.testimonials) && data.testimonials.length > 0) {
        setTestimonials(data.testimonials);
      }
      setIsLoadedFromServer(true);
    } catch {
      // Static fallback stays active if backend is not running
    }
  }, []);

  useEffect(() => {
    refreshSiteData();
  }, [refreshSiteData]);

  // Update SEO document title & meta description live
  useEffect(() => {
    const id = treatmentIdAtPath(window.location.pathname);
    const treatment = id ? treatmentPages[id] : null;
    const title = treatment ? treatmentTitle(treatment) : siteConfig?.seo?.siteTitle;
    const description = treatment ? treatment.description : siteConfig?.seo?.metaDescription;
    if (title) document.title = title;
    if (description) {
      const metaEl = document.querySelector('meta[name="description"]');
      if (metaEl) {
        metaEl.setAttribute('content', description);
      }
    }
  }, [siteConfig]);

  const treatmentsMap = useMemo(() => {
    const map = {};
    for (const t of treatments) {
      if (t?.id) map[t.id] = t;
    }
    return map;
  }, [treatments]);

  const servicesNavList = useMemo(
    () =>
      treatments.map((t) => ({
        id: t.id,
        name: t.name,
        shortName: t.shortName || t.name
      })),
    [treatments]
  );

  const getOffersForPlacement = useCallback(
    (placementKey) => {
      return offers.filter((offer) => {
        if (!offer.isActive) return false;
        const placements = Array.isArray(offer.placements) ? offer.placements : [];
        if (placementKey !== 'top-bar' && placementKey !== 'popup' && placements.includes('all-pages')) {
          return true;
        }
        return placements.includes(placementKey);
      });
    },
    [offers]
  );

  const getCustomSectionsFor = useCallback(
    (targetPage, positionSlot) => {
      return customSections
        .filter(
          (sec) =>
            sec.isActive &&
            (sec.targetPage === targetPage || sec.targetPage === 'all') &&
            sec.positionSlot === positionSlot
        )
        .sort((a, b) => (a.order || 0) - (b.order || 0));
    },
    [customSections]
  );

  const value = {
    siteConfig,
    blogs,
    treatments,
    treatmentsMap,
    servicesNavList,
    offers,
    customSections,
    showcaseItems,
    testimonials,
    isLoadedFromServer,
    refreshSiteData,
    getOffersForPlacement,
    getCustomSectionsFor
  };

  return <SiteDataContext.Provider value={value}>{children}</SiteDataContext.Provider>;
}

export function useSiteData() {
  const ctx = useContext(SiteDataContext);
  if (!ctx) {
    throw new Error('useSiteData must be used inside SiteDataProvider');
  }
  return ctx;
}

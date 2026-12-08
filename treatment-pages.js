// Keep public URLs stable even when a treatment's display name changes in the CMS.
export const dentalOrigin = 'https://www.draditisdental.com';

export const treatmentPages = {
  'dental-implant': {
    path: '/dental-implants',
    name: 'Dental Implants',
    description: 'Discuss dental implant options for replacing missing teeth with Dr. Aditi Mishra in Gomti Nagar, Lucknow.',
  },
  'root-canal': {
    path: '/root-canal-treatment',
    name: 'Root Canal Treatment',
    description: 'Book a dental examination with Dr. Aditi Mishra to discuss tooth pain, an existing diagnosis, or root canal treatment in Gomti Nagar, Lucknow.',
  },
  dentures: {
    path: '/dentures-and-full-mouth-rehabilitation',
    name: 'Dentures and Full-Mouth Rehabilitation',
    description: 'Discuss dentures and options for restoring your bite and replacing multiple missing teeth with Dr. Aditi Mishra in Gomti Nagar, Lucknow.',
  },
  'maxillofacial-surgery': {
    path: '/maxillofacial-prosthetics',
    name: 'Maxillofacial Prosthetics',
    description: 'Ask about facial and oral prosthetics, fit, and follow-up care at Dr. Aditi’s Dental & Maxillofacial Clinic in Gomti Nagar, Lucknow.',
  },
};

const treatmentIdsByPath = new Map(Object.entries(treatmentPages).map(([id, page]) => [page.path, id]));

export const treatmentIdAtPath = pathname => treatmentIdsByPath.get(pathname);
export const treatmentHref = id => Object.hasOwn(treatmentPages, id)
  ? treatmentPages[id].path
  : `/#/treatment/${encodeURIComponent(id)}`;
export const treatmentTitle = page => `${page.name} in Gomti Nagar, Lucknow | Dr. Aditi Mishra`;

import { defaultTreatments } from './src/data/defaultSiteConfig.js';
import { dentalOrigin, treatmentPages, treatmentTitle } from './treatment-pages.js';

const escapeHtml = value => value.replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char]);

const pages = Object.entries(treatmentPages);
const serviceLinks = pages.map(([, page]) => `<li><a href="${page.path}">${escapeHtml(page.name)}</a></li>`).join('\n');

export function dentalSeo() {
  return {
    name: 'dental-seo-pages',
    transformIndexHtml(html) {
      return html.replace('<!-- Public treatment links -->', `<main class="container">
        <h1>Dr. Aditi’s Dental &amp; Maxillofacial Clinic</h1>
        <p>Dental consultations in Vivek Khand 2, Gomti Nagar, Lucknow.</p>
        <ul>${serviceLinks}</ul><a href="tel:+919208430808">Call the clinic</a>
      </main>`);
    },
    generateBundle: {
      order: 'post',
      handler(_, bundle) {
        const index = bundle['index.html']?.source;
        if (typeof index !== 'string') throw new Error('Could not find the built dental homepage.');
        for (const [id, page] of pages) {
          const treatment = defaultTreatments.find(item => item.id === id);
          const details = (treatment?.benefitSection?.conditions || []).slice(0, 4)
            .map(item => `<li><strong>${escapeHtml(item.title)}</strong> ${escapeHtml(item.desc || '')}</li>`).join('\n');
          const canonical = dentalOrigin + page.path;
          const title = treatmentTitle(page);
          const html = index
            .replace(/<title>.*?<\/title>/s, `<title>${escapeHtml(title)}</title>`)
            .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${escapeHtml(page.description)}">`)
            .replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${canonical}">`)
            .replace(/<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${escapeHtml(title)}">`)
            .replace(/<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${escapeHtml(page.description)}">`)
            .replace(/<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${canonical}">`)
            .replace(/<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${escapeHtml(title)}">`)
            .replace(/<meta name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${escapeHtml(page.description)}">`)
            .replace(/<div id="root">[\s\S]*?<\/div>/, `<div id="root"><main class="container">
              <h1>${escapeHtml(page.name)} in Gomti Nagar, Lucknow</h1>
              <p>${escapeHtml(page.description)}</p>
              <p><a href="/#booking">Request an appointment</a> · <a href="tel:+919208430808">Call the clinic</a></p>
              ${details ? `<h2>What patients can discuss at a consultation</h2><ul>${details}</ul>` : ''}
              <p>Dr. Aditi’s Dental &amp; Maxillofacial Clinic, 2/457 Vivek Khand 2, Gomti Nagar, Lucknow.</p>
              <nav aria-label="Other dental treatments"><ul>${serviceLinks}</ul></nav>
            </main></div>`);
          this.emitFile({ type: 'asset', fileName: `treatments/${id}.html`, source: html });
        }
      }
    }
  };
}

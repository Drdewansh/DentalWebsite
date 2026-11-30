// Exact recommended & enforced image dimensions per website placement slot.
// Used by both the Cloudinary upload pipeline (auto-fit / exact resize) and Admin Panel UI.

export const IMAGE_SLOT_SPECS = {
  'clinic-logo': {
    key: 'clinic-logo',
    label: 'Clinic Logo (Header & Footer)',
    width: 240,
    height: 240,
    ratioLabel: '1:1 Square',
    formats: 'PNG / WebP (Transparent recommended)',
    notes: 'Displayed in top header (56px height) & footer. Square 240×240 px keeps it crisp on Retina screens.'
  },
  'hero-box-1': {
    key: 'hero-box-1',
    label: 'Hero Main Featured Image (Box 1)',
    width: 900,
    height: 1000,
    ratioLabel: '9:10 Portrait',
    formats: 'JPG / PNG / WebP',
    notes: 'Large left showcase frame in Hero section. Exact 900×1000 px prevents cropping faces or equipment.'
  },
  'hero-box-side': {
    key: 'hero-box-side',
    label: 'Hero Side Showcase Image (Box 2 & 3)',
    width: 720,
    height: 540,
    ratioLabel: '4:3 Landscape',
    formats: 'JPG / PNG / WebP',
    notes: 'Stacked right-side frames in Hero section. Exact 720×540 px ensures perfect alignment.'
  },
  'about-doctor': {
    key: 'about-doctor',
    label: 'Dr. Aditi Portrait (Home & About Page)',
    width: 800,
    height: 960,
    ratioLabel: '5:6 Portrait',
    formats: 'JPG / PNG / WebP',
    notes: 'Doctor portrait card in About sections. Exact 800×960 px frames portrait cleanly.'
  },
  'treatment-card': {
    key: 'treatment-card',
    label: 'Treatment / Service Card Image',
    width: 800,
    height: 600,
    ratioLabel: '4:3 Landscape',
    formats: 'JPG / PNG / WebP',
    notes: 'Card thumbnail on Home Services & All Services page. Fixed 800×600 px keeps grid rows uniform.'
  },
  'treatment-hero': {
    key: 'treatment-hero',
    label: 'Treatment Detail Hero Image',
    width: 1200,
    height: 700,
    ratioLabel: '12:7 Wide',
    formats: 'JPG / PNG / WebP',
    notes: 'Main banner image inside individual Treatment Detail pages.'
  },
  'treatment-quote': {
    key: 'treatment-quote',
    label: 'Treatment Patient / Quote Image',
    width: 800,
    height: 800,
    ratioLabel: '1:1 Square',
    formats: 'JPG / PNG / WebP',
    notes: 'Patient smile / quote image inside Treatment Detail pages.'
  },
  'treatment-why': {
    key: 'treatment-why',
    label: 'Treatment Why Choose Study Image',
    width: 900,
    height: 750,
    ratioLabel: '6:5 Landscape',
    formats: 'JPG / PNG / WebP',
    notes: 'Clinical study / model photo in the Why Choose section of a treatment page.'
  },
  'blog-cover': {
    key: 'blog-cover',
    label: 'Blog & Clinical Case Cover Image',
    width: 1200,
    height: 675,
    ratioLabel: '16:9 Wide',
    formats: 'JPG / PNG / WebP',
    notes: 'Shown on Blog cards and top of article modal. Exact 1200×675 px avoids awkward cropping.'
  },
  'author-avatar': {
    key: 'author-avatar',
    label: 'Author / Doctor Avatar',
    width: 300,
    height: 300,
    ratioLabel: '1:1 Square',
    formats: 'JPG / PNG / WebP',
    notes: 'Circular author avatar on blog articles and testimonials.'
  },
  'offer-banner': {
    key: 'offer-banner',
    label: 'Festival / Promotional Banner Image',
    width: 1200,
    height: 450,
    ratioLabel: '8:3 Wide Banner',
    formats: 'JPG / PNG / WebP',
    notes: 'Wide promotional banner for Home / Services / Blog / Treatment pages.'
  },
  'offer-popup': {
    key: 'offer-popup',
    label: 'Festival Offer Popup / Card Image',
    width: 900,
    height: 600,
    ratioLabel: '3:2 Landscape',
    formats: 'JPG / PNG / WebP',
    notes: 'Displayed inside popup modal or side-by-side festival card.'
  },
  'gallery-photo': {
    key: 'gallery-photo',
    label: 'Clinic Gallery & Marquee Photo',
    width: 1080,
    height: 1350,
    ratioLabel: '4:5 Portrait',
    formats: 'JPG / PNG / WebP',
    notes: 'Used in Why Aditi Dental marquee & Gallery page grid.'
  },
  'reel-thumbnail': {
    key: 'reel-thumbnail',
    label: 'Instagram / Video Reel Cover',
    width: 1080,
    height: 1920,
    ratioLabel: '9:16 Vertical',
    formats: 'JPG / PNG / WebP',
    notes: 'Vertical 9:16 cover thumbnail for Reels in marquee and Gallery.'
  },
  'custom-section': {
    key: 'custom-section',
    label: 'Custom Section Block Image',
    width: 1200,
    height: 800,
    ratioLabel: '3:2 Landscape',
    formats: 'JPG / PNG / WebP',
    notes: 'Image inside custom sections created with the Custom Section Builder.'
  },
  'general': {
    key: 'general',
    label: 'General Media Asset',
    width: 1200,
    height: 900,
    ratioLabel: '4:3 Flexible',
    formats: 'JPG / PNG / WebP',
    notes: 'General-purpose clinic image.'
  }
};

export function getImageSpec(slotKey) {
  return IMAGE_SLOT_SPECS[slotKey] || IMAGE_SLOT_SPECS.general;
}

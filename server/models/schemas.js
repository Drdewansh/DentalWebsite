import mongoose from 'mongoose';

const { Schema } = mongoose;

const AdminUserSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    role: { type: String, default: 'doctor-admin' }
  },
  { timestamps: true }
);

const SiteConfigSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, default: 'main' },
    header: { type: Schema.Types.Mixed, default: {} },
    footer: { type: Schema.Types.Mixed, default: {} },
    welcomeModal: { type: Schema.Types.Mixed, default: {} },
    heroSlides: { type: [Schema.Types.Mixed], default: [] },
    homeAbout: { type: Schema.Types.Mixed, default: {} },
    aboutPage: { type: Schema.Types.Mixed, default: {} },
    contactSettings: { type: Schema.Types.Mixed, default: {} },
    floatingWhatsApp: { type: Schema.Types.Mixed, default: {} },
    bookingSettings: { type: Schema.Types.Mixed, default: {} },
    pageHeaders: { type: Schema.Types.Mixed, default: {} },
    seo: { type: Schema.Types.Mixed, default: {} },
    sectionVisibility: { type: Schema.Types.Mixed, default: {} }
  },
  { timestamps: true }
);

const BlogPostSchema = new Schema(
  {
    id: { type: String, required: true, unique: true, trim: true },
    title: { type: String, required: true },
    subtitle: { type: String, default: '' },
    category: { type: String, default: 'Dental Care' },
    tag: { type: String, default: 'Expert Guide' },
    type: { type: String, enum: ['case', 'guide'], default: 'guide' },
    date: { type: String, default: '' },
    readTime: { type: String, default: '4 min read' },
    image: { type: String, default: '' },
    imagePublicId: { type: String, default: '' },
    author: {
      name: { type: String, default: 'Dr. Aditi Mishra' },
      role: { type: String, default: 'BDS, MDS (Prosthodontics, KGMU Lucknow)' },
      avatar: { type: String, default: '/assets/dr-aditi.png' }
    },
    excerpt: { type: String, default: '' },
    caseHighlights: { type: [Schema.Types.Mixed], default: [] },
    content: { type: Schema.Types.Mixed, default: {} },
    status: { type: String, enum: ['published', 'draft'], default: 'published' },
    order: { type: Number, default: 0 }
  },
  { timestamps: true }
);

const TreatmentSchema = new Schema(
  {
    id: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true },
    shortName: { type: String, default: '' },
    category: {
      type: String,
      enum: ['implants', 'cosmetic', 'ortho', 'general'],
      default: 'general'
    },
    cardImage: { type: String, default: '' },
    cardShortDesc: { type: String, default: '' },
    cardFullDesc: { type: String, default: '' },
    isActive: { type: Boolean, default: true },
    isFeaturedOnHome: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
    hero: { type: Schema.Types.Mixed, default: {} },
    quote: { type: Schema.Types.Mixed, default: {} },
    benefitSection: { type: Schema.Types.Mixed, default: {} },
    whyChoose: { type: Schema.Types.Mixed, default: {} }
  },
  { timestamps: true }
);

const OfferSchema = new Schema(
  {
    title: { type: String, required: true },
    badge: { type: String, default: 'Festival Special' },
    subtitle: { type: String, default: '' },
    description: { type: String, default: '' },
    discountText: { type: String, default: '' },
    promoCode: { type: String, default: '' },
    image: { type: String, default: '' },
    imagePublicId: { type: String, default: '' },
    ctaText: { type: String, default: 'Book This Offer' },
    ctaAction: { type: String, enum: ['booking', 'whatsapp', 'url'], default: 'booking' },
    ctaUrl: { type: String, default: '' },
    themeVariant: {
      type: String,
      enum: ['gold-luxury', 'espresso-dark', 'teal-clinical', 'festive-warm'],
      default: 'gold-luxury'
    },
    placements: { type: [String], default: ['home-banner'] },
    startDate: { type: String, default: '' },
    endDate: { type: String, default: '' },
    isActive: { type: Boolean, default: true },
    priority: { type: Number, default: 1 }
  },
  { timestamps: true }
);

const CustomSectionSchema = new Schema(
  {
    title: { type: String, required: true },
    badge: { type: String, default: '' },
    subtitle: { type: String, default: '' },
    body: { type: String, default: '' },
    bullets: { type: [String], default: [] },
    image: { type: String, default: '' },
    imagePublicId: { type: String, default: '' },
    imagePosition: {
      type: String,
      enum: ['right', 'left', 'top', 'none'],
      default: 'right'
    },
    ctaText: { type: String, default: '' },
    ctaAction: { type: String, enum: ['booking', 'whatsapp', 'url'], default: 'booking' },
    ctaUrl: { type: String, default: '' },
    styleVariant: {
      type: String,
      enum: ['gold-luxury', 'espresso-dark', 'teal-clinical', 'clean-card'],
      default: 'clean-card'
    },
    targetPage: {
      type: String,
      enum: ['home', 'about', 'services', 'gallery', 'testimonials', 'blog', 'contact', 'all'],
      default: 'home'
    },
    positionSlot: {
      type: String,
      enum: [
        'top',
        'after-hero',
        'after-services',
        'after-why-aditi',
        'after-about',
        'after-testimonials',
        'before-footer'
      ],
      default: 'after-hero'
    },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

const ShowcaseItemSchema = new Schema(
  {
    id: { type: String, required: true },
    type: { type: String, enum: ['photo', 'video'], default: 'photo' },
    badge: { type: String, default: '' },
    title: { type: String, required: true },
    desc: { type: String, default: '' },
    src: { type: String, required: true },
    imagePublicId: { type: String, default: '' },
    embedUrl: { type: String, default: '' },
    instagramUrl: { type: String, default: '' },
    videoUrl: { type: String, default: '' },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

const TestimonialSchema = new Schema(
  {
    author: { type: String, required: true },
    text: { type: String, required: true },
    time: { type: String, default: 'Recently' },
    badge: { type: String, default: 'Dental Care' },
    category: { type: String, default: 'general' },
    rating: { type: Number, default: 5, min: 1, max: 5 },
    avatarColor: { type: String, default: '#2D1A12' },
    avatarImage: { type: String, default: '' },
    isFeaturedOnHome: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

const AppointmentSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, default: '', trim: true },
    service: { type: String, default: 'general' },
    serviceLabel: { type: String, default: '' },
    preferredDate: { type: String, default: '' },
    timeSlot: { type: String, default: '10:00-14:00' },
    notes: { type: String, default: '' },
    sourcePage: { type: String, default: 'website' },
    status: {
      type: String,
      enum: ['new', 'confirmed', 'completed', 'cancelled'],
      default: 'new'
    },
    adminNotes: { type: String, default: '' }
  },
  { timestamps: true }
);

const MediaAssetSchema = new Schema(
  {
    title: { type: String, default: '' },
    slotKey: { type: String, default: 'general' },
    url: { type: String, required: true },
    publicId: { type: String, default: '' },
    provider: { type: String, enum: ['cloudinary', 'local', 'external'], default: 'cloudinary' },
    width: { type: Number, default: 0 },
    height: { type: Number, default: 0 },
    format: { type: String, default: '' },
    bytes: { type: Number, default: 0 },
    recommendedSizeLabel: { type: String, default: '' }
  },
  { timestamps: true }
);

export const AdminUser = mongoose.models.AdminUser || mongoose.model('AdminUser', AdminUserSchema);
export const SiteConfig = mongoose.models.SiteConfig || mongoose.model('SiteConfig', SiteConfigSchema);
export const BlogPost = mongoose.models.BlogPost || mongoose.model('BlogPost', BlogPostSchema);
export const Treatment = mongoose.models.Treatment || mongoose.model('Treatment', TreatmentSchema);
export const Offer = mongoose.models.Offer || mongoose.model('Offer', OfferSchema);
export const CustomSection = mongoose.models.CustomSection || mongoose.model('CustomSection', CustomSectionSchema);
export const ShowcaseItem = mongoose.models.ShowcaseItem || mongoose.model('ShowcaseItem', ShowcaseItemSchema);
export const Testimonial = mongoose.models.Testimonial || mongoose.model('Testimonial', TestimonialSchema);
export const Appointment = mongoose.models.Appointment || mongoose.model('Appointment', AppointmentSchema);
export const MediaAsset = mongoose.models.MediaAsset || mongoose.model('MediaAsset', MediaAssetSchema);

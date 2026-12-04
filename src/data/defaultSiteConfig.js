import { treatmentsData, servicesNavList } from './treatmentsData.js';

export const defaultSiteConfig = {
  key: 'main',
  header: {
    logo: '/assets/clinic-logo.png',
    clinicTitle: "Dr. Aditi's",
    clinicSubtitle: 'Dental & Maxillofacial Clinic',
    phoneDisplay: '092084 30808',
    phoneHref: 'tel:09208430808',
    emergencyLabel: 'Emergency Consultation',
    bookBtnText: 'Book Now',
    navLinks: [
      { name: 'Home', href: '#home', page: 'home', visible: true },
      { name: 'About Dr. Aditi', href: '#/about', page: 'about', visible: true },
      { name: 'Services', href: '#/services', page: 'services', visible: true },
      { name: 'Gallery', href: '#/gallery', page: 'gallery', visible: true },
      { name: 'Testimonials', href: '#/testimonials', page: 'testimonials', visible: true },
      { name: 'Blog', href: '#/blog', page: 'blog', visible: true },
      { name: 'Contact', href: '#/contact', page: 'contact', visible: true }
    ]
  },
  footer: {
    logo: '/assets/clinic-logo.png',
    clinicTitle: "Dr. Aditi's",
    clinicSubtitle: 'Dental & Maxillofacial Clinic',
    brandDescription:
      'Led by KGMU alumna Dr. Aditi Mishra, providing premium prosthodontics, aesthetic restorations, implants, and advanced maxillofacial rehabilitation.',
    instagramUrl: 'https://instagram.com/dr_aditis_dental_clinic/',
    mapsUrl: 'https://maps.app.goo.gl/1ye8ETHSimo9SPKZn',
    address: '2/457, Vivek Khand 2, Gomti Nagar, Lucknow',
    phoneDisplay: '+91 92084 30808',
    phoneHref: 'tel:09208430808',
    email: 'draditisdental@gmail.com',
    copyrightSuffix: "Dr. Aditi's Dental & Maxillofacial Clinic. All rights reserved.",
    devCredit: 'Premium Dental Care & Maxillofacial Rehabilitation.'
  },
  welcomeModal: {
    enabled: false,
    greetingLine1: 'Hello',
    greetingLine2: 'Welcome to',
    clinicTitle: 'Aditi Dental Clinic',
    videoUrl: '/assets/reels/Video-28285.mp4',
    posterUrl: '/assets/clinic_interior.png',
    ctaText: 'Enter Clinic Website'
  },
  heroSlides: [
    {
      id: 'slide-1',
      titleMain: 'A better life starts with a',
      titleHighlight: 'beautiful smile',
      description:
        'Experience precision-driven aesthetic dentistry and gentle restorative treatments in Lucknow. Led by Dr. Aditi Mishra, Prosthodontist, we ensure honest, conservative care for every generation.',
      subtext: '📍 2/457, Vivek Khand 2, Gomti Nagar, Lucknow',
      ctaPrimaryText: 'Book Consultation',
      ctaSecondaryText: 'Explore Treatments',
      images: {
        box1: {
          src: '/assets/dental_chair.png',
          alt: 'Modern Ergonomic Dental Chair Suite',
          tag: 'Modern Dental Chair'
        },
        box2: {
          src: '/assets/client_photo_2.webp',
          alt: 'Sterile Operatory Setup',
          tag: 'Sterile Operatory'
        },
        box3: {
          src: '/assets/client_photo_1.webp',
          alt: "Dr. Aditi's Treatment Suite",
          tag: 'Treatment Suite'
        }
      }
    },
    {
      id: 'slide-2',
      titleMain: 'Precision implants &',
      titleHighlight: 'maxillofacial excellence',
      description:
        'Specializing in advanced dental implants, precision dentures, and comprehensive maxillofacial smile rehabilitation. We pair cutting-edge diagnostics with hospital-grade sterilization for painless, enduring comfort.',
      subtext: '📍 2/457, Vivek Khand 2, Gomti Nagar, Lucknow',
      ctaPrimaryText: 'Book Consultation',
      ctaSecondaryText: 'Explore Treatments',
      images: {
        box1: {
          src: '/assets/dental-working-2.PNG',
          alt: 'Dr. Aditi Performing Clinical Treatment',
          tag: 'Dental Working'
        },
        box2: {
          src: '/assets/dental-working-3.jpeg',
          alt: 'Advanced Dental Working & Equipment',
          tag: 'Clinical Equipment'
        },
        box3: {
          src: '/assets/IMG_9692.JPG.jpeg',
          alt: 'Dr. Aditi In-Clinic Consultation',
          tag: 'Clinical Consultation'
        }
      }
    }
  ],
  homeAbout: {
    tag: 'About the Specialist',
    name: 'Meet Dr. Aditi Mishra',
    subtitle: 'BDS, MDS (Prosthodontics & Crown-Bridge, KGMU Lucknow)',
    image: '/assets/about-section.jpeg',
    badgeTitle: 'KGMU',
    badgeSubtitle: 'Alumna & Specialist',
    paragraphs: [
      "Dr. Aditi Mishra is a highly trained and experienced Prosthodontist and Maxillofacial Implantologist with a distinguished academic and clinical background. Her education at KGMU, one of India's premier medical universities, equipped her with advanced clinical skills in precision-driven, aesthetic and restorative dentistry.",
      'Dr. Aditi has spent years delivering high-end dental solutions, from digital smile design and permanent implant restorations to specialized facial prosthetics that restore both form and self-esteem for patients recovering from surgery or trauma.'
    ],
    highlights: [
      {
        title: 'Distinguished KGMU Alumna',
        desc: "BDS & MDS (Prosthodontics) from the prestigious King George's Medical University, Lucknow."
      },
      {
        title: 'Advanced Implantologist',
        desc: 'Specialized in dental implants, full-mouth reconstruction, and complex crown & bridge restorations.'
      },
      {
        title: 'Maxillofacial Rehabilitationist',
        desc: 'Pioneering custom silicone ocular (eye), auricular (ear), and nasal (nose) prosthetics.'
      },
      {
        title: 'Conservative Treatment Philosophy',
        desc: 'Dedicated to explaining all methods and strictly avoiding unnecessary treatments.'
      }
    ],
    buttonText: 'Read Full Doctor Profile & Clinic Standards'
  },
  aboutPage: {
    tag: 'Chief Prosthodontist & Implantologist',
    doctorName: 'Dr. Aditi Mishra',
    credentials: 'BDS, MDS (Prosthodontics & Crown-Bridge, KGMU Lucknow)',
    heroImage: '/assets/about-section.jpeg',
    badgeTitle: 'KGMU',
    badgeSubtitle: 'Alumna & Specialist',
    bioParagraphs: [
      "Dr. Aditi Mishra is an accomplished Prosthodontist, Implantologist, and Maxillofacial Rehabilitation Specialist based in Gomti Nagar, Lucknow. Graduating with honours from King George's Medical University (KGMU), she brings hospital-grade precision and academic rigour to every clinical procedure.",
      'Her practice is anchored in ethical, conservative treatment—believing that patients deserve honest explanations, natural tooth preservation, and long-lasting restorations tailored to their facial aesthetics and bite harmony.'
    ],
    milestones: [
      {
        year: 'KGMU Alumni',
        title: 'BDS & MDS (Prosthodontics)',
        desc: 'Earned post-graduate degree in Prosthodontics and Crown-Bridge from King George’s Medical University, Lucknow.'
      },
      {
        year: 'Specialization',
        title: 'Advanced Implantology & Reconstruction',
        desc: 'Extensive clinical focus on immediate load dental implants, full-mouth rehabilitation, and digital smile makeovers.'
      },
      {
        year: 'Maxillofacial Pioneer',
        title: 'Facial & Silicone Prosthetics',
        desc: 'Specialized expertise in custom medical-grade silicone ocular, auricular, and palatal obturators for trauma and cancer recovery.'
      },
      {
        year: 'Clinical Ethics',
        title: 'Conservative & Transparent Care',
        desc: 'Committed to explaining every procedure in detail, saving natural tooth structure, and avoiding unnecessary procedures.'
      }
    ],
    clinicHighlights: [
      {
        title: 'Class-B Autoclave Sterilization',
        desc: 'Hospital-grade 100% sterile protocols ensuring zero cross-contamination and maximum safety.'
      },
      {
        title: 'Digital High-Precision Radiography',
        desc: 'Chairside ultra-low radiation diagnostic digital X-rays with immediate imaging.'
      },
      {
        title: 'Ultra-Modern Operatory',
        desc: 'Ergonomic patient dental chairs and relaxing ambient environment in Gomti Nagar.'
      },
      {
        title: 'Compassionate Patient-First Care',
        desc: 'Painless local anesthesia techniques designed specifically for anxious or sensitive patients.'
      }
    ]
  },
  contactSettings: {
    tag: 'Find Us',
    homeTitle: 'Get In Touch',
    homeDesc:
      'Have questions about a treatment or need help finding us? Reach out directly via phone, email, or visit our clinic.',
    pageTitle: "Visit Dr. Aditi's Dental Clinic",
    pageDesc:
      'Conveniently located in Gomti Nagar, Lucknow. Book an appointment online below or get in touch directly via phone or WhatsApp.',
    address: '2/457, Vivek Khand 2, Gomti Nagar, Lucknow, Uttar Pradesh 226010',
    mapsLink: 'https://maps.app.goo.gl/1ye8ETHSimo9SPKZn',
    mapsEmbedUrl:
      'https://maps.google.com/maps?q=Dr%20Aditi%27s%20Dental%20%26%20Maxillofacial%20Clinic%2C%202%2F457%2C%20Vivek%20Khand%202%2C%20Gomti%20Nagar%2C%20Lucknow%2C%20Uttar%20Pradesh%20226010&t=&z=16&ie=UTF8&iwloc=&output=embed',
    phoneDisplay: '+91 92084 30808 / 092084 30808',
    phoneHref: 'tel:09208430808',
    whatsappUrl:
      'https://wa.me/919208430808?text=Hello%20Dr.%20Aditi%20Clinic,%20I%20would%20like%20to%20inquire%20about%20an%20appointment',
    email: 'draditisdental@gmail.com',
    hours: [
      { days: 'Monday – Saturday', time: '10:00 AM – 02:00 PM, 04:00 PM – 07:00 PM' },
      { days: 'Sunday', time: 'Closed (By Appointment)' }
    ]
  },
  floatingWhatsApp: {
    enabled: true,
    whatsappNumber: '919208430808',
    prefilledMessage: 'Hello Dr. Aditi, I would like to book a dental appointment.',
    bubbleText: 'Book Appointment'
  },
  bookingSettings: {
    tag: 'Easy Scheduling',
    title: 'Book Your Appointment',
    desc: 'Fill in your details below to request a preferred consultation slot. Our clinic coordinator will call you to finalize and confirm your slot.'
  },
  pageHeaders: {
    whyAditiTitle: 'Why Aditi Dental Clinic?',
    servicesTag: 'Specialized Treatments',
    servicesTitle: 'Our Dental Services',
    servicesDesc: 'Precision-driven dental, aesthetic & maxillofacial care tailored for lasting oral health.',
    testimonialsTag: 'Patient Stories',
    testimonialsTitle: 'Loved by Our Patients',
    testimonialsRatingText: '5.0 Google Rating',
    testimonialsCountText: '87+ patient reviews',
    galleryTag: 'Visual Showcase',
    galleryTitle: 'Smile Transformations & Clinic Tour',
    galleryDesc:
      'Explore our state-of-the-art facility in Gomti Nagar, high-standard sterilization protocols, and real clinical procedure reels guided by Dr. Aditi Mishra.',
    blogBadge: 'CLINICAL INSIGHTS & CASE STUDIES',
    blogTitle: "Dr. Aditi's Dental Blog & Clinical Cases",
    blogDesc:
      'Authentic clinical cases, advanced smile rehabilitations, and expert dental care advice from Dr. Aditi Mishra (KGMU Lucknow).'
  },
  seo: {
    siteTitle: "Dr. Aditi's Dental & Maxillofacial Clinic | Best Prosthodontist in Gomti Nagar, Lucknow",
    metaDescription:
      "Dr. Aditi's Dental & Maxillofacial Clinic in Gomti Nagar, Lucknow led by KGMU alumna Dr. Aditi Mishra. Dental implants, crowns, braces, aligners, root canal & facial prosthetics."
  },
  sectionVisibility: {
    showWelcomeVideo: false,
    showHero: true,
    showServices: true,
    showWhyAditi: true,
    showAbout: true,
    showTestimonials: true,
    showBooking: true,
    showContact: true,
    showFloatingWhatsApp: true
  }
};

const cardMetaByTreatmentId = {
  'root-canal': {
    category: 'general',
    cardImage: '/assets/treatments/root-canal.jpg',
    cardShortDesc:
      'The bacteria need to be removed when treating the infection in the root canal. This is done by eithe...',
    cardFullDesc:
      'The bacteria need to be removed when treating the infection in the root canal. This is done by gentle rotary endodontics and single-visit therapy.'
  },
  'dental-implant': {
    category: 'implants',
    cardImage: '/assets/treatments/dental-implant.jpg',
    cardShortDesc:
      'Dental implants are a durable and natural-looking solution for missing teeth. We use high-quality ma...',
    cardFullDesc:
      'Dental implants are a durable and natural-looking solution for missing teeth. We use high-quality biocompatible titanium and zirconia fixtures.'
  },
  'cosmetic-dentistry': {
    category: 'cosmetic',
    cardImage: '/assets/treatments/cosmetic-dentistry.jpg',
    cardShortDesc:
      'Enhance your smile with our cosmetic dentistry services. From teeth whitening to veneers, we offer t...',
    cardFullDesc:
      'Enhance your smile with our cosmetic dentistry services. From teeth whitening to veneers, we offer tailor-made aesthetic treatments.'
  },
  'laser-dentistry': {
    category: 'general',
    cardImage: '/assets/treatments/laser-dentistry.jpg',
    cardShortDesc:
      'Dental lasers offer a minimally invasive solution for many dental procedures, resulting in reduced d...',
    cardFullDesc:
      'Dental lasers offer a minimally invasive solution for many dental procedures, resulting in reduced discomfort and accelerated healing.'
  },
  'teeth-braces': {
    category: 'ortho',
    cardImage: '/assets/treatments/teeth-braces.jpg',
    cardShortDesc:
      'Orthodontic solutions for crooked or crowded teeth and developmental bite corrections with metal and aesthetic ceramic options.',
    cardFullDesc:
      'Orthodontic solutions for crooked or crowded teeth and developmental bite corrections with metal and aesthetic ceramic options.'
  },
  aligners: {
    category: 'ortho',
    cardImage: '/assets/treatments/aligners.jpg',
    cardShortDesc:
      'Virtually invisible, custom-fit transparent aligners that straighten teeth discreetly and comfortably with no dietary limits.',
    cardFullDesc:
      'Virtually invisible, custom-fit transparent aligners that straighten teeth discreetly and comfortably with no dietary limits.'
  },
  'kids-dentistry': {
    category: 'general',
    cardImage: '/assets/treatments/kids-dentistry.jpg',
    cardShortDesc:
      'Compassionate, gentle pediatric dental checkups designed to keep young children cavity-free and smiling with confidence.',
    cardFullDesc:
      'Compassionate, gentle pediatric dental checkups designed to keep young children cavity-free and smiling with confidence.'
  },
  'mouth-ulcers': {
    category: 'general',
    cardImage: '/assets/treatments/mouth-ulcers.jpg',
    cardShortDesc:
      'Specialized diagnosis and soothing therapeutic care for painful mouth sores, recurrent ulcers, and oral mucosal lesions.',
    cardFullDesc:
      'Specialized diagnosis and soothing therapeutic care for painful mouth sores, recurrent ulcers, and oral mucosal lesions.'
  },
  'dental-crowns': {
    category: 'cosmetic',
    cardImage: '/assets/treatments/dental-crowns.jpg',
    cardShortDesc:
      'Custom-crafted zirconia and porcelain crowns that shield weakened teeth and restore complete natural biting strength.',
    cardFullDesc:
      'Custom-crafted zirconia and porcelain crowns that shield weakened teeth and restore complete natural biting strength.'
  },
  'dental-fillings': {
    category: 'general',
    cardImage: '/assets/treatments/dental-fillings.jpg',
    cardShortDesc:
      'Seamless tooth-colored composite restorations that repair tooth decay and blend invisibly with your natural tooth shade.',
    cardFullDesc:
      'Seamless tooth-colored composite restorations that repair tooth decay and blend invisibly with your natural tooth shade.'
  },
  'wisdom-teeth': {
    category: 'implants',
    cardImage: '/assets/treatments/wisdom-teeth.jpg',
    cardShortDesc:
      'Minimally invasive wisdom tooth removal for impacted or painful molars, ensuring rapid recovery and lasting jaw relief.',
    cardFullDesc:
      'Minimally invasive wisdom tooth removal for impacted or painful molars, ensuring rapid recovery and lasting jaw relief.'
  },
  dentures: {
    category: 'implants',
    cardImage: '/assets/treatments/dentures.jpg',
    cardShortDesc:
      'Precision complete and partial dentures designed for a snug fit, comfortable chewing function, and natural aesthetics.',
    cardFullDesc:
      'Precision complete and partial dentures designed for a snug fit, comfortable chewing function, and natural aesthetics.'
  },
  'advanced-gum': {
    category: 'general',
    cardImage: '/assets/treatments/advanced-gum.jpg',
    cardShortDesc:
      'Ultrasonic root scaling and laser periodontal decontamination to stop gum bleeding, eliminate infections, and protect teeth.',
    cardFullDesc:
      'Ultrasonic root scaling and laser periodontal decontamination to stop gum bleeding, eliminate infections, and protect teeth.'
  },
  'snoring-sleep-apnea': {
    category: 'general',
    cardImage: '/assets/treatments/snoring-sleep-apnea.jpg',
    cardShortDesc:
      'Custom oral appliance therapy (MAD) preventing airway collapse to stop chronic snoring and restore restful, healthy sleep.',
    cardFullDesc:
      'Custom oral appliance therapy (mandibular advancement device) to prevent airway collapse, eliminate chronic snoring, and restore restful sleep.'
  },
  'dental-xray': {
    category: 'general',
    cardImage: '/assets/treatments/dental-xray.jpg',
    cardShortDesc:
      'Ultra-low radiation digital radiography and panoramic scans providing instant high-resolution diagnostic imaging for accurate care.',
    cardFullDesc:
      'Ultra-low radiation digital radiography and panoramic scans providing instant high-resolution diagnostic imaging for accurate care.'
  },
  'teeth-whitening': {
    category: 'cosmetic',
    cardImage: '/assets/treatments/cosmetic-dentistry.jpg',
    cardShortDesc:
      'Professional in-office whitening erasing stubborn stains and lightening enamel up to 8 shades in a 45-minute gentle session.',
    cardFullDesc:
      'Professional in-office teeth whitening and enamel brightening, erasing stubborn food, tea, and tobacco stains in just 45 minutes.'
  },
  'maxillofacial-surgery': {
    category: 'implants',
    cardImage: '/assets/clinic_interior.png',
    cardShortDesc:
      'Advanced surgical & prosthetic rehabilitation for facial trauma, custom silicone ocular/auricular prosthetics, and TMJ therapies.',
    cardFullDesc:
      'Advanced maxillofacial rehabilitation led by KGMU specialist Dr. Aditi Mishra, including custom silicone prosthetics and TMJ joint therapy.'
  }
};

export const defaultTreatments = servicesNavList.map((navItem, index) => {
  const detail = treatmentsData[navItem.id] || {};
  const meta = cardMetaByTreatmentId[navItem.id] || {};
  return {
    id: navItem.id,
    name: detail.name || navItem.name,
    shortName: detail.shortName || navItem.shortName,
    category: meta.category || 'general',
    cardImage: meta.cardImage || detail.hero?.image || '/assets/clinic_interior.png',
    cardShortDesc: meta.cardShortDesc || detail.hero?.subtitle || '',
    cardFullDesc: meta.cardFullDesc || detail.hero?.subtitle || '',
    isActive: true,
    isFeaturedOnHome: true,
    order: index + 1,
    hero: detail.hero || {
      title: navItem.name,
      subtitle: '',
      ctaText: 'Book Consultation',
      image: meta.cardImage || '/assets/clinic_interior.png'
    },
    quote: detail.quote || {
      patientImage: '/assets/client_photo_1.webp',
      headline: '',
      p1: '',
      p2: ''
    },
    benefitSection: detail.benefitSection || {
      title: 'Who Can Benefit',
      subtitle: 'People who have:',
      conditions: []
    },
    whyChoose: detail.whyChoose || {
      title: `Why Choose Dr. Aditi's Clinic for ${navItem.name}?`,
      subtitle: '',
      image: '/assets/client_photo_2.webp',
      features: []
    }
  };
});

export const defaultTestimonials = [
  {
    id: 'rev-1',
    text: 'Best Prosthodontist in Lucknow. Dr. Aditi is very competent and hard working dentist. She did my full mouth treatment and I can chew perfectly now without any pain. Highly recommend her clinic to anyone seeking quality care.',
    author: 'Rajesh K.',
    time: '2 months ago',
    badge: 'Full Mouth Reconstruction',
    category: 'reconstruction',
    rating: 5,
    avatarColor: '#2D1A12',
    isFeaturedOnHome: true,
    order: 1,
    isActive: true
  },
  {
    id: 'rev-2',
    text: 'She is a highly knowledgeable doctor, doesn’t advise unnecessary treatments and will always explain her methods. Her easy to implement advices have made significant difference to my oral health.',
    author: 'Shreya Singh',
    time: '1 month ago',
    badge: 'Conservative Advice',
    category: 'general',
    rating: 5,
    avatarColor: '#926B43',
    isFeaturedOnHome: true,
    order: 2,
    isActive: true
  },
  {
    id: 'rev-3',
    text: 'Best Prosthodontist and Implantologist in Gomti Nagar. She explained the entire dental implant process so well and did a completely painless surgery. Recovery was seamless with zero swelling.',
    author: 'Amit Verma',
    time: '3 months ago',
    badge: 'Dental Implants',
    category: 'implants',
    rating: 5,
    avatarColor: '#49827B',
    isFeaturedOnHome: true,
    order: 3,
    isActive: true
  },
  {
    id: 'rev-4',
    text: 'Dr. Aditi is exceptional with aesthetic veneers. She took time to shade-match and preserve my natural enamel. My smile confidence is completely transformed! The clinic ambiance is also very calming.',
    author: 'Dr. Priya Srivastava',
    time: '3 weeks ago',
    badge: 'Smile Restoration',
    category: 'cosmetic',
    rating: 5,
    avatarColor: '#583525',
    isFeaturedOnHome: true,
    order: 4,
    isActive: true
  },
  {
    id: 'rev-5',
    text: 'Suffered with severe jaw clicking and TMJ pain for over a year. Dr. Aditi diagnosed the bite issue immediately with custom splint therapy. Completely pain-free now without surgery.',
    author: 'Neeraj Gupta',
    time: '4 months ago',
    badge: 'TMJ & Joint Care',
    category: 'tmj',
    rating: 5,
    avatarColor: '#2D1A12',
    isFeaturedOnHome: true,
    order: 5,
    isActive: true
  },
  {
    id: 'rev-6',
    text: 'Got 3 zirconia crowns done. Perfect fit on the very first trial and zero bite adjustment needed. Truly gentle, meticulous, and caring dental specialist. Cleanest clinic in Lucknow.',
    author: 'Sunita Mehrotra',
    time: '1 month ago',
    badge: 'Crowns & Bridges',
    category: 'reconstruction',
    rating: 5,
    avatarColor: '#926B43',
    isFeaturedOnHome: true,
    order: 6,
    isActive: true
  },
  {
    id: 'rev-7',
    text: "Painless root canal treatment! I was terrified of dental needles, but Dr. Aditi was so patient and gentle that I didn't feel a single pinch. Exceptional hand skills and bedside manner.",
    author: 'Vikas Agarwal',
    time: '2 weeks ago',
    badge: 'Root Canal Therapy',
    category: 'general',
    rating: 5,
    avatarColor: '#49827B',
    isFeaturedOnHome: false,
    order: 7,
    isActive: true
  },
  {
    id: 'rev-8',
    text: 'Got clear aligners for my daughter. Dr. Aditi showed 3D digital simulation of teeth shifting before starting. Teeth are already straight and looking gorgeous in just 6 months!',
    author: 'Meenakshi Tandon',
    time: '5 months ago',
    badge: 'Clear Aligners',
    category: 'ortho',
    rating: 5,
    avatarColor: '#583525',
    isFeaturedOnHome: false,
    order: 8,
    isActive: true
  }
];

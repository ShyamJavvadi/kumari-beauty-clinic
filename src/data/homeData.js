import heroPortrait from '../assets/hero-portrait.webp';
import serviceFacial from '../assets/service-facial.webp';
import serviceSkincare from '../assets/service-skincare.webp';
import serviceHaircare from '../assets/service-haircare.webp';
import serviceBridal from '../assets/service-bridal.webp';
import serviceParty from '../assets/service-party.webp';
import serviceBeauty from '../assets/service-beauty.webp';
import clinicInterior from '../assets/clinic-interior.webp';
import bridalDaytime from '../assets/hero-portrait.webp';

export const HERO_MEDIA = {
  portrait: heroPortrait,
  portraitAlt: "Radiant woman with luminous natural skin at Kumari's Beauty Clinic",
  portraitWidth: 600,
  portraitHeight: 896,
  backdrop: clinicInterior,
  backdropAlt: "Warm sunlit interior of Kumari's Beauty Clinic",
  backdropWidth: 1024,
  backdropHeight: 768,
};

export const WELCOME_MEDIA = {
  interior: clinicInterior,
  interiorAlt: "Kumari's Beauty Clinic serene reception lounge and styling suite",
  interiorWidth: 1024,
  interiorHeight: 768,
  detail: serviceBeauty,
  detailAlt: 'Calm private beauty treatment room with natural botanical oils',
  detailWidth: 960,
  detailHeight: 720,
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'bridal', label: 'Bridal' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'contact', label: 'Contact' },
];

export const SERVICES = [
  {
    id: 'facial-treatments',
    category: 'Facial Treatments',
    title: 'Facial Treatments',
    bookingLabel: 'Facial Treatments',
    description:
      'Restorative, hydrating facials tailored to nourish, brighten, and soothe your complexion in unhurried comfort.',
    duration: '60 mins',
    image: serviceFacial,
    width: 389,
    height: 284,
    alt: "Serene hydrating facial treatment at Kumari's Beauty Clinic",
  },
  {
    id: 'skin-care',
    category: 'Skin Care',
    title: 'Skin Care',
    bookingLabel: 'Skin Care',
    description:
      'Personalised skin consultations, barrier-calming rituals, and gentle routines designed around your unique skin needs.',
    duration: '45 mins',
    image: serviceSkincare,
    width: 960,
    height: 720,
    alt: 'Personalised skincare consultation and radiant glow ritual',
  },
  {
    id: 'hair-care',
    category: 'Hair Care',
    title: 'Hair Care',
    bookingLabel: 'Hair Care',
    description:
      'Precision styling, scalp nourishment, botanical gloss treatments, and silk blowouts crafted for healthy, luminous hair.',
    duration: '60–75 mins',
    image: serviceHaircare,
    width: 960,
    height: 720,
    alt: 'Glossy wavy hair care styling at the clinic',
  },
  {
    id: 'bridal-makeup',
    category: 'Bridal Makeup',
    title: 'Bridal Makeup',
    bookingLabel: 'Bridal Makeup',
    description:
      'Poised, long-wearing bridal artistry paired with pre-bridal preparation and graceful drape setting for your special day.',
    duration: '180 mins',
    image: serviceBridal,
    width: 768,
    height: 1024,
    alt: 'South Asian bride in royal burgundy lehenga with refined bridal makeup',
  },
  {
    id: 'party-makeup',
    category: 'Party Makeup',
    title: 'Party Makeup',
    bookingLabel: 'Party Makeup',
    description:
      'Weightless soft-glam and occasion makeup tailored to your outfit, lighting, and personal elegance.',
    duration: '75 mins',
    image: serviceParty,
    width: 960,
    height: 720,
    alt: 'Soft-glam occasion and party makeup portrait',
  },
  {
    id: 'beauty-treatments',
    category: 'Beauty Treatments',
    title: 'Beauty Treatments',
    bookingLabel: 'Beauty Treatments',
    description:
      'Complete grooming, threading, gentle waxing, brow shaping, and serene aromatherapy care inside private treatment suites.',
    duration: '30–90 mins',
    image: serviceBeauty,
    width: 960,
    height: 720,
    alt: 'Private beauty and aromatherapy treatment suite',
  },
];

export const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.bookingLabel),
  'Pre-Bridal Consultation',
];

export const WHY_CHOOSE_US = [
  {
    id: 'professional',
    icon: 'Award',
    title: 'Professional Beauty Care',
    description:
      'Trained beauty specialists performing every service with clinical-grade hygiene, sanitised tools, and gentle precision.',
  },
  {
    id: 'personalized',
    icon: 'UserCheck',
    title: 'Personalized Treatments',
    description:
      'Thoughtful one-on-one consultations adapting every facial, hair ritual, and makeup finish to your skin tone and comfort.',
  },
  {
    id: 'products',
    icon: 'Sparkles',
    title: 'Quality Products',
    description:
      'Carefully selected, skin-respecting formulations chosen for soft luminosity and healthy results without harshness.',
  },
  {
    id: 'environment',
    icon: 'Flower2',
    title: 'Comfortable Environment',
    description:
      'A calm, spotless, women-centred sanctuary designed for quiet privacy, relaxation, and effortless ease.',
  },
  {
    id: 'satisfaction',
    icon: 'HeartHandshake',
    title: 'Customer Satisfaction',
    description:
      'Unhurried appointments, honest guidance, and warm attention from arrival to finish so every guest leaves confident.',
  },
];

export const BRIDAL_FEATURE = {
  mainImage: serviceBridal,
  mainWidth: 768,
  mainHeight: 1024,
  mainAlt: "Classic royal burgundy bridal artistry at Kumari's Beauty Clinic",
  highlights: [
    'Customised pre-bridal skin prep & glow roadmap',
    'Long-wearing HD & soft-radiance makeup tailored to your outfit',
    'Traditional hair styling, floral setting & saree/dupatta draping',
    'Private, unhurried getting-ready suite experience',
  ],
  looks: [
    {
      title: 'Classic Royal Bridal',
      caption: 'Velvet complexion finish, sculpted eyes, and timeless floral hair setting.',
      image: serviceBridal,
      width: 768,
      height: 1024,
      alt: 'Classic royal burgundy Indian bridal look',
    },
    {
      title: 'Luminous Reception Look',
      caption: 'Champagne shimmer and romantic waves crafted for evening celebrations.',
      image: serviceParty,
      width: 960,
      height: 720,
      alt: 'Luminous evening reception makeup with champagne shimmer',
    },
    {
      title: 'Daytime Ceremony Glow',
      caption: 'Breathable, sunlit beauty suited for mehendi, haldi, and daytime rituals.',
      image: bridalDaytime,
      width: 600,
      height: 896,
      alt: 'Fresh dewy daytime bridal glow look',
    },
  ],
};

export const GALLERY_CATEGORIES = ['All', 'Bridal', 'Makeup', 'Skin', 'Hair', 'Salon'];

export const GALLERY_ITEMS = [
  {
    id: 'g-bridal-royal',
    title: 'Royal Burgundy Bridal Portrait',
    category: 'Bridal',
    image: serviceBridal,
    width: 768,
    height: 1024,
    alt: 'Royal burgundy bridal makeup and jewelry portrait',
  },
  {
    id: 'g-makeup-soft',
    title: 'Luminous Occasion Makeup',
    category: 'Makeup',
    image: serviceParty,
    width: 960,
    height: 720,
    alt: 'Soft-glam evening occasion makeup',
  },
  {
    id: 'g-salon-lounge',
    title: 'Reception & Styling Lounge',
    category: 'Salon',
    image: clinicInterior,
    width: 1024,
    height: 768,
    alt: "Warm ivory reception lounge inside Kumari's Beauty Clinic",
  },
  {
    id: 'g-skin-facial',
    title: 'Hydra-Glow Facial Ritual',
    category: 'Skin',
    image: serviceFacial,
    width: 389,
    height: 284,
    alt: 'Hydrating facial ritual in a serene treatment suite',
  },
  {
    id: 'g-hair-waves',
    title: 'Silk Waves & Botanical Gloss',
    category: 'Hair',
    image: serviceHaircare,
    width: 960,
    height: 720,
    alt: 'Healthy glossy wavy hair styling',
  },
  {
    id: 'g-bridal-daytime',
    title: 'Daytime Ceremony Radiance',
    category: 'Bridal',
    image: bridalDaytime,
    width: 600,
    height: 896,
    alt: 'Sunlit natural daytime ceremony beauty portrait',
  },
  {
    id: 'g-salon-suite',
    title: 'Private Treatment Sanctuary',
    category: 'Salon',
    image: serviceBeauty,
    width: 960,
    height: 720,
    alt: 'Calm private aromatherapy treatment suite',
  },
  {
    id: 'g-skin-consult',
    title: 'Personalised Skin Care',
    category: 'Skin',
    image: serviceSkincare,
    width: 960,
    height: 720,
    alt: 'Personalised skin care consultation and glow treatment',
  },
];

// Clearly labelled sample placeholder testimonials — never invent real client reviews.
export const TESTIMONIALS = [
  {
    id: 't-1',
    name: 'Sample Guest A',
    service: 'Skin Care & Facial',
    rating: 5,
    quote:
      'Placeholder review: A calm, immaculate clinic where every step of my facial was explained with genuine warmth and unhurried care.',
  },
  {
    id: 't-2',
    name: 'Sample Guest B',
    service: 'Bridal Makeup',
    rating: 5,
    quote:
      'Placeholder review: My bridal look felt effortless, breathable, and stayed luminous from the morning ceremony through the reception.',
  },
  {
    id: 't-3',
    name: 'Sample Guest C',
    service: 'Hair Care & Styling',
    rating: 5,
    quote:
      'Placeholder review: Thoughtful styling advice, gentle botanical products, and a deeply relaxing atmosphere from the moment I arrived.',
  },
];

export const CONTACT_INFO = {
  address: 'Suite 12, Heritage Lane (Address Placeholder)',
  city: 'Your City, PIN 000000',
  phone: '+91 00000 00000 (Placeholder)',
  email: 'hello@kumarisbeautyclinic.example',
  hours: 'Tue – Sun: 10:00 AM – 7:30 PM (Placeholder)',
  closedNote: 'Monday: By Prior Bridal Appointment',
  whatsappNote: 'WhatsApp Concierge Placeholder',
};

export const SOCIAL_LINKS = [
  { label: 'Instagram', href: '#contact' },
  { label: 'Facebook', href: '#contact' },
  { label: 'WhatsApp', href: '#contact' },
];

import { photos } from './gallery';

export const site = {
  name: 'Smart Work Office Solution',
  tagline: 'Work Smart... Grow Smart...',
  url: 'https://www.example.com', // TODO: apna real domain
  phone: '+91 82659 41262', // TODO: e.g. '+919876543210'
  email: '', // TODO: e.g. 'hello@yourdomain.com'
  address: {
    recipient: 'SABIR RAZA KHAN',
    street: 'J-38/S-4, Block-J, Near SBI ATM',
    city: 'Dilshad Colony',
    postOffice: 'Jhilmil',
    district: 'East Delhi',
    state: 'Delhi',
    pin: '110095',
    country: 'IN',
  },
  gstin: '09AFZFS3729N1ZS',
};

// Categories. Photo lib/gallery.js se aati hain (cat = slug). Cover = us category ki pehli photo.
const cats = [
  { slug: 'glass-partitions', name: 'Glass partitions',
    short: 'Clear, frosted and framed glass partitions for office cabins and meeting rooms.',
    intro: 'Glass partitions divide an office without making it feel closed in. Choose clear, frosted or tinted glass with slim aluminium or black frames.',
    features: ['Clear, frosted or tinted glass', 'Aluminium and black-frame options', 'Glass doors with handles and locks', 'Cabin, meeting-room and reception layouts', 'Measured and fitted on site'],
    bestFor: ['Office cabins', 'Meeting rooms', 'Clinics', 'Showrooms'] },
  { slug: 'wooden-partitions', name: 'Wooden partitions',
    short: 'Slatted and shelved wooden dividers that separate rooms and add warmth.',
    intro: 'Wooden partitions split a space while letting light through. Slat and shelf designs double as display space for plants and decor.',
    features: ['Vertical slat and shelf designs', 'Space for plants and decor', 'Optional LED lighting', 'Wood and laminate finishes', 'Made to your ceiling height'],
    bestFor: ['Living rooms', 'Entrances', 'Reception areas', 'Cafés'] },
  { slug: 'wardrobes', name: 'Wardrobes',
    short: 'Full-height wardrobes with glossy, glass or slatted shutters and dressing units.',
    intro: 'Wardrobes planned wall to wall, with the shutters, shelves and dressing space that suit your room.',
    features: ['Glossy and matt shutters', 'Glass doors and display niches', 'Built-in dressing units', 'Shelves, drawers and hanging space', 'Made to fit your wall'],
    bestFor: ['Bedrooms', 'Apartments', 'Villas', 'Guest rooms'] },
  { slug: 'modular-kitchens', name: 'Modular kitchens',
    short: 'L-shaped, island and breakfast-counter kitchens in modern finishes.',
    intro: 'Modular kitchens planned around how you cook, with storage where you need it and finishes that are easy to keep clean.',
    features: ['L-shape, U-shape and island layouts', 'Glossy and matt finishes', 'Breakfast counters and bar seating', 'Under-cabinet lighting', 'Planned around your appliances'],
    bestFor: ['New homes', 'Renovations', 'Apartments', 'Villas'] },
  { slug: 'tv-units', name: 'TV units',
    short: 'Wall-mounted TV panels with storage, backlighting and marble or slat finishes.',
    intro: 'TV units that tidy away cables and clutter, with panels, consoles and lighting that make the wall a feature.',
    features: ['Marble-look and slatted panels', 'Floating consoles with storage', 'LED backlighting', 'Hidden cable routing', 'Sized to your TV and wall'],
    bestFor: ['Living rooms', 'Bedrooms', 'Lounges', 'Offices'] },
  { slug: 'patient-beds', name: 'Patient Beds',
    short: 'Adjustable patient beds with practical controls and supportive frames.',
    intro: 'Patient beds planned for comfort, easy positioning and reliable use in homes and care facilities.',
    features: ['Adjustable head and leg positions', 'Side rails and safety supports', 'Wheel and brake options', 'Comfortable mattress support', 'Made for home or facility use'],
    bestFor: ['Home care', 'Clinics', 'Hospitals', 'Care facilities'] },
  { slug: 'sofa-recliners', name: 'Sofa & Recliner',
    short: 'Comfortable sofas and recliners in modern, supportive designs.',
    intro: 'Sofa and recliner seating designed for everyday comfort, with plush cushioning and practical reclining options.',
    features: ['Manual and powered reclining options', 'Plush cushioning and supportive frames', 'Single, double and family seating', 'Modern upholstery finishes', 'Made to fit your room'],
    bestFor: ['Living rooms', 'Lounges', 'Home theatres', 'Waiting areas'] },
  { slug: 'main-gates', name: 'Main gates',
    short: 'Steel, wood-finish and laser-cut gates for homes and compounds.',
    intro: 'Gates that make a strong first impression, from steel and laser-cut designs to wood-finish slats with black frames.',
    features: ['Steel and wood-finish designs', 'Laser-cut and slatted patterns', 'Sliding and swing options', 'Strong frames with fine finishing', 'Designed to your entrance'],
    bestFor: ['Homes', 'Villas', 'Compounds', 'Shops'] },
];

export const products = cats.map((c) => {
  const list = photos.filter((p) => p.cat === c.slug);
  return { ...c, image: list[0].src, w: list[0].w, h: list[0].h, count: list.length };
});

export const faqs = [
  { q: 'Where is Smart Work Office Solution located?', a: 'We are based at SABIR RAZA KHAN, J-38/S-4, Block-J, Near SBI ATM, Dilshad Colony, Jhilmil, East Delhi 110095.' },
  { q: 'What do you make and supply?', a: 'Glass and wooden partitions, wardrobes, modular kitchens, TV units, patient beds, sofas, recliners and main gates for offices, shops and homes.' },
  { q: 'Can you handle a complete office or home interior?', a: 'Yes. We plan the layout, suggest designs for your space and budget, and deliver and fit everything for new offices, shops, clinics and homes.' },
  { q: 'Do you make to custom sizes?', a: 'Yes. Share your room size and requirement, or a photo of a design you like, and we will quote it made to fit.' },
  { q: 'How do I get a quote?', a: 'Use the enquiry form on the contact page. Tell us what you need and the size of your space, and we will reply with options and prices.' },
];

export const waLink = (text = 'Hello, I would like a quote.') =>
  site.phone ? `https://wa.me/${site.phone.replace(/\D/g, '')}?text=${encodeURIComponent(text)}` : null;

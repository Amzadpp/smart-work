export const site = {
  name: 'Smart Work Office Solution',
  tagline: 'Work Smart... Grow Smart...',
  url: 'https://www.example.com', // TODO: apna real domain
  phone: '', // TODO: e.g. '+919876543210'
  email: '', // TODO: e.g. 'hello@yourdomain.com'
  address: { street: 'Mohalla Qazi Sarai 1st', city: 'Nagina', district: 'Bijnor', state: 'Uttar Pradesh', pin: '246762', country: 'IN' },
  gstin: '09AFZFS3729N1ZS',
};

// image: apni real photo ke liye path badal do, e.g. '/images/office-chair-1.jpg'
export const products = [
  { slug: 'office-chairs', name: 'Office chairs', image: '/images/chair.svg',
    short: 'Ergonomic, mesh-back and executive chairs for long working days.',
    intro: 'A good chair is the difference between a tiring day and a productive one. Our office chairs support your back, neck and arms through hours of work.',
    features: ['Adjustable height and tilt', 'Breathable mesh or cushioned seats', 'Lumbar and headrest support', 'Smooth-rolling castors', 'Executive, manager and staff models'],
    bestFor: ['Corporate offices', 'Call centres', 'Coaching centres', 'Home offices'] },
  { slug: 'executive-tables', name: 'Executive tables', image: '/images/desk.svg',
    short: 'Cabin tables and managers’ desks with drawers and cable management.',
    intro: 'Executive tables give a cabin presence and day-to-day practicality, with strong wood finishes, lockable drawers and space for your screens.',
    features: ['Laminate and veneer finishes', 'Lockable drawer pedestals', 'Cable management cut-outs', 'Optional side return and credenza', 'Made to your size'],
    bestFor: ['Manager cabins', 'Clinics', 'Showrooms', 'Home study'] },
  { slug: 'workstations', name: 'Workstations', image: '/images/workstation.svg',
    short: 'Modular desks and partitions for teams of two to two hundred.',
    intro: 'Modular workstations make the most of your floor area. Add desks as your team grows, with partitions that keep people focused.',
    features: ['Linear and cluster layouts', 'Fabric or laminate partitions', 'Power and data provision', 'Easy to extend or move', 'Layout planning included'],
    bestFor: ['IT and service teams', 'Accounts offices', 'Coworking spaces', 'Training rooms'] },
  { slug: 'storage-cabinets', name: 'Storage & filing', image: '/images/storage.svg',
    short: 'Steel and wooden almirahs, file cabinets and open shelving.',
    intro: 'Keep records, stock and supplies organised with sturdy steel almirahs and wooden shelving built for daily use.',
    features: ['Powder-coated steel cabinets', 'Lock and key doors', 'Adjustable shelves', 'Open bookshelves', 'Fits wall-to-wall'],
    bestFor: ['Record rooms', 'Schools', 'Shops', 'Warehouses'] },
  { slug: 'reception-sofas', name: 'Reception & lounge', image: '/images/sofa.svg',
    short: 'Sofas, waiting chairs and counters that welcome your visitors.',
    intro: 'First impressions start at the reception. Comfortable sofas and tidy counters make your visitors feel looked after.',
    features: ['Two, three and L-shaped sofas', 'Hard-wearing upholstery', 'Matching coffee tables', 'Reception counters', 'Waiting-area chairs'],
    bestFor: ['Offices', 'Clinics', 'Hotels', 'Showrooms'] },
  { slug: 'conference-tables', name: 'Conference tables', image: '/images/conference.svg',
    short: 'Meeting tables and seating for boardrooms and training rooms.',
    intro: 'Meeting tables sized to your room, with comfortable seating that keeps long discussions productive.',
    features: ['4 to 20 seater tables', 'Oval, rectangular and modular tops', 'Cable and power boxes', 'Matching visitor chairs', 'Custom sizes'],
    bestFor: ['Boardrooms', 'Training halls', 'Meeting rooms', 'Institutes'] },
];

export const faqs = [
  { q: 'Where is Smart Work Office Solution located?', a: 'We are based at Mohalla Qazi Sarai 1st, Nagina, Bijnor, Uttar Pradesh 246762, and supply furniture across Bijnor and nearby districts.' },
  { q: 'Can you furnish a complete office?', a: 'Yes. We plan the layout, suggest furniture for your space and budget, and deliver and set it up for new offices, shops, clinics and coaching centres.' },
  { q: 'Do you make furniture to custom sizes?', a: 'Yes. Share your room size and requirement and we will quote furniture made to fit.' },
  { q: 'How do I get a quote?', a: 'Use the enquiry form on the contact page. Tell us what you need and the size of your space, and we will reply with options and prices.' },
];

export const waLink = (text = 'Hello, I would like a quote for furniture.') =>
  site.phone ? `https://wa.me/${site.phone.replace(/\D/g, '')}?text=${encodeURIComponent(text)}` : null;

import { Milestone, PeopleGroup, Pillar } from '../models/site.model';

/**
 * Content of the Brand menu: company history, philosophy, India vision and
 * mission, and people.
 *
 * The history and philosophy follow what Schäfer Produkte GmbH publishes about
 * itself, rewritten for this site. The India vision and mission and the people
 * profiles are a DRAFT for Chef Tree Enterprises to confirm or replace.
 *
 * DATA TODO — add the founding year and the year of each milestone once the
 * manufacturer confirms them; `marker` is shown above each title.
 */

export const HISTORY_INTRO = {
  title: 'Made in Wuppertal for more than 50 years',
  lead:
    'SPÜLBOY® is made by Schäfer Produkte GmbH, a plastics specialist in Wuppertal, Germany. For more than five decades the company has designed, tooled and produced its own products in one place — and the manual glass washer is the one bars around the world know it for.',
};

export const HISTORY_FACTS = [
  { value: '50+', label: 'years of SPÜLBOY® from Wuppertal' },
  { value: '100%', label: 'made in Germany' },
  { value: 'DIN 6653-3', label: 'certified manual glass washers' },
  { value: 'ISO 9001', label: 'certified quality management' },
];

export const MILESTONES: Milestone[] = [
  {
    marker: 'The beginning',
    title: 'A plastics workshop in Wuppertal',
    text:
      'Schäfer Produkte starts as a specialist in plastic parts — from the idea and the steel mould to the finished series. That know-how, all under one roof, is still the basis of every SPÜLBOY®.',
  },
  {
    marker: 'The original',
    title: 'SPÜLBOY® — a clean glass without electricity',
    text:
      'The manual glass washer is born: brushes, a tablet and cold fresh water clean a glass in seconds, with no machine and no power. Bars and breweries take it up across Germany and beyond.',
  },
  {
    marker: 'The Classic',
    title: 'Neptun T2000 and the sealed base',
    text:
      'The Classic Line brings the patented sealed base, which keeps dirt and germs out of the device, and the 2-step head valve that rinses — and cools — the glass before the tap.',
  },
  {
    marker: 'Certified',
    title: 'ISO 9001 and DIN 6653-3',
    text:
      'The whole company is certified to DIN EN ISO 9001:2015, and SPÜLBOY® becomes the manufacturer of manual glass washers certified to DIN 6653-3, the hygiene standard for these devices.',
  },
  {
    marker: 'The NU® generation',
    title: 'NU® — hygienic design, rethought',
    text:
      'The NU® Line arrives with a sealed body without corners or edges, fresh-water circulation and brushes that change in seconds — as NU® PORTABLE or NU® BUILT-IN.',
  },
  {
    marker: 'Today',
    title: 'From Wuppertal to Bengaluru',
    text:
      'SPÜLBOY® travels to trade fairs from Cape Town to Singapore — including Brews & Spirits EXPO in Bengaluru — and is now represented in India by Chef Tree Enterprises.',
  },
];

export const PHILOSOPHY_INTRO = {
  title: 'A better quality of life for everyone',
  lead:
    'Everyone should be able to enjoy a drink from a hygienically clean glass, wherever they are. That idea has driven SPÜLBOY® for over 50 years — and it shapes every device, every tab and every brush.',
};

export const PILLARS: Pillar[] = [
  {
    id: 'vision',
    label: 'Vision',
    title: 'Clean glasses, everywhere',
    text:
      'As the leading maker of manual glass washers, SPÜLBOY® wants to make daily life better for the people who pour drinks and the people who drink them: no electricity, very little water, portable, easy to use.',
  },
  {
    id: 'innovation',
    label: 'Innovation',
    title: 'Experience meets new ideas',
    text:
      'Made in Wuppertal for five decades and still improving. Continuous checks in an ISO-certified plant keep quality consistent, devices long-lived and the design ahead of the market.',
  },
  {
    id: 'cleanliness',
    label: 'Hygiene',
    title: 'Proven, not promised',
    text:
      'Used correctly in a SPÜLBOY®, the original tabs remove up to 99.9% of E. coli and Pseudomonas bacteria and herpes simplex viruses. Independent institutes and laboratories have tested and confirmed it.',
  },
  {
    id: 'sustainability',
    label: 'Sustainability',
    title: 'Think new. Clean green!',
    text:
      'Clean must not cost the earth: SPÜLBOY® runs without electricity, uses water sparingly and its tabs are biodegradable. Grade-A plastics, a modular build and replaceable parts make every device last — and recyclable at the end.',
  },
];

export const QUALITY_PROMISES = [
  {
    title: 'Hygienic design',
    text: 'The closed bases of the Neptun T2000 and the NU® keep dirt and germs out — nothing to unscrew for cleaning.',
  },
  {
    title: 'Automatic fresh water',
    text: 'Every rinse refills the pre-wash with fresh water, so the water quantity and quality stay constant.',
  },
  {
    title: 'Perfectly tapped',
    text: 'The patented 2-step head valve rinses the glass clear and cools and wets it for the next beer.',
  },
];

export const INDIA_VISION = {
  title: 'Hygienic glasses for every Indian bar, brewery and kitchen',
  lead:
    'India’s craft beer, cocktail and hospitality scene is growing fast. SPÜLBOY® India brings the German original to it — a clean glass in seconds, without electricity or hot water, for venues of every size.',
  vision:
    'To make the SPÜLBOY® hygiene standard the everyday standard for glass washing in Indian hospitality — from microbreweries in Bengaluru to hotel bars, restaurants and event caterers across the country.',
  mission: [
    {
      title: 'Local stock',
      text: 'Keep devices, tabs, brush sanitizer, brushes and spare parts in stock in India, so a venue never runs dry.',
    },
    {
      title: 'Advice before you buy',
      text: 'Help each customer pick the right device for their counter, water supply and volume — portable, built-in or in-sink.',
    },
    {
      title: 'Training on site',
      text: 'Show bar teams the four-step routine and daily care, so every glass is hygienically clean from day one.',
    },
    {
      title: 'Support that answers',
      text: 'One office in Bengaluru, one phone and WhatsApp number, and a reply within one working day.',
    },
  ],
  goals: [
    { value: '0 kWh', label: 'electricity per glass' },
    { value: 'up to 80%', label: 'running-cost saving vs. an electric glass washer' },
    { value: '5–8 sec', label: 'per glass, ready to pour' },
    { value: '1 day', label: 'reply time from our Bengaluru office' },
  ],
  sectors: ['Craft breweries & taprooms', 'Bars & pubs', 'Hotels & resorts', 'Restaurants & cafés', 'Event caterers', 'Clubs & lounges'],
};

/**
 * Team profiles, grouped by where people work. DATA TODO — Chef Tree to supply
 * the remaining roles, short bios and portraits (square, at least 600 px, in
 * `public/people/`).
 */
export const PEOPLE_GROUPS: PeopleGroup[] = [
  {
    id: 'germany',
    title: 'The makers in Germany',
    lead: 'Schäfer Produkte GmbH in Wuppertal designs, tools and builds every SPÜLBOY®, and stands behind it with a 2-year manufacturer’s warranty.',
    people: [
      {
        name: 'Jürgen Schäfer',
        role: 'Managing Director, Schäfer Produkte GmbH',
        bio: 'Leads the Wuppertal company behind SPÜLBOY®, with more than five decades of experience in plastics production and an ISO 9001:2015-certified quality system.',
        photo: '/people/juergen-schaefer.webp',
        linkedin: 'https://www.linkedin.com/in/j%C3%BCrgen-sch%C3%A4fer-480309125/',
      },
      {
        name: 'Mia Schäfer',
        // DATA TODO — confirm Mia's job title.
        role: 'Schäfer Produkte GmbH, Wuppertal',
        bio: 'Part of the SPÜLBOY® team at Schäfer Produkte GmbH in Wuppertal, Germany, where every device is designed and built.',
        photo: '/people/mia-schaefer.webp',
        linkedin: 'https://www.linkedin.com/in/mia-sch%C3%A4fer-23582a262/',
      },
    ],
  },
  {
    id: 'india',
    title: 'Your team in India',
    lead: 'Chef Tree Enterprises in Bengaluru is the official SPÜLBOY® partner for India: advice, quotes, delivery and after-sales service.',
    people: [
      {
        name: 'Kailash Kattalay',
        role: 'Country Head',
        bio: 'Your first contact for SPÜLBOY® in India: product advice, quotes, demos and orders.',
        photo: '/people/kailash-kattalay.webp',
        phone: '+91 99668 79792',
        phoneHref: '+919966879792',
        email: 'kailash@spulboy.in',
        linkedin: 'https://www.linkedin.com/in/kailash-kattalay/',
      },
      {
        name: 'Chef Tree Enterprises',
        role: 'Sales & service partner, Bengaluru',
        bio: 'Stock, delivery, installation help, staff training and after-sales support across India.',
        photo: null,
      },
    ],
  },
];

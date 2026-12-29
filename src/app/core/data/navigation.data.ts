import { NavGroup } from '../models/site.model';

/** The four menus of the site, in the order the header and the footer show them. */
export const NAVIGATION: NavGroup[] = [
  {
    id: 'brand',
    label: 'Brand',
    path: '/brand/history',
    children: [
      { label: 'Company history', path: '/brand/history', hint: 'The SPÜLBOY® story and milestones' },
      { label: 'Philosophy', path: '/brand/philosophy', hint: 'Hygiene, quality, saving resources' },
      { label: 'India vision & mission', path: '/brand/india', hint: 'Our goals for the Indian market' },
      { label: 'People', path: '/brand/people', hint: 'The team behind SPÜLBOY® India' },
    ],
  },
  {
    id: 'shop',
    label: 'Shop',
    path: '/shop',
    children: [
      { label: 'NU® Line', path: '/shop/nu-line', hint: 'NU® standard, NU® water+ and NU® pro Iceblue' },
      { label: 'Classic Line', path: '/shop/classic-line', hint: 'Neptun T2000 and Twin-Go T portable' },
      { label: 'NU on Tour®', path: '/shop/nu-on-tour', hint: 'Counter and mobile counter' },
      { label: 'Consumables & spares', path: '/shop/consumables', hint: 'Tabs, sanitizer, brushes, valves, hoses' },
    ],
  },
  {
    id: 'info',
    label: 'Info',
    path: '/info/faq',
    children: [
      { label: 'FAQ', path: '/info/faq', hint: 'Use, installation, care and ordering' },
      { label: 'Product & video', path: '/info/videos', hint: 'How-to videos for every device' },
      { label: 'Certifications', path: '/info/certifications', hint: 'ISO 9001:2015, DIN 6653-3, hygiene tests' },
    ],
  },
  {
    id: 'contact',
    label: 'Contact Us',
    path: '/contact',
    children: [],
  },
];

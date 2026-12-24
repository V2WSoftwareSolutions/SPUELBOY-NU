import { Certificate, FaqGroup, VideoItem } from '../models/site.model';

/**
 * Content of the Info menu: FAQ, product videos and certifications.
 *
 * Answers follow the manufacturer's published FAQ, rewritten for this site and
 * for buying in India. The videos are the manufacturer's own YouTube uploads;
 * the page loads YouTube only when a visitor presses play.
 */

export const FAQ_GROUPS: FaqGroup[] = [
  {
    id: 'use',
    title: 'Using a SPÜLBOY®',
    items: [
      {
        q: 'Why wash glasses with a SPÜLBOY®?',
        a: 'It gives you hygienically clean glasses quickly, cheaply and without electricity. The cold wash means glasses are ready to use straight away, and with the original tabs it is particularly kind to beer foam. The devices are also compact and portable.',
      },
      {
        q: 'How do I wash a glass correctly?',
        a: 'Put one original tab in the brush pot. Move the glass fully over the brushes 3–5 times with quick up-and-down strokes — don’t turn it. Let it drain over the pre-wash pot, then rinse inside and out for 2–3 seconds. Clean the brushes and the device every day.',
      },
      {
        q: 'Is a cold-water wash really hygienic?',
        a: 'Yes — when an original device is used with the original tabs and cleaned daily. Tests for DIN 6653-3 and by independent institutes, including the Fraunhofer Institute, show the result is at least as good as a commercial glass washer: 100% bacteria- and 99.9% virus-free.',
      },
      {
        q: 'Why tabs and not liquid detergent?',
        a: 'The tab sits in the pre-wash and releases cleaner steadily for 6–8 hours. Liquid detergent would be washed away by the circulating water long before that.',
      },
    ],
  },
  {
    id: 'installation',
    title: 'Installation',
    items: [
      {
        q: 'What do I need to run a SPÜLBOY®?',
        a: 'A cold-water tap with at least 2 bar of pressure, the right connection and — depending on the model — a sink. The NU® PORTABLE needs no sink at all: its drain hose goes to any water outlet.',
      },
      {
        q: 'What water pressure is right?',
        a: 'At least 2 bar for a strong rinse and a quick refill of the pre-wash, and no more than 6 bar to avoid wear on the components.',
      },
      {
        q: 'How do I connect it?',
        a: 'Fit the hose to the device with the sealing ring in its groove. Set the easy clix® slide to OFF, push the connector on and slide it to ON — the click tells you it is locked. Fix the other end to the tap with the 3/8" wing nut, checking that seal too. The manual shows each step, and our team can advise on other connection options.',
      },
      {
        q: 'Can the NU® be built into my counter?',
        a: 'Yes. The NU® BUILT-IN hangs into a cut-out of about 379 × 250 mm made with the supplied template and needs at least 293 mm of depth below the worktop. Custom built-in versions are available on request.',
      },
    ],
  },
  {
    id: 'care',
    title: 'Care & maintenance',
    items: [
      {
        q: 'How do I keep the device clean?',
        a: 'Clean the brushes and the device at the start of each working day. Use the brush sanitizer overnight: in the morning beer residue rinses out easily and the bristles last longer.',
      },
      {
        q: 'Can I put it in a dishwasher?',
        a: 'Please don’t. A dishwasher shortens the life of the device, may damage it and can void the warranty. If you must, keep the water at 60 °C or below.',
      },
      {
        q: 'Can I replace the head valve myself?',
        a: 'Yes. The head valve is designed to be changed by the user; ask us for the step-by-step guide and the spare part.',
      },
      {
        q: 'What warranty do I get?',
        a: 'Schäfer Produkte GmbH gives a 2-year manufacturer’s warranty from the date of purchase on defects in material or workmanship. It does not cover unauthorised modifications, misuse or normal wear.',
      },
    ],
  },
  {
    id: 'ordering',
    title: 'Ordering in India',
    items: [
      {
        q: 'How do I get a price?',
        a: 'Press “Request a quote” on any product, tell us the quantity and your city, and we send you a quote by e-mail — usually within one working day. You can also call or WhatsApp us on +91 99668 79792.',
      },
      {
        q: 'Can I buy tabs and spare parts in India?',
        a: 'Yes. SPÜLBOY® India supplies original tabs, brush sanitizer, brushes, valves and hoses. Request a quote for the parts you need, or send us a photo of the part on WhatsApp.',
      },
      {
        q: 'Do you deliver across India?',
        a: 'Tell us your city in the quote request: we confirm delivery to your location and include it in the quote.',
      },
      {
        q: 'Can I become a SPÜLBOY® dealer?',
        a: 'We are happy to talk to distributors and dealers. Write to us with your company details through the contact page and we will get back to you.',
      },
    ],
  },
];

export const VIDEOS: VideoItem[] = [
  {
    id: 'Cbth9lRYjVE',
    title: 'SPÜLBOY NU® — manual',
    text: 'Everything about the NU®: set-up, the four-step wash and daily care.',
    product: 'nu-portable',
    languages: 'Also available in Hindi, German, French, Spanish and more',
  },
  {
    id: 'IefycQYpEv0',
    title: 'SPÜLBOY NU® — how to connect and use',
    text: 'Connecting the NU® to the water supply and washing your first glass.',
    product: 'nu-portable',
  },
  {
    id: 'VAQq4S6-iVM',
    title: 'SPÜLBOY® CLASSIC — manual',
    text: 'The Classic Line devices, from installation in the sink to brush care.',
    product: 'neptun-t2000',
    languages: 'Also available in Hindi, German, French, Spanish and more',
  },
  {
    id: 'wiQpNjH_JpU',
    title: 'SPÜLBOY® — how to connect and use',
    text: 'Connecting a Classic device with easy clix® and rinsing glasses correctly.',
    product: 'neptun-t2000',
  },
  {
    id: 'ssC2V9V1mxo',
    title: 'SPÜLBOY® Twin-Go T — how to connect',
    text: 'Setting up the portable Twin-Go T.',
    product: 'twin-go-t',
  },
  {
    id: 'X-ewDL2FIak',
    title: 'SPÜLBOY® — how to use',
    text: 'The wash routine in a minute: tab, brush, drain, rinse.',
  },
  {
    id: 'Uavkba8KtHE',
    title: 'SPÜLBOY® — made in Germany',
    text: 'A look inside the Wuppertal plant where every SPÜLBOY® is made.',
  },
];

export const CERTIFICATES: Certificate[] = [
  {
    id: 'iso-9001',
    group: 'quality',
    code: 'DIN EN ISO 9001:2015',
    title: 'Certified quality management',
    text: 'Schäfer Produkte GmbH’s whole operation — design, tooling, production and assembly of the glass washers — is certified to ISO 9001:2015.',
  },
  {
    id: 'din-6653-3',
    group: 'quality',
    code: 'DIN 6653-3:2023-08',
    title: 'Manual glass washers',
    text: 'The standard for the hygiene of manual glass washers. Original SPÜLBOY® devices are built and certified to it.',
  },
  {
    id: 'din-6650-5',
    group: 'quality',
    code: 'DIN 6650-5 · DGUV SK 436-001',
    title: 'Test of manual glass washers',
    text: 'Tested to DIN 6650-5:2014-12 under DGUV test principle SK 436-001 for manual glass washers.',
  },
  {
    id: 'fraunhofer',
    group: 'hygiene',
    code: 'Fraunhofer Institute',
    title: '100% bacteria-free cold rinsing',
    text: 'Tests by the Fraunhofer Institute confirm bacteria-free results with cold water in an original SPÜLBOY®.',
  },
  {
    id: 'bacteria',
    group: 'hygiene',
    code: 'E. coli · P. aeruginosa',
    title: 'Bacteria test',
    text: 'Verified removal of Escherichia coli and Pseudomonas aeruginosa with original devices and tabs.',
  },
  {
    id: 'virus',
    group: 'hygiene',
    code: 'HSV type 1',
    title: 'Virus test',
    text: 'Verified 99.9% removal of herpes simplex virus type 1 with original devices and tabs.',
  },
  {
    id: 'bav',
    group: 'hygiene',
    code: 'BAV audit',
    title: 'Audit report',
    text: 'Independent audit of the cleaning performance of SPÜLBOY® glass washers.',
  },
  {
    id: 'lipstick',
    group: 'hygiene',
    code: 'Lipstick test',
    title: 'Lipstick removal',
    text: 'Certified removal of lipstick residue by the polyamide brushes and the original tabs.',
  },
  {
    id: 'spray-shadow',
    group: 'hygiene',
    code: 'Spray shadow test',
    title: 'Complete rinse coverage',
    text: 'Certified that the rinse reaches the whole glass, inside and out, without spray shadows.',
  },
];

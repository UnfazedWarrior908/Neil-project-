export type PageId = 'home' | 'services' | 'contact';

export interface ServiceItem {
  id: string;
  name: string;
  description: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  text: string;
}

export const SITE_INFO = {
  businessName: 'Neil Keigher - Plumbing & Heating Ltd',
  brandFirst: 'Neil Keigher -',
  brandSecond: 'Plumbing & Heating Ltd',
  trustBadge: 'Domestic Gas, Heating & Plumbing',
  description:
    'Specialists in all aspects of domestic gas & renewables including Installation, service & repair. Heating & Plumbing. Boiler breakdown covering Manchester, Oldham, Saddleworth & Tameside',
  // Note: 07-prefixed UK number is the primary call/WhatsApp line (+447809503525);
  // add a separate WhatsApp number only in this constant if Neil provides a second line later.
  phoneDisplay: '07809 503525',
  phoneHref: 'tel:+447809503525',
  whatsappDigits: '447809503525',
  address: '5 Market St, Mossley, Ashton-under-Lyne OL5 0ES, United Kingdom',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Neil+Keigher+-+Plumbing+%26+Heating+Ltd%2C+5+Market+St%2C+Mossley%2C+Ashton-under-Lyne+OL5+0ES%2C+United+Kingdom',
  serviceAreaSummary: 'Manchester, Oldham, Saddleworth, Tameside & Mossley',
  // Asset optimization: export photography as compressed WebP/AVIF (~100-250KB)
  // and keep brand marks as crisp SVG/PNG with explicit dimensions to avoid CLS.
  logoImage: './assets/neil-keigher-logo.svg',
  heroImage: './assets/aistudio/FFFBF05B-1AB6-42D9-9567-6E2E9BCC1BA7_1558eb50.png',
  heroImageAlt:
    'Smiling plumbing and heating technician in navy work gear holding a pipe wrench and tablet',
} as const;

export const CORE_SERVICES: string[] = [
  'Domestic gas and LPG services',
  'Landlord gas safety inspection',
  'Boiler breakdown',
  'Central heating',
  'Plumbing',
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'emergency-plumbing',
    name: 'Emergency plumbing',
    description:
      'Burst pipes, overflowing toilets and no water. We answer day and night and shut off the damage first.',
  },
  {
    id: 'leak-detection-and-repair',
    name: 'Leak detection and repair',
    description:
      'Hidden leaks traced with moisture and acoustic equipment, then repaired with the least possible opening of walls and floors.',
  },
  {
    id: 'drain-cleaning',
    name: 'Drain cleaning',
    description:
      'Blocked sinks, showers and main lines cleared with augers and jetting, with a camera check when the cause is unclear.',
  },
  {
    id: 'water-heaters',
    name: 'Water heaters',
    description:
      'Boiler breakdown, central heating, and repair, replacement and installation of tank, tankless and electric units, sized to your household.',
  },
  {
    id: 'bathrooms-and-kitchens',
    name: 'Bathrooms and kitchens',
    description:
      'Supply and fit of basins, toilets, showers, baths, sinks, gas cookers and dishwasher connections.',
  },
  {
    id: 'pipe-repair-and-re-piping',
    name: 'Pipe repair and re-piping',
    description:
      'Copper, PEX and PVC work from a single joint to a whole-house replacement, including domestic gas and LPG pipework.',
  },
  {
    id: 'taps-and-fixtures',
    name: 'Taps and fixtures',
    description:
      'Worn taps, valves and cisterns replaced, plus pressure and flow problems diagnosed.',
  },
  {
    id: 'commercial-maintenance',
    name: 'Commercial maintenance',
    description:
      'Landlord gas safety inspections, scheduled servicing and call-outs for shops, offices and rental properties.',
  },
];

export const FACTS = [
  '24/7 emergency line',
  'Fixed written quotes',
  '12-month workmanship warranty',
];

export const WORKFLOW_STEPS = [
  {
    title: 'You call or message',
    description:
      'Tell us what is wrong. We book the earliest slot, or send someone now if it is an emergency.',
  },
  {
    title: 'We quote on site',
    description:
      'We inspect the problem and give a fixed quote in writing. Work starts only when you agree.',
  },
  {
    title: 'We fix it and clean up',
    description:
      'The job is finished, tested and tidied. The work carries a 12-month warranty.',
  },
];

export const WHY_TRUST = [
  {
    title: 'Domestic gas, LPG & renewables',
    description:
      'Specialists in all aspects of domestic gas and LPG services, landlord gas safety inspections, central heating, and boiler breakdown.',
  },
  {
    title: 'On time, or we call ahead',
    description:
      'You get a clear arrival window and a direct call if we are running late.',
  },
  {
    title: 'Fixed, written quotes',
    description:
      'The quote you approve is the total you pay. No hourly surprises.',
  },
  {
    title: 'Clean, local workmanship',
    description:
      'Serving Manchester, Oldham, Saddleworth, Tameside & Mossley with floor protection and a tidy site when we leave.',
  },
];

export const OPENING_HOURS = [
  { day: 'Monday to Friday', hours: '7:00 am – 6:00 pm', emergency: false },
  { day: 'Saturday', hours: '8:00 am – 4:00 pm', emergency: false },
  { day: 'Sunday', hours: 'Emergencies only', emergency: false },
  { day: 'Emergency line', hours: '24 hours', emergency: true },
];

export const SERVICE_AREAS = [
  'Manchester',
  'Oldham',
  'Saddleworth',
  'Tameside',
  'Mossley',
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'nana-bear',
    name: 'nana bear',
    text: 'On delivery of my new cooker I rang Neil and as promised he arrived and installed my new cooker, he actually arrived earlier than arranged. Fantastic service quick efficient very pleasant and professional. Would highly recommend to anyone. Excellent price also.',
  },
  {
    id: 'leif-johnson',
    name: 'Leif Johnson',
    text: 'Neil was with me in under 2 hours of calling him and had the issue fixed within 3! Very polite and professional. Clearly cares about his work and made sure the job was done to a high standard. I would 100% recommend him to anyone. Thanks Neil!',
  },
  {
    id: 'david',
    name: 'David',
    text: `In my experience, apart from doing a great, professional job and being very amiable, Neil's a bit of a rarity :
1. He actually replies to messages.
2. Turns up when he says he will.
3. If he's too busy to do the job immediately he's honest and tells you he is, but will book you in when free, which he does.
4. He fitted our new gas fire in the time he said it would take and the charge was very reasonable.
So, everything to like and nothing to dislike.
Can highly recommend and first port of call for any other work needed. 😊`,
  },
  {
    id: 'julie-schofield',
    name: 'Julie Schofield',
    text: "Absolutely the best service bar none. Nothing is too much trouble. A genuine honest knowledgable guy you can trust and his prices won't be beaten. 100% Top man.",
  },
  {
    id: 'kay-jackson',
    name: 'Kay Jackson',
    text: 'I found and contacted Neil less than a week ago and he arranged a fitting for my new Hive heating box. He came on time and fitted the machine in less than 40 minutes , he was lovely nice to talk to and did a great job! He will now be my permanent plumber :) thanks again Neil really happy.',
  },
  {
    id: 'simon-wilde',
    name: 'Simon Wilde',
    text: "We have been using Neil's services for ten years now - he's moved and serviced boilers, replaced radiators, installed gas cookers - he and his lads are invariably prompt, efficient, talented, friendly, honest and always fairly priced. 100% recommend.",
  },
  {
    id: 'lorraine-wood',
    name: 'Lorraine Wood',
    text: "I had a major issue today Neil and his lovely son came out the same day it was a tough fix and he sorted professionally can't praise him enough , he went above and beyond brilliant service",
  },
  {
    id: 'phil-wareham',
    name: 'Phil Wareham',
    text: `Neil did a wonderful job of fixing our very idiosyncratic plumbing.
I'm sure we'll be using him again.
Would definitely recommend.👍`,
  },
];

export function buildWhatsAppUrl(params?: {
  service?: string;
  name?: string;
  phone?: string;
  email?: string;
  area?: string;
  message?: string;
}): string {
  const lines: string[] = [
    `Hi ${SITE_INFO.businessName}, I would like to request a quote.`,
  ];

  const details: string[] = [];
  if (params?.name) {
    details.push(`Name: ${params.name}`);
  }
  if (params?.phone) {
    details.push(`Phone: ${params.phone}`);
  }
  if (params?.email) {
    details.push(`Email: ${params.email}`);
  }
  if (params?.area) {
    details.push(`Area / Postcode: ${params.area}`);
  }
  if (params?.service) {
    details.push(`Service Needed: ${params.service}`);
  }
  if (params?.message) {
    details.push(`Issue Details: ${params.message}`);
  }

  if (details.length > 0) {
    lines.push('', ...details);
  }

  return `https://wa.me/${SITE_INFO.whatsappDigits}?text=${encodeURIComponent(lines.join('\n'))}`;
}

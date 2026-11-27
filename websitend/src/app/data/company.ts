import { Stat } from '../core/models';

/**
 * Company facts. Everything here is taken from the existing nidarshan.in website
 * (content previously in the Angular templates). Edit here — the whole site updates.
 */
export const COMPANY = {
  name: 'Nidarshan Technoproject Private Limited',
  shortName: 'Nidarshan',
  abbr: 'NTPL',
  tagline: 'Smarter Construction. Safer Futures.',
  cin: 'U45200OR2022PTC039744',
  /** Derived from the CIN (incorporation year segment). */
  incorporated: 2022,
  website: 'https://www.nidarshan.in',
  phones: [
    { label: 'Mobile', display: '+91 91789 99416', href: 'tel:+919178999416' },
    { label: 'Office', display: '0674-3556074', href: 'tel:+916743556074' },
  ],
  /** Primary address (used where only one fits, e.g. the top bar and structured data). */
  email: 'director@nidarshan.in',
  /** All published addresses, primary first. */
  emails: ['director@nidarshan.in', 'director.ntpl@gmail.com'],
  /**
   * WhatsApp uses the published mobile number. Confirm the number is WhatsApp-enabled
   * before go-live, or set to '' to hide every WhatsApp button.
   */
  whatsapp: '919178999416',
  addresses: [
    {
      label: 'Registered Office',
      lines: ['Flat 01, First Floor, Plot No-665, K-7', 'Kalinganagar, Bhubaneswar - 751003', 'Odisha, India'],
      /**
       * Text Google Maps searches to drop the pin (checked: resolves to a single pin on the plot).
       * For a pixel-exact pin, replace with the office's coordinates in 'lat,lng' form.
       */
      mapQuery: 'Plot 665, K7, Kalinga Nagar, Bhubaneswar',
    },
    {
      label: 'Corporate Office',
      lines: ['C-406, Palm Heights Apartment', 'Near SUM Hospital, Sampur', 'Bhubaneswar, Odisha - 751003'],
      // Checked: pins Palm Heights Road, Sampur, next to SUM Hospital.
      mapQuery: 'Palm Heights Rd, Sampur, Bhubaneswar, Odisha 751029',
    },
  ],
  /** Add official profiles here (e.g. { label: 'LinkedIn', url: 'https://…' }). Empty = hidden. */
  social: [] as { label: string; url: string }[],
  directors: [
    { name: 'Chinmaya Swain', role: 'Director & CTO' },
    { name: 'Tanushree Mishra', role: 'Director & CFO' },
  ],
  tools: ['BIM', 'AutoCAD', 'Revit automation', 'Data-driven insights'],
};

export const ABOUT_COPY = {
  intro:
    'Nidarshan Technoproject Private Limited is a technology-driven construction company focused on delivering intelligent infrastructure, project management and BIM-based solutions.',
  intro2:
    'Through innovation, engineering excellence and sustainable practices, we help clients transform ideas into successful projects.',
  whoWeAre: [
    'At Nidarshan Technoproject Private Limited, we are redefining the future of civil construction by combining cutting-edge technology with innovative building practices. Driven by a team of passionate and forward-thinking professionals, we deliver high-quality, efficient, and sustainable infrastructure solutions.',
    'Founded with the vision to revolutionize the construction industry, we integrate the latest advancements — from digital project management tools to smart safety systems — ensuring that every project is executed with precision, speed, and environmental responsibility.',
    'Safety is at the core of everything we do. Through proactive risk assessment, continuous training, and strict compliance with the highest industry standards, we protect our people, clients, and communities while maintaining uncompromised quality.',
  ],
  vision: [
    'To revolutionize the civil construction industry by harnessing the power of advanced technology, innovation, and sustainable practices.',
    'We aim to redefine project execution by enhancing accuracy, reducing waste, optimizing resource utilization, and delivering intelligent, cost-effective, and environmentally responsible infrastructure solutions.',
  ],
  mission: [
    'Our mission is to lead the industry into a new era where technology drives every construction process.',
    'By integrating BIM, automation, AI, and data analytics, we deliver smarter, faster and more efficient construction solutions that exceed industry standards.',
    'We are committed to continuous improvement, transparency, excellence, and creating long-term value for clients, partners, and communities.',
  ],
  pillars: [
    'Technology-Driven Construction',
    'Commitment to Safety Excellence',
    'Sustainable Building Practices',
    'On-Time & Cost-Efficient Delivery',
  ],
};

/** Director's welcome message, published on the existing homepage. */
export const DIRECTOR_MESSAGE = {
  paragraphs: [
    'I am thrilled to welcome you to Nidarshan Technoproject Private Limited (NTPL), where we are redefining the future of civil construction through cutting-edge technology and innovative solutions.',
    'At NTPL, we believe the future of construction lies in embracing innovation, fostering collaboration, and delivering smarter, faster and sustainable solutions. Our team integrates advanced tools such as BIM, AutoCAD, Revit automation, and data-driven insights to push the boundaries of modern construction.',
  ],
  name: 'Chinmaya Swain',
  role: 'Director',
};

/**
 * Homepage counters. These figures are DERIVED from information already published by
 * the company (incorporation year, named project list, published workforce table).
 *
 * The current live site also shows "120+ projects / 15+ years / 20+ ongoing". Those
 * figures conflict with the 2022 incorporation date, so they are not used until the
 * business confirms them — replace the values below once verified.
 */
export const STATS: Stat[] = [
  { value: 14, label: 'Signature Projects', note: 'Named in our project portfolio' },
  { value: 135, suffix: '+', label: 'On-Ground Workforce', note: 'Skilled, semi-skilled & unskilled' },
  { value: 24, label: 'Core & Specialist Team', note: 'In-house team plus retained consultants' },
  { value: 5, label: 'Specialist Sectors', note: 'Buildings, resorts, WTPs & coastal works' },
];

/** "Why choose us" points — each one comes from the existing site's copy. */
export const WHY_US = [
  { icon: 'chip', title: 'Technology Driven', text: 'BIM, Revit and automation-based project execution.' },
  { icon: 'award', title: 'Quality Assurance', text: 'Highest engineering and construction standards.' },
  { icon: 'users', title: 'Expert Team', text: 'Experienced architects, engineers and consultants.' },
  { icon: 'clock', title: 'On-Time Delivery', text: 'Reliable project completion and execution.' },
  {
    icon: 'shield',
    title: 'Safety Excellence',
    text: 'Proactive risk assessment, continuous training and strict compliance with industry standards.',
  },
  {
    icon: 'leaf',
    title: 'Sustainable Practices',
    text: 'Reducing waste and optimizing resources for environmentally responsible infrastructure.',
  },
] as const;

export const PROCESS = [
  { title: 'Consultation', text: 'We understand your goals, site, budget and regulatory requirements.' },
  { title: 'Planning & Design', text: 'BIM-led planning, design coordination and cost estimation.' },
  { title: 'Engineering & Execution', text: 'Disciplined site execution with digital project management.' },
  { title: 'Quality Inspection', text: 'Quality control and safety checks at every stage of work.' },
  { title: 'Project Delivery', text: 'Handover of a finished, compliant project — on schedule.' },
];

/** Workforce table, as published on the existing Projects page. */
export const WORKFORCE = [
  {
    title: 'Core Team',
    icon: 'hardhat',
    rows: [
      ['Project Manager', 1],
      ['Engineers', 2],
      ['Supervisors', 6],
      ['Electricians / Plumbers', 4],
      ['Office Assistants', 2],
    ],
  },
  {
    title: 'Outsourced Specialists',
    icon: 'briefcase',
    rows: [
      ['Consultants', 4],
      ['Accountants', 2],
      ['Auditors', 1],
      ['Surveyors', 2],
    ],
  },
  {
    title: 'Labour Force',
    icon: 'users',
    rows: [
      ['Highly Skilled', 15],
      ['Skilled', 15],
      ['Semi-skilled', 25],
      ['Unskilled', 80],
    ],
  },
] as const;

/**
 * Customer testimonials. The existing website has none, so this is intentionally empty —
 * the Testimonials section only renders when genuine, client-approved entries are added.
 */
export const TESTIMONIALS: { quote: string; name: string; org?: string }[] = [];

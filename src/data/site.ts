export const site = {
  name: 'Metropolitan Gastroenterology Consultants',
  short: 'Metro GI',
  doctor: 'Dr. Darrien Gaston',
  phone: '773-245-0347',
  phoneAlt: '773-238-1126',
  address: ['10444 South Western Avenue', 'Chicago, IL 60643'],
  bookingUrl: '/appointment/',
  zocdocUrl: 'http://www.zocdoc.com/practice/metropolitan-gastroenterology-consultants-19878',
  live: 'https://metrogichicago.com',
  logo: 'https://metrogichicago.com/wp-content/uploads/2025/02/d7ec25ae-58b7-4cfa-a910-65a766950c8e.png.webp',
  heroVideo: 'https://d216ujrdi95jbi.cloudfront.net/metro-gi-hero.mp4',
  heroPoster: '/video/hero-poster.jpg',
  doctorPhoto: 'https://metrogichicago.com/wp-content/uploads/2025/02/doctor.png',
  nav: [
    { label: 'Home', href: '/#hero' },
    { label: 'About', href: '/about/' },
    { label: 'Services', href: '/services/' },
    { label: 'Dr. Gaston', href: '/dr-darrien-gaston/' },
    { label: 'Blog', href: '/blog/' },
    { label: 'Contact', href: '/contact-us/' },
    { label: 'Location', href: '/contact-us/#location' },
  ],
  homeSections: ['hero', 'about', 'services', 'doctor', 'telehealth', 'obesity', 'achievements', 'insurance', 'blog', 'testimonials', 'contact', 'location'],
};

const U = 'https://metrogichicago.com/wp-content/uploads/2025/02/';

export type MenuLink = { label: string; href: string; text?: string; external?: boolean };
export type MenuItem = { label: string; href?: string; blurb?: string; cols?: number; children?: MenuLink[] };

// Same structure as the live website menu
export const menu: MenuItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'About', href: '/about/', blurb: 'Meet the doctor and the team behind your care.', cols: 1,
    children: [
      { label: 'Meet Dr. Gaston', href: '/dr-darrien-gaston/', text: 'Training, boards and approach to care' },
      { label: 'Associations', href: '/about/#associations', text: 'Societies and memberships' },
      { label: 'Awards & Recognitions', href: '/about/#awards', text: 'Honors and accreditation' },
      { label: 'Virtual Office Visits', href: '/about/#virtual', text: 'See the doctor from home' },
    ],
  },
  {
    label: 'Services', href: '/services/', blurb: 'Complete digestive and weight loss care, in one place.', cols: 2,
    children: [
      { label: 'Heartburn', href: '/heartburn/' },
      { label: 'Aspire Weight Loss', href: '/aspire-weight-loss/' },
      { label: 'Orbera Weight Loss', href: '/orbera-weight-loss/' },
      { label: 'Hemorrhoid Care', href: '/hemorrhoid-care/' },
      { label: 'Hepatitis Treatment', href: '/hepatitis-treatment/' },
      { label: 'IBS Management', href: '/ibs-management/' },
      { label: 'Ulcerative Colitis Care', href: '/ulcerative-colitis-care/' },
      { label: 'Crohn’s Disease Care', href: '/crohns-disease-care/' },
      { label: 'Colonoscopy', href: '/colonoscopy/' },
      { label: 'Obalon', href: '/obalon/' },
    ],
  },
  {
    label: 'Patient Info', blurb: 'Everything you need before and after your visit.', cols: 1,
    children: [
      { label: 'Patient Education', href: '/patient-education/', text: 'Plain-language guides' },
      { label: 'New Patients', href: '/new-patients/', text: 'What to bring and expect' },
      { label: 'Weight Loss Success Stories', href: '/weight-loss-success-stories/', text: 'Real results from patients' },
      { label: 'Testimonials', href: '/testimonials/', text: 'What patients say' },
    ],
  },
  { label: 'Blog', href: '/blog/' },
  { label: 'Contact Us', href: '/contact-us/' },
];

export const rotatingWords = ['Ulcerative Colitis', "Crohn's Disease", 'Weight Loss', 'Heartburn Relief', 'Colon Health'];

export const services = [
  { title: 'Heartburn', href: '/heartburn/', text: 'Relief from acid reflux and lasting comfort after meals.', img: '/images/stock/svc-heartburn.jpg', pos: '45% 30%' },
  { title: 'Weight Loss', href: '/orbera-weight-loss/', text: 'Safe, non-surgical options, including Aspire and Orbera balloon programs.', img: '/images/stock/svc-weight-loss.jpg', pos: '50% 45%' },
  { title: 'Ulcerative Colitis', href: '/ulcerative-colitis-care/', text: 'Targeted care to calm inflammation and keep flares under control.', img: '/images/stock/svc-uc.jpg', pos: '50% 40%' },
  { title: "Crohn's Disease", href: '/crohns-disease-care/', text: 'Complete, long-term care built around your symptoms.', img: '/images/stock/svc-crohns.jpg', pos: '50% 50%' },
  { title: 'IBS Management', href: '/ibs-management/', text: 'Personal plans to ease bloating, pain and daily discomfort.', img: '/images/stock/svc-ibs.jpg', pos: '50% 35%' },
  { title: 'Hepatitis & Liver Care', href: '/hepatitis-treatment/', text: 'Advanced treatment to protect and manage liver health.', img: '/images/stock/svc-hepatitis.jpg', pos: '50% 55%' },
];

export const memberships = [
  { name: 'American Society for Gastrointestinal Endoscopy', src: U + 'American-Society-for-Gastrointestinal-Endoscopy.jpg' },
  { name: 'Association for Bariatric Endoscopy', src: U + 'Association-for-Bariatric-Endoscopy.webp' },
  { name: 'American College of Gastroenterology', src: U + 'American-College-of-Gastroenterology.jpg' },
  { name: 'American College of Physicians', src: U + 'American-College-of-Physicians.jpg' },
];

export const achievements = [
  { year: '2019', title: 'Joint Commission Accreditation', text: 'Comprehensive Accreditation for Office Based Surgery.', logo: U + '105223.png', logoAlt: 'The Joint Commission logo' },
  { year: '2017 – 2018', title: 'Premium Care Recognition', text: 'Honored by The Beverly Review for Premium Care.', logo: U + '1804627-e1739867896870.jpeg', logoAlt: 'The Beverly Review logo' },
  { year: '2017', title: 'Top Doctor', text: 'Named a Top Doctor by the Global Directory of Who’s Who.', logo: U + '34069-removebg-preview.png', logoAlt: 'Global Directory of Who’s Who Top Doctor 2017 badge' },
];

export const asgeLogos = [
  { src: U + '1804630-1-e1739868354356.jpeg', alt: 'ASGE Quality recognition logo' },
  { src: U + '1804630-e1739867940831.jpeg', alt: 'ASGE Excellence recognition logo' },
];

export const posts = [
  { title: 'Chronic Constipation and Abdominal Pain: Finding a Specialist in Chicago', href: '/chronic-constipation-and-abdominal-pain-specialist-chicago/', tag: 'Digestive Health', img: '/images/stock/blog-constipation.jpg', excerpt: 'When constipation and belly pain keep coming back, here is how a specialist finds the cause.' },
  { title: 'Ulcerative Colitis Stomach Pain Relief: Managing Flares', href: '/ulcerative-colitis-stomach-pain-relief-chicago/', tag: 'Colitis', img: '/images/stock/blog-colitis.jpg', excerpt: 'Simple ways to understand a flare, ease the pain and know when to call your doctor.' },
  { title: 'Colonoscopy Prep and Screening Near Blue Island, IL', href: '/colonoscopy-prep-and-screening-near-blue-island-il/', tag: 'Screening', img: '/images/stock/blog-colonoscopy.jpg', excerpt: 'What to expect from colonoscopy prep and screening, step by step, close to home.' },
];

export const testimonials = [
  { name: 'Imre B.', text: 'I was very nervous before my colonoscopy, but Dr. Gaston’s calm and matter-of-fact way put me at ease. I felt I was in professional and capable hands.' },
  { name: 'Rick Dawson', text: 'Dr. Gaston and his staff are great with their patients. They explained every detail in plain language and made an important procedure very comfortable.' },
  { name: 'Julian Valentine', text: 'My experience with MGC providing my colonoscopy was excellent! Dr. Gaston and his staff were totally professional…' },
];

export const insurers = [
  { name: 'Aetna', src: '/images/insurance/aetna.png' },
  { name: 'BlueCross BlueShield', src: '/images/insurance/bcbs.png' },
  { name: 'Humana', src: '/images/insurance/humana.png' },
  { name: 'Medicare', src: '/images/insurance/medicare.png' },
  { name: 'Medicaid', src: '/images/insurance/medicaid.png' },
  { name: 'First Health', src: '/images/insurance/first-health.png' },
  { name: 'Great-West Healthcare', src: '/images/insurance/great-west.png' },
  { name: 'MultiPlan', src: '/images/insurance/multiplan.png' },
  { name: 'PHCS', src: '/images/insurance/phcs.png' },
  { name: 'Beech Street', src: '/images/insurance/beech-street.png' },
  { name: 'HFN', src: '/images/insurance/hfn.png' },
];

// From the live site. Friday is missing there, so it asks patients to call.
export const hours = [
  { day: 'Monday', time: '10:00 am – 2:00 pm' },
  { day: 'Tuesday', time: '9:00 am – 2:00 pm' },
  { day: 'Wednesday', time: 'Closed' },
  { day: 'Thursday', time: '10:00 am – 2:00 pm' },
  { day: 'Friday', time: 'Please call' },
  { day: 'Saturday', time: 'Closed' },
  { day: 'Sunday', time: 'Closed' },
];

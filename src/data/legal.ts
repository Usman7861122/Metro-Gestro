import { site } from './site';

/* ------------------------------------------------------------------ */
/*  Edit this file to change the cookie banner and the legal pages.   */
/* ------------------------------------------------------------------ */

export const legalUpdated = 'December 16, 2026';
export const privacyOfficer = `Privacy Officer, ${site.name}, ${site.address[0]}, ${site.address[1]}. Phone: ${site.phone}.`;

/** Cookie banner settings. Change the words, the categories or the version. */
export const cookieConfig = {
  /** Raise this number when the categories change, so every visitor is asked again. */
  version: 1,
  storageKey: 'mgc-cookie-consent',
  title: 'Your privacy choices',
  text: 'We use a few small files (cookies) to keep this site working. With your permission we would also like to remember your settings and learn how the site is used, so we can improve it. You are in control.',
  policyHref: '/cookie-policy/',
  policyLabel: 'Cookie Policy',
  privacyHref: '/privacy-policy/',
  acceptLabel: 'Accept all',
  rejectLabel: 'Reject non-essential',
  customizeLabel: 'Customize',
  saveLabel: 'Save my choices',
  categories: [
    {
      id: 'necessary',
      title: 'Strictly necessary',
      text: 'Needed for the site to work and to remember your cookie choice. These are always on.',
      required: true,
    },
    {
      id: 'preferences',
      title: 'Preferences',
      text: 'Remember your settings, such as a chosen language or display option, for your next visit.',
    },
    {
      id: 'analytics',
      title: 'Analytics',
      text: 'Help us understand which pages are useful, using counts that do not name you, so we can improve the site.',
    },
    {
      id: 'marketing',
      title: 'Marketing',
      text: 'Used to show relevant messages about our services on other websites and to measure how well they work.',
    },
  ],
};

/* ------------------------------------------------------------------ */
/*  Legal pages                                                        */
/* ------------------------------------------------------------------ */

/** A paragraph is a string, a bullet list is a string[]. */
export type LegalBlock =
  | string
  | string[]
  | { table: { head: string[]; rows: string[][] } }
  | { action: 'cookie-settings'; label: string };

export type LegalSection = { id: string; title: string; body: LegalBlock[] };
export type LegalPageData = {
  slug: string;
  navLabel: string;
  eyebrow: string;
  title: string;
  lede: string;
  description: string;
  image: string;
  intro?: string;
  sections: LegalSection[];
};

const contactLine = `${site.name}, ${site.address[0]}, ${site.address[1]}. Phone: ${site.phone}.`;

/* ---------- Privacy Policy ---------- */
const privacy: LegalPageData = {
  slug: 'privacy-policy',
  navLabel: 'Privacy Policy',
  eyebrow: 'Legal',
  title: 'Privacy Policy',
  lede: 'What we collect when you use this website, why we collect it and the choices you have.',
  description: `How ${site.name} collects, uses and protects information from visitors to this website.`,
  image: '/images/pages/contact-us-2.jpg',
  intro: `Last updated ${legalUpdated}`,
  sections: [
    {
      id: 'overview',
      title: 'Who we are and what this covers',
      body: [
        `${site.name} ("we", "us") is a gastroenterology practice in Chicago, Illinois, led by ${site.doctor}. This policy explains how we handle information that we collect through this website.`,
        'It covers visitors to the website. It does not replace our Notice of Privacy Practices, which explains how we protect your health records when you are our patient.',
        { action: 'cookie-settings', label: 'Change your cookie settings' } as LegalBlock,
      ],
    },
    {
      id: 'collect',
      title: 'Information we collect',
      body: [
        'Information you give us. If you call, send a message, ask for an appointment or book a visit, you may give us your name, phone number, email address and the reason for your visit.',
        'Information collected automatically. When you visit, your browser sends us basic technical details, such as your device type, browser, the pages you open and the time of your visit. If you allow analytics cookies, we may also see counts of visits and page views.',
        'Information from other services. If you book through Zocdoc, Zocdoc collects the details you enter and shares them with us. Their own privacy policy applies to that service.',
      ],
    },
    {
      id: 'use',
      title: 'How we use information',
      body: [
        ['To answer your questions and schedule or confirm visits', 'To run, secure and improve this website', 'To understand which pages are useful, only if you allow analytics', 'To meet legal and professional duties'],
      ],
    },
    {
      id: 'cookies',
      title: 'Cookies and similar tools',
      body: [
        'We use a small amount of storage in your browser to remember your cookie choice and keep the site working. Other categories are off until you choose to allow them.',
        'You can change your mind at any time with the "Cookie settings" link in the footer. Read our Cookie Policy for the full list.',
      ],
    },
    {
      id: 'sharing',
      title: 'Who we share information with',
      body: [
        'We do not sell your personal information. We share it only when needed:',
        ['With service providers who help us run the website, host files and schedule visits, under duties to protect it', 'With your permission', 'When the law requires it, such as a valid court order', 'To protect the safety of patients, staff or the public'],
      ],
    },
    {
      id: 'third-parties',
      title: 'Other websites and tools on this site',
      body: [
        'This website uses or links to services run by other companies. They may collect technical details, such as your IP address, when your browser connects to them.',
        ['Google Fonts, which provides the fonts used on our pages', 'Amazon CloudFront, which delivers our homepage video', 'Google Maps, when you open directions to our office', 'Zocdoc, when you choose to book online'],
        'We do not control these companies. Please read their privacy policies.',
      ],
    },
    {
      id: 'health',
      title: 'Health information and this website',
      body: [
        'Please do not send medical details, test results or other sensitive health information through website forms, email or text messages. These channels may not be secure.',
        'To share health information, please call us or speak with our team at your visit. Health records we hold as your doctor are protected by HIPAA. See our Notice of Privacy Practices.',
      ],
    },
    {
      id: 'retention',
      title: 'How long we keep information',
      body: ['We keep website information only as long as we need it for the reasons above, or as the law requires. Patient records follow medical record rules and are kept for the time the law requires.'],
    },
    {
      id: 'security',
      title: 'How we protect information',
      body: ['We use reasonable safeguards, such as secure connections and limited access. No website or storage method is perfectly secure, so we cannot promise absolute security.'],
    },
    {
      id: 'rights',
      title: 'Your choices and rights',
      body: [
        'You can ask us what website information we hold about you, ask us to correct or delete it, or ask us to stop using it for a purpose. Some requests may be limited by law or by our duty to keep medical records.',
        'To make a request, contact us using the details at the end of this page. We may need to confirm who you are before we act.',
      ],
    },
    {
      id: 'children',
      title: 'Children',
      body: ['This website is meant for adults. We do not knowingly collect personal information from children under 13 through the website. A parent or guardian who believes a child sent us information should contact us, and we will delete it.'],
    },
    {
      id: 'changes',
      title: 'Changes to this policy',
      body: ['We may update this policy from time to time. The date at the top shows when it last changed. If the changes are important, we will post a notice on the site.'],
    },
    {
      id: 'contact',
      title: 'Contact us',
      body: [`Questions about this policy? Contact: ${contactLine}`, privacyOfficer],
    },
  ],
};

/* ---------- Terms ---------- */
const terms: LegalPageData = {
  slug: 'terms-and-conditions',
  navLabel: 'Terms and Conditions',
  eyebrow: 'Legal',
  title: 'Terms and Conditions',
  lede: 'The rules for using this website. Please read them before you continue.',
  description: `Terms and conditions for using the ${site.name} website.`,
  image: '/images/pages/contact-us-3.jpg',
  intro: `Last updated ${legalUpdated}`,
  sections: [
    {
      id: 'acceptance',
      title: 'Using this website',
      body: [`By using this website you agree to these terms. If you do not agree, please do not use the site. "We" means ${site.name}.`],
    },
    {
      id: 'medical',
      title: 'No medical advice and no emergency use',
      body: [
        'The information on this website is general and is meant to help you learn. It is not medical advice and does not replace a visit with a doctor.',
        'Using this website, sending us a message or reading our articles does not create a doctor-patient relationship. That begins only when we agree to treat you.',
        'If you think you have a medical emergency, call 911 or go to the nearest emergency room. Do not use this website for urgent needs.',
      ],
    },
    {
      id: 'appointments',
      title: 'Appointments and online booking',
      body: [
        'A request for a visit is not confirmed until our office or the booking service confirms it. Online booking through Zocdoc is run by Zocdoc and is subject to its terms.',
        'Please give accurate details. If you need to change or cancel a visit, call us as early as you can so we can offer the time to another patient.',
        'Telehealth visits are not right for every concern. Our doctor decides whether a video visit is suitable.',
      ],
    },
    {
      id: 'results',
      title: 'Results and patient stories',
      body: ['Reviews, success stories and photos show the experience of individual patients. Results are different for every person and are not a promise of the same outcome for you.'],
    },
    {
      id: 'use',
      title: 'Acceptable use',
      body: [
        'You agree not to:',
        ['Break the law or the rights of others using this site', 'Try to gain access to parts of the site or systems that are not meant for you', 'Send harmful code or overload the site', 'Copy or collect content from the site on a large scale without our written permission', 'Pretend to be another person or send false information'],
      ],
    },
    {
      id: 'ip',
      title: 'Ownership of content',
      body: ['The text, design, logos and images on this site belong to us or our licensors and are protected by law. You may view and print pages for your own personal use. You may not copy, sell or reuse them without our written permission.'],
    },
    {
      id: 'links',
      title: 'Links to other websites',
      body: ['We link to other websites for your convenience. We do not control them and are not responsible for their content or practices. A link is not an endorsement.'],
    },
    {
      id: 'disclaimer',
      title: 'No warranties',
      body: ['We work to keep the site accurate and available, but we provide it "as is" and "as available". We do not promise that it will be free of errors or interruptions, or that every detail is current.'],
    },
    {
      id: 'liability',
      title: 'Limit of liability',
      body: ['To the fullest extent the law allows, we are not responsible for any loss that results from your use of this website or from relying on its content. This does not limit our responsibility for the medical care we provide to you as a patient.'],
    },
    {
      id: 'law',
      title: 'Governing law',
      body: ['These terms are governed by the laws of the State of Illinois. Any dispute about this website will be handled in the state or federal courts that serve Cook County, Illinois.'],
    },
    {
      id: 'changes',
      title: 'Changes to these terms',
      body: ['We may change these terms. The new version applies when it is posted. Using the site after that means you accept the change.'],
    },
    {
      id: 'contact',
      title: 'Contact us',
      body: [`Questions about these terms? Contact: ${contactLine}`],
    },
  ],
};

/* ---------- Medical disclaimer ---------- */
const disclaimer: LegalPageData = {
  slug: 'medical-disclaimer',
  navLabel: 'Medical Disclaimer',
  eyebrow: 'Legal',
  title: 'Medical Disclaimer',
  lede: 'Our website is here to inform you. It is not a substitute for care from your doctor.',
  description: `Medical disclaimer for the ${site.name} website and patient education pages.`,
  image: '/images/pages/patient-education-1.jpg',
  intro: `Last updated ${legalUpdated}`,
  sections: [
    {
      id: 'information',
      title: 'For information only',
      body: ['Articles, guides and other content on this website give general health information in plain words. They may not fit your own health, history or medicines.'],
    },
    {
      id: 'no-advice',
      title: 'Not a diagnosis or treatment plan',
      body: ['Nothing here is a diagnosis, treatment plan or personal medical advice. Please do not ignore advice from your doctor, or delay care, because of something you read here.'],
    },
    {
      id: 'emergency',
      title: 'In an emergency',
      body: [
        'Call 911 or go to the nearest emergency room if you have:',
        ['Severe belly pain', 'Vomiting blood or passing black or bloody stools', 'Chest pain or trouble breathing', 'Fainting or severe dizziness'],
      ],
    },
    {
      id: 'questions',
      title: 'Talk to us',
      body: [`If you have a question about your own symptoms or treatment, call our office on ${site.phone} or book a visit. Our team is happy to help.`],
    },
  ],
};

/* ---------- Accessibility ---------- */
const accessibility: LegalPageData = {
  slug: 'accessibility',
  navLabel: 'Accessibility',
  eyebrow: 'Legal',
  title: 'Accessibility Statement',
  lede: 'We want everyone to be able to use this website, including people with disabilities.',
  description: `Accessibility statement for the ${site.name} website, including how to ask for help or report a problem.`,
  image: '/images/pages/new-patients-1.jpg',
  intro: `Last updated ${legalUpdated}`,
  sections: [
    {
      id: 'commitment',
      title: 'Our commitment',
      body: ['We aim to make this website usable for as many people as possible. We work toward the Web Content Accessibility Guidelines (WCAG) 2.1, level AA, and we keep improving as we learn.'],
    },
    {
      id: 'features',
      title: 'What we do',
      body: [
        ['Pages use clear headings, so screen reader users can move around easily', 'Images have text descriptions', 'You can use the whole site with a keyboard, and the focus outline shows where you are', 'Text can be enlarged in your browser without losing content', 'We respect the "reduce motion" setting on your device and limit animation', 'We choose colors with enough contrast for text and buttons', 'Links and buttons use plain words that say what happens next'],
      ],
    },
    {
      id: 'limits',
      title: 'Known limits',
      body: ['Some parts of the experience come from other companies, such as online booking, maps and embedded video. We cannot fully control their accessibility, but we will help you another way if you cannot use them.'],
    },
    {
      id: 'help',
      title: 'Need help or another format?',
      body: [`You can book a visit, ask a question or get information by phone on ${site.phone}. We can also read information to you, send it in another format, or arrange help for your visit, such as an interpreter or an accessible exam room.`],
    },
    {
      id: 'feedback',
      title: 'Report a problem',
      body: [`If something on this website is hard to use, please tell us. Call ${site.phone} or write to ${site.address[0]}, ${site.address[1]}. Tell us the page, what went wrong and how you were using the site. We aim to reply within 5 business days.`],
    },
  ],
};

/* ---------- HIPAA Notice of Privacy Practices ---------- */
const hipaa: LegalPageData = {
  slug: 'hipaa-notice',
  navLabel: 'HIPAA Notice',
  eyebrow: 'Patient privacy',
  title: 'Notice of Privacy Practices',
  lede: 'How medical information about you may be used and shared, and how you can get access to it. Please review it carefully.',
  description: `HIPAA Notice of Privacy Practices for ${site.name}: how your health information may be used and shared, and your rights.`,
  image: '/images/pages/about-1.jpg',
  intro: `Effective ${legalUpdated}`,
  sections: [
    {
      id: 'duty',
      title: 'Our duty to protect your information',
      body: [
        'We are required by law to keep your health information private, to give you this notice of our legal duties and privacy practices, and to follow the terms of the notice that is in effect.',
        'We will tell you if there is a breach that may have exposed your health information.',
      ],
    },
    {
      id: 'uses',
      title: 'How we may use and share your information',
      body: [
        'For treatment. We share information with your doctors, nurses and others who care for you. For example, we may send test results to your primary care doctor or to the hospital where you have a procedure.',
        'For payment. We use and share information to bill and collect payment from you, your insurance plan or other payers, and to check that a service is covered.',
        'For health care operations. We use information to run our practice, review the quality of care, train staff and meet legal duties.',
        'Other ways we may use or share information without your written permission:',
        ['Appointment reminders and information about treatment options or other health services', 'When required by law, including reports to public health agencies and for abuse or neglect', 'For health oversight, such as audits and licensing', 'In court or administrative cases, in response to a valid order', 'To law enforcement, when the law allows it', 'To prevent a serious threat to health or safety', 'To coroners, medical examiners and funeral directors', 'For approved research that meets privacy rules', 'For workers\' compensation, as the law allows'],
        'Some types of information, such as mental health, substance use treatment, HIV or genetic information, have extra protection under federal or Illinois law. We follow the stricter rule.',
      ],
    },
    {
      id: 'permission',
      title: 'When we need your written permission',
      body: [
        'We need your written permission for most uses of psychotherapy notes, for marketing, and for any sale of your information. For other uses not described here, we will ask first.',
        'You may cancel a permission you gave us at any time, in writing. This will not change anything we already did based on it.',
      ],
    },
    {
      id: 'rights',
      title: 'Your rights',
      body: [
        'You have the right to:',
        [
          'Look at and get a copy of your records, usually in paper or electronic form. We may charge a reasonable fee for copies.',
          'Ask us to correct information you believe is wrong or incomplete. We may say no in some cases, and we will explain why.',
          'Ask for a list of certain times we shared your information (an accounting of disclosures).',
          'Ask us to limit how we use or share your information. We do not have to agree, except when you pay for a service in full out of pocket and ask us not to tell your health plan.',
          'Ask us to contact you in a certain way or place, for example by phone at work only.',
          'Get a paper copy of this notice, even if you agreed to get it by email.',
          'Choose someone to act for you, such as a person with medical power of attorney. We will check that they have this authority.',
          'Be told if your information is involved in a breach.',
        ],
        'To use any of these rights, ask our office in writing or by phone. See "Contact us" below.',
      ],
    },
    {
      id: 'changes',
      title: 'Changes to this notice',
      body: ['We may change this notice and the new terms will apply to all information we hold. The current notice is always available on this website and at our office.'],
    },
    {
      id: 'complaints',
      title: 'Complaints',
      body: [
        'If you believe your privacy rights were violated, you may file a complaint with us or with the U.S. Department of Health and Human Services, Office for Civil Rights.',
        'We will not take action against you for filing a complaint.',
        `To complain to us, contact: ${privacyOfficer}`,
        'To complain to the federal government, visit hhs.gov/ocr/complaints or call 1-800-368-1019.',
      ],
    },
    {
      id: 'contact',
      title: 'Contact us',
      body: [privacyOfficer],
    },
  ],
};

/* ---------- Cookie policy ---------- */
const cookies: LegalPageData = {
  slug: 'cookie-policy',
  navLabel: 'Cookie Policy',
  eyebrow: 'Legal',
  title: 'Cookie Policy',
  lede: 'What cookies and similar tools this website uses, and how you can control them.',
  description: `Cookie policy for the ${site.name} website, with the list of cookies and how to change your choices.`,
  image: '/images/pages/contact-us-1.jpg',
  intro: `Last updated ${legalUpdated}`,
  sections: [
    {
      id: 'what',
      title: 'What are cookies?',
      body: ['Cookies are small text files that a website saves in your browser. We also use similar tools, such as local storage. They help a site work, remember your choices and, if you allow it, measure how the site is used.'],
    },
    {
      id: 'categories',
      title: 'The categories we use',
      body: [
        ['Strictly necessary: keep the site working and remember your cookie choice. Always on.', 'Preferences: remember settings for your next visit. Off until you allow them.', 'Analytics: counts of visits and page views that help us improve the site. Off until you allow them.', 'Marketing: messages about our services on other sites. Off until you allow them.'],
        'When you first visit, we ask which optional categories you accept. If you do nothing, only strictly necessary storage is used.',
      ],
    },
    {
      id: 'list',
      title: 'What is stored today',
      body: [
        {
          table: {
            head: ['Name', 'Purpose', 'Category', 'Lasts'],
            rows: [
              ['mgc-cookie-consent', 'Remembers your cookie choices', 'Strictly necessary', 'Until you change it, or the notice is updated'],
            ],
          },
        },
        'At this time we do not run analytics or marketing tools on this website. If we add them, they will stay off until you allow them, and this list will be updated.',
      ],
    },
    {
      id: 'third',
      title: 'Content from other companies',
      body: ['Some parts of this site load from other companies, such as Google Fonts (fonts), Amazon CloudFront (video) and Google Maps (directions, when you open them). Your browser connects to them directly, and they may see technical details like your IP address. See their privacy policies for how they handle it.'],
    },
    {
      id: 'change',
      title: 'How to change your choices',
      body: [
        'You can change or withdraw your choices at any time.',
        { action: 'cookie-settings', label: 'Open cookie settings' } as LegalBlock,
        'You can also block or delete cookies in your browser settings. If you block all cookies, some parts of the site may not work as expected.',
      ],
    },
    {
      id: 'contact',
      title: 'Questions',
      body: [`Contact: ${contactLine} See also our Privacy Policy.`],
    },
  ],
};

export const legalPages: Record<string, LegalPageData> = {
  'privacy-policy': privacy,
  'terms-and-conditions': terms,
  'hipaa-notice': hipaa,
  'accessibility': accessibility,
  'cookie-policy': cookies,
  'medical-disclaimer': disclaimer,
};

/** Order used in the footer. */
export const legalLinks = [
  { label: 'Privacy Policy', href: '/privacy-policy/' },
  { label: 'Terms and Conditions', href: '/terms-and-conditions/' },
  { label: 'HIPAA Notice', href: '/hipaa-notice/' },
  { label: 'Accessibility', href: '/accessibility/' },
  { label: 'Cookie Policy', href: '/cookie-policy/' },
  { label: 'Medical Disclaimer', href: '/medical-disclaimer/' },
];

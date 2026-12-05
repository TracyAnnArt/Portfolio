import type { Profile } from './types';

export const profile: Profile = {
  name: 'Tracy Ann Jacot',
  role: 'Product Designer',
  location: 'New Jersey, USA',
  // Leave empty to hide the availability badge in the hero.
  availability: '',
  email: 'tracyannjacot@gmail.com',
  resumeUrl: 'https://drive.google.com/file/d/1MEGFJT9DUxjHEH5ra_c_ot6nxc-w6wf_/view?usp=sharing',
  photo: { src: 'IMG_8071.JPG', alt: 'Portrait of Tracy Ann Jacot' },
  aboutPhoto: { src: 'IMG_8068.JPG', alt: 'Tracy Ann Jacot in a black blazer and brown shirt on a city street at dusk' },
  portrait: { src: 'IMG_8067.JPG', alt: 'Tracy Ann Jacot in a black blazer on a lamp-lit city street at night' },
  eyebrow: 'Product design · UX · Visual storytelling',
  headline: 'Making complex experiences feel clear, useful, and human.',
  intro:
    "I'm Tracy, a product designer with a fine arts background. I bring research, interaction design, and visual craft together to make digital products easier to understand and use.",
  bio: [
    "I'm a product designer with a BFA in Painting and Drawing and a growing practice in digital design. I bring an artist's eye for composition and visual hierarchy to product problems, connecting research, interaction design, and polished UI.",
    'I enjoy making complex ideas easier to navigate—whether that means mapping a flow, prototyping an interaction, or shaping a visual system. My work spans mobile and web products as well as brand identity.',
  ],
  process: [
    { title: 'Research', body: 'Product thinking, UX research, competitive reviews, personas and journey maps.' },
    { title: 'Structure', body: 'Information architecture, user flows and low-fidelity wireframes.' },
    { title: 'Prototype', body: 'Interaction design and high-fidelity, clickable prototypes.' },
    { title: 'Visual system', body: 'Brand identity, components and inclusive, WCAG-minded UI.' },
  ],
  capabilities: [
    'Product thinking',
    'UX research',
    'Information architecture',
    'User flows',
    'Wireframing',
    'Prototyping',
    'Interaction design',
    'Visual systems',
    'Brand identity',
    'Inclusive design',
    'WCAG',
    'Emotional design',
  ],
  tools: ['Figma', 'Adobe XD', 'Photoshop', 'Illustrator', 'InDesign', 'Lightroom'],
  education: [
    {
      years: '2026 – Expected 2027',
      degree: 'Master of Science in Digital Design (M.S.D.D.)',
      school: 'New Jersey Institute of Technology (NJIT)',
      place: 'New Jersey, United States',
    },
    {
      years: '2015 – 2019',
      degree: 'Bachelor of Fine Arts (B.F.A.), Painting and Drawing',
      school: 'New Jersey City University',
      place: 'New Jersey, United States',
    },
  ],
  // Add `issuer` and `url` (credential link) when available.
  certifications: [
    { title: 'Google UX Design' },
    { title: 'UX Strategy Fundamentals' },
    { title: 'UX Design Essentials — Adobe XD' },
    { title: 'Graphic Design Masterclass' },
  ],
  // Add roles here to show an experience timeline on the About page.
  experience: [],
  // Add real quotes here to show the testimonials section. Never use placeholders.
  testimonials: [],
  socials: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/tracy-ann-jacot-5b7837187/', handle: 'tracy-ann-jacot' },
    { label: 'Behance', url: 'https://www.behance.net/tracyjacot', handle: 'tracyjacot' },
    { label: 'Instagram', url: 'https://www.instagram.com/tracyannart', handle: '@tracyannart' },
  ],
};

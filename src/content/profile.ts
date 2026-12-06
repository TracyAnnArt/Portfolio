import type { Profile } from './types';

export const profile: Profile = {
  name: 'Tracy Ann Jacot',
  role: 'Product Designer',
  location: 'New Jersey, USA',
  // Leave empty to hide the availability badge in the hero.
  availability: '',
  email: 'tracyannjacot@gmail.com',
  // Hosted PDF in public/resume/. Replace the file (same name) to update the resume everywhere.
  resumeUrl: `${import.meta.env.BASE_URL}resume/Tracy-Ann-Jacot-Resume.pdf`,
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
  capabilities: {
    core: ['UX research', 'Interaction design', 'Prototyping', 'Visual systems', 'Inclusive & accessible design (WCAG 2.2)'],
    also: ['Product thinking', 'Information architecture', 'User flows', 'Wireframing', 'Brand identity', 'Emotional design'],
  },
  translations: [
    {
      art: 'Composition',
      product: 'Visual hierarchy',
      body: 'A painting tells your eye where to land first. I lay out screens the same way, so the most important action is the one you see first.',
    },
    {
      art: 'Studio critique',
      product: 'Design reviews',
      body: 'Years of putting unfinished work on the wall taught me to invite feedback early and to separate the work from my ego.',
    },
    {
      art: 'Color theory',
      product: 'Accessible palettes',
      body: 'I build palettes that keep their mood and still pass contrast checks, because color should guide people, not exclude them.',
    },
  ],
  studio: {
    video: { src: 'Tracy Ann Jacot - Laser Kalidescope.mp4', label: 'Laserscope, an animated artwork by Tracy Ann Jacot, created at the Afterimage show at Figma: mirrored laser light shifting in color' },
    title: 'Before pixels, paint.',
    body: 'I still make art. Laserscope is an animated piece I created at the Afterimage show at Figma: symmetry, rhythm and color, the same things I look for when I design an interface. The studio is where I practice seeing.',
    caption: 'Laserscope · animated piece, created at the Afterimage show at Figma',
  },
  now: [
    'Studying for an M.S. in Digital Design at NJIT (expected 2027).',
    'Exploring motion and micro-interactions as part of a product’s visual system.',
    'Looking for product design roles where research and craft both matter.',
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
    { title: 'Google UX Design', issuer: 'Google · Coursera' },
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
  contactNote: 'Open to product design roles and collaborations. Tell me what you’re building.',
};

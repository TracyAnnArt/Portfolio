import type { Project } from '../types';

export const sunflowerSweets: Project = {
  slug: 'sunflower-sweets',
  title: 'Sunflower Sweets',
  tags: ['Brand identity', 'Visual system'],
  categories: ['brand'],
  summary:
    'A warm, playful bakery identity built through an expressive sunflower mark, a joyful palette, and brand applications.',
  intro:
    'A warm, playful bakery identity shaped by an expressive sunflower mark, a joyful palette, and flexible brand applications.',
  cover: { src: 'homepage-covers/sunflower-sweets.jpg', alt: 'Sunflower Sweets bakery brand identity and packaging concept' },
  hero: { src: 'Sunflower_sweets/Sunflower_Sweets_Hero_Image.png', alt: 'Sunflower Sweets bakery brand identity presentation' },
  accent: '#F6E3A1',
  role: 'Brand designer',
  tools: 'Adobe Illustrator, Photoshop',
  focus: 'Logo, voice, visual identity',
  deliverables: 'Audience and voice, logo development, colour and type system, brand applications',
  cta: 'Read brand story',
  tldr: {
    problem: 'Create a bakery brand that feels warm, positive, and playfully charming—turning everyday sweets into moments of joy.',
    approach:
      'Defined the audience and voice first, then developed the mark from a hand-drawn sunflower into a looping, mirrored symbol supported by a vibrant palette.',
    result: 'A complete identity with usage guidance for colour and logo, plus packaging, collateral and a future mobile app concept.',
  },
  sections: [
    {
      id: 'overview',
      nav: 'Overview',
      title: 'Warm, positive, playfully charming',
      kicker: 'Overview',
      blocks: [
        {
          type: 'gallery',
          columns: 2,
          images: [
            { src: 'Sunflower_sweets/Slide3.PNG', alt: 'Sunflower Sweets audience and bakery brand introduction' },
            { src: 'Sunflower_sweets/Slide4.PNG', alt: 'Sunflower Sweets brand foundation and visual direction' },
          ],
        },
      ],
    },
    {
      id: 'audience',
      nav: 'Audience & voice',
      title: 'Audience & voice',
      kicker: 'Discover',
      blocks: [
        {
          type: 'text',
          body: [
            'The brand voice was crafted to mirror the emotions and values of its audience, turning everyday sweets into moments of joy.',
          ],
        },
        {
          type: 'gallery',
          columns: 2,
          images: [
            { src: 'Sunflower_sweets/Slide6.PNG', alt: 'Sunflower Sweets audience profile and brand voice' },
            { src: 'Sunflower_sweets/Slide9.PNG', alt: 'Sunflower Sweets visual identity mood and inspiration' },
          ],
        },
      ],
    },
    {
      id: 'logo',
      nav: 'Logo development',
      title: 'From sketch to infinite loop',
      kicker: 'Design',
      blocks: [
        {
          type: 'text',
          body: [
            'The visual identity expresses Sunflower Sweets’ core values through colour, typography, imagery and symbolism. The logo had to reflect the warm, inviting atmosphere of the bakery.',
          ],
        },
        {
          type: 'list',
          items: [
            { title: '01 — Sketch', body: 'The logo started as a sketch of a sunflower with “Sunflower Sweets” to its right.' },
            {
              title: '02 — Mirror',
              body: 'I digitized the sunflower and decided it needed to be more dynamic, so I mirrored and flipped it and placed it to the right of the original.',
            },
            {
              title: '03 — Loop',
              body: 'I realized the sunflowers could form an infinite loop, so I rotated them around the name, making the leaves form an unclosed circle.',
            },
          ],
        },
        {
          type: 'gallery',
          columns: 3,
          images: [
            { src: 'Sunflower_sweets/Sunflower Sweets (Original Sunflower Sketch).jpg', alt: 'Initial hand-drawn sunflower logo sketch', caption: 'Original sketch' },
            { src: 'Sunflower_sweets/Sunflower (Flipped).png', alt: 'Digitized sunflower sketches mirrored to explore a more dynamic logo', caption: 'Mirrored' },
            { src: 'Sunflower_sweets/Sunflower Sweets.png', alt: 'Sunflower Sweets logo combining the wordmark with mirrored sunflower forms', caption: 'Final loop' },
          ],
        },
        {
          type: 'gallery',
          columns: 2,
          images: [
            { src: 'Sunflower_sweets/Slide11.PNG', alt: 'Sunflower Sweets developed logo and brand identity' },
            { src: 'Sunflower_sweets/Slide12.PNG', alt: 'Sunflower Sweets color palette and typography' },
          ],
        },
      ],
    },
    {
      id: 'color',
      nav: 'Colour system',
      title: 'How to use the colour palette',
      kicker: 'Identity',
      blocks: [
        {
          type: 'text',
          body: [
            'The vibrant palette represents the warmth and joy of walking into the bakery, taking the first bite of a pastry or the first sip of coffee or tea. The guidelines show how to use the colours effectively—and which combinations to avoid.',
          ],
        },
        {
          type: 'compare',
          heading: 'Do / don’t',
          before: { src: 'Sunflower_sweets/Sunflower Sweets Colors_NO_.png', alt: 'Colour combinations to avoid in the Sunflower Sweets identity' },
          after: { src: 'Sunflower_sweets/Sunflower Sweets Colors _YES_.png', alt: 'Recommended Sunflower Sweets colour combinations' },
        },
        {
          type: 'gallery',
          columns: 2,
          images: [
            { src: 'Sunflower_sweets/Slide14.PNG', alt: 'Sunflower Sweets color and logo usage examples' },
            { src: 'Sunflower_sweets/Slide15.PNG', alt: 'Sunflower Sweets visual identity system and applications' },
          ],
        },
      ],
    },
    {
      id: 'assets',
      nav: 'Brand assets',
      title: 'The brand in daily life',
      kicker: 'Deliver',
      blocks: [
        {
          type: 'text',
          body: [
            'The brand assets show how Sunflower Sweets lives day to day, along with mockups for future uses such as a mobile application.',
          ],
        },
        {
          type: 'gallery',
          columns: 3,
          images: [
            { src: 'Sunflower_sweets/Slide16.PNG', alt: 'Sunflower Sweets brand application mockups' },
            { src: 'Sunflower_sweets/Slide17.PNG', alt: 'Sunflower Sweets branded packaging and collateral' },
            { src: 'Sunflower_sweets/Slide18.PNG', alt: 'Sunflower Sweets future digital product concept' },
          ],
        },
      ],
    },
  ],
};

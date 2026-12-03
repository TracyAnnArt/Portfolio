import type { Project } from '../types';
import { screens } from '../helpers';

export const friendlyFeathers: Project = {
  slug: 'friendly-feathers',
  title: 'Friendly Feathers',
  tags: ['Mobile product', 'UX/UI', 'Prototype'],
  categories: ['apps', 'research'],
  summary:
    'Exploring how one bird-first app could bring vet discovery, adoption, species information, and community into a more coherent experience.',
  intro:
    'Exploring a bird-first app that brings care discovery, adoption, species information, and community into one experience.',
  cover: { src: 'homepage-covers/friendly-feathers.jpg', alt: 'Friendly Feathers bird-care app concept screens' },
  hero: { src: 'FriendlyFeathers/FriendlyFeathers_Hero_Image.png', alt: 'Friendly Feathers bird-care app concept screens' },
  previewVideo: 'FriendlyFeathers/FriendlyFeathers.mp4',
  accent: '#E9EEF2',
  role: 'Solo UX/UI designer · end to end',
  tools: 'Figma, Adobe Photoshop',
  focus: 'Care discovery, adoption, community',
  deliverables: '96-screen hi-fi prototype spanning vet finding, adoption, community and a species database',
  tldr: {
    problem:
      'Bird owners piece together care information, veterinary options, and community support across different sources.',
    approach:
      'Market research and a persona (Rachel) anchored an information architecture that joins four tools—vet finder, Birddex, adoption and community—into one product.',
    result:
      'A 96-screen high-fidelity prototype. The next step is testing whether people can move between booking a vet and browsing the Birddex without the app feeling disjointed.',
  },
  sections: [
    {
      id: 'problem',
      nav: 'The problem',
      title: 'Care, adoption and community—scattered',
      kicker: 'Overview',
      blocks: [
        {
          type: 'split',
          body: [
            'I led Friendly Feathers from market research and persona development through information architecture, wireframing, and high-fidelity UI. The app concept brings practical tools—such as vet discovery and adoption—together with a species guide and community features.',
            'The prototype illustrates this direction; it does not claim clinical verification or measured user outcomes.',
          ],
          media: { image: { src: 'FriendlyFeathers/New Slides 3_2_2026/2.png', alt: 'Friendly Feathers research and project framing' } },
        },
      ],
    },
    {
      id: 'research',
      nav: 'Research',
      title: 'Identifying the market gap',
      kicker: 'Discover',
      blocks: [
        {
          type: 'text',
          heading: 'Understanding the landscape',
          body: [
            'I explored how bird owners navigate care, adoption, and community, then mapped the opportunity against existing platforms. Research and persona artifacts helped frame the product direction; the prototype represents an exploration, not a clinically verified care resource.',
          ],
        },
        {
          type: 'gallery',
          columns: 3,
          images: [
            { src: 'FriendlyFeathers/FriendlyFeathersCase/Slide8.PNG', alt: 'Friendly Feathers user research and market review' },
            { src: 'FriendlyFeathers/New Slides 3_2_2026/8.png', alt: 'Friendly Feathers competitive landscape and research summary' },
            { src: 'FriendlyFeathers/New Slides 3_2_2026/10.png', alt: 'Friendly Feathers product opportunity and experience direction' },
          ],
        },
        {
          type: 'gallery',
          columns: 2,
          images: [
            { src: 'FriendlyFeathers/FriendlyFeathersCase/Slide13.PNG', alt: 'Friendly Feathers product flow and interface exploration' },
            { src: 'FriendlyFeathers/New Slides 3_2_2026/18.png', alt: 'Friendly Feathers mobile interface exploration' },
          ],
        },
      ],
    },
    {
      id: 'ui-design',
      nav: 'UI design',
      title: 'Four tools, one product',
      kicker: 'Design',
      blocks: [
        {
          type: 'video',
          body: [
            'Friendly Feathers connects bird enthusiasts with features that enhance their experience, from finding avian vets to adopting feathered friends and joining a community of bird lovers.',
          ],
          video: { src: 'FriendlyFeathers/FriendlyFeathers.mp4', label: 'Friendly Feathers app walkthrough' },
        },
        {
          type: 'split',
          kicker: 'Avian vet finder · Appointment scheduling',
          heading: 'Trusted avian care',
          body: [
            "Search for avian vets nearby, view their services and availability, and book an appointment through the app to support your bird's health and well-being.",
          ],
          media: { image: { src: 'FriendlyFeathers/New Slides 3_2_2026/25.png', alt: 'Avian vet search and appointment booking screens' } },
        },
        {
          type: 'split',
          reverse: true,
          kicker: 'Bird information · Species guide',
          heading: 'Comprehensive bird database',
          body: [
            'Explore detailed profiles of bird species, learn about their care needs, and access information that helps you understand and care for your feathered friend.',
          ],
          media: { image: { src: 'Updated_flows/Add a bird to _My Birddex_ flow.svg', alt: 'User flow for adding a bird to the Friendly Feathers species collection' } },
        },
        {
          type: 'split',
          kicker: 'Adoption listings · Direct connections',
          heading: 'Bird adoption made easy',
          body: [
            'Browse birds available for adoption, view their profiles, and connect directly with shelters or current owners to offer a loving home.',
          ],
          media: { image: { src: 'FriendlyFeathers/New Slides 3_2_2026/22.png', alt: 'Bird adoption listings and adoption detail screens' } },
        },
        {
          type: 'split',
          reverse: true,
          kicker: 'Social sharing · Community engagement',
          heading: 'Bird enthusiast connections',
          body: [
            'Share bird updates, photos, and experiences with the community, connect with fellow bird lovers, and access advice from avian professionals.',
          ],
          media: { image: { src: 'FriendlyFeathers/New Slides 3_2_2026/28.png', alt: 'Friendly Feathers community sharing and social feed screens' } },
        },
        {
          type: 'gallery',
          columns: 2,
          images: [
            { src: 'FriendlyFeathers/FriendlyFeathersCase/Slide23.PNG', alt: 'Friendly Feathers bird species and community interface screens' },
            { src: 'FriendlyFeathers/New Slides 3_2_2026/29.png', alt: 'Friendly Feathers mobile product interface screens' },
          ],
        },
        {
          type: 'compare',
          heading: 'From wireframe to interface',
          before: { src: 'Low-fi/lowfi - Birddex.svg', alt: 'Birddex screen, low-fidelity wireframe' },
          after: { src: 'Hi-fi/Birddex.svg', alt: 'Birddex screen, high-fidelity design' },
        },
        {
          type: 'gallery',
          heading: 'Low-fidelity wireframes',
          columns: 4,
          images: screens('Friendly Feathers low-fidelity wireframe', [
            'Low-fi/Home.svg',
            'Low-fi/Lowfi - Menu.svg',
            'Low-fi/Lowfi - Find an Avian vet.svg',
            'Low-fi/lowfi - Book an appointment 2.svg',
            'Low-fi/lowfi - Adopt a feathered friend.svg',
            'Low-fi/lowfi - Birddex.svg',
            'Low-fi/Lowfi - Messages.svg',
            'Low-fi/New Squawk - 1.svg',
          ]),
        },
        {
          type: 'gallery',
          heading: 'High-fidelity screens',
          columns: 4,
          images: screens('Friendly Feathers high-fidelity design', [
            'Hi-fi/Feed.svg',
            'Hi-fi/Menu.svg',
            'Hi-fi/Find an Avian vet.svg',
            'Hi-fi/Northside Animal Hospital.svg',
            'Hi-fi/Appointment confirmation.svg',
            'Hi-fi/Adopt a feathered friend.svg',
            'Hi-fi/Birddex.svg',
            'Hi-fi/Birddex example.svg',
            'Hi-fi/Messages.svg',
            'Hi-fi/Cluck and Chip messages.svg',
            'Hi-fi/New Squawk - 1.svg',
            'Hi-fi/Notifications.svg',
          ]),
        },
      ],
    },
    {
      id: 'identity',
      nav: 'Identity',
      title: 'Warmth with credibility',
      kicker: 'Identity',
      blocks: [
        {
          type: 'text',
          heading: 'Voice · Color palette · Type · Components',
          body: [
            'I developed the Friendly Feathers identity to balance warmth with credibility. Soft, approachable visuals and breathable layouts create a sense of safety and compassion, while structured typography and clean UI patterns reinforce trust. Social features are designed to feel curated and purposeful, supporting connection without overwhelming the experience.',
          ],
        },
        {
          type: 'gallery',
          columns: 2,
          images: [
            { src: 'FriendlyFeathers/New Slides 3_2_2026/7.png', alt: 'Friendly Feathers brand voice and visual identity' },
            { src: 'FriendlyFeathers/New Slides 3_2_2026/4.png', alt: 'Friendly Feathers typography and color palette' },
            { src: 'FriendlyFeathers/New Slides 3_2_2026/5.png', alt: 'Friendly Feathers reusable UI components' },
            { src: 'FriendlyFeathers/New Slides 3_2_2026/6.png', alt: 'Friendly Feathers component and interaction examples' },
          ],
        },
      ],
    },
    {
      id: 'next-steps',
      nav: 'Next steps',
      title: 'Reflection & next steps',
      kicker: 'Deliver',
      blocks: [
        {
          type: 'text',
          body: [
            "With 96 screens spanning vet finding, adoption, community and a species database, the hardest part of Friendly Feathers wasn't any single screen—it was making four different tools feel like one product instead of four apps stitched together. I leaned on the persona and competitive research to keep decisions anchored: every feature had to answer a real need Rachel identified.",
            "Moving forward, I'd test the information architecture directly with users—specifically, whether they can move between booking a vet appointment and browsing the Birddex without the app feeling disjointed.",
          ],
        },
        {
          type: 'image',
          image: { src: 'FriendlyFeathers/FriendlyFeathers Update 12-1-2025/Slide24.PNG', alt: 'Friendly Feathers project reflection and next steps' },
        },
      ],
    },
  ],
};

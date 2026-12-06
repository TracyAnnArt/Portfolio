import type { Project } from '../types';
import { screens } from '../helpers';

export const ruinenlust: Project = {
  slug: 'ruinenlust',
  title: 'RuinenLust Expeditions',
  tags: ['Web product', 'Booking experience', 'Prototype'],
  categories: ['websites', 'research', 'brand'],
  summary:
    'Designing a clear route from discovering unusual history expeditions to understanding the experience and reserving a place.',
  intro:
    'A travel platform concept that guides history enthusiasts from discovering a guided expedition to reserving a place.',
  cover: { src: 'homepage-covers/ruinenlust.jpg', alt: 'RuinenLust Expeditions travel booking website concept' },
  hero: { src: 'RLE/RLE Hero Image.png', alt: 'RuinenLust Expeditions travel booking website concept' },
  accent: '#DCD3C4',
  role: 'UX/UI and brand designer',
  tools: 'Figma, Adobe Photoshop, Adobe Illustrator',
  focus: 'Discovery, expedition booking, editorial',
  deliverables: 'Visual identity, research, low- and high-fidelity website prototypes across six areas',
  tldr: {
    problem:
      'For history enthusiasts, information about guided site visits, expert-led experiences, and reservations is hard to navigate across separate sources.',
    approach:
      'Competitor research, a persona, a journey map and a survey shaped one journey that combines discovery, practical trip details and reservation, with editorial storytelling for context.',
    delivered:
      'A website prototype covering Home, Expeditions, Archaeology, Events, Magazine and Shop, plus a brand identity applied to apparel, stationery and print.',
    next: 'Usability-test the expedition, excavation and lecture booking flows for clarity of availability and trip details.',
  },
  challenge: 'Guide history enthusiasts from “what’s out there?” to a reserved place on a hardhat tour.',
  sections: [
    {
      id: 'concept',
      nav: 'Concept',
      title: 'An intuitive booking experience for ruin enthusiasts',
      kicker: 'Overview',
      blocks: [
        {
          type: 'split',
          body: [
            'I designed a website concept for guided tours of historic sites. The experience combines expedition discovery and booking with supporting editorial content, events, and a shop.',
            'RuinenLust Expeditions is a curated travel platform offering hardhat tours of restricted ruins and forgotten historical sites. The goal was an intuitive, visually compelling experience that captures the spirit of urban exploration while making it easy to browse tours, reserve slots and learn about each location.',
          ],
          media: { image: { src: 'RLE/logo_color_elements/Slide2.PNG', alt: 'RuinenLust Expeditions project challenge and opportunity' } },
        },
        {
          type: 'image',
          wide: true,
          image: { src: 'RLE/logo_color_elements/Slide3.PNG', alt: 'RuinenLust Expeditions website concept and booking experience' },
        },
      ],
    },
    {
      id: 'identity',
      nav: 'Visual identity',
      title: 'Simple, mysterious, unforgettable',
      kicker: 'Identity',
      blocks: [
        {
          type: 'text',
          heading: 'Logo · Color palette · Type',
          body: ['The concept of this logo is to be simple, mysterious and unforgettable.'],
        },
        {
          type: 'gallery',
          columns: 2,
          images: [
            { src: 'RLE/logo_color_elements/Slide4.PNG', alt: 'RuinenLust Expeditions logo and visual identity' },
            { src: 'RLE/logo_color_elements/Slide5.PNG', alt: 'RuinenLust Expeditions identity colors and typography' },
          ],
        },
        {
          type: 'split',
          kicker: 'Buttons · Status indicators',
          heading: 'Elements',
          body: [
            'I designed these UI elements to balance sophistication with a sense of discovery. Subtle shadows create gentle depth without visual clutter, and minimal textures and gradients keep the design clean so the spirit of adventure comes through clearly.',
          ],
          media: { image: { src: 'RLE/logo_color_elements/Elements.svg', alt: 'RuinenLust Expeditions interface elements and status indicators' } },
        },
        {
          type: 'decision',
          id: 'decision-restraint',
          heading: 'Atmosphere without clutter',
          chose: 'Subtle shadows, minimal texture and restrained gradients',
          alternatives: ['Heavy distressed textures that shout “urban exploration”'],
          why: 'Mystery comes from the photography and the stories. A quiet interface lets them carry the mood while keeping booking details easy to read.',
        },
        {
          type: 'gallery',
          heading: 'Brand applications — apparel, stationery, magazine',
          columns: 2,
          images: [
            { src: 'RLE/logo_color_elements/Slide6.PNG', alt: 'RuinenLust Expeditions branded apparel' },
            { src: 'RLE/logo_color_elements/Slide7.PNG', alt: 'RuinenLust Expeditions print and brand collateral' },
            { src: 'RLE/logo_color_elements/Slide8.PNG', alt: 'RuinenLust Expeditions magazine identity' },
            { src: 'RLE/logo_color_elements/Slide9.PNG', alt: 'RuinenLust Expeditions brand applications' },
          ],
        },
      ],
    },
    {
      id: 'research',
      nav: 'UX research',
      title: 'Framing discovery and booking',
      kicker: 'Discover',
      blocks: [
        {
          type: 'text',
          heading: 'Competition · Persona · Journey map · Survey',
          body: [
            'The project explored competitor references, a persona, a journey map, and survey materials to frame the expedition discovery and booking experience.',
          ],
        },
        {
          type: 'insight',
          heading: 'What the research told me',
          items: [
            {
              insight: 'Details about guided visits, expert-led experiences and reservations are spread across separate sources.',
              implication: 'One journey combines discovery, practical trip details and reservation.',
            },
            {
              insight: 'These trips are driven by curiosity about the history, not just logistics.',
              implication: 'Editorial storytelling (magazine, events) gives each expedition its context.',
            },
            {
              insight: 'Tours have restricted access and limited slots.',
              implication: 'Status indicators and clear availability are built into the booking UI.',
            },
          ],
        },
        {
          type: 'gallery',
          columns: 3,
          images: [
            { src: 'RLE/logo_color_elements/Slide11.PNG', alt: 'Expedition booking research and competitor review' },
            { src: 'RLE/logo_color_elements/Slide12.PNG', alt: 'RuinenLust Expeditions audience and persona research' },
            { src: 'RLE/logo_color_elements/Slide13.PNG', alt: 'RuinenLust Expeditions research findings' },
            { src: 'RLE/logo_color_elements/Slide15.PNG', alt: 'RuinenLust Expeditions user journey map' },
            { src: 'RLE/logo_color_elements/Slide16.PNG', alt: 'RuinenLust Expeditions survey and experience insights' },
            { src: 'RLE/logo_color_elements/Slide17.PNG', alt: 'RuinenLust Expeditions experience design research' },
          ],
        },
      ],
    },
    {
      id: 'wireframes',
      nav: 'Wireframes',
      title: 'Six areas, mapped in gray',
      kicker: 'Define',
      blocks: [
        {
          type: 'gallery',
          columns: 3,
          images: [
            { src: 'RLE/logo_color_elements/Slide18.PNG', alt: 'RuinenLust Expeditions low-fidelity website wireframes' },
            { src: 'RLE/logo_color_elements/Slide19.PNG', alt: 'RuinenLust expedition discovery wireframes' },
            { src: 'RLE/logo_color_elements/Slide20.PNG', alt: 'RuinenLust booking and editorial wireframes' },
          ],
        },
        {
          type: 'gallery',
          heading: 'Wireframe screens',
          columns: 4,
          collapsedAfter: 4,
          images: screens('RuinenLust low-fidelity wireframe', [
            'RLE/lowfi/Home Page 1.svg',
            'RLE/lowfi/Expeditions - Upcoming.svg',
            'RLE/lowfi/Expeditions - Join Us.svg',
            'RLE/lowfi/Expeditions - Gallery.svg',
            'RLE/lowfi/Events - Upcoming.svg',
            "RLE/lowfi/RLE Magazine - This Month's Issue.svg",
            'RLE/lowfi/Shop - Selected Item.svg',
            'RLE/lowfi/Shop - Checkout.svg',
          ]),
        },
      ],
    },
    {
      id: 'ui-design',
      nav: 'UI design',
      title: 'Each screen sparks curiosity',
      kicker: 'Design',
      blocks: [
        {
          type: 'video',
          heading: 'Home · Expedition · Archaeology · Events · Magazine · Shop',
          body: [
            'RuinenLust Expeditions invites users into a world of hidden histories and forgotten places. From securing access to off-limits ruins and booking expert-led tours, to uncovering editorial features and exclusive events, each screen is designed to spark curiosity.',
          ],
          video: { src: 'RLE/videos/Videos/Home Page Scroll Final.webm', label: 'Scrolling through the RuinenLust home page' },
        },
        {
          type: 'decision',
          id: 'decision-editorial',
          heading: 'Booking and storytelling in one place',
          chose: 'Expeditions, archaeology, events, magazine and shop under one brand and one navigation',
          alternatives: ['A booking-only tool, with stories living elsewhere'],
          why: 'The stories are why people book. Keeping editorial next to reservation means curiosity can turn into a booking without leaving the site.',
        },
        {
          type: 'split',
          kicker: 'Hardhat tours · Hidden histories · Limited slots',
          heading: 'Book an expedition',
          body: [
            'Secure a place on a guided journey into forgotten corners of history. Each expedition offers rare access to restricted ruins, led by experts in the field, with limited availability.',
          ],
          media: { image: { src: 'RLE/logo_color_elements/Slide24.PNG', alt: 'RuinenLust guided expedition discovery and booking screens' } },
        },
        {
          type: 'split',
          reverse: true,
          kicker: 'Archaeological expeditions · Hands-on digs',
          heading: 'Archaeological engagement',
          body: [
            'Join archaeological digs to unearth history firsthand: participate in excavation projects led by experts, discover artifacts and contribute to the exploration and preservation of ancient sites.',
          ],
          media: { video: { src: 'RLE/videos/Videos/Archaeology Unearthed Lore.webm', label: 'Archaeology Unearthed Lore page walkthrough' } },
        },
        {
          type: 'gallery',
          columns: 2,
          images: [
            { src: 'RLE/static_user_flow/Book Excavation User Flow.svg', alt: 'User flow for booking an archaeological excavation', caption: 'Book an excavation — user flow' },
            { src: 'RLE/logo_color_elements/Slide27.PNG', alt: 'RuinenLust archaeological engagement concept screens' },
          ],
        },
        {
          type: 'split',
          kicker: 'Lectures · Symposiums · Historical dialogues',
          heading: 'Exclusive events',
          body: [
            'A calendar of curated events for historians, ruin enthusiasts and the intellectually curious—from expert-led lectures and symposiums to discussions on archaeology, architecture and cultural heritage.',
          ],
          media: { image: { src: 'RLE/static_user_flow/Book Lecture User Flow.svg', alt: 'User flow for discovering and booking an expert lecture' } },
        },
        {
          type: 'split',
          reverse: true,
          kicker: 'Magazine · Chronicles',
          heading: 'A journey through time',
          body: [
            'The magazine explores the histories, hidden stories, and discoveries from each expedition, with scholarly insights, exclusive features, and behind-the-scenes glimpses.',
          ],
          media: { video: { src: 'RLE/videos/Videos/Magazine Scroll.webm', label: 'Scrolling through the RuinenLust magazine' } },
        },
        {
          type: 'split',
          kicker: 'Shop · Curated artifacts & apparel',
          heading: 'Exclusive treasures',
          body: [
            'A collection of handpicked items inspired by archaeology and exploration—from bespoke apparel to unique artifacts, each with a story of history and discovery.',
          ],
          media: { video: { src: 'RLE/videos/Videos/Shop Checkout.webm', label: 'Shop checkout flow' } },
        },
        {
          type: 'compare',
          heading: 'From wireframe to interface',
          before: { src: 'RLE/lowfi/Shop - Checkout.svg', alt: 'Shop checkout page, low-fidelity wireframe' },
          after: { src: 'RLE/hifi/RLE Hifi/Shop/Shop - Checkout.svg', alt: 'Shop checkout page, high-fidelity design' },
        },
        {
          type: 'gallery',
          heading: 'High-fidelity pages',
          columns: 3,
          collapsedAfter: 3,
          images: screens('RuinenLust high-fidelity design', [
            'RLE/hifi/RLE Hifi/Home Pages/1.svg',
            'RLE/hifi/RLE Hifi/Expeditions/Expeditions - Open Expeditions.svg',
            'RLE/hifi/RLE Hifi/Expeditions/Expeditions - Spotlight.svg',
            'RLE/hifi/RLE Hifi/Archaeology/Archaeology - Open Trenches.svg',
            'RLE/hifi/RLE Hifi/Archaeology/Archaeology - Excavate with us.svg',
            'RLE/hifi/RLE Hifi/Events/Events - Forthcoming.svg',
            'RLE/hifi/RLE Hifi/Magazine/RLE Magazine - Current Chronicle.svg',
            'RLE/hifi/RLE Hifi/Shop/Shop - All.svg',
            'RLE/hifi/RLE Hifi/Shop/Shop - Item Ordered.svg',
          ]),
        },
        {
          type: 'image',
          wide: true,
          image: { src: 'RLE/logo_color_elements/Slide29.PNG', alt: 'RuinenLust final website interface presentation' },
        },
      ],
    },
    {
      id: 'next-steps',
      nav: 'Next steps',
      title: 'What I’d test next',
      kicker: 'Deliver',
      blocks: [
        {
          type: 'text',
          body: [
            'RuinenLust taught me to design for two moods at once: the mystery that draws people in, and the clarity they need to commit to a date, a place and a price.',
          ],
        },
        {
          type: 'measure',
          heading: 'How I’d validate it',
          items: [
            { metric: 'Booking completion for an expedition, an excavation and a lecture', why: 'Three flows, one pattern: does it hold up across all of them?' },
            { metric: 'Time to find availability and trip details', why: 'Limited slots only work if people can see them quickly.' },
            { metric: 'Clicks from a magazine story to a related expedition', why: 'Tests whether editorial content really leads into booking.' },
          ],
        },
      ],
    },
  ],
};

import type { Project } from '../types';
import { screens } from '../helpers';

export const brewblitz: Project = {
  slug: 'brewblitz',
  title: 'BrewBlitz',
  tags: ['Mobile product', 'UX/UI', 'Prototype'],
  categories: ['apps'],
  summary:
    'Bringing pickup ordering, home subscriptions, and rewards into one coffee experience designed around busy daily routines.',
  intro:
    'Bringing pickup ordering, home subscriptions, and rewards together for people fitting good coffee into busy routines.',
  cover: { src: 'homepage-covers/brewblitz.jpg', alt: 'BrewBlitz mobile coffee ordering and subscription product concept' },
  hero: { src: 'brewblitz/BrewBlitz_Hero_Landscape.png', alt: 'BrewBlitz coffee ordering app displayed on a phone' },
  accent: '#EBD6B5',
  role: 'Product designer · end to end (UX research, brand identity & UI systems)',
  tools: 'Figma (rebuilt from Adobe XD), Photoshop, Illustrator',
  focus: 'Ordering, subscriptions, loyalty',
  deliverables: 'Research, IA, wireframes, hi-fi prototype and a brand system across app and packaging',
  tldr: {
    problem:
      'Ordering coffee for pickup and replenishing beans at home are separate routines. How could one product make both easier without burying frequent actions in a complex menu?',
    approach:
      'Competitive research, a persona and journey map led to a unified Smart Dashboard, an Order Again shortcut, and one visual system across app, packaging and staff apparel.',
    delivered:
      'Research, IA, wireframes, a high-fidelity interactive prototype and one brand system across app, packaging and staff apparel.',
    next: 'Usability-test the reorder and subscription flows, measuring taps and task success for a repeat order.',
  },
  challenge: 'Make a daily coffee run and a home bean subscription feel like one product.',
  sections: [
    {
      id: 'problem',
      nav: 'The problem',
      title: 'Two coffee routines, one product',
      kicker: 'Overview',
      blocks: [
        {
          type: 'text',
          body: [
            'BrewBlitz explores how home coffee subscriptions and on-the-go ordering could work as one cohesive mobile experience. I led the concept from competitive research and persona development through information architecture, wireframes, brand identity, and a high-fidelity interactive prototype.',
          ],
        },
        {
          type: 'split',
          heading: 'Design goals',
          body: [
            'Make repeat pickup orders quick to find; connect in-store ordering, subscriptions, and rewards; and carry one clear visual system across the experience.',
            'Each goal maps to a validation metric at the end of this case study.',
          ],
          media: { image: { src: 'brewblitz/BrewBlitz_Goals_and_challenges.png', alt: 'BrewBlitz project goals and design challenges' } },
        },
      ],
    },
    {
      id: 'research',
      nav: 'Research',
      title: 'Where subscriptions and cafés don’t meet',
      kicker: 'Discover',
      blocks: [
        {
          type: 'text',
          heading: 'Research insights',
          body: [
            'The competitive review explored a gap between coffee subscription services and cafe ordering experiences. It informed a concept that brings pickup, subscriptions, and rewards into a shared product rather than treating them as unrelated destinations.',
          ],
        },
        {
          type: 'gallery',
          columns: 3,
          images: [
            { src: 'brewblitz/BrewBlitz User Persona.png', alt: 'BrewBlitz target user persona', caption: 'User persona' },
            { src: 'brewblitz/BrewBlitz Competitors.png', alt: 'Competitive review of coffee subscription and cafe ordering products', caption: 'Competitive review' },
            { src: 'brewblitz/BrewBlitz user journey map.png', alt: 'BrewBlitz coffee ordering user journey map', caption: 'Journey map' },
          ],
        },
        {
          type: 'insight',
          heading: 'What the research told me',
          items: [
            {
              insight: 'Coffee subscriptions and café ordering live in separate products.',
              implication: 'One Smart Dashboard manages home brewing and on-the-go habits in one place.',
            },
            {
              insight: 'Frequent actions get buried in complex café menus.',
              implication: 'An Order Again shortcut sits on the dashboard, at the very start of the flow.',
            },
            {
              insight: 'People fit coffee into busy daily routines.',
              implication: 'Navigation is cut to three core areas: pickup, subscriptions and rewards.',
            },
          ],
        },
        {
          type: 'gallery',
          columns: 2,
          images: [
            { src: 'brewblitz/BrewBlitz Site map.png', alt: 'BrewBlitz information architecture and app sitemap', caption: 'Information architecture' },
            { src: 'brewblitz/BrewBlitz lowfi.png', alt: 'Low-fidelity BrewBlitz mobile app wireframes', caption: 'Low-fidelity wireframes' },
          ],
        },
      ],
    },
    {
      id: 'ui-design',
      nav: 'UI design',
      title: 'Designing the fast path',
      kicker: 'Design',
      blocks: [
        {
          type: 'image',
          wide: true,
          image: { src: 'brewblitz/BrewBlitz Quick Order Flow.png', alt: 'BrewBlitz pickup quick-order user flow', caption: 'Quick Order · Global navigation · Order Again' },
        },
        {
          type: 'decision',
          id: 'decision-dashboard',
          heading: 'One dashboard, not two destinations',
          chose: 'A unified Smart Dashboard for pickup, subscriptions and rewards',
          alternatives: ['Separate areas for café ordering and home subscriptions'],
          why: 'The competitive review showed these services treated as unrelated destinations. Bringing them together means the daily routine and the home routine share one starting point.',
        },
        {
          type: 'split',
          heading: 'Navigation',
          body: [
            'I organized the experience around three core areas—in-store pickup, subscriptions, and loyalty—so the main services are easy to locate from the primary navigation.',
          ],
          media: { video: { src: 'brewblitz/Video/Bottom Bar Video V4.mp4', label: 'BrewBlitz bottom navigation in action' } },
        },
        {
          type: 'split',
          reverse: true,
          heading: 'Optimizing the purchase path',
          body: [
            'An Order Again shortcut on the dashboard puts a familiar pickup order at the start of the flow, so a regular can repeat their usual drink straight from the home screen instead of browsing the menu again.',
          ],
          media: { video: { src: 'brewblitz/Video/Pickup_Order_Mockup_V2.mp4', label: 'The Order Again flow, from dashboard to confirmed pickup' } },
        },
        {
          type: 'decision',
          id: 'decision-order-again',
          heading: 'Put the repeat order up front',
          chose: 'An Order Again shortcut on the dashboard',
          alternatives: ['Repeat orders reached by browsing the full menu'],
          why: 'Regulars usually want what they had last time. Surfacing it first shortens the path for the most frequent task without hiding the full menu.',
        },
        {
          type: 'split',
          heading: 'Diversifying revenue: Home Brew',
          body: [
            "Beyond the daily commute, BrewBlitz serves the user's home routine. This flow demonstrates an e-commerce experience for artisanal beans and grounds, with clear flavor profiles and grind selection so the premium brand experience translates to the user's kitchen.",
          ],
          media: { video: { src: 'brewblitz/Video/Homebrew Checkout V3.mp4', label: 'Bean and grind selection and checkout for the home subscription flow' } },
        },
        {
          type: 'split',
          reverse: true,
          heading: 'Rewards that fuel your day',
          body: [
            'Turn every sip into something extra with BrewBlitz Rewards. Redeem points for free drinks, discounts, and member-only perks—designed to make coffee runs even more satisfying.',
          ],
          media: {
            image: { src: 'brewblitz/BrewBlitz Update 12_11_2025/App Screens Presentation BrewBlitz.png', alt: 'BrewBlitz mobile app screen presentation' },
          },
        },
        {
          type: 'compare',
          heading: 'From wireframe to interface',
          before: { src: 'brewblitz/lowfi/Home Lowfi -3 .svg', alt: 'BrewBlitz home screen, low-fidelity wireframe' },
          after: { src: 'brewblitz/highfid/Homepage-10.svg', alt: 'BrewBlitz home screen, high-fidelity design' },
        },
        {
          type: 'gallery',
          heading: 'Low-fidelity wireframes',
          columns: 4,
          collapsedAfter: 4,
          images: screens('BrewBlitz low-fidelity wireframe', [
            'brewblitz/lowfi/Log in Lowfi-1.svg',
            'brewblitz/lowfi/Sign Up Lowfi-2.svg',
            'brewblitz/lowfi/Home Lowfi -3 .svg',
            'brewblitz/lowfi/Rewards Lowfi-4.svg',
            'brewblitz/lowfi/Order Lowfi-5.svg',
            'brewblitz/lowfi/Menu Lowfi-6.svg',
            'brewblitz/lowfi/Coffee Menu Lowfi-7.svg',
            'brewblitz/lowfi/Cart Lowfi-8.svg',
            'brewblitz/lowfi/Enter Card Details Lowfi-9.svg',
            'brewblitz/lowfi/Checkout Lowfi-10.svg',
            'brewblitz/lowfi/Pickup Order Placed Lowfi-11.svg',
            'brewblitz/lowfi/Subscription  Order Placed Lowfi-11.svg',
          ]),
        },
        {
          type: 'gallery',
          heading: 'High-fidelity screens',
          columns: 4,
          collapsedAfter: 4,
          images: screens('BrewBlitz high-fidelity design', [
            'brewblitz/highfid/LOADING SCREEN - THEME TAN- 0.svg',
            'brewblitz/highfid/Log in -1 .svg',
            'brewblitz/highfid/Homepage-10.svg',
            'brewblitz/highfid/Rewards - 11.svg',
            'brewblitz/highfid/Brew Yourself Menu-14.svg',
            'brewblitz/highfid/Classic Blitz - 1.svg',
            'brewblitz/highfid/Meal Deals Menu-15.svg',
            'brewblitz/highfid/Coffee Menu-16.svg',
            'brewblitz/highfid/Iced Original  - 1.svg',
            'brewblitz/highfid/Look for pickup location.svg',
            'brewblitz/highfid/Your order-20.svg',
            'brewblitz/highfid/Order Placed Animation/Order Placed Animation - 6.svg',
          ]),
        },
      ],
    },
    {
      id: 'identity',
      nav: 'Identity & brand',
      title: 'An artisanal brand that moves fast',
      kicker: 'Identity',
      blocks: [
        {
          type: 'text',
          heading: 'Logo · Icon · Color palette · Type',
          body: [
            'To support the product concept, I developed a visual language that balances artisanal coffee cues with the clarity and speed expected of a mobile utility.',
          ],
        },
        {
          type: 'gallery',
          columns: 2,
          images: [
            { src: 'brewblitz/BrewBlitz Case Study (Thesis) -V3/Slide4.PNG', alt: 'BrewBlitz logo and identity exploration' },
            { src: 'brewblitz/BrewBlitz Case Study (Thesis) -V3/Slide3.PNG', alt: 'BrewBlitz brand mark and graphic elements' },
            { src: 'brewblitz/BrewBlitz Color & Typography.png', alt: 'BrewBlitz color palette and typography' },
            { src: 'brewblitz/BrewBlitz Component Library.png', alt: 'BrewBlitz reusable interface components' },
          ],
        },
        {
          type: 'image',
          wide: true,
          image: { src: 'brewblitz/BrewBlitz Case Study (Thesis) -V3/Slide7.PNG', alt: 'BrewBlitz brand applications across packaging and merchandise' },
        },
        {
          type: 'list',
          heading: 'Brand at scale',
          items: [
            {
              title: 'Functional packaging',
              body: 'Tote bags and coffee carriers use the minimalist espresso and cream palette to keep a high-end look in public, turning every pickup into brand building.',
            },
            {
              title: 'Direct to consumer',
              body: "Subscription packaging carries QR codes that link back to the app's Reorder section, bridging physical consumption and digital management.",
            },
            {
              title: 'Internal culture',
              body: 'Staff uniforms use high-contrast Action Teal on the sleeves so employees are easy to spot for users rushing in for a Quick Order.',
            },
          ],
        },
        {
          type: 'decision',
          id: 'decision-action-teal',
          heading: 'A functional color for staff',
          chose: 'High-contrast Action Teal on staff sleeves',
          alternatives: ['Staff apparel in the core espresso and cream palette'],
          why: 'The brand palette is calm by design. A single high-contrast accent makes staff easy to find for someone rushing in for a Quick Order, so the brand works for speed as well as mood.',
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
            'This project pushed me to think beyond a single interface and design for a brand that lives across app, packaging, and physical space. The central challenge was balancing an artisanal feel with the speed and simplicity expected in the Quick Order and Home Brew flows.',
            'Next, I would test the ordering and subscription flows with users, then refine the hierarchy and interaction details based on observed friction.',
          ],
        },
        {
          type: 'measure',
          heading: 'How I’d validate it',
          intro: 'The prototype is ready for testing. These are the signals I’d measure first:',
          items: [
            { metric: 'Taps to repeat a usual pickup order', why: 'Tests whether Order Again really shortens the most frequent task.' },
            { metric: 'Unaided task success: start a bean subscription', why: 'Checks that Home Brew is findable from the three-area navigation.' },
            { metric: 'First-click accuracy across pickup, subscriptions and rewards', why: 'Shows whether the three core areas read as distinct places.' },
          ],
        },
        {
          type: 'image',
          image: { src: 'brewblitz/BrewBlitz Update 12_11_2025/Slide21.PNG', alt: 'BrewBlitz project reflection and next-step visual' },
        },
      ],
    },
  ],
};

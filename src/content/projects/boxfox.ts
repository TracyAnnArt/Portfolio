import type { Project } from '../types';

export const boxfox: Project = {
  slug: 'boxfox',
  title: 'BoxFox',
  tags: ['Mobile product', 'Brand identity', 'UX/UI'],
  categories: ['apps', 'brand', 'research'],
  summary: 'One calm place to follow every delivery, whichever carrier has it, with two foxes who track and notify.',
  intro: 'Multi-carrier package tracking, designed to feel calm and trustworthy.',
  cover: { src: 'BoxFox/BoxFox hero.png', alt: 'BoxFox app on a phone, showing a delivered parcel and Vixie the fox' },
  hero: { src: 'BoxFox/BoxFox hero.png', alt: 'BoxFox Delivered screen on a phone, with one delivered parcel and Vixie the fox looking out for more' },
  accent: '#F4EFE9',
  role: 'Brand identity, logo, UX/UI design',
  tools: 'Figma, Adobe Illustrator',
  focus: 'Tracking, notifications, user trust',
  deliverables: 'Research, information architecture, wireframes, a brand system and final UI in light and dark themes',
  tldr: {
    problem:
      'Tracking information is scattered across emails and carrier apps, each in its own format. People feel uncertain and overloaded at the same time.',
    approach:
      'A survey, a persona and a review of five tracking apps shaped one multi-carrier home screen, alerts people control and a friendly brand voice. A second survey on the wireframes guided the revisions.',
    delivered:
      'Competitive analysis, persona, journey map, site map, two rounds of wireframes, a brand system and final screens for adding, tracking and managing parcels.',
    next: 'Run task-based sessions on the final screens, and explore motion that makes interactive elements and status changes clearer.',
  },
  challenge: 'Show every delivery clearly, without adding to the noise.',
  sections: [
    {
      id: 'problem',
      nav: 'The problem',
      title: 'One calm place for every delivery',
      kicker: 'Overview',
      blocks: [
        {
          type: 'text',
          body: [
            'Packages arrive from many carriers, and each one reports progress in its own app, email and vocabulary. How could one calm app show every delivery clearly, so people can trust it without being overwhelmed?',
            'BoxFox is a concept for that app. It had to work for someone tracking one package or many, and feel dependable enough for something people are waiting on.',
          ],
        },
        {
          type: 'list',
          heading: 'What it had to do',
          items: [
            { title: 'Centralize tracking', body: 'Follow packages from any carrier in one place.' },
            { title: 'Reduce friction', body: 'Make checking a delivery quick and effortless.' },
            { title: 'Increase reliability', body: 'Present updates clearly, so people can trust what they see.' },
            { title: 'Feel welcoming', body: 'Use the mascots, Pax and Vixie, without distracting from tracking.' },
            { title: 'Earn a return visit', body: 'Be the place to look whenever a delivery is expected.' },
          ],
        },
      ],
    },
    {
      id: 'research',
      nav: 'Research',
      title: 'Uncertain and overloaded at once',
      kicker: 'Discover',
      blocks: [
        {
          type: 'text',
          body: [
            'I surveyed people about waiting for parcels. Two problems pulled in opposite directions: too little information about their delivery, and too many messages about it.',
          ],
        },
        {
          type: 'chart',
          heading: 'How people feel while waiting for a parcel',
          items: [
            { label: 'Curious', percent: 30 },
            { label: 'Anxious', percent: 30 },
            { label: 'Calm', percent: 20 },
            { label: 'Impatient', percent: 16 },
            { label: 'Indifferent', percent: 4 },
          ],
          note: 'Only one in five feel calm. That gap is what BoxFox set out to close.',
        },
        {
          type: 'chart',
          heading: 'Which updates people want',
          items: [
            { label: 'Only important changes', percent: 50 },
            { label: 'Every update', percent: 30 },
            { label: 'None, I check manually', percent: 10 },
          ],
          note: 'The other option was “Only when delivered.”',
        },
        {
          type: 'insight',
          heading: 'What the research told me',
          items: [
            {
              insight: 'When a parcel is delayed, having no arrival date frustrates people most. Not knowing why comes second.',
              implication: 'The expected date and time sit at the top of the tracking screen, above a three-stage progress line.',
            },
            {
              insight: 'Too many alerts are a problem too, and people want different amounts.',
              implication: 'Each type of update has its own switch, so people choose what reaches them.',
            },
            {
              insight: 'People want a calm, uncluttered experience without ads, in plain words rather than shipping jargon.',
              implication: 'An ad-free interface with short, plain status words: Shipping, Shipped, Delivered.',
            },
          ],
        },
        {
          type: 'text',
          kicker: 'Persona',
          heading: 'Sam Carter, 32, small business owner',
          body: [
            'Sam lives in a world of incoming packages: some personal, some for work, some surprises and some time-sensitive. Tracking numbers are spread across emails and apps, and delivery windows are unclear.',
            'Sam wants to know what’s arriving and when, on one calm dashboard, without wrestling with ads, clutter or walls of text.',
          ],
        },
        {
          type: 'journey',
          heading: 'Follow Sam’s first delivery',
          intro: 'Choose a stop to see what happens there, how Sam feels and what the design could do about it.',
          runner: {
            start: 'BoxFox/Pax/Pax shipping.svg',
            moving: 'BoxFox/Pax/Pax shipped.svg',
            end: 'BoxFox/Pax/Pax delivered.svg',
          },
          stops: [
            {
              name: 'Discovery',
              action: 'Sam hears about BoxFox from a friend or the app store',
              tasks: ['Notices the promise of stress-free tracking', 'Sees Pax and Vixie in the previews', 'Downloads BoxFox'],
              feeling: 'Curious',
              opportunity: 'Lead with peace of mind, and a quick animation of Pax dashing with a box.',
            },
            {
              name: 'Onboarding',
              action: 'Sam opens the app for the first time',
              tasks: ['Signs up', 'Skims the intro screens', 'Learns that Pax tracks and Vixie notifies'],
              feeling: 'Reassured',
              opportunity: 'Short, friendly microcopy from Pax and Vixie that confirms setup is done.',
            },
            {
              name: 'First package',
              action: 'Sam adds a first package',
              tasks: ['Enters the tracking number', 'Selects the carrier', 'Names the package'],
              feeling: 'Accomplished',
              opportunity: 'Detect the carrier automatically, then confirm success in a friendly way.',
            },
            {
              name: 'Tracking',
              action: 'Sam checks progress and receives updates',
              tasks: ['Views the package timeline', 'Checks the current status', 'Gets push notifications from Vixie'],
              feeling: 'Calm, in control',
              opportunity: 'Visual progress instead of dense text, and an optional quiet mode.',
            },
            {
              name: 'A delay',
              action: 'Sam notices a delay or status change',
              tasks: ['Reads the delay explanation', 'Checks the expected delivery date', 'Reviews carrier info or tips'],
              feeling: 'Concerned but reassured',
              opportunity: 'Explain what happened in plain language, in a reassuring tone.',
            },
            {
              name: 'Delivered',
              action: 'Sam confirms the delivery',
              tasks: ['Sees the delivered status', 'Receives the final notification', 'Finds the package at the front door'],
              feeling: 'Satisfied, relieved',
              opportunity: 'A small celebration from Pax, and the option to archive the parcel.',
            },
          ],
        },
      ],
    },
    {
      id: 'competitive-analysis',
      nav: 'Competitive analysis',
      title: 'Five apps, five gaps',
      kicker: 'Discover',
      blocks: [
        {
          type: 'text',
          body: [
            'I reviewed five tracking apps. Each has a clear strength, from 17Track’s 1,000+ carriers to Parcel’s clean, simple design. Each also leaves a gap that helped define what BoxFox should be.',
          ],
        },
        {
          type: 'list',
          items: [
            { title: '17Track', body: 'Ad-heavy and cluttered. BoxFox aims for a clean, ad-free interface.' },
            { title: 'AfterShip', body: 'Business features and upsells crowd the experience. BoxFox focuses only on the person waiting.' },
            { title: 'Parcel', body: 'Paywalled notifications, and iOS only. BoxFox is meant for every platform, with alerts included.' },
            { title: 'Parcel Track', body: 'Not always real time, and some features are paid. BoxFox is planned to be free for everyone.' },
            { title: 'Shop by Shopify', body: 'Limited to Shopify and partner stores, with privacy concerns. BoxFox is conceived as privacy-first, for any package.' },
          ],
        },
      ],
    },
    {
      id: 'structure-testing',
      nav: 'Structure and testing',
      title: 'A simple core, tested early',
      kicker: 'Define',
      blocks: [
        {
          type: 'image',
          image: {
            src: 'BoxFox/Brand/Site map.png',
            alt: 'BoxFox site map: Home leads to Settings, Shipped, Delivered and Add Parcel. Settings holds Notifications, Common Questions, Contact Us and Privacy Statement',
            caption: 'Site map: everything about parcels is one step from Home',
          },
        },
        {
          type: 'decision',
          id: 'decision-one-list',
          heading: 'One list for every carrier',
          chose: 'A single multi-carrier home screen',
          alternatives: ['Separate tracking for each carrier'],
          why: 'The research showed that fragmented, carrier-by-carrier tracking is what frustrates people. One list answers “where are my parcels?” in one look.',
        },
        {
          type: 'insight',
          heading: 'What the wireframe survey told me',
          items: [
            {
              insight: 'Most participants understood BoxFox as one place to track packages, even without visual styling.',
              implication: 'I kept the core flow as it was, and moved on without restructuring it.',
            },
            {
              insight: 'Where there was confusion, it centered on secondary screens such as notifications and settings.',
              implication: 'I regrouped Settings, so it holds preferences and help rather than parcels.',
            },
            {
              insight: 'Some interactive elements didn’t look interactive, and some icons caused hesitation.',
              implication: 'Every tracking stage pairs its picture with a written label. The remaining icons are what I’d test next.',
            },
          ],
        },
        {
          type: 'gallery',
          heading: 'One screen, three rounds',
          columns: 3,
          images: [
            {
              src: 'BoxFox/Low-fi/Original - Parcel details.svg',
              alt: 'Original parcel details wireframe: a map above the tracking number, courier, status and current location',
              caption: '1. Original: a map and four lines of text',
            },
            {
              src: 'BoxFox/Low-fi/Revisit - Parcel details.svg',
              alt: 'Revised parcel details wireframe: the expected date comes first, then a map and a three-stage progress line',
              caption: '2. Revisit: the arrival time moves up, and progress becomes visible',
            },
            {
              src: 'BoxFox/Hi-fi/Parcel tracking - shipped.png',
              alt: 'Final parcel tracking screen: expected date, map and a green progress line at Shipped, with Pax running',
              caption: '3. Final: Pax runs the route',
            },
          ],
        },
        {
          type: 'list',
          heading: 'What changed between rounds',
          items: [
            { title: 'Four tabs became two', body: 'All, To Be Shipped, Shipping and Delivered became Shipped and Delivered.' },
            { title: 'History left Settings', body: 'Past parcels now live under Delivered, on the home screen.' },
            { title: 'FAQ’s became Common Questions', body: 'A plainer label, with answers written in the BoxFox voice.' },
            { title: 'Errors got a design', body: 'New Parcel, Log in and Sign up now show what went wrong, and where.' },
          ],
        },
        {
          type: 'gallery',
          heading: 'Low-fidelity wireframes',
          columns: 4,
          collapsedAfter: 4,
          images: [
            { src: 'BoxFox/Low-fi/Original - Home.svg', alt: 'Original home wireframe with four tabs above a list of parcels', caption: 'Home, original' },
            { src: 'BoxFox/Low-fi/Revisit - Home, shipments.svg', alt: 'Revised home wireframe with two tabs, Shipped and Delivered, above a list of parcels', caption: 'Home, revisit' },
            { src: 'BoxFox/Low-fi/Original - History.svg', alt: 'Original wireframe with parcel history inside Settings', caption: 'History, original' },
            { src: 'BoxFox/Low-fi/Revisit - Home, delivered.svg', alt: 'Revised wireframe with past parcels under the Delivered tab', caption: 'Delivered, revisit' },
            { src: 'BoxFox/Low-fi/Original - New parcel.svg', alt: 'New parcel wireframe with tracking number, courier and optional title fields', caption: 'New parcel, original' },
            { src: 'BoxFox/Low-fi/Revisit - New parcel, not found.svg', alt: 'New parcel wireframe with a parcel not found message and a highlighted tracking number field', caption: 'New parcel error, revisit' },
            { src: 'BoxFox/Low-fi/Original - Notifications.svg', alt: 'Original notifications wireframe with five switches inside Settings', caption: 'Notifications, original' },
            { src: 'BoxFox/Low-fi/Revisit - Notifications.svg', alt: 'Revised notifications wireframe with larger rows and orange switches', caption: 'Notifications, revisit' },
          ],
        },
      ],
    },
    {
      id: 'brand',
      nav: 'Brand',
      title: 'A calm, dependable voice',
      kicker: 'Identity',
      blocks: [
        {
          type: 'split',
          heading: 'Clear, honest, reassuring',
          body: [
            'BoxFox speaks in a clear, trustworthy and efficient voice that keeps people in control. Its line is “Track with confidence.”',
            'The logo carries the idea without explaining it: each “o” is a parcel, sealed with a strip of green tape.',
          ],
          media: { image: { src: 'BoxFox/Brand/BoxFox logo.png', alt: 'BoxFox logo, with both letter o’s drawn as brown parcels sealed with green tape' } },
        },
        {
          type: 'gallery',
          heading: 'Meet the foxes',
          columns: 2,
          images: [
            {
              src: 'BoxFox/Brand/Pax Dash.png',
              alt: 'Pax Dash, a bright orange fox sitting and facing forward',
              caption: 'Pax tracks. Fast, minimal, playful, confident, silent.',
            },
            {
              src: 'BoxFox/Brand/Vixie Dash.png',
              alt: 'Vixie Dash, a deeper orange fox with a green bow, looking over one shoulder',
              caption: 'Vixie notifies. Calm, informative, warm, supportive, verbal.',
            },
          ],
        },
        {
          type: 'decision',
          id: 'decision-mascots',
          heading: 'Pax and Vixie each have one job',
          chose: 'Pax tracks and Vixie notifies',
          alternatives: ['Mascots as decoration only'],
          why: 'Giving each mascot a clear role keeps the personality useful, not distracting. Pax shows movement on the tracking screen; Vixie does the talking when there’s something to say.',
        },
        {
          type: 'swatches',
          heading: 'Color, from parcels and foxes',
          groups: [
            {
              name: 'Brand',
              colors: [
                { name: 'Pax Orange', hex: '#E85C2A', use: 'Main actions' },
                { name: 'Vixie Orange', hex: '#C84E2A', use: 'Pressed actions' },
                { name: 'Parcel Brown', hex: '#8A5E3B', use: 'Logo' },
                { name: 'Fox White', hex: '#F4EFE9', use: 'Light theme' },
              ],
            },
            {
              name: 'Neutral',
              colors: [
                { name: 'Text Gray', hex: '#2F2F2F', use: 'Text' },
                { name: 'Darkmode Gray', hex: '#232323', use: 'Dark theme' },
                { name: 'Outline Gray', hex: '#5E5E5E', use: 'Outlines' },
              ],
            },
            {
              name: 'Status',
              colors: [
                { name: 'Forest Green', hex: '#4F8A6D', use: 'Progress' },
                { name: 'Caution Yellow', hex: '#F4B400', use: 'Caution' },
                { name: 'Stop Red', hex: '#D64545', use: 'Errors' },
              ],
            },
          ],
        },
        {
          type: 'image',
          image: {
            src: 'BoxFox/Brand/Typography.png',
            alt: 'BoxFox typography: Amiko for body text and Merriweather for headings, shown at 25, 20, 18 and 15 points',
            caption: 'Amiko for body text, Merriweather for headings',
          },
        },
        {
          type: 'image',
          image: {
            src: 'BoxFox/Brand/Component library.png',
            alt: 'BoxFox component library: accordion rows, tabs, switches and buttons, each in its default and active states',
            caption: 'Components, each drawn with its states',
          },
        },
      ],
    },
    {
      id: 'ui-design',
      nav: 'UI design',
      title: 'Every parcel, at a glance',
      kicker: 'Design',
      blocks: [
        {
          type: 'split',
          kicker: 'Home',
          heading: 'All shipments in one list',
          body: [
            'The dashboard shows every active shipment, whichever carrier has it. The name, courier and status sit on each row, and the + button is always within reach.',
          ],
          media: {
            image: { src: 'BoxFox/Hi-fi/Home - active shipments mockup.png', alt: 'BoxFox home screen in the dark theme, listing four active shipments with courier and status' },
          },
        },
        {
          type: 'split',
          reverse: true,
          kicker: 'Empty states',
          heading: 'Nothing to track, nothing to worry about',
          body: [
            'With no shipments yet, Vixie naps and points to the + button. When the last delivery is in, she keeps watch and says so.',
            'An empty screen could look like something broke. Here it reads as good news.',
          ],
          media: {
            screens: [
              { src: 'BoxFox/Hi-fi/Home - no shipments.svg', alt: 'Empty Shipped tab: Vixie sleeping above the message “Vixie Dash doesn’t see any shipments. To start tracking press +”', caption: 'No shipments yet' },
              { src: 'BoxFox/Hi-fi/Home - delivered.png', alt: 'Delivered tab with one parcel: Vixie looking out above the message “That’s all of the deliveries Vixie Dash sees”', caption: 'All delivered' },
            ],
          },
        },
        {
          type: 'split',
          kicker: 'Add parcel',
          heading: 'Three fields, one optional',
          body: [
            'Enter a tracking number, add the courier and give the parcel a name if it helps.',
            'If the number isn’t found, the field is outlined in red and the message says what to do next: check the number, and Vixie will look again.',
          ],
          media: {
            screens: [
              { src: 'BoxFox/Hi-fi/New parcel.svg', alt: 'New Parcel form with tracking number, courier and optional title fields, and a Track button', caption: 'New parcel' },
              { src: 'BoxFox/Hi-fi/New parcel - not found.svg', alt: 'New Parcel form with a red outline on the tracking number and the message “Parcel not found, check your tracking number and Vixie will look again”', caption: 'Parcel not found' },
            ],
          },
        },
        {
          type: 'gallery',
          heading: 'Tracking: watch Pax make the trip',
          columns: 3,
          images: [
            { src: 'BoxFox/Hi-fi/Parcel tracking - shipping.png', alt: 'Parcel tracking at the first stage, Shipping: one green dot, with Pax setting off', caption: 'Shipping' },
            { src: 'BoxFox/Hi-fi/Parcel tracking - shipped.png', alt: 'Parcel tracking at the second stage, Shipped: two green dots, with Pax at full stretch', caption: 'Shipped' },
            { src: 'BoxFox/Hi-fi/Parcel tracking - delivered.png', alt: 'Parcel tracking at the final stage, Delivered: three green dots, with Pax sitting down', caption: 'Delivered' },
          ],
        },
        {
          type: 'split',
          kicker: 'Notifications',
          heading: 'Choose what reaches you',
          body: [
            'Five switches cover the moments that matter: in transit, out for delivery, delivered, exceptions and email updates. Someone who wants every update and someone who only wants the last one can use the same screen.',
          ],
          media: {
            screens: [
              { src: 'BoxFox/Hi-fi/Notifications.svg', alt: 'Notification settings in the light theme with five switches turned on', caption: 'Light' },
              { src: 'BoxFox/Hi-fi/Notifications, dark.svg', alt: 'Notification settings in the dark theme with five switches turned on', caption: 'Dark' },
            ],
          },
        },
        {
          type: 'decision',
          id: 'decision-notifications',
          heading: 'Smart notifications, not constant alerts',
          chose: 'People choose which updates they receive',
          alternatives: ['Every update sent automatically'],
          why: 'Half of the people surveyed want only important changes, and too many alerts add to the overload they already feel.',
        },
        {
          type: 'compare',
          heading: 'From wireframe to interface',
          before: { src: 'BoxFox/Low-fi/Revisit - Parcel details.svg', alt: 'Parcel details, low-fidelity wireframe', caption: 'Wireframe' },
          after: { src: 'BoxFox/Hi-fi/Parcel tracking - delivered.png', alt: 'Parcel tracking, high-fidelity design', caption: 'Final' },
        },
        {
          type: 'gallery',
          heading: 'More screens, light and dark',
          columns: 4,
          collapsedAfter: 4,
          images: [
            { src: 'BoxFox/Hi-fi/Home - nothing delivered yet.svg', alt: 'Empty Delivered tab: Vixie sleeping until Pax has delivered a shipment', caption: 'Nothing delivered yet' },
            { src: 'BoxFox/Hi-fi/Common questions.png', alt: 'Common Questions open in Settings, with answers written in the BoxFox voice', caption: 'Common questions' },
            { src: 'BoxFox/Hi-fi/Parcel tracking - shipped, dark.png', alt: 'Parcel tracking at the Shipped stage in the dark theme', caption: 'Shipped, dark' },
            { src: 'BoxFox/Hi-fi/Home - no shipments, dark.svg', alt: 'Empty Shipped tab with Vixie sleeping, in the dark theme', caption: 'No shipments, dark' },
            { src: 'BoxFox/Hi-fi/Settings.svg', alt: 'Settings with Pax as the profile picture, four menu rows and a theme switch', caption: 'Settings' },
            { src: 'BoxFox/Hi-fi/Log in.svg', alt: 'Log in form with username and password', caption: 'Log in' },
            { src: 'BoxFox/Hi-fi/Sign up.svg', alt: 'Sign up form with Apple, Google and email options', caption: 'Sign up' },
            { src: 'BoxFox/Hi-fi/Home - delivered, dark.png', alt: 'Delivered tab with one parcel and Vixie, in the dark theme', caption: 'Delivered, dark' },
            { src: 'BoxFox/Hi-fi/New parcel, dark.svg', alt: 'New Parcel form in the dark theme', caption: 'New parcel, dark' },
            { src: 'BoxFox/Hi-fi/New parcel - not found, dark.svg', alt: 'New Parcel form with a parcel not found message, in the dark theme', caption: 'Not found, dark' },
            { src: 'BoxFox/Hi-fi/Parcel tracking - delivered, dark.png', alt: 'Parcel tracking at the Delivered stage in the dark theme', caption: 'Parcel delivered, dark' },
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
            // Drafted from the project files; Tracy to approve or edit.
            'The hardest part of BoxFox was deciding how much fox to put in it. People wait for parcels feeling curious or anxious, so the personality had to reassure without getting in the way of the status. Giving each mascot one job settled it: Pax shows progress, Vixie does the talking, and the tracking information always comes first.',
            'Next, I would design the delay itself: a plain-language explanation of what happened and what to expect. Not knowing why was one of the biggest frustrations people reported. I’d also explore motion for progress between stages, and a short Pax or Vixie moment at delivery.',
          ],
        },
        {
          type: 'measure',
          heading: 'How I’d validate it',
          intro: 'The wireframe survey showed that people understood the idea. Task-based sessions on the final screens would show whether they can use it:',
          items: [
            { metric: 'Time to add a parcel', why: 'It’s the first thing anyone does, and the easiest place to lose them.' },
            { metric: 'Taps to find a delivery’s status', why: 'Tests whether one list really does make checking quick.' },
            { metric: 'Icon recognition without labels', why: 'Follows up on the icons that caused hesitation in the wireframes.' },
            { metric: 'Unaided success changing one alert', why: 'Control over notifications only helps if people can find it.' },
          ],
        },
      ],
    },
  ],
};

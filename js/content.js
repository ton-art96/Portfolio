/* Site content. Case study text is copied from the Figma section
   "Case Studies - Light Edit (draft)". Edit text here; layout lives in site.js and site.css. */

window.SITE = {
  // Fill these in before launch. Empty values hide their button.
  email: 'a.romerodesigns@gmail.com',        // e.g. 'hello@yourdomain.com'
  linkedin: 'https://www.linkedin.com/in/tonromero/',      // e.g. 'https://www.linkedin.com/in/your-name/'
  resume: 'Ton-Romero-Resume.pdf'          // e.g. 'ton-romero-resume.pdf' (put the PDF in the site folder)
};

const DXC = 'Project disclaimer: This case study reflects work performed during my employment at DXC Technology. Intellectual property is owned by DXC.';

window.CASES = [
  {
    id: 'field-review',
    title: 'Vision Pro Field Review',
    tag: 'Apple Vision Pro · Spatial app',
    eyebrow: 'Case study · Apple Vision Pro',
    lede: 'A shared 3D space where field geologists and remote experts review mine scans and 360 footage together.',
    hero: ['img/fr-hero.jpg', 'The tabletop terrain model with colour-coded notes and pins, in visionOS glass windows.', 1200 / 682],
    pos: '50% 30%',
    ov: 'Geology teams on site capture new scans and video every day, but the experts who need to review them are often somewhere else. I designed the UI and user flow for a Vision Pro app that lets both groups explore that data together, in the same space.',
    meta: [['Role', 'UI/UX Designer'], ['Timeline', '6 Weeks'], ['Tools', 'Figma'], ['Deliverables', 'User Flow, Wireframes, UI, Animated Prototype']],
    secs: [
      { h: 'The brief', p: ['A global mining company needed its field teams and remote experts to examine 3D scans and 360 video together, as the work was happening.', 'Annotation wasn’t in the original ask. It came out of ideation sessions with the client.'],
        imgs: [['img/fr-flow.jpg', 'User flow overview from project selection to the 360 view.', 1200 / 279]],
        cap: 'From choosing a project, to the 3D model, to the 360 view.' },
      { h: 'Visual direction', p: ['Our users already knew Vision Pro, so there was no reason to make them learn a new visual language.', 'We kept the UI close to native visionOS: glass windows, a familiar toolbar and standard navigation.'],
        imgs: [['img/fr-welcome.jpg', 'Welcome screen.', 588 / 334], ['img/fr-recent.jpg', 'Recent Projects screen.', 588 / 334]],
        cap: 'Native patterns keep the learning curve close to zero.' },
      { h: 'Notes and pins', p: ['Notes belong to the project and are split into 3D Model Notes and Panoramic Notes. On video, they can mark exact timestamps.', 'Pins belong to a specific location on the model.'],
        imgs: [['img/fr-notes1.jpg', 'Notes window beside the 3D model.', 588 / 334], ['img/fr-notes2.jpg', 'A note open on the 3D model.', 588 / 334]],
        cap: '3D Model Notes and Panoramic Notes, kept separate.' },
      { h: 'Pins as a way in', p: ['Selecting a pin takes you from the tabletop model to a first-person view at that spot.', 'The toolbar stays the same in both views, so switching scale never means relearning controls.'],
        imgs: [['img/fr-pin1.jpg', 'Pins on the tabletop model.', 588 / 334], ['img/fr-pin2.jpg', 'First-person view at a pinned spot.', 588 / 334]],
        cap: 'Tap a pin on the model to drop into a first-person view of that spot.' },
      { h: 'Height map', p: ['A colour toggle turns the model into a height map, the same colour-coded elevation geologists already read on flat maps.'],
        imgs: [['img/fr-height.jpg', 'The terrain model shown as a colour height map.', 1200 / 682]],
        cap: 'The same terrain, read as elevation.' },
      { h: 'Keeping it readable', p: ['The hardest part was showing many notes without covering the model.', 'On the model, notes collapse into icons. In first-person view, pins show only the note’s title. Full details are one tap away.'],
        imgs: [['img/fr-read1.jpg', 'Title-only pins in first-person view.', 610 / 322], ['img/fr-read2.jpg', 'Notes condensed into compact icons on the model.', 566 / 322]],
        cap: 'Title-only pins in first person, and notes condensed into compact icons on the model.' },
      { h: 'Shared sessions', p: ['SharePlay sits in the toolbar, so teams can start a shared session before a call and look at the same model together.'] },
      { h: 'Testing on device', p: ['Our developers built iterative drafts so we could check each one in the headset: how it felt, whether it worked and whether it was easy to use.', 'The animated prototype showed the motion I wanted added once the core functions were in place.'],
        imgs: [['img/fr-video.jpg', '360 video playback of a mine site with the toolbar below.', 1200 / 682]],
        cap: '360 video playback, refined across on-device builds.' },
      { h: 'Outcome', p: ['The app is fully built and the client was happy with the result.', 'We’ve since started a separate mining simulation app for them, and they plan to bring us back for future projects.'] }
    ]
  },
  {
    id: 'financial-transparency-portal',
    title: 'Financial Transparency Portal',
    tag: 'Data dashboard · Web',
    eyebrow: 'Case study · Data dashboard',
    lede: 'A KPI dashboard that gives municipal finance stakeholders a single, reliable view of payments from a German energy network operator.',
    hero: ['img/fi-hero.jpg', 'Financial Report: Payment Overview, with a stacked bar chart across three years and KPI cards by category.', 1200 / 1054],
    pos: '50% 0',
    light: 1,
    ov: 'Local municipalities in Germany often struggle to communicate complex financial data to the public. I designed a KPI-driven dashboard that turns dense regional payments into a scannable, interactive experience.',
    dis: DXC,
    meta: [['Role', 'Lead UI/UX Designer'], ['Timeline', '8 Weeks'], ['Tools', 'Figma, Azure DevOps, WebAIM'], ['Deliverables', 'Interactive Prototypes, Technical Handoff Documentation']],
    secs: [
      { h: 'The problem', p: ['Municipal staff receive payments from network operators across many categories: concession fees, trade taxes, dividends and regional funding.', 'None of it landed in one place, so reconciling it meant chasing PDFs across disconnected systems.'] },
      { h: 'The brief', p: ['A central platform where a German DSO uploads financial data by municipality, and finance stakeholders can see what they were owed and what actually arrived.', 'No automated imports and no real-time sync. Just clean, reliable visibility.'] },
      { h: 'Designing for missing data', p: ['Staff uploaded CSVs by hand, so missing entries were normal, not an edge case.', 'The real challenge was keeping the interface useful when data was incomplete, because an empty screen reads as broken.'],
        imgs: [['img/fi-nodata.jpg', 'The dashboard in its no data state.', 595 / 334], ['img/fi-loading.jpg', 'The dashboard while data loads.', 581 / 334]],
        cap: 'The no data and loading states, designed before any real data arrived.' },
      { h: 'Dashboard hierarchy', p: ['Users arrive with one question: what has been paid, and how does this year compare to last?', 'A multi-year stacked bar chart answers that at a glance. Each KPI card then opens a category for more detail.'],
        imgs: [['img/fi-chart.jpg', 'Multi-year stacked bar chart.', 519 / 210], ['img/fi-kpi.jpg', 'KPI cards by payment category.', 657 / 210]],
        cap: 'Orient first, then investigate.' },
      { h: 'Chart interactions', p: ['Users can isolate categories from the legend, or hover a bar for exact values.', 'Subtle border shifts and tooltips keep the focus on the data.'],
        imgs: [['img/fi-legend.jpg', 'One category isolated from the legend.', 588 / 345], ['img/fi-hover.jpg', 'Tooltip with exact values on hover.', 588 / 345]],
        cap: 'Legend filtering and hover tooltips.' },
      { h: 'Detail modals', p: ['Tabs inside each modal switch between Electricity and Gas and show historical tables, without losing your place on the dashboard.'],
        imgs: [['img/fi-elec.jpg', 'Category modal on the Electricity tab.', 588 / 327], ['img/fi-gas.jpg', 'Category modal on the Gas tab.', 588 / 327]],
        cap: 'One modal, two tabs: Electricity and Gas, each with its own history.' },
      { h: 'Empty states', p: ['When a category has no data, the card shows a call to action instead of a blank space.', 'A missing entry becomes a next step.'],
        imgs: [['img/fi-empty.jpg', 'Dashboard with empty category cards showing calls to action.', 672 / 590], ['img/fi-emptymodal.jpg', 'A modal with no data and a next step.', 504 / 590]],
        cap: 'The dashboard and a modal with no data, each pointing to a next step.' },
      { h: 'Accessibility', p: ['I audited the DSO’s brand colours with WebAIM and reached a contrast ratio of 15.95:1.', 'For a government-adjacent product, readability was a baseline, not a nice-to-have.'] },
      { h: 'Outcome', p: ['The portal is in development, with high-fidelity prototypes covering every state, interaction and transition.', 'The team asked me to stay on, and the design set a new internal standard for the DSO’s regional financial reporting.'] }
    ]
  },
  {
    id: 'vision-pro-tour',
    title: 'Vision Pro Tour',
    tag: 'Apple Vision Pro · Spatial UI',
    eyebrow: 'Case study · Apple Vision Pro',
    lede: 'A game-inspired UI system for a pharmaceutical VR experience on Apple Vision Pro.',
    hero: ['img/to-hero.jpg', 'The Building 12 Virtual Tour title screen in a blue and white game style.', 1200 / 675],
    pos: '50% 40%',
    ov: 'Pharmaceutical VR experiences often rely on plain, functional interfaces that fail to engage first-time users on convention floors. I designed a game-inspired UI system for Apple Vision Pro that turns facility data and procedure simulations into a cinematic spatial experience.',
    dis: DXC,
    meta: [['Role', 'Lead UI/UX Designer'], ['Timeline', '6 Weeks'], ['Tools', 'Figma, Apple Vision Pro'], ['Deliverables', 'User Flow, User Interface']],
    secs: [
      { h: 'The brief', p: ['The app already worked: users moved from a global map to a factory floor and into a 3D filling room simulation. But it was headed for convention floors, in front of people who had never worn a Vision Pro.', 'I had a logo, a font and a direction. The 3D environment was still being finished while I designed.'] },
      { h: 'First draft', p: ['The original UI was placeholder boxes. My first draft followed visionOS conventions: clean and system-native.', 'The client wanted something that felt like a video game, which was already where I wanted to take it.'],
        imgs: [['img/to-draft1.jpg', 'Early visionOS-style exploration with glass cards over the facility model.', 588 / 331], ['img/to-draft2.jpg', 'Early visionOS-style exploration with a native layout.', 588 / 331]],
        cap: 'Early explorations that followed visionOS conventions: glass cards, system type and native layouts.' },
      { h: 'Visual direction', p: ['The logo had a blue and white palette, faint pixel effects and gradients, so I treated it as the brief.', 'For structure I looked to Granblue Fantasy and Final Fantasy, games that show a lot of information while staying clear about what’s interactive.'],
        imgs: [['img/to-visual.jpg', 'Game-style dialog with a robot guide over the facility model.', 1200 / 675]],
        cap: 'Geometric dialogs, pixel effects and a robot guide, all drawn from the logo’s blue and white palette.',
        ref: { label: 'Reference', imgs: [['img/to-ref1.jpg', 'Granblue Fantasy: Relink menu screen.', 312 / 175], ['img/to-ref2.jpg', 'No Man’s Sky interface screen.', 312 / 175]],
          cap: 'Granblue Fantasy: Relink (Cygames) and No Man’s Sky (Hello Games). Clear separation between menu options, status and interactive cards on a busy screen.' } },
      { h: 'Navigation', p: ['The tour moves from large to small: world map, Japan, precinct, building, factory floor.', 'Every room appears on the floor map, even the ones you can’t enter. Muted buttons give information. Electric blue buttons are interactive.'],
        imgs: [['img/to-map.jpg', 'The facility map.', 588 / 331], ['img/to-b12.jpg', 'Building 12 floor map with muted and electric blue buttons.', 588 / 331]],
        cap: 'From the facility map to Building 12. Muted labels inform, electric blue buttons act.' },
      { h: 'The filling room fork', p: ['Clicking the filling room offers two choices: run the Tab Setting simulation or explore the machine’s components.', 'Showing both sets of buttons at once would have buried users at the busiest moment. Each component has a custom 2D icon that keeps the game look consistent.'],
        imgs: [['img/to-fork1.jpg', 'Exploring the filling machine’s components.', 517 / 353], ['img/to-fork2.jpg', 'The Tab Setting simulation.', 659 / 353]],
        cap: 'Two paths from the filling room: explore the machine’s components, or run the Tab Setting simulation.' },
      { h: 'Outcome', p: ['Stakeholders said the experience landed the way it was intended to.', 'The app is still growing, and new sections are being built with the visual language I set up.'] },
      { h: 'What I’d change', p: ['My first draft answered a question nobody had asked yet.', 'Next time I’d open with visual references and agree on the aesthetic before designing a single component.'] }
    ]
  }
];

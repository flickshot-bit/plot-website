export type SceneTone = 'dawn' | 'meadow' | 'canopy' | 'river' | 'dusk'
export type FrameShape = 'arch' | 'leaf' | 'oval' | 'tall' | 'wide'

export interface Project {
  id: string
  number: string
  name: string
  rung: string
  category: string
  priceLabel: string
  price: string
  priceNote?: string
  location: string
  city: string
  tone: SceneTone
  shape: FrameShape
  line: string
  details?: ProjectDetails
}

export interface ProjectDetails {
  address: string
  /** Short headline facts, e.g. plot size and payment terms */
  highlights: string[]
  amenities?: string[]
  /** Travel time to nearby highways */
  connectivity?: { place: string; time: string }[]
  /** Heading for the connectivity list; defaults to "Highway connectivity" */
  connectivityTitle?: string
  note?: string
  /** Paragraphs for the project page */
  description: string[]
  /** Hindi tagline from the brochure */
  hindiLine?: string
  /** Brochure "Key features" */
  features?: string[]
  map?: { src: string; alt: string; caption: string; width: number; height: number; pin: { x: number; y: number } }
  /** Optional label/value facts shown as a grid under the description */
  facts?: { label: string; value: string }[]
  plans?: PlanSet
  /** Shown in place of the maps while they are being prepared */
  comingSoon?: { kicker: string; title: string; titleAccent?: string; text: string }
}

/** The plot plan from the layout drawing, transcribed label by label. */
/** One or more plot plans shown together; several become tabs. */
export interface PlanSet {
  kicker: string
  title: string
  /** Rendered in italics after the title */
  titleAccent?: string
  intro: string
  items: PlotLayout[]
}

/** A single plan image, with whatever the drawing itself prints. */
export interface PlotLayout {
  /** Tab label when a set holds more than one plan */
  tab: string
  src: string
  width: number
  height: number
  alt: string
  caption: string
  /** The drawing shows north at the top, so a compass is drawn on it. */
  compass?: boolean
  /** Where the viewer opens and how far in (1 = the whole drawing). */
  focus?: { x: number; y: number; zoom?: number }
  /** Named places on the drawing, as fractions of its width and height. */
  hotspots?: { x: number; y: number; label: string }[]
  /** Shown under the figure, e.g. a reminder that availability changes */
  notice?: string
  plotCount?: number
  /** Revenue details printed on the drawing */
  survey?: { label: string; value: string }[]
  /** Every plot, grouped by the area printed on it */
  sizes?: { area: string; note?: string; plots: string; count: number }[]
}

const rung1Details: ProjectDetails = {
  address: 'Dariyapur Usfa, Patna, Bihar 803203',
  highlights: ['Plots from 600 sq ft', 'Interest-free instalments', 'Free site-visit transport', 'Cash or easy instalments'],
  amenities: ['Road', 'Street light', 'Gated society', 'Plantation', 'Township boundary', 'CCTV & security'],
  connectivity: [
    { place: 'Bharatmala 6-lane highway (upcoming)', time: '2 min' },
    { place: 'Fatuha–Bakhtiyarpur highway', time: '5 min' },
    { place: 'Bihta–Samera highway', time: '10 min' },
    { place: 'Patna–Gauri Chak–Gaya highway', time: '10 min' },
  ],
  note: 'PLC charges as applicable.',
  features: ['Safe investment', 'Low cost, high return', 'Eco-friendly environment', 'Home away from home', 'Easy connectivity', 'Wide road'],
  hindiLine: 'अपने सपनों का घर बनायें · हाईवे के समीप',
  description: [
    'Rung 1 is where Upvan Park begins: a gated residential plotted community at Dariyapur Usfa, on the southern side of Patna. It is meant for families who want land of their own, close to the city, without paying a premium for it.',
    'Plots start from just 600 sq ft, so a first plot is within reach. Every plot sits on a wide road with street lighting, inside a bounded township with plantation and CCTV-backed security, so the neighbourhood is ready to live in rather than left as open land.',
    'The location is well connected. The Fatuha–Bakhtiyarpur highway is about 5 minutes away, the Bihta–Samera and Patna–Gauri Chak–Gaya highways about 10 minutes, and the upcoming Bharatmala 6-lane highway about 2 minutes. That makes it a practical place to build a home today and a sound place to hold land for the future.',
    'Payment is flexible: pay in cash or in easy instalments with no interest. Free transport is provided to visit the site, and plots are allotted first come, first served, so early buyers get the first choice of front plots.',
  ],
  map: {
    src: '/images/rung-1-map.jpg',
    alt: 'Map of Patna showing Upvan Park Rung 1 at Dariyapur Usfa, between the Bharatmala highway, the Fatuha 4-lane highway, the Bihta–Samera highway and the Patna–Gaya road',
    caption: 'Location of Upvan Park Rung 1, Dariyapur Usfa, with the surrounding highways. Not to scale.',
    width: 1530,
    height: 1292,
    pin: { x: 0.612, y: 0.815 },
  },
}

const rung2Details: ProjectDetails = {
  address: 'Dariyapur Usfa, Patna, Bihar 803203',
  highlights: ['57 plots · 598 to 3,600 sq ft', 'Interest-free instalments', 'Free site-visit transport', 'Cash or easy instalments'],
  amenities: ['Road', 'Street light', 'Gated society', 'Road-side plantation', 'Township boundary', 'CCTV and 24×7 security'],
  connectivity: rung1Details.connectivity,
  note: 'PLC charges as applicable.',
  features: rung1Details.features,
  hindiLine: rung1Details.hindiLine,
  description: [
    'Rung 2 is the second Rung of Upvan Park, in the same Dariyapur Usfa neighbourhood as Rung 1 (Mauza Dariyapur, Thana No. 40, District Patna, 803203). It is a gated township of residential plots for families who want to own land close to Patna and build their home when the time is right.',
    'The layout is planned as 57 plots, numbered A-1 to A-57, set along 20-foot-wide roads with road-side plantation and street lights on both sides. Most plots are 600 sq ft or 1,200 sq ft. There are also 598 sq ft plots (23\' × 26\') and a few of 740, 777, 873 and 1,263 sq ft. The two largest plots, A-1 and A-27, are 3,600 sq ft each and sit at the main-road end of the layout.',
    'Security and surroundings are part of the plan: a gated township with a township boundary, CCTV and 24×7 security, in an eco-friendly setting.',
    'The site is well connected. The Fatuha–Bakhtiyarpur highway is about 5 minutes away, the Bihta–Samera and Patna–Gauri Chak–Gaya highways about 10 minutes, and the upcoming Bharatmala 6-lane highway about 2 minutes.',
    'Payment is flexible: pay in cash or in easy instalments with no interest. Free transport is provided to visit the site, and plots are allotted first come, first served, so early buyers get the first choice of front plots.',
  ],
  map: {
    src: '/images/rung-2-map.jpg',
    alt: 'Map of Patna showing Upvan Park Rung 2 at Dariyapur Usfa, between the Bharatmala highway, the Fatuha 4-lane highway, the Bihta–Samera highway and the Patna–Gaya road',
    caption: 'Location of Upvan Park Rung 2, Dariyapur Usfa, with the surrounding highways. Not to scale.',
    width: 956,
    height: 807,
    pin: { x: 0.612, y: 0.815 },
  },
  plans: {
    kicker: 'Plot layout',
    title: '57 plots,',
    titleAccent: 'plan in hand.',
    intro: 'The layout drawing for Rung 2, with every plot number and size as printed. Zoom in to read the dimensions of each plot.',
    items: [{
    tab: 'Layout plan',
    src: '/images/rung-2-layout.jpg',
    width: 4800,
    height: 735,
    compass: true,
    alt: 'Plot layout of Upvan Park Rung 2 showing plots A-1 to A-57 along 20-foot-wide roads, with the main road at the eastern end',
    caption: 'Layout plan of Upvan Park Rung 2. North is up; the main road runs along the east end. Dimensions as printed on the drawing; not to scale.',
    plotCount: 57,
    survey: [
      { label: 'Mauza', value: 'Dariyapur' },
      { label: 'Thana No.', value: '40' },
      { label: 'District', value: 'Patna' },
    ],
    sizes: [
      { area: '3,600 sq ft', note: 'Largest plots, at the main-road end', plots: 'A-1, A-27', count: 2 },
      { area: '1,263 sq ft', plots: 'A-49', count: 1 },
      { area: '1,200 sq ft', plots: 'A-2 to A-18, A-20, A-26, A-48', count: 20 },
      { area: '873 sq ft', plots: 'A-36', count: 1 },
      { area: '777 sq ft', plots: 'A-19', count: 1 },
      { area: '740 sq ft', plots: 'A-21', count: 1 },
      { area: '600 sq ft', plots: 'A-28 to A-35, A-37 to A-47', count: 19 },
      { area: '598 sq ft', note: '23\' × 26\' each', plots: 'A-22 to A-25, A-50 to A-57', count: 12 },
    ],
    }],
  },
}

const rung3Details: ProjectDetails = {
  address: 'Chaksurat, Patna',
  highlights: ['Entrance gate on the main road', '20-ft internal roads', 'Temple (Chhathghat) at the centre', 'Commercial plot near the gate'],
  note: 'Availability changes. Please confirm the current status of a plot with our team before booking.',
  description: [
    'Rung 3 is the Chaksurat chapter of Upvan Park, a planned layout of plots in Patna with its entrance gate on the main road. From the gate, a 20-foot-wide road runs into the layout and branches into the lanes that serve each block of plots.',
    'The plan sets aside space for more than houses. A temple with a Chhathghat sits near the centre of the layout, there is a commercial plot close to the entrance, and one block is marked as a personal farm.',
    'Plot sizes vary so buyers can choose what suits them. Sizes on the plans run from 590 sq ft to 9,900 sq ft, and a few larger holdings are marked in Katha (5, 6 and 18 Katha).',
    'Below you will find both plans of Rung 3: the illustrated plan and the original hand-drawn site sketch. Plots marked SOLD on the plans had been sold when they were drawn.',
  ],
  facts: [
    { label: 'Location', value: 'Chaksurat, Patna' },
    { label: 'Plot sizes', value: '590 to 9,900 sq ft, plus 5, 6 and 18 Katha plots' },
    { label: 'Internal roads', value: '20 ft wide' },
    { label: 'Entrance', value: 'Gate on the main road' },
    { label: 'In the layout', value: 'Temple with Chhathghat, commercial plot, personal farm' },
  ],
  plans: {
    kicker: 'Plot plans',
    title: 'Two plans,',
    titleAccent: 'one Rung.',
    intro: 'Switch between the illustrated plan and the original hand-drawn site sketch. Zoom in on either to read the plot sizes.',
    items: [
      {
        tab: 'Illustrated plan',
        src: '/images/rung-3-plan.jpg',
        width: 1323,
        height: 1189,
        compass: true,
        focus: { x: 0.5, y: 0.7, zoom: 1.35 },
        hotspots: [
          { x: 0.527, y: 0.91, label: 'Entrance gate' },
          { x: 0.27, y: 0.754, label: 'Commercial' },
          { x: 0.266, y: 0.606, label: 'Temple (Chhathghat)' },
          { x: 0.448, y: 0.55, label: 'Personal farm' },
          { x: 0.092, y: 0.409, label: '6 Katha plot' },
          { x: 0.682, y: 0.066, label: '18 Katha plot' },
        ],
        alt: 'Illustrated plan of Upvan Park Rung 3 in Chaksurat, Patna, showing plots with their sizes, 20-foot roads, a temple with Chhathghat, a personal farm, a commercial plot and the gate on the main road',
        caption: 'Illustrated plan of Upvan Park Rung 3, Chaksurat. Main road and gate at the bottom, north at the top. Plot sizes in sq ft unless marked Katha. Not to scale.',
        notice: 'This plan is an illustration. The positions and sizes of some plots differ from the site sketch, so use the site sketch for the detailed plot-by-plot reference.',
      },
      {
        tab: 'Site sketch',
        src: '/images/rung-3-sketch.jpg',
        width: 1931,
        height: 2600,
        focus: { x: 0.5, y: 0.3, zoom: 1.3 },
        hotspots: [
          { x: 0.52, y: 0.025, label: 'Main road' },
          { x: 0.281, y: 0.098, label: 'Commercial' },
          { x: 0.488, y: 0.344, label: 'Personal farm' },
          { x: 0.704, y: 0.328, label: 'Temple (Chhathghat)' },
          { x: 0.88, y: 0.486, label: '6 Katha plot' },
          { x: 0.277, y: 0.802, label: '18 Katha plot' },
          { x: 0.434, y: 0.806, label: '5 Katha plot' },
        ],
        alt: 'Hand-drawn site sketch of Upvan Park Rung 3 with plot sizes, 20-foot roads, a temple with Chhathghat, a personal farm and a commercial plot, with the main road at the top',
        caption: 'Hand-drawn site sketch of Upvan Park Rung 3. Turned so the writing reads upright: main road at the top. Not to scale.',
        notice: 'SOLD marks show the status when the sketch was drawn. Please confirm the current availability of a plot with our team.',
      },
    ],
  },
}

const rung4Details: ProjectDetails = {
  address: 'Sarai, Hajipur',
  highlights: ['Residential plots', 'Sarai, Hajipur', 'Beyond the Ganga'],
  description: [
    'Rung 4 takes Upvan Park across the Ganga to Sarai in Hajipur: residential plots for families who want land of their own on the far bank of the river from Patna.',
    'We are putting the finishing touches on the details of this Rung. The location map and plot layout are on their way, and will be added to this page as soon as they are ready.',
  ],
  comingSoon: {
    kicker: 'Location & plot layout',
    title: 'Maps,',
    titleAccent: 'coming soon.',
    text: 'The location map and plot layout for Rung 4 are being prepared with care, so that every road and every plot can be shown properly. They will appear here as soon as they are ready. Until then, you are welcome to enquire and our team will share what you need.',
  },
}

const rung5Details: ProjectDetails = {
  address: 'Vrindavan, Mathura',
  highlights: ['Beside the NH-2 highway', 'Central park', '80 and 160 sq yd plots', 'A and B blocks'],
  note: 'Please confirm the availability and rate of a plot with our team before booking.',
  description: [
    'Rung 5 is Upvan Park in the land of Vrindavan: premium residential open plots in a planned layout beside the NH-2 highway, on the road between Delhi and Mathura.',
    'The layout is divided into an A block and a B block, with wide internal roads and a park at its centre. A green belt runs along the edge of the layout, and the plots are laid out in neat rows along 20, 25, 30 and 40 ft wide roads. Most plots are 80 sq yd (20\' × 36\') or 160 sq yd (36\' × 40\').',
    'The location is close to everyday needs. Chhata market and Semri Chowk are about 2 km away, and Sanskriti Engineering College is only 0.3 km from the layout. Mathura is 28 km away and the Badarpur border at Delhi is 90 km.',
    'Below you will find the full layout plan with every plot number. Zoom in on the plan to read the plot numbers and sizes.',
  ],
  facts: [
    { label: 'Location', value: 'Vrindavan, Mathura' },
    { label: 'Highway', value: 'Beside NH-2, on the road to Delhi and Mathura' },
    { label: 'Plot sizes', value: 'Mostly 80 sq yd (20\' × 36\') and 160 sq yd (36\' × 40\')' },
    { label: 'Blocks', value: 'A block and B block' },
    { label: 'Roads', value: '20, 25, 30 and 40 ft wide' },
    { label: 'Open spaces', value: 'Central park and a green belt' },
  ],
  connectivityTitle: 'Distances',
  connectivity: [
    { place: 'Sanskriti Engineering College', time: '0.3 km' },
    { place: 'Chhata market', time: '2 km' },
    { place: 'Semri Chowk', time: '2 km' },
    { place: 'Mathura', time: '28 km' },
    { place: 'Badarpur border, Delhi', time: '90 km' },
  ],
  amenities: ['Beside the NH-2 highway', 'Central park', 'Green belt', 'Roads of 20 to 40 ft', 'A block and B block', 'Colleges nearby'],
  plans: {
    kicker: 'Layout plan',
    title: 'The whole layout,',
    titleAccent: 'plot by plot.',
    intro: 'The complete layout plan of Rung 5 with every plot number and size. Zoom in to read the plot numbers, sizes and road widths.',
    items: [
      {
        tab: 'Layout plan',
        src: '/images/rung-5-plan.jpg',
        width: 4527,
        height: 6400,
        compass: true,
        alt: 'Layout plan of Upvan Park Rung 5 near Mathura, with A and B blocks, numbered plots, a central park, a green belt and the NH-2 highway running to Delhi and Mathura',
        caption: 'Layout plan of Upvan Park Rung 5, titled "Shree Radha Paavan City" on the drawing. North is up; NH-2 runs along the left edge, to Delhi at the top and Mathura at the bottom. Not to scale.',
        notice: 'The coloured circle markers on the drawing are not part of the plan. Please confirm the availability and rate of any plot with our team.',
      },
    ],
  },
}

export const projects: Project[] = [
  { id: 'rung-1', number: '01', name: 'Upvan Park – Rung 1', rung: 'Rung 1', category: 'Residential Plots', priceLabel: 'Starting', price: '₹1,499/-', location: 'Dariyapur, Patna', city: 'Patna', tone: 'dawn', shape: 'arch', line: 'Where the grove begins.', details: rung1Details },
  { id: 'rung-2', number: '02', name: 'Upvan Park – Rung 2', rung: 'Rung 2', category: 'Residential Plots', priceLabel: 'Starting', price: '₹1,399/-', location: 'Dariyapur, Patna', city: 'Patna', tone: 'meadow', shape: 'leaf', line: 'Still water, open sky.', details: rung2Details },
  { id: 'rung-3', number: '03', name: 'Upvan Park – Rung 3', rung: 'Rung 3', category: 'Residential Plots', priceLabel: 'Starting', price: '₹1,799/-', location: 'Chaksurat, Patna', city: 'Patna', tone: 'canopy', shape: 'oval', line: 'Land to put down roots.', details: rung3Details },
  { id: 'rung-4', number: '04', name: 'Upvan Park – Rung 4', rung: 'Rung 4', category: 'Residential Plots', priceLabel: 'Starting', price: '₹2,099/-', location: 'Sarai, Hajipur', city: 'Hajipur', tone: 'river', shape: 'tall', line: 'Beyond the Ganga.', details: rung4Details },
  { id: 'rung-5', number: '05', name: 'Upvan Park – Rung 5', rung: 'Rung 5', category: 'Premium Residential Open Plots', priceLabel: '', price: '₹25,000/-', priceNote: 'Per Gaj', location: 'Vrindavan, Mathura', city: 'Mathura', tone: 'dusk', shape: 'wide', line: 'Open plots in the land of Vrindavan.', details: rung5Details },
]

export interface LocationGroup {
  place: string
  region: string
  rungs: string[]
  tone: SceneTone
  /** Position on the illustrative map (viewBox 1000 x 640) */
  x: number
  y: number
  labelSide: 'left' | 'right'
  labelDy?: number
}

export const locations: LocationGroup[] = [
  { place: 'Dariyapur', region: 'Patna', rungs: ['01', '02'], tone: 'meadow', x: 690, y: 400, labelSide: 'left', labelDy: 58 },
  { place: 'Chaksurat', region: 'Patna', rungs: ['03'], tone: 'canopy', x: 790, y: 468, labelSide: 'right' },
  { place: 'Sarai', region: 'Hajipur', rungs: ['04'], tone: 'river', x: 800, y: 262, labelSide: 'right' },
  { place: 'Vrindavan', region: 'Mathura', rungs: ['05'], tone: 'dusk', x: 170, y: 352, labelSide: 'right' },
]

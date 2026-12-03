export type PageRoute =
  | '/'
  | '/commercial-plumbing'
  | '/tankless-slab-leaks'
  | '/our-work-contact';

export const BRAND = {
  name: 'James Benitez Plumbing',
  shortName: 'JAMES BENITEZ PLUMBING',
  instagramHandle: '@jamesbplumbing',
  instagramUrl: 'https://www.instagram.com/jamesbplumbing/',
  category: 'Digital Creator / Commercial Plumbing',
  location: 'Orange County, California',
  logoSrc: '/assets/images/james-benitez-plumbing/james-benitez-logo.png',
  igFollowers: '442',
  igFollowing: '214',
  igPosts: '36',
  bioClaim:
    'Licensed, Insured & Bonded (as stated in the official @jamesbplumbing Instagram bio; verify current California CSLB credentials prior to publishing).',
} as const;

export const MEDIA = {
  heroCommercialCopper: {
    src: '/src/assets/images/hero_commercial_copper_1796293753367.jpg',
    alt: 'Commercial mechanical room with soldered Type L copper manifolds and brass isolation valves in Southern California daylight',
    caption: 'Commercial mechanical room manifold and domestic supply distribution',
    category: 'Commercial',
    orientation: '16:9',
  },
  commercialPipingSystem: {
    src: '/src/assets/images/commercial_piping_system_1796293754697.jpg',
    alt: 'Parallel commercial copper supply piping on precision steel strut hangers with dual pressure gauges in Orange County',
    caption: 'Overhead parallel copper supply runs and calibrated pressure monitoring',
    category: 'Commercial',
    orientation: '4:3',
  },
  tanklessManifoldInstall: {
    src: '/src/assets/images/tankless_manifold_install_1796293754896.jpg',
    alt: 'Dual wall-mounted condensing tankless water heaters with symmetrical copper piping and brass service valves',
    caption: 'Dual condensing tankless water heater bank with full-port copper service manifold',
    category: 'Tankless',
    orientation: '4:3',
  },
  slabLeakDiagnostics: {
    src: '/src/assets/images/slab_leak_diagnostics_1796293755138.jpg',
    alt: 'Slab leak acoustic diagnostic instruments alongside a newly installed copper and PEX repipe manifold on a coastal California floor',
    caption: 'Precision slab leak localization and clean above-slab copper manifold rerouting',
    category: 'Slab Leaks',
    orientation: '4:3',
  },
  luxuryArchitecturalBath: {
    src: '/src/assets/images/luxury_architectural_bath_1796293755600.jpg',
    alt: 'Coastal Orange County residential bathroom showcasing brushed brass wall-mounted plumbing trim and honed limestone basin',
    caption: 'Architectural residential finish trim and wall-carrier fixture rough-in',
    category: 'Architectural Finish',
    orientation: '16:9',
  },
  copperCraftDetail: {
    src: '/src/assets/images/copper_craft_detail_1796293756456.jpg',
    alt: 'Precision-brazed Type L copper tee fitting, forged brass ball valve, and heavy-duty pipe wrench resting on plumbing blueprints',
    caption: 'Type L copper brazing, forged brass valving, and blueprint-grade layout discipline',
    category: 'Commercial',
    orientation: '3:4',
  },
} as const;

export const ORANGE_COUNTY_REGIONS = [
  {
    region: 'Coastal Corridor',
    cities: 'Newport Beach · Laguna Beach · Huntington Beach · Costa Mesa · Dana Point · San Clemente',
  },
  {
    region: 'Central & Business Hub',
    cities: 'Irvine · Tustin · Santa Ana · Orange · Fountain Valley · Westminster',
  },
  {
    region: 'North & Canyon Communities',
    cities: 'Anaheim · Fullerton · Yorba Linda · Brea · Placentia · Villa Park',
  },
] as const;

export const PORTFOLIO_ITEMS = [
  {
    id: 'commercial-mechanical',
    title: 'Multi-Zone Commercial Copper Header',
    category: 'Commercial',
    image: MEDIA.heroCommercialCopper,
    summary:
      'Architectural showcase of commercial domestic water distribution manifolds with parallel isolation loops and circulator pumps.',
  },
  {
    id: 'commercial-strut-runs',
    title: 'High-Bay Commercial Supply & Gauge Array',
    category: 'Commercial',
    image: MEDIA.commercialPipingSystem,
    summary:
      'Levelled Type L copper supply lines anchored on galvanized strut framing with dual inline pressure gauges.',
  },
  {
    id: 'tankless-dual-bank',
    title: 'Dual Condensing Tankless Bank',
    category: 'Tankless',
    image: MEDIA.tanklessManifoldInstall,
    summary:
      'Symmetrical wall-mounted tankless heating system featuring brass service valves, expansion tank, and dedicated condensate neutralization.',
  },
  {
    id: 'slab-leak-reroute',
    title: 'Acoustic Localization & Above-Slab Manifold',
    category: 'Slab Leaks',
    image: MEDIA.slabLeakDiagnostics,
    summary:
      'Sub-slab leak isolation followed by a clean, serviceable above-slab copper header and color-coded distribution runs.',
  },
  {
    id: 'coastal-finish-trim',
    title: 'Coastal Architectural Fixture Finish',
    category: 'Architectural Finish',
    image: MEDIA.luxuryArchitecturalBath,
    summary:
      'Precision rough-in tolerances aligned for wall-mounted brushed brass valves and monolithic stone basins.',
  },
  {
    id: 'copper-blueprint-craft',
    title: 'Blueprint Layout & Forged Brass Valving',
    category: 'Commercial',
    image: MEDIA.copperCraftDetail,
    summary:
      'Measured copper geometry, clean solder joints, and commercial-grade full-port shutoff valves prepared directly from site plans.',
  },
] as const;

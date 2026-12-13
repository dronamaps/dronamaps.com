// ============================================================================
// STATIC DATA DEFINITIONS (100% VERBATIM CONTENT + OFFICIAL 13 JD ROLES)
// ============================================================================

const CAREERS_PORTAL_URL = '/careers.html';

// Every page has its own URL. The key is the page id used by the render functions.
export const ROUTES = {
  home: '/',
  dams: '/platforms/dams/',
  'cap-highways': '/capabilities/highways/',
  'cap-urban': '/capabilities/urban/',
  'cap-mining': '/capabilities/mining/',
  'cap-agriculture': '/capabilities/agriculture/',
  'cap-disaster': '/capabilities/disaster-management/',
  'cap-pipeline': '/capabilities/pipeline-utilities/',
  technology: '/technology/',
  'case-studies': '/case-studies/',
  about: '/about/',
  careers: '/careers/',
  contact: '/contact/',
};

export function routeOf(pageId) {
  return ROUTES[pageId] || '/';
}

const CAPABILITIES_MENU = [
  {
    id: 'cap-highways',
    title: 'Highways & Roads',
    shortDesc: 'Corridor-scale 3D mapping, 120+ AI features & monthly O&M analytics.',
    icon: 'route',
    stat: '400,000+ km Mapped',
  },
  {
    id: 'cap-urban',
    title: 'Urban',
    shortDesc: 'City-scale 3D Digital Twins, property tax, ULBs & Smart Cities.',
    icon: 'building-2',
    stat: '165+ ULBs & 16 AMRUT Towns',
  },
  {
    id: 'cap-mining',
    title: 'Mining',
    shortDesc: 'Centimeter-accurate Cut & Fill volumetrics & pit compliance.',
    icon: 'mountain',
    stat: '6M+ m³ Pit Volume Tracked',
  },
  {
    id: 'cap-agriculture',
    title: 'Agriculture',
    shortDesc: 'Precision plant health (VARI), Mandi mapping & Rural DSS.',
    icon: 'sprout',
    stat: '110+ Mandis & 15k Secretariats',
  },
  {
    id: 'cap-disaster',
    title: 'Disaster Management',
    shortDesc: 'DEM/DSM flood simulation, evacuation routing & public health.',
    icon: 'shield-alert',
    stat: '133 Districts / 7 States',
  },
  {
    id: 'cap-pipeline',
    title: 'Pipeline & Utilities',
    shortDesc: 'Water/sewage alignment, junction elevation & utility pole AI.',
    icon: 'droplets',
    stat: '81+ Villages & Metro Grids',
  },
];

const PARTNERS_LIST = [
  'NHAI',
  'MoRTH',
  'NHIDCL',
  'BRO (Border Roads Organisation)',
  'KPMG',
  'Google Cloud',
  'SAP',
  'Larsen & Toubro',
  'Reliance',
  'GIZ',
  'NDRF',
  'Indian Army',
  'Indian Navy',
  'Govt. of Punjab',
  'Govt. of Andhra Pradesh',
  'Govt. of Meghalaya',
  'Govt. of Rajasthan',
  'UP Jal Nigam',
];

const DAMS_THROUGHPUT_DATA = [
  { month: 'Oct', uploaded: 14200, qcPassed: 13800, reconstructed: 13500, published: 12900 },
  { month: 'Nov', uploaded: 17800, qcPassed: 17300, reconstructed: 17050, published: 16400 },
  { month: 'Dec', uploaded: 20400, qcPassed: 19950, reconstructed: 19600, published: 19100 },
  { month: 'Jan', uploaded: 22900, qcPassed: 22350, reconstructed: 22100, published: 21500 },
  { month: 'Feb', uploaded: 24600, qcPassed: 24100, reconstructed: 23850, published: 23200 },
  { month: 'Mar', uploaded: 26400, qcPassed: 25950, reconstructed: 25600, published: 25100 },
];

const DAMS_SUITE_DATA = [
  { suite: 'Under Construction (UC)', kms: 21437, defectsOrAssets: 541 },
  { suite: 'Operations & Maint. (O&M)', kms: 14390, defectsOrAssets: 232 },
  { suite: 'Road Safety (RS)', kms: 14390, defectsOrAssets: 232 },
  { suite: 'Plantation (PL)', kms: 8077, defectsOrAssets: 133 },
];

const DAMS_SUITES = [
  {
    id: 'uc',
    name: 'Under-Construction (UC)',
    short: 'UC Suite',
    badge: 'Physical & Structural Milestones',
    summary:
      'Consolidated chainage-level command center for monitoring highway construction progress against contractual targets with monthly side-by-side change tracking.',
    groups: [
      {
        title: 'Physical Progress Layers',
        items: [
          'Wearing Course completion (LHS / RHS)',
          'Base Course achievement tracking',
          'Earth Works & grading verification',
          'Construction Not Started stretches',
        ],
      },
      {
        title: 'Structure Progress Tracking',
        items: [
          'Toll Plazas & Bus/Truck Bays',
          'Major & Minor Bridges',
          'Culverts & Flyovers',
          'ROBs / RUBs & VUPs',
        ],
      },
      {
        title: 'Command Center Capabilities',
        items: [
          'Chainage-level strip chart visualizations',
          'Monthly change tracking & regression alerts',
          'BIM & CAD alignment overlay integration',
          'Right of Way (ROW) & Encroachment detection',
          'Digitized road asset inventory database',
        ],
      },
    ],
  },
  {
    id: 'om',
    name: 'Operations & Maintenance (O&M)',
    short: 'O&M Suite',
    badge: '140,000+ Defects Pushed via API',
    summary:
      'Automated AI defect detection and SLA-driven maintenance intelligence pushing verified road issues directly into contractor and authority workstreams.',
    groups: [
      {
        title: 'Road Surface Condition',
        items: [
          'Potholes (exact length, area & 3D volume)',
          'Centimeter-scale pavement Cracks',
          'Edge Drops (LHS & RHS affected km)',
          'Raveling & surface distress',
          'Rain-Cut Embankments',
        ],
      },
      {
        title: 'Compliance & Corridor Assets',
        items: [
          'Temporary & Permanent Encroachments',
          'Authorized & Unauthorized Median Openings',
          'Intersections & Cross-Roads inventory',
          '3D volumetric repair estimation',
        ],
      },
      {
        title: 'Automated Resolution Workflows',
        items: [
          'Blackspot spatial analysis',
          '140,000+ O&M defects synced via REST API',
          'Real-time SLA aging & contractor billing sync',
          'Mobile app ground-truthing closure verification',
        ],
      },
    ],
  },
  {
    id: 'rs',
    name: 'Road Safety (RS)',
    short: 'Road Safety',
    badge: 'Geometry & Blackspot Audits',
    summary:
      'High-resolution multiband orthomosaics paired with Digital Surface Models (DSM) to audit road safety hardware, markings, and geometric risk zones.',
    groups: [
      {
        title: 'Safety Hardware & Barriers',
        items: [
          'Crash Barriers (Inner/Outer LHS & RHS)',
          'Median barriers & End-treatment/transitions',
          'Crash Barrier elevation verification',
          'Road Separators & Shoulder-Mounted Signs',
        ],
      },
      {
        title: 'Markings & Access Control',
        items: [
          'Entry/Exit of Highways to Service Roads',
          'Chevron & Arrow road markings',
          'Lane & Inner/Outer Edge markings',
          'Drainage & Median opening audits',
        ],
      },
      {
        title: 'Geometric & Risk Analytics',
        items: [
          'Turning Angle & Curvature Type',
          'Junction Elevation profiling',
          'Road Longitudinal Slope & Cross-Slope',
          'High & Medium Risk Blackspot zones',
        ],
      },
    ],
  },
  {
    id: 'pl',
    name: 'Plantation (PL) Asset Tracking',
    short: 'Plantation',
    badge: 'VARI Health & Carbon Tracking',
    summary:
      'Quantify every median and avenue tree along national corridors, monitor vegetation vigor with VARI spectral indexing, and locate unplanted gaps.',
    groups: [
      {
        title: 'Corridor Tree Inventory',
        items: [
          'Median plantation automated count',
          'Avenue plantation count (LHS & RHS)',
          'Geotagged tree coordinates & alignment',
        ],
      },
      {
        title: '3D Canopy & Health Analytics',
        items: [
          'Tree Height & Canopy Elevation vs. Road Elevation',
          'Plant Health monitoring via VARI Index',
          'Carbon Sequestered estimation models',
        ],
      },
      {
        title: 'Afforestation Gap Planning',
        items: [
          'Identification of unplanted corridor stretches',
          'Probable number of trees for gap-filling',
          'Periodic survival-rate change tracking',
        ],
      },
    ],
  },
];

const LIFECYCLE_PHASES = [
  {
    phase: '01',
    title: 'Planning & DPR Stage',
    desc: 'Generate high-resolution 3D maps and spatial insights for corridor alignment, feasibility, and design validation to support Detailed Project Reports (DPR).',
  },
  {
    phase: '02',
    title: 'Land Acquisition & Preparation',
    desc: 'Map land parcels with centimeter precision, detect existing encroachments, and streamline transparent acquisition workflows.',
  },
  {
    phase: '03',
    title: 'Under Construction',
    desc: 'Track pavement layers, bridges, culverts, and compliance with construction milestones using chainage-level monthly drone analytics.',
  },
  {
    phase: '04',
    title: 'Pre-Completion (PCOD) / Pre-Acquisition',
    desc: 'Verify surface quality, geometric compliance, and road safety features to generate indisputable digital evidence for handover.',
  },
  {
    phase: '05',
    title: 'Operations & Maintenance',
    desc: 'Enable predictive maintenance by detecting defects in near real-time; optimize workforce planning, budgeting, and contractor invoicing.',
  },
  {
    phase: '06',
    title: 'Monitoring & Cost Optimization',
    desc: 'Deploy automated, recurring monthly assessments to track structural integrity, safety compliance, and long-term asset performance.',
  },
];

const CAPABILITY_DETAILS = {
  'cap-highways': {
    eyebrow: 'Corridor-Scale Infrastructure',
    title: 'Highways & Roads',
    subtitle:
      'Corridor-scale 3D mapping and recurring monthly analytics across National Highways, Expressways, State Highways, District Roads, Rural Link Roads (PMGSY), and Strategic/Border Roads.',
    kpis: [
      { label: '3D Portfolio Mapped', value: '400,000+ km' },
      { label: 'Monthly Scan Cadence', value: '25,000+ km' },
      { label: 'AI Feature Classes', value: '120+ Classes' },
      { label: 'Active State Ops', value: '19+ States' },
    ],
    capabilities: [
      {
        title: 'Full DAMS Lifecycle Monitoring',
        desc: 'End-to-end coverage across DPR, Land Acquisition, Under Construction, PCOD, Operations & Maintenance, and recurring Cost Optimization.',
      },
      {
        title: '120+ AI-Extracted Highway Features',
        desc: 'Automated detection of potholes, centimeter-scale cracks, raveling, edge drops, crash barriers, encroachments, median openings, road safety geometry, and median/avenue plantations.',
      },
      {
        title: 'Surface & Volumetric Intelligence',
        desc: 'Longitudinal elevation profiles, road surface type classification (Bitumen / PCC), pothole volumetric repair cost estimation, and SLA-driven contractor management.',
      },
    ],
    deployments: [
      {
        name: 'NHAI Nationwide Monthly Deployment (DAMS)',
        detail:
          '25,000+ km scanned every month, 400,000+ km 3D portfolio across 19+ states, 140,000+ O&M defects pushed via API, winner of the 2025 Gold National e-Governance Award.',
      },
      {
        name: 'Punjab Road Management System',
        detail:
          '341+ km road network tracked with 33,400+ potholes inspected, 18,090 m³ volumetric analysis, surface classification, and repair cost estimation.',
      },
      {
        name: 'Punjab Mandi Board & PWD Rural Link Roads',
        detail:
          '65,000 km of rural link roads digitized with field workforce coordination and multi-tier approval workflows.',
      },
    ],
    metrics: [
      { label: 'Monthly Scans', value: '25,000+ km' },
      { label: 'Potholes Inspected (PRMS)', value: '33,400' },
      { label: 'Volumetric Estimate', value: '18,090 m³' },
      { label: 'Rural Link Roads', value: '65,000 km' },
    ],
  },
  'cap-urban': {
    eyebrow: 'Smart Cities & ULBs',
    title: 'Urban',
    subtitle:
      'Lightweight, browser-accessible city-scale 3D Digital Twins and Command & Control Centers for Smart Cities, Urban Local Bodies (ULBs), Municipal Corporations, and Development Authorities — without heavy, inaccessible LiDAR files.',
    kpis: [
      { label: 'AI Urban Features', value: '14+ Classes' },
      { label: 'ULBs Digitized (Punjab)', value: '165 ULBs' },
      { label: 'AMRUT Towns Mapped', value: '16 Towns' },
      { label: 'Slum Properties Mapped', value: '100,000+' },
    ],
    capabilities: [
      {
        title: 'AI Asset Geotagging (14+ Features)',
        desc: 'Deep learning extraction of buildings, footprints, floor counts, roads, footpaths, trees, manholes, empty plots, open/constructed areas, and Land Use Land Cover (LULC) patterns.',
      },
      {
        title: 'Property Tax Assessments',
        desc: 'Verifiable plot boundaries and built-up area measurements on 1–5 cm/pixel drone base maps integrated with payment history to pinpoint tax defaulters and boost municipal revenue.',
      },
      {
        title: 'IoT, Sensor & VR Integration',
        desc: 'Live geospatial integration with city CCTV cameras, traffic feeds, parking sensors, telecom tracking (CDR/VLR), and VR city-development showcases.',
      },
      {
        title: 'Waste, Slum Rehabilitation & Construction Tracking',
        desc: 'Solid waste & wastewater risk-zone mapping, manhole condition tracking, educational infrastructure mapping, Mandi mapping, and multi-cycle construction change tracking.',
      },
    ],
    deployments: [
      {
        name: 'Punjab Property Tax Command Center',
        detail:
          'Drone-based tax mapping across Hoshiarpur (61,075 properties), Patiala, Amritsar, Khanna, Sultanpur Lodhi, and Jalandhar; 2,500+ properties saw immediate tax collection lift.',
      },
      {
        name: 'Basera Slum Development & 16 AMRUT Towns',
        detail:
          '186 slum sites & 100k+ properties mapped with 12,000 proprietary rights approved; unified GIS geodatabase across 165 ULBs shared with 52 line departments.',
      },
      {
        name: 'Sagar & Faridabad Smart Cities, BBMP & Karjat',
        detail:
          'Smart City 14-feature digital twins (Sagar, Faridabad), BBMP Bangalore property survey, Jio Institute Karjat construction change tracking, and Haryana Educational Infrastructure Mapping.',
      },
    ],
    metrics: [
      { label: 'Properties Mapped', value: '61,075' },
      { label: 'Proprietary Rights', value: '12,000 Approved' },
      { label: 'Line Departments', value: '52 Integrated' },
      { label: 'Asset ID Error Reduction', value: '-20% vs Satellite' },
    ],
  },
  'cap-mining': {
    eyebrow: 'Volumetric Intelligence',
    title: 'Mining',
    subtitle:
      'Centimeter-accurate 3D volumetric analytics, multi-phase Cut & Fill tracking, and regulatory boundary compliance dashboards for open-pit mines and mineral stockpiles.',
    kpis: [
      { label: 'Pit 1 Fill Tracked', value: '6.05M+ m³' },
      { label: 'Stockpile 1 Cut', value: '427,158 m³' },
      { label: 'Resolution Accuracy', value: '1–5 cm/px' },
      { label: 'Profile Views', value: 'Pit / Bench / Long.' },
    ],
    capabilities: [
      {
        title: 'Volumetric Tracking & Yield Assessment',
        desc: 'Automated Cut & Fill volume calculations across multiple mining phases, pits, and mineral stockpiles to forecast expected yields and prevent pilferage.',
      },
      {
        title: 'Geospatial Terrain Profiles',
        desc: 'Interactive cross-section profiles (Pit 1, Pit 2, Pit 3), longitudinal elevation profiles, and bench geometry profiles directly in the browser.',
      },
      {
        title: 'Sanctioned Area Compliance & Utility Mapping',
        desc: 'Continuous comparison of sanctioned mining lease area (hectares) against total active mining footprint to flag boundary deviations, paired with site utility mapping.',
      },
    ],
    deployments: [
      {
        name: 'Bakhrija Mining Dashboard (Phase 1 & Phase 2)',
        detail:
          'Multi-pit fill tracking exceeding 6,053,440 m³ (Pit 1), 303,144 m³ (Pit 2), and 283,561 m³ (Pit 3), alongside stockpile cut analytics (427k+ m³) and sanctioned (34.36 Ha) vs. active (39.15 Ha) compliance monitoring.',
      },
    ],
    metrics: [
      { label: 'Pit 1 Fill Volume', value: '6,053,440 m³' },
      { label: 'Stockpile 1 Cut', value: '427,158 m³' },
      { label: 'Sanctioned Area', value: '34.359 Ha' },
      { label: 'Total Active Area', value: '39.154 Ha' },
    ],
    video: {
      embedUrl: 'https://www.youtube-nocookie.com/embed/BoHxSpEPg4Y?rel=0&modestbranding=1&playsinline=1',
      watchUrl: 'https://youtu.be/BoHxSpEPg4Y',
      title: 'DronaMaps Mining — 3D Volumetric & Stockpile Analytics',
      badge: 'HD • 3D Mining Telemetry',
    },
  },
  'cap-agriculture': {
    eyebrow: 'Precision Agri & Rural DSS',
    title: 'Agriculture',
    subtitle:
      'Precision agriculture and rural ecosystem intelligence combining high-resolution drone orthomosaics, Digital Surface Models (DSM), VARI vegetation analytics, and state-wide Rural Governance Decision Support Systems.',
    kpis: [
      { label: 'Mandis Digitized', value: '110+ Mandis' },
      { label: 'Secretariats Tracked', value: '15,001' },
      { label: 'Volunteers Monitored', value: '247,422' },
      { label: 'Citizen Requests', value: '1.92M+' },
    ],
    capabilities: [
      {
        title: 'Plant Count & Health Monitoring',
        desc: 'Automated tree and crop counting, canopy elevation & height measurement, and vegetation vigor assessment using the Visible Atmospherically Resistant Index (VARI).',
      },
      {
        title: 'Pest & Disease Identification',
        desc: 'Early anomaly detection across large agricultural tracts to guide targeted agronomic intervention and optimize yield outcomes.',
      },
      {
        title: 'Mandi Mapping & Rural Governance DSS',
        desc: 'Geotagging Mandi locations and boundaries, monitoring food/civil supplies and welfare schemes, and Smart Village asset mapping (Anganwadis, clinics, schools, water tanks, and Panchayat/Secretariat workforce tracking).',
      },
    ],
    deployments: [
      {
        name: 'Punjab Mandi Board Digitization',
        detail:
          '110 Mandis digitized and overlaid on high-resolution maps alongside 65,000 km of rural link roads; 400 field officers trained.',
      },
      {
        name: 'Andhra Pradesh Gram & Ward Sachivalayam (GSWS)',
        detail:
          'Decision Support System tracking 15,001 secretariats, 97,667 employees, 247,422 volunteers, and 1.92M+ citizen service requests with granular SLA accountability.',
      },
      {
        name: 'Meghalaya Food & Civil Supply & Precision Agri',
        detail:
          'State-wide food & civil supply inventory dashboards (wheat, rice, milk, fuel) and VARI-based precision agriculture health analytics.',
      },
    ],
    metrics: [
      { label: 'Health Index', value: 'VARI Spectral' },
      { label: 'Mandis Mapped', value: '110 Locations' },
      { label: 'AP Secretariats', value: '15,001 Active' },
      { label: 'Service Requests', value: '1.92M+ SLA' },
    ],
  },
  'cap-disaster': {
    eyebrow: 'Preparedness, Flood & Health',
    title: 'Disaster Management',
    subtitle:
      'End-to-end disaster preparedness, centimeter-level flood simulation, rapid post-disaster damage assessment, public health outbreak tracking, and real-time emergency response coordination.',
    kpis: [
      { label: 'COVID-19 Footprint', value: '133 Districts' },
      { label: 'States Deployed', value: '7 States' },
      { label: 'RRT Field Visits', value: '83,586' },
      { label: 'Ghat Depth Modeled', value: '26.46 m' },
    ],
    capabilities: [
      {
        title: 'Flood Mitigation & DEM/DSM Simulation',
        desc: 'Centimeter-level topography modeling that accounts for urban temporary settlements (missed by satellite imagery) to predict water-logged zones and simulate water accumulation and depth.',
      },
      {
        title: 'Damage Assessment & Evacuation Routing',
        desc: 'Time-series 3D change tracking to pinpoint worst-hit zones, compute exit/approach routes with parametric road widths, and identify highest rooftop vantage points and Line-of-Sight for security & CCTV/drone deployments.',
      },
      {
        title: 'Geolocated Response & First Responder App',
        desc: 'Live GPS tracking of ambulances, RRTs, hospitals, helipads, and relief distribution centers synced with customizable First Responder mobile apps and live drone video feeds.',
      },
      {
        title: 'Public Health & Epidemiology',
        desc: 'Outbreak tracking (COVID-19, Malaria, H1N1, Swine Flu, HIV/AIDS), patient & contact tracing, containment zone definition, transmission dynamics analytics, hospital bed tracking, and vaccination drive management.',
      },
    ],
    deployments: [
      {
        name: 'COVID-19 Command & Control Centers (7 States)',
        detail:
          'Deployed across 113–133 districts in Punjab, Rajasthan, Chhattisgarh, UP, Andhra Pradesh, and Meghalaya; 83,586 RRT visits, 58,835 helpline calls, and 100,000+ ASHA/RRT workers enabled.',
      },
      {
        name: 'Ayodhya 3D Map & Lucknow Urban Flood Model',
        detail:
          'First city-scale 3D map of Ayodhya for security, evacuation, and Ghat depth/elevation modeling (up to 26.46m), plus Lucknow Urban Flood DEM/DSM simulation.',
      },
      {
        name: 'NDRF Uttarakhand Disaster Management',
        detail:
          'Rapid aerial mapping, washout/damage assessment, and snow/flood change detection supporting National Disaster Response Force operations.',
      },
    ],
    metrics: [
      { label: 'Max Ghat Depth', value: '26.46 m' },
      { label: 'RRT Visits Tracked', value: '83,586' },
      { label: 'Helpline Calls', value: '58,835' },
      { label: 'Health Workers', value: '100,000+ ASHA/RRT' },
    ],
  },
  'cap-pipeline': {
    eyebrow: 'Water, Sewage & Power Networks',
    title: 'Pipeline & Utilities',
    subtitle:
      'High-precision aerial surveying, road network extraction, and centimeter-accurate junction elevation profiling to plan, overlay, and monitor water, sewage, power, and municipal utility networks.',
    kpis: [
      { label: 'Villages Mapped', value: '81 Villages' },
      { label: 'Base Map Resolution', value: '1–5 cm/px' },
      { label: 'Manholes Audited', value: '304+ / Zone' },
      { label: 'Utility Pole AI', value: '3 Pole Types' },
    ],
    capabilities: [
      {
        title: 'Water & Sewage Pipeline Planning',
        desc: 'Overlaying existing utility CAD/GIS layouts onto 1–5 cm/pixel drone base maps to optimize alignment and placement of new water supply and sewage pipelines.',
      },
      {
        title: 'Road Network & Junction Elevation Profiling',
        desc: 'Automated road network detection paired with centimeter-accurate junction elevation profiles and DEM/DSM contours for gravity-fed drainage and sewage engineering.',
      },
      {
        title: 'Utility Asset Geotagging',
        desc: 'AI identification and classification of utility poles (electric poles, light poles, dual poles), power lines, manholes (leakage vs. good condition), rainwater harvesting (RWH) pits, trees, and surface types (tile vs. paved roads).',
      },
    ],
    deployments: [
      {
        name: 'UP Jal Nigam Pey Jal II & Faizullaganj Survey (Lucknow)',
        detail:
          '2D/3D pipeline survey with automated road network detection, junction elevation profiles, surface-type breakdown (tile vs. paved), and interactive measurement tools.',
      },
      {
        name: 'MP–UP Border Rural Water Pipeline Mapping',
        detail:
          '81 villages mapped via drones along the Madhya Pradesh–Uttar Pradesh border for optimized rural water pipeline placement.',
      },
      {
        name: 'Faridabad & Sagar Smart City Utility Grids',
        detail:
          'Geotagged utility pole distribution (electric, light, dual poles), RWH pits, manhole leakage inspection, and drainage elevation modeling.',
      },
    ],
    metrics: [
      { label: 'Villages Mapped (MP-UP)', value: '81 Villages' },
      { label: 'Elevation Range', value: '124.2 – 125.8 m' },
      { label: 'Surface Breakdown', value: '90.7% Tile / 9.3% Paved' },
      { label: 'Utility Poles AI', value: 'Electric / Light / Dual' },
    ],
  },
};

const CASE_STUDIES = [
  {
    id: 'nhai-dams',
    category: 'Highways',
    title: 'NHAI — National Highway Drone Analytics (DAMS)',
    location: 'Pan-India (19+ States)',
    badge: '2025 Gold National e-Governance Award',
    summary:
      'Deployed in a joint venture with KPMG at national production scale — India’s largest production AI use case in the B2G sector.',
    metrics: [
      '25,000+ km scanned monthly',
      '400,000+ km 3D portfolio mapped',
      '120+ highway feature classes tracked',
      '140,000+ O&M defects pushed via API',
    ],
  },
  {
    id: 'punjab-gov',
    category: 'Urban & ULB',
    title: 'Punjab State-Wide Digital Governance & Property Tax',
    location: 'Punjab (165 ULBs & 16 AMRUT Towns)',
    badge: '52 Line Departments Integrated',
    summary:
      'Unified GIS geodatabase powering drone-based property tax collections (Hoshiarpur 61,075 properties, Patiala, Amritsar, Khanna, Sultanpur Lodhi, Jalandhar), Basera Slum Development, and Punjab Mandi Board.',
    metrics: [
      '2,500+ properties saw immediate tax lift',
      '186 slum sites & 12,000 rights approved',
      '65,000 km rural link roads & 110 Mandis',
      '400+ municipal & field officers trained',
    ],
  },
  {
    id: 'covid-ccc',
    category: 'Disaster & Health',
    title: 'COVID-19 Command & Control Center',
    location: '7 States (113–133 Districts)',
    badge: 'Population-Scale Epidemiology',
    summary:
      'Rapidly deployed across Punjab (punjab.corona.gov.in), Rajasthan, Chhattisgarh, Uttar Pradesh, Andhra Pradesh, and Meghalaya for localized tracking, containment, and resource mobilization.',
    metrics: [
      '83,586 Rapid Response Team visits',
      '58,835 helpline calls integrated',
      '200+ epidemiologists trained',
      '100,000+ ASHA & RRT workers enabled',
    ],
  },
  {
    id: 'ap-gsws',
    category: 'Governance',
    title: 'Andhra Pradesh Gram & Ward Sachivalayam (GSWS)',
    location: 'Andhra Pradesh (Statewide)',
    badge: 'SLA Accountability DSS',
    summary:
      'Real-time administrative Decision Support System enabling district-to-secretariat filtering across welfare schemes, workforce attendance, and SLA bottlenecks.',
    metrics: [
      '15,001 secretariats monitored',
      '97,667 secretariat employees tracked',
      '247,422 field volunteers tracked',
      '1.92M+ citizen service requests',
    ],
  },
  {
    id: 'ayodhya-smart-cities',
    category: 'Urban & ULB',
    title: 'Ayodhya 3D Map & Smart City Deployments',
    location: 'Ayodhya, Sagar, Faridabad, Bengaluru, Karjat',
    badge: 'City-Scale 3D Digital Twins',
    summary:
      'First city-scale 3D map of Ayodhya (security, evacuation, Ghat depth/elevation modeling up to 26.46m), alongside Sagar & Faridabad Smart Cities, BBMP Bengaluru property survey, and Jio Institute Karjat.',
    metrics: [
      '1–5 cm/pixel 3D city reconstructions',
      '14+ urban AI features geotagged',
      '26.46 m Ghat depth elevation analysis',
      'IoT, CCTV & construction change tracking',
    ],
  },
  {
    id: 'water-flood-mining',
    category: 'Utilities & Mining',
    title: 'Water, Flood, Mining & Education Deployments',
    location: 'UP, MP, Uttarakhand, Meghalaya, Haryana',
    badge: 'Multi-Sector Geospatial Impact',
    summary:
      'UP Jal Nigam Pey Jal II & Lucknow Urban Flood Model, 81 villages pipeline mapping (MP-UP border), NDRF Uttarakhand disaster management, Bakhrija Mining volumetrics, Meghalaya Civil Supply, and Haryana Education mapping.',
    metrics: [
      '6M+ m³ Bakhrija pit fill tracked',
      '81 villages mapped for rural pipelines',
      'NDRF Uttarakhand disaster assessment',
      'Meghalaya civil supply & Haryana colleges',
    ],
  },
];

// 13 Official JD Roles Grouped into 6 Consolidated Department Tabs
const OPEN_ROLES = [
  // 1. AI (2 Roles)
  {
    id: 'ai-dev-ft',
    title: 'AI Developer',
    department: 'AI',
    modeBadge: 'Offline (New Delhi HQ)',
    joining: 'Immediate Joining',
    qualification: 'Experience: 2–3 Years',
    summary:
      'Design, train, fine-tune, and deploy production-ready computer vision, machine learning, and 3D geospatial AI models (PyTorch, YOLO, Mask R-CNN, DETR, SAM, Vision Transformers) alongside 3D reconstruction workflows (photogrammetry, Gaussian Splatting, COLMAP, Open3D) and low-latency Docker/ONNX/TensorRT inference APIs for 25,000+ km/month of National Highway analytics.',
    applyLink: 'https://dronamaps.com/careers.html',
  },
  {
    id: 'ai-dev-intern',
    title: 'AI Developer (Intern)',
    department: 'AI',
    modeBadge: 'Online',
    joining: 'Immediate Joining',
    qualification: 'Eligibility: Final-Year / Recent B.Tech (CS / AI / Data Science)',
    summary:
      'Prepare and validate aerial image/video datasets, support annotation quality checks, train and evaluate object detection and segmentation models (Python, PyTorch, OpenCV), and explore 3D reconstruction techniques using photogrammetry and Gaussian Splatting.',
    applyLink: 'https://dronamaps.com/careers.html',
  },

  // 2. Software Development (5 Grouped Roles: Backend, Frontend, Full Stack, Database & IT Infra)
  {
    id: 'sw-backend-intern',
    title: 'Backend Engineer (Intern)',
    department: 'Software Development',
    modeBadge: 'Online',
    joining: 'Immediate Joining',
    qualification: 'Eligibility: Final-Year / Recent B.Tech (CS)',
    summary:
      'Develop and optimize scalable RESTful APIs, microservices (Python FastAPI/Django/Flask, Next.js, SQL/PostGIS), asynchronous processing queues (Celery, Redis, RabbitMQ), and high-throughput media/imagery upload pipelines for large geospatial workloads.',
    applyLink: 'https://dronamaps.com/careers.html',
  },
  {
    id: 'sw-frontend-intern',
    title: 'Frontend Engineer (Intern)',
    department: 'Software Development',
    modeBadge: 'Online / Offline',
    joining: 'Immediate Joining',
    qualification: 'Eligibility: Final-Year / Recent B.Tech (CS) / BCA',
    summary:
      'Build responsive, high-performance web interfaces using Next.js, React, JavaScript/TypeScript, and Tailwind CSS for interactive map visualizations (Mapbox, Leaflet, Cesium, Three.js), spatial data uploads, and real-time processing dashboards.',
    applyLink: 'https://dronamaps.com/careers.html',
  },
  {
    id: 'sw-fullstack-intern',
    title: 'Full Stack Engineer (Intern)',
    department: 'Software Development',
    modeBadge: 'Online',
    joining: 'Immediate Joining',
    qualification: 'Eligibility: Final-Year / Recent B.Tech (CS)',
    summary:
      'Design, build, and scale end-to-end web features bridging responsive React/Next.js frontend interfaces with FastAPI/Django/Node.js REST APIs, relational/NoSQL databases, and 3D geospatial/AI processing workflows.',
    applyLink: 'https://dronamaps.com/careers.html',
  },
  {
    id: 'sw-database-intern',
    title: 'Database Engineer (Intern)',
    department: 'Software Development',
    modeBadge: 'Online',
    joining: 'Immediate Joining',
    qualification: 'Eligibility: Final-Year / Recent B.Tech or M.Tech (CS)',
    summary:
      'Design, tune, and manage High-Availability (HA) relational, spatial, and distributed database clusters (PostgreSQL/PostGIS, Apache Cassandra, Oracle, SAP, MySQL), indexing strategies, replication, and fast retrieval pipelines for backend and AI teams.',
    applyLink: 'https://dronamaps.com/careers.html',
  },
  {
    id: 'sw-it-infra-intern',
    title: 'IT Infra Engineer (Intern)',
    department: 'Software Development',
    modeBadge: 'Online',
    joining: 'Immediate Joining',
    qualification:
      'Eligibility: Final-Year / Recent B.Tech (CS) (Strong Backend candidates capable of code-driven infrastructure also eligible)',
    summary:
      'Build and maintain fully automated, code-driven infrastructure pipelines (Infrastructure as Code — zero manual cloud console click-ops) using Docker, Kubernetes (K8s), Python automation scripts, Ansible, Linux, and CI/CD workflows powering AI and 3D geospatial workloads.',
    applyLink: 'https://dronamaps.com/careers.html',
  },

  // 3. Geospatial & GIS (2 Grouped Roles: GIS Engineer & GIS Developer)
  {
    id: 'gis-engineer-intern',
    title: 'GIS Engineer (Intern)',
    department: 'Geospatial & GIS',
    modeBadge: 'Online',
    joining: 'Immediate Joining',
    qualification:
      'Eligibility: Final-Year / Recent B.Tech / B.E. / B.Sc. / M.Sc. / M.Tech (GIS / Geoinformatics / Remote Sensing / Civil)',
    summary:
      'Perform geospatial digitization, feature extraction, attribute tagging, CRS/topology validation (QGIS, ArcGIS Pro), DEM/DSM and orthomosaic analysis, and ground-truth spatial annotations across National Highway and infrastructure datasets.',
    applyLink: 'https://dronamaps.com/careers.html',
  },
  {
    id: 'gis-developer-intern',
    title: 'GIS Developer (Intern)',
    department: 'Geospatial & GIS',
    modeBadge: 'Online',
    joining: 'Immediate Joining',
    qualification: 'Eligibility: Final-Year / Recent M.Tech (GIS / Geoinformatics)',
    summary:
      'Architect and build scalable geospatial software applications, spatial APIs, and cloud GIS processing pipelines using Python (GeoPandas, Shapely, GDAL, Rasterio, PyProj) and PostgreSQL/PostGIS spatial databases.',
    applyLink: 'https://dronamaps.com/careers.html',
  },

  // 4. Hardware (1 Role)
  {
    id: 'hw-uav-ft',
    title: 'Hardware Engineer (UAV & Drone Systems)',
    department: 'Hardware',
    modeBadge: 'Offline (New Delhi HQ)',
    joining: 'Immediate Joining',
    qualification: 'Experience: 2–3 Years',
    summary:
      'Own end-to-end hardware assembly, integration, and lifecycle reliability of multi-rotor and fixed-wing UAVs, Pixhawk/Cube flight controllers, ArduPilot/PX4 firmware tuning, RTK/PPK GNSS, EMI/EMC shielding, and survey-grade mapping payloads (RGB, LiDAR, multispectral).',
    applyLink: 'https://dronamaps.com/careers.html',
  },

  // 5. Cybersecurity (1 Role)
  {
    id: 'sec-cyber-intern',
    title: 'Cyber Security Engineer (Intern)',
    department: 'Cybersecurity',
    modeBadge: 'Online',
    joining: 'Immediate Joining',
    qualification: 'Eligibility: Final-Year / Recent B.Tech (CS / IT / Cyber Security)',
    summary:
      'Safeguard cloud infrastructure, web applications, REST APIs, and geospatial datasets through Vulnerability Assessment and Penetration Testing (OWASP Top 10, Nmap, Burp Suite, Wireshark), IAM auditing, Docker/Kubernetes container security, and DevSecOps CI/CD controls.',
    applyLink: 'https://dronamaps.com/careers.html',
  },

  // 6. Project Management & Operations (2 Grouped Roles: Project Management & Operations)
  {
    id: 'pm-intern',
    title: 'Project Management (Intern)',
    department: 'Project Management & Operations',
    modeBadge: 'Online',
    joining: 'Immediate Joining',
    qualification:
      "Eligibility: Final-Year / Recent B.Tech / Bachelor's (CS / IT / Related Engineering) or Pursuing MBA",
    summary:
      'Support project planning, milestone scheduling, Agile/Scrum sprint coordination, project documentation (charters, trackers, MoMs, status reports), and cross-functional delivery across AI, computer vision, backend, frontend, and drone operations teams using Jira, Notion, Asana/Trello, and Excel/Sheets.',
    applyLink: 'https://dronamaps.com/careers.html',
  },
  {
    id: 'ops-intern',
    title: 'Operations Intern',
    department: 'Project Management & Operations',
    modeBadge: 'Online',
    joining: 'Immediate Joining',
    qualification: 'Eligibility: Final-Year / Recent BBA, MBA, or B.Tech',
    summary:
      'Support end-to-end field and business operations across nationwide highway analytics and mapping projects—coordinating Drone Service Providers (DSPs), field pilots, supply chain and drone kit logistics, SLA compliance, and MIS reporting in MS Excel/Google Sheets.',
    applyLink: 'https://dronamaps.com/careers.html',
  },
];

const AWARDS_LIST = [
  { title: '2025 Gold National e-Governance Award', org: 'Government of India (DAMS)' },
  { title: 'Forbes 30 Under 30 Asia', org: 'Contribution to Artificial Intelligence' },
  { title: 'NASSCOM Product of the Year (’17)', org: 'NASSCOM Product Conclave' },
  { title: 'NASSCOM Emerge 50 Awards', org: 'Strategic Sector' },
  { title: 'Outstanding Geospatial Innovation (’18)', org: 'Esri User Conference' },
  { title: 'Economic Times Innovation Award', org: 'Contribution to Artificial Intelligence' },
  { title: 'Startup India National Award Finalist', org: 'DPIIT, Ministry of Commerce & Industry' },
  { title: 'Outstanding Recent Graduate', org: 'Johns Hopkins University' },
  { title: 'Startup of the Year (’19)', org: 'BusinessWorld' },
  { title: 'Young Achiever / Startup of the Year (’19)', org: 'ASSOCHAM India' },
  { title: 'Startup of the Year (’19)', org: 'Asia Pacific Week, Berlin' },
];

// ============================================================================
// APPLICATION STATE
// ============================================================================

const state = {
  currentPage: 'home',
  mobileMenuOpen: false,
  capDropdownOpen: false,
  mobileCapOpen: false,
  activeSuiteId: 'uc',
  activePhase: 0,
  activeLayer: 0,
  activeStage: 4,
  caseFilter: 'All',
  selectedDept: 'All',
  contactTab: 'sales',
  contactSubmitted: false,
};

// Netlify Forms: one form per contact tab. Static copies in <body> let Netlify detect them at deploy.
const CONTACT_FORM_NAMES = {
  sales: 'demo-request',
  dsp: 'dsp-onboarding',
  general: 'general-inquiry',
};

let throughputChartInstance = null;
let suiteChartInstance = null;

// ============================================================================
// SHARED UI TEMPLATE HELPERS
// ============================================================================

function renderDronaMapsLogo(className = 'w-8 h-8') {
  return `<img class="site-mark ${className}" src="/images/dronamaps-mark.png" width="36" height="36" alt="">`;
}

const pageScenes = {
  dams: 'dams',
  'cap-highways': 'road',
  'cap-mining': 'mining',
  'cap-urban': 'urban',
  'cap-pipeline': 'pipeline',
  'cap-agriculture': 'agriculture',
  'cap-disaster': 'disaster',
  technology: 'workstation',
  'case-studies': 'urban',
  about: 'capture',
  careers: 'technology',
  contact: 'dams',
};

const sceneDescriptions = {
  dams: 'Drone survey and road surface reconstruction',
  road: 'Highway interchange rendered as a 3D point cloud',
  urban: 'Building footprints and reconstructed city blocks',
  mining: 'Mine contours and stockpile surface mesh',
  agriculture: 'Orchard survey with vegetation health overlay',
  disaster: 'Simulated flooding over an elevation model',
  pipeline: 'Utility alignment along a surveyed road',
  workstation: 'Mapping team reviewing aerial imagery on a workstation',
  technology: 'Survey engineer reviewing a 3D city model',
  capture: 'Survey camera and its ground footprint',
};

function renderPageHero(innerHtml) {
  const scene = pageScenes[state.currentPage];
  const base = scene === 'workstation' ? '/images/workstation' : `/images/survey-${scene}`;
  return `
    <section class="page-hero">
      <img class="scene-image" src="${base}.webp" srcset="${base}-960.webp 960w, ${base}.webp 1920w"
           sizes="100vw" fetchpriority="high" decoding="async" alt="${sceneDescriptions[scene]}">
      ${innerHtml}
    </section>
  `;
}

function playOverview(link, event) {
  if (location.protocol === 'file:' || event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  const player = document.createElement('iframe');
  player.title = 'DronaMaps overview';
  player.allow = 'autoplay; fullscreen; picture-in-picture';
  player.referrerPolicy = 'strict-origin-when-cross-origin';
  player.src = 'https://www.youtube-nocookie.com/embed/MCzC_LYAr5M?autoplay=1&rel=0';
  link.replaceWith(player);
  player.focus();
}

function renderSectionHeader({ eyebrow, title, subtitle, align = 'left' }) {
  const alignClass = align === 'center' ? 'text-center max-w-3xl mx-auto' : 'max-w-3xl';
  return `
    <div class="section-heading mb-10 ${alignClass}">
      ${
        eyebrow
          ? `<div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1C2026] border border-[#155ae5]/40 text-[#93C5FD] text-xs font-semibold uppercase tracking-widest mb-4">
              <span class="w-1.5 h-1.5 rounded-full bg-[#155ae5]"></span>
              ${eyebrow}
            </div>`
          : ''
      }
      <h2 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
        ${title}
      </h2>
      ${
        subtitle
          ? `<p class="mt-4 text-base sm:text-lg text-[#94A3B8] leading-relaxed">${subtitle}</p>`
          : ''
      }
    </div>
  `;
}

function renderHomePage() {
  const problemCards = [
    {
      icon: 'alert-triangle',
      stat: 'Up to 50%',
      title: 'Undetected Issues',
      desc: 'Over 70% of infrastructure audits still rely on manual processes (Deloitte, 2022); up to 50% of defects go undetected, increasing road safety risks (World Bank, 2021).',
    },
    {
      icon: 'clock',
      stat: '30+ Days',
      title: 'Delayed Reporting',
      desc: 'Most reports reflect data that is 30+ days old, delaying corrective action and obscuring real-time on-ground construction status (McKinsey, 2023).',
    },
    {
      icon: 'trending-up',
      stat: '20–30%',
      title: 'Cost Overruns & Offline Silos',
      desc: 'Reactive monitoring drives 20–30% cost overruns (McKinsey/PwC); massive drone datasets often live offline on drives/DVDs with disconnected software.',
    },
  ];

  const stats = [
    ['400,000+', 'km', 'Mapped in 3D'],
    ['25,000+', 'km', 'Highways scanned monthly'],
    ['120+', '', 'Road feature classes tracked'],
    ['Petabyte-scale', '', 'Annotated geospatial AI data library'],
    ['2,000+', '', 'Drone pilots across 19+ states'],
  ];
  return `
    <div class="landing">
      <section class="panorama" aria-labelledby="home-title">
        <div class="intro">
          <h1 id="home-title">Corridor-Scale AI<br>for infrastructure<span>.</span></h1>
          <p>Spatial AI that turns drone imagery into centimeter-accurate 3D maps, so teams can inspect every kilometer of a corridor and track change month over month.</p>
          <div class="actions">
            <a href="${routeOf('dams')}" class="pill">Explore DAMS <i data-lucide="arrow-right"></i></a>
            <a href="https://youtu.be/MCzC_LYAr5M" target="_blank" rel="noopener noreferrer">
              <span class="play"><i data-lucide="play"></i></span> Watch overview
            </a>
          </div>
        </div>
        <div class="cloud-viewer">
          <canvas aria-label="3D point cloud of a simulated mountain highway" aria-describedby="cloud-instructions"></canvas>
          <p class="cloud-status" role="status" hidden></p>
          <div class="cloud-controls" hidden>
            <span>Simulated terrain</span>
            <span id="cloud-instructions">
              <span class="cloud-pointer-hint"><span class="cloud-hover-hint">Move to orbit / </span>Arrow keys</span>
              <span class="cloud-touch-hint">Drag to rotate</span>
            </span>
            <button type="button" data-cloud-motion>Pause motion</button>
          </div>
        </div>
      </section>
      <dl class="numbers">
        ${stats.map(([value, unit, label]) => `
          <div><dt>${label}</dt><dd>${value}<small>${unit}</small></dd></div>
        `).join('')}
      </dl>
      <section class="feature">
        <div>
          <p class="overline">Executive overview</p>
          <h2>Corridor-scale 3D mapping across India</h2>
          <p>DronaMaps scans over 25,000 km of national highways every month at 1–5 cm per pixel. The Drone Analytics Monitoring System (DAMS) compares surveys of the same road over time. DAMS locates cracks, potholes and missing assets so teams can prioritise repairs and verify completed work.</p>
          <p>Built on research from Johns Hopkins University, DAMS is deployed through a joint venture with KPMG. The platform received the 2025 National e-Governance Gold Award. DronaMaps has also been recognised by Forbes 30 Under 30.</p>
          <a href="${routeOf('case-studies')}" class="text-link">View case studies <i data-lucide="arrow-right"></i></a>
        </div>
        <a class="video-preview" aria-label="Watch DronaMaps overview" onclick="playOverview(this, event)"
           href="https://youtu.be/MCzC_LYAr5M" target="_blank" rel="noopener noreferrer">
          <img src="/images/overview.webp" width="640" height="360" loading="lazy" decoding="async" alt="Drone survey from the DronaMaps overview video">
          <span class="play"><i data-lucide="play"></i></span>
        </a>
      </section>
      <!-- THE PROBLEM WE SOLVE -->
      <section class="py-16 sm:py-24 bg-[#0D0F12] border-b border-[#2A2F38]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          ${renderSectionHeader({
            eyebrow: 'The Infrastructure Gap',
            title: 'The Problem We Solve',
            subtitle:
              'Legacy manual audits and offline drone files leave massive infrastructure networks blind to safety risks and escalating costs.',
          })}
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            ${problemCards
              .map(
                (item) => `
              <div class="rounded-2xl bg-[#1C2026] border border-[#2A2F38] hover:border-[#155ae5]/60 p-6 sm:p-7 transition-all">
                <div class="flex items-center justify-between mb-5">
                  <div class="w-11 h-11 rounded-xl bg-[#155ae5]/15 border border-[#155ae5]/40 flex items-center justify-center">
                    <i data-lucide="${item.icon}" class="w-5 h-5 text-[#93C5FD]"></i>
                  </div>
                  <span class="font-mono text-xl font-extrabold text-white">${item.stat}</span>
                </div>
                <h3 class="text-xl font-bold text-white mb-2.5">${item.title}</h3>
                <p class="text-sm text-[#94A3B8] leading-relaxed">${item.desc}</p>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- CORE CAPABILITIES BENTO GRID -->
      <section class="py-16 sm:py-24 bg-[#14171C] border-b border-[#2A2F38]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          ${renderSectionHeader({
            eyebrow: 'Multi-Sector Capabilities',
            title: 'Geospatial AI Across Six Core Verticals',
            subtitle:
              'Select any vertical to explore dedicated 3D mapping workflows, AI analytics, and national deployments.',
          })}
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            ${CAPABILITIES_MENU.map(
              (cap, idx) => `
              <a href="${routeOf(cap.id)}"
                class="group block text-left rounded-2xl bg-[#1C2026] border border-[#2A2F38] hover:border-[#347bf1]/70 p-6 transition-all hover:-translate-y-0.5 flex flex-col justify-between">
                <div>
                  <div class="flex items-center justify-between mb-5">
                    <div class="w-11 h-11 rounded-xl bg-gradient-to-br from-[#2563EB]/20 to-[#347bf1]/20 border border-[#155ae5]/40 flex items-center justify-center group-hover:from-[#2563EB] group-hover:to-[#347bf1] transition-all">
                      <i data-lucide="${cap.icon}" class="w-5 h-5 text-[#93C5FD] group-hover:text-white transition-colors"></i>
                    </div>
                    <span class="font-mono text-xs text-[#94A3B8]">0${idx + 1}</span>
                  </div>
                  <h3 class="text-xl font-bold text-white group-hover:text-[#93C5FD] transition-colors">
                    ${cap.title}
                  </h3>
                  <p class="mt-2 text-sm text-[#94A3B8] leading-relaxed">${cap.shortDesc}</p>
                </div>
                <div class="mt-6 pt-4 border-t border-[#2A2F38] flex items-center justify-between">
                  <span class="text-xs font-mono font-semibold text-[#CBD5E1]">${cap.stat}</span>
                  <span class="inline-flex items-center gap-1 text-xs font-bold text-[#93C5FD] group-hover:translate-x-1 transition-transform">
                    Explore <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
                  </span>
                </div>
              </a>
            `
            ).join('')}
          </div>
        </div>
      </section>

      <!-- TRUSTED BY & STRATEGIC PARTNERS -->
      <section class="py-16 sm:py-20 bg-[#0D0F12]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center mb-10">
            <p class="text-xs font-bold uppercase tracking-widest text-[#93C5FD]">
              Trusted By National Authorities, Enterprises &amp; Strategic Partners
            </p>
            <h2 class="mt-2 text-2xl sm:text-3xl font-extrabold text-white">
              Powering India's Most Critical Public &amp; Private Infrastructure
            </h2>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            ${PARTNERS_LIST.map(
              (partner) => `
              <div class="rounded-xl bg-[#14171C] border border-[#2A2F38] hover:border-[#155ae5]/50 px-3 py-3.5 flex items-center justify-center text-center text-xs sm:text-sm font-bold text-[#CBD5E1] hover:text-white transition-colors">
                ${partner}
              </div>
            `
            ).join('')}
          </div>
        </div>
      </section>
    </div>
  `;
}

function renderMetrics(metrics) {
  return `
    <dl class="survey-metrics">
      ${metrics.map(metric => `
        <div><dt>${metric.label}</dt><dd>${metric.value}</dd></div>
      `).join('')}
    </dl>
  `;
}

function renderDamsPage() {
  const activeSuite = DAMS_SUITES.find((s) => s.id === state.activeSuiteId) || DAMS_SUITES[0];
  const currentPhase = LIFECYCLE_PHASES[state.activePhase];

  const heroInner = `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      <div class="max-w-4xl">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1C2026] border border-[#155ae5]/50 text-[#93C5FD] text-xs font-bold uppercase tracking-wider mb-5">
          <i data-lucide="zap" class="w-3.5 h-3.5"></i> DAMS • JV with KPMG
        </div>
        <h1 class="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">Drone Analytics Monitoring System</h1>
        <p class="mt-4 text-lg text-[#CBD5E1] leading-relaxed">
          Centimeter-level AI decision intelligence from 3D drone data across India's
          national highways — deployed at national production scale and honored with the
          <strong class="text-white">2025 Gold National e-Governance Award</strong>.
        </p>
      </div>
    </div>
  `;

  const multiViewFeatures = [
    {
      icon: 'eye',
      title: '2D Orthomosaics (1–5 cm/pixel)',
      desc: '10x higher resolution than 30–60 cm/pixel satellite imagery, delivering 20% lower error on physical asset identification.',
    },
    {
      icon: 'box',
      title: '3D Map View & Parametric Tools',
      desc: 'Opens at the exact 2D coordinates selected with direct horizontal, vertical, and volumetric measurement tools.',
    },
    {
      icon: 'layers',
      title: 'Side-by-Side Monthly Change Tracking',
      desc: 'Compare consecutive survey cycles synchronously to verify construction progress, defect rectification, or encroachments.',
    },
    {
      icon: 'compass',
      title: 'Geotagged Image Run-Through',
      desc: 'Drill down from any map POI directly into raw high-resolution geotagged drone imagery for indisputable visual evidence.',
    },
    {
      icon: 'file-text',
      title: 'Real-Time POI Editing & SLA Billing',
      desc: 'Add, modify, or approve AI-detected POIs in real time; auto-generate strip charts, executive reports, and SLA billing logs.',
    },
    {
      icon: 'smartphone',
      title: 'On-Ground Ground-Truthing App',
      desc: 'Geofenced (~50m) mobile application for Project Directors and field teams to verify defects, plantations, and encroachments.',
    },
  ];

  return `
    <div class="bg-[#0D0F12]">
      ${renderPageHero(heroInner)}

      <!-- 4 CORE AI ANALYTICS SUITES (INTERACTIVE TABS) -->
      <section class="py-16 bg-[#14171C] border-b border-[#2A2F38]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          ${renderSectionHeader({
            eyebrow: '4 Core AI Analytics Suites',
            title: 'Purpose-Built Deep Learning for Every Highway Stage',
            subtitle:
              'Select a suite to see which features it tracks.',
          })}

          <!-- DAMS suite selector -->
          <div class="flex flex-wrap gap-2.5 mb-8">
            ${DAMS_SUITES.map(
              (suite) => `
              <button
                type="button"
                onclick="setActiveSuite('${suite.id}')"
                class="px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${
                  state.activeSuiteId === suite.id
                    ? 'bg-gradient-to-r from-[#1044b3] via-[#155ae5] to-[#347bf1] text-white shadow-lg shadow-[#155ae5]/25'
                    : 'bg-[#1C2026] text-[#94A3B8] hover:text-white border border-[#2A2F38] hover:border-[#155ae5]/50'
                }"
              >
                ${suite.name}
              </button>
            `
            ).join('')}
          </div>

          <!-- Active Suite Details -->
          <div class="rounded-2xl bg-[#0D0F12] border border-[#2A2F38] p-6 sm:p-8">
            <div class="flex flex-wrap items-center justify-between gap-4 mb-6 pb-5 border-b border-[#2A2F38]">
              <div>
                <h3 class="text-2xl font-extrabold text-white">${activeSuite.name}</h3>
                <p class="mt-1.5 text-sm sm:text-base text-[#94A3B8] max-w-3xl">
                  ${activeSuite.summary}
                </p>
              </div>
              <span class="px-3.5 py-1.5 rounded-full bg-[#155ae5]/15 border border-[#155ae5]/40 text-xs font-bold text-[#93C5FD]">
                ${activeSuite.badge}
              </span>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              ${activeSuite.groups
                .map(
                  (grp) => `
                <div class="rounded-xl bg-[#1C2026] border border-[#2A2F38] p-5">
                  <h4 class="text-sm font-bold uppercase tracking-wider text-[#93C5FD] mb-3">
                    ${grp.title}
                  </h4>
                  <ul class="space-y-2.5">
                    ${grp.items
                      .map(
                        (item) => `
                      <li class="flex items-start gap-2.5 text-sm text-[#CBD5E1]">
                        <i data-lucide="check-circle-2" class="w-4 h-4 text-[#155ae5] shrink-0 mt-0.5"></i>
                        <span>${item}</span>
                      </li>
                    `
                      )
                      .join('')}
                  </ul>
                </div>
              `
                )
                .join('')}
            </div>
          </div>

        </div>
      </section>

      <!-- INTERACTIVE DAMS TELEMETRY & ANALYTICS CHARTS -->
      <section class="py-16 bg-[#0D0F12] border-b border-[#2A2F38]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          ${renderSectionHeader({
            eyebrow: 'Live Production Scale',
            title: 'Monthly Highway Pipeline Throughput & Suite Coverage',
            subtitle:
              'Hyperscale adaptive architecture ingesting, quality-checking, reconstructing, and publishing 25,000+ km of highway analytics every month.',
          })}

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <!-- Area Chart: Monthly Throughput -->
            <div class="rounded-2xl bg-[#14171C] border border-[#2A2F38] p-6">
              <div class="flex items-center justify-between mb-6">
                <div>
                  <h3 class="text-base font-bold text-white">
                    Monthly Corridor Processing Pipeline (km)
                  </h3>
                  <p class="text-xs text-[#94A3B8]">
                    Uploaded → QC Passed → 3D Reconstructed → Published
                  </p>
                </div>
                <i data-lucide="bar-chart-3" class="w-5 h-5 text-[#93C5FD]"></i>
              </div>
              <div class="h-72 w-full relative">
                <canvas id="damsThroughputChart"></canvas>
              </div>
            </div>

            <!-- Bar Chart: Analytics by Suite -->
            <div class="rounded-2xl bg-[#14171C] border border-[#2A2F38] p-6">
              <div class="flex items-center justify-between mb-6">
                <div>
                  <h3 class="text-base font-bold text-white">
                    Analyzed Highway Length by AI Suite (km)
                  </h3>
                  <p class="text-xs text-[#94A3B8]">
                    Multi-suite extraction from a single standardized drone flight
                  </p>
                </div>
                <i data-lucide="activity" class="w-5 h-5 text-[#93C5FD]"></i>
              </div>
              <div class="h-72 w-full relative">
                <canvas id="damsSuiteChart"></canvas>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- FROM PLANNING TO PAVEMENT — 6-PHASE LIFECYCLE STEPPER -->
      <section class="py-16 bg-[#14171C] border-b border-[#2A2F38]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          ${renderSectionHeader({
            eyebrow: 'End-to-End Highway Lifecycle',
            title: 'From Planning to Pavement',
            subtitle:
              'One continuous 3D geospatial backbone supporting every phase of highway delivery and asset monetization.',
          })}

          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
            ${LIFECYCLE_PHASES.map(
              (item, idx) => `
              <button
                type="button"
                onclick="setActivePhase(${idx})"
                class="text-left p-4 rounded-xl border transition-all ${
                  state.activePhase === idx
                    ? 'bg-gradient-to-br from-[#1044b3]/25 to-[#347bf1]/25 border-[#347bf1] text-white'
                    : 'bg-[#1C2026] border-[#2A2F38] text-[#94A3B8] hover:border-[#155ae5]/50 hover:text-white'
                }"
              >
                <div class="font-mono text-xs font-bold text-[#93C5FD] mb-1">
                  PHASE ${item.phase}
                </div>
                <div class="text-xs sm:text-sm font-bold leading-snug">${item.title}</div>
              </button>
            `
            ).join('')}
          </div>

          <div class="rounded-2xl bg-[#0D0F12] border border-[#155ae5]/40 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <span class="text-xs font-mono uppercase tracking-widest text-[#93C5FD]">
                Phase ${currentPhase.phase} Focus
              </span>
              <h3 class="text-2xl font-extrabold text-white mt-1">
                ${currentPhase.title}
              </h3>
              <p class="mt-2 text-[#CBD5E1] max-w-3xl leading-relaxed">
                ${currentPhase.desc}
              </p>
            </div>
            <a href="${routeOf('contact')}"
              class="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#1044b3] to-[#347bf1] text-white font-bold text-sm hover:brightness-110 transition-all">
              Schedule DAMS Walkthrough <i data-lucide="arrow-right" class="w-4 h-4"></i>
            </a>
          </div>
        </div>
      </section>

      <!-- MULTI-VIEW COMMAND CENTER FEATURES GRID -->
      <section class="py-16 bg-[#0D0F12]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          ${renderSectionHeader({
            eyebrow: 'Platform Capabilities',
            title: 'Multi-View Command Center Features',
          })}
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            ${multiViewFeatures
              .map(
                (feat) => `
              <div class="rounded-xl bg-[#1C2026] border border-[#2A2F38] p-6">
                <i data-lucide="${feat.icon}" class="w-6 h-6 text-[#93C5FD] mb-4"></i>
                <h3 class="text-base font-bold text-white mb-2">${feat.title}</h3>
                <p class="text-sm text-[#94A3B8] leading-relaxed">${feat.desc}</p>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      </section>
    </div>
  `;
}

// ============================================================================
// PAGES 3A–3F: CAPABILITY SUB-PAGE TEMPLATE
// ============================================================================

function renderCapabilityPage(capId) {
  const data = CAPABILITY_DETAILS[capId] || CAPABILITY_DETAILS['cap-highways'];

  const heroInner = `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      <div class="max-w-4xl">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1C2026] border border-[#155ae5]/50 text-[#93C5FD] text-xs font-bold uppercase tracking-wider mb-5">
          ${data.eyebrow}
        </div>
        <h1 class="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">${data.title}</h1>
        <p class="mt-4 text-lg text-[#CBD5E1] leading-relaxed">${data.subtitle}</p>
      </div>


    </div>
  `;

  return `
    <div class="bg-[#0D0F12]">
      ${renderPageHero(heroInner)}
      <div class="summary-strip grid grid-cols-2 lg:grid-cols-4 gap-4">
        ${data.kpis
          .map(
            (kpi) => `
          <div class="rounded-xl bg-[#14171C] border border-[#2A2F38] p-4 sm:p-5">
            <div class="text-2xl font-extrabold font-mono text-white">${kpi.value}</div>
            <div class="text-xs text-[#94A3B8] mt-1">${kpi.label}</div>
          </div>
        `
          )
          .join('')}
      </div>
      <!-- Quick Vertical Switcher -->
      <div class="industry-nav">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 overflow-x-auto">
          <span class="text-xs font-bold uppercase tracking-wider text-[#94A3B8] mr-2 shrink-0">
            Capabilities:
          </span>
          ${CAPABILITIES_MENU.map(
            (item) => `
            <a href="${routeOf(item.id)}"
              class="px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                capId === item.id
                  ? 'bg-gradient-to-r from-[#1044b3] to-[#347bf1] text-white'
                  : 'bg-[#1C2026] text-[#94A3B8] hover:text-white border border-[#2A2F38]'
              }">
              ${item.title}
            </a>
          `
          ).join('')}
        </div>
      </div>

      <!-- Hero Banner -->


      <!-- Key Geospatial & AI Capabilities -->
      <section class="py-16 bg-[#14171C] border-b border-[#2A2F38]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          ${renderSectionHeader({
            eyebrow: 'Geospatial & AI Capabilities',
            title: `How DronaMaps Solves ${data.title}`,
          })}
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            ${data.capabilities
              .map(
                (cap) => `
              <div class="rounded-2xl bg-[#1C2026] border border-[#2A2F38] p-6">
                <h3 class="text-lg font-bold text-white mb-2 flex items-center gap-2">
                  <i data-lucide="check-circle-2" class="w-5 h-5 text-[#93C5FD] shrink-0"></i>
                  ${cap.title}
                </h3>
                <p class="text-sm text-[#94A3B8] leading-relaxed">${cap.desc}</p>
              </div>
            `
              )
              .join('')}
          </div>

          ${renderMetrics(data.metrics)}

          <!-- Optional Embedded Capability Video (Mining) -->
          ${
            data.video
              ? `
            <div class="mt-10 rounded-2xl bg-[#0D0F12] border border-[#2A2F38] p-2.5 shadow-2xl">
              <div
                class="relative w-full overflow-hidden rounded-xl"
                style="padding-top: 56.25%;"
              >
                <iframe
                  class="absolute inset-0 w-full h-full"
                  src="${data.video.embedUrl}"
                  title="${data.video.title}"
                  frameborder="0"
                  referrerpolicy="strict-origin-when-cross-origin"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowfullscreen
                ></iframe>
              </div>
              <div class="flex flex-wrap items-center justify-between gap-2 px-3 pt-3 pb-1 text-xs text-[#94A3B8]">
                <span class="font-semibold text-white">${data.video.title}</span>
                <div class="flex items-center gap-3">
                  <span class="font-mono text-[#93C5FD]">${data.video.badge}</span>
                  <a
                    href="${data.video.watchUrl}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="font-semibold text-[#93C5FD] hover:text-white underline underline-offset-2 transition-colors"
                  >
                    Watch on YouTube ↗
                  </a>
                </div>
              </div>
              ${
                typeof window !== 'undefined' && window.location.protocol === 'file:'
                  ? `<div class="mx-3 mt-2 mb-1 px-3 py-1.5 rounded-lg bg-[#14171C] border border-[#2A2F38] text-[11px] text-[#94A3B8]">
                      YouTube embeds require an HTTP/HTTPS web server (such as Vercel, Netlify, or <span class="font-mono text-[#CBD5E1]">http://localhost</span>) to send a <span class="font-mono text-[#CBD5E1]">Referer</span> header. Use <a href="${data.video.watchUrl}" target="_blank" rel="noopener noreferrer" class="text-[#93C5FD] hover:text-white font-semibold underline">Watch on YouTube ↗</a> when previewing locally.
                    </div>`
                  : ''
              }
            </div>
          `
              : ''
          }
        </div>
      </section>

      <!-- Proven Deployments -->
      <section class="py-16 bg-[#0D0F12]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          ${renderSectionHeader({
            eyebrow: 'Field-Proven Execution',
            title: 'Proven Deployments',
          })}
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            ${data.deployments
              .map(
                (dep) => `
              <div class="rounded-2xl bg-[#14171C] border border-[#2A2F38] hover:border-[#155ae5]/50 p-6 transition-colors">
                <div class="w-9 h-9 rounded-lg bg-[#155ae5]/15 border border-[#155ae5]/40 flex items-center justify-center mb-4">
                  <i data-lucide="map-pin" class="w-4 h-4 text-[#93C5FD]"></i>
                </div>
                <h3 class="text-base font-bold text-white mb-2">${dep.name}</h3>
                <p class="text-sm text-[#94A3B8] leading-relaxed">${dep.detail}</p>
              </div>
            `
              )
              .join('')}
          </div>

          <div class="mt-12 rounded-2xl bg-gradient-to-r from-[#1044b3]/20 via-[#155ae5]/20 to-[#347bf1]/20 border border-[#155ae5]/40 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 class="text-xl font-bold text-white">
                Deploy DronaMaps for Your ${data.title} Mandate
              </h3>
              <p class="text-sm text-[#CBD5E1] mt-1">
                Speak with our geospatial architects for a customized pilot or state-wide rollout.
              </p>
            </div>
            <a href="${routeOf('contact')}"
              class="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#1044b3] to-[#347bf1] text-white font-bold text-sm hover:brightness-110 transition-all">
              Book a Demo <i data-lucide="arrow-right" class="w-4 h-4"></i>
            </a>
          </div>
        </div>
      </section>
    </div>
  `;
}

// ============================================================================
// PAGE 4: TECHNOLOGY & ARCHITECTURE
// ============================================================================

function renderTechnologyPage() {
  const pipelineLayers = [
    {
      num: '01',
      title: 'Primary Monitoring & Ingestion',
      icon: 'radio',
      nodes: [
        'Drone Service Provider Fleet (5 m/s, 40m altitude)',
        'Multi-Modal Inputs: NSV Video, 360° Images, IoT/Sensors, CCTV, Dashcams',
        'Telecom CDR/VLR, Mobile Apps & CAD/GIS/MIS via Secure Tunnel',
      ],
    },
    {
      num: '02',
      title: 'Automated QA/QC Engine',
      icon: 'shield',
      nodes: [
        'Coverage Check Portal & SOP Adherence Verification',
        'Automated EXIF Metadata Check → Container Orchestrator → Chunking Engine',
        'Accept/Reject Sync with Client MIS & Glacial Long-Term Storage (Google Cloud Bucket)',
      ],
    },
    {
      num: '03',
      title: 'Data Reconstruction & Analytics Engine',
      icon: 'server',
      nodes: [
        'Autoscaling Reconstruction Container Pods (2D Orthomosaics & 3D Meshes)',
        'Automated Shift Corrector & Image Realignment Loop',
        'High-Throughput Image Server → Geo-RCNN AI Inference Engine',
      ],
    },
    {
      num: '04',
      title: 'Human-in-the-Loop & Enterprise Delivery',
      icon: 'cloud',
      nodes: [
        'Expert QA/QC + Web/Mobile Data Correction → Continuous Model Retraining Loop',
        'Master Enterprise Geodatabase & High-Availability (HA) Replica',
        'Publishing Server, REST API Server & Browser Dashboards (On-Cloud or On-Premise)',
      ],
    },
  ];

  const autonomyStages = [
    {
      stage: 'Stage 1',
      title: 'Autonomous Flight',
      mode: 'On-Site In-the-Loop',
      desc: 'Standard hardware-focused flight automation where most legacy drone companies operate.',
    },
    {
      stage: 'Stage 2',
      title: 'Autonomous Workflow',
      mode: 'On-Site On-the-Loop',
      desc: 'Standardized SOP capture, automated metadata checks, and structured uploads.',
    },
    {
      stage: 'Stage 3',
      title: 'Autonomous Operations',
      mode: 'Remote 1:1',
      desc: 'Centralized remote mission orchestration with cloud-linked quality control.',
    },
    {
      stage: 'Stage 4',
      title: 'Multi-Drone Missions',
      mode: 'Remote 1:Many',
      desc: 'Coordinated regional fleets executing synchronized corridor & city-scale captures.',
    },
    {
      stage: 'Stage 5',
      title: 'Autonomous Drone-as-a-Service',
      mode: 'Remote Many:Many',
      desc: 'DronaMaps vision: Edge compute, self-uploading fleets, and AI-parsed enterprise decision dashboards.',
    },
  ];

  const aiBlocks = [
    {
      step: '1. Map Input',
      detail: 'Multi-band Orthomosaics & Rectified Aerial Frames',
    },
    {
      step: '2. Featurizer',
      detail: 'RegNets + BiFPNs Multi-Scale Feature Extraction',
    },
    {
      step: '3. Spatial Attention',
      detail: 'Multi-Image Query Embedding & Spatial Query',
    },
    {
      step: '4. Spatio-Temporal',
      detail: 'Trajectory & Ambient Frame Alignment (t-1, t-2, t-3)',
    },
    {
      step: '5. Deconvolution',
      detail: 'Dense Volumetric & Surface Feature Upsampling',
    },
    {
      step: '6. Multi-Head Outputs',
      detail: 'Surface Geometry, Volume Occupancy, NeRF State & Queryable MLP',
    },
  ];

  const aiOutputs = [
    {
      title: 'Surface Outputs',
      items: ['Road Surface Geometry', 'Road Surface Semantics'],
    },
    {
      title: 'Volume Outputs',
      items: ['Occupancy & Occupancy Flow', 'Sub-Voxel Occupancy & 3D Semantics'],
    },
    {
      title: 'NeRF State',
      items: ['Continuous Neural Radiance 3D Scene Representation'],
    },
    {
      title: 'Queryable Outputs (x,y,z)',
      items: ['MLP Occupancy Probability', 'MLP 3D Semantic Labels'],
    },
  ];

  const currentLayer = pipelineLayers[state.activeLayer];
  const currentStage = autonomyStages[state.activeStage];

  const heroInner = `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      <div class="max-w-4xl">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1C2026] border border-[#155ae5]/50 text-[#93C5FD] text-xs font-bold uppercase tracking-wider mb-5">
          <i data-lucide="cpu" class="w-3.5 h-3.5"></i> Deep-Tech Architecture
        </div>
        <h1 class="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">How we reconstruct the world in 3D</h1>
        <p class="mt-4 text-lg text-[#CBD5E1] leading-relaxed">
          From autoscaling containerized photogrammetry to 60+ proprietary Geo-RCNN models and
          spatio-temporal NeRF pipelines — engineered to process India's entire road and
          urban infrastructure at hyperscale.
        </p>
      </div>
    </div>
  `;

  return `
    <div class="bg-[#0D0F12]">
      ${renderPageHero(heroInner)}

      <!-- 4-LAYER END-TO-END AUTOMATED PIPELINE -->
      <section class="py-16 bg-[#14171C] border-b border-[#2A2F38]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          ${renderSectionHeader({
            eyebrow: 'End-to-End Automated Pipeline',
            title: '4-Layer Cloud-Native Geospatial Architecture',
            subtitle: 'Click any architecture layer to inspect its automated orchestration components.',
          })}

          <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            ${pipelineLayers
              .map(
                (layer, idx) => `
              <button
                type="button"
                onclick="setActiveLayer(${idx})"
                class="text-left p-5 rounded-2xl border transition-all ${
                  state.activeLayer === idx
                    ? 'bg-gradient-to-br from-[#1044b3]/25 to-[#347bf1]/25 border-[#347bf1] text-white'
                    : 'bg-[#1C2026] border-[#2A2F38] text-[#94A3B8] hover:border-[#155ae5]/50 hover:text-white'
                }"
              >
                <div class="flex items-center justify-between mb-3">
                  <span class="font-mono text-xs font-bold text-[#93C5FD]">
                    LAYER ${layer.num}
                  </span>
                  <i data-lucide="${layer.icon}" class="w-5 h-5 text-[#93C5FD]"></i>
                </div>
                <div class="text-base font-bold">${layer.title}</div>
              </button>
            `
              )
              .join('')}
          </div>

          <div class="rounded-2xl bg-[#0D0F12] border border-[#2A2F38] p-6 sm:p-8">
            <h3 class="text-xl font-bold text-white mb-4">
              Layer ${currentLayer.num}: ${currentLayer.title}
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              ${currentLayer.nodes
                .map(
                  (node, i) => `
                <div class="rounded-xl bg-[#1C2026] border border-[#2A2F38] p-4 flex items-start gap-3">
                  <span class="w-6 h-6 rounded-full bg-[#155ae5]/20 border border-[#155ae5]/50 text-[#93C5FD] font-mono text-xs font-bold flex items-center justify-center shrink-0">
                    ${i + 1}
                  </span>
                  <span class="text-sm text-[#CBD5E1] leading-relaxed">${node}</span>
                </div>
              `
                )
                .join('')}
            </div>
          </div>
        </div>
      </section>

      <!-- PROPRIETARY AI ARCHITECTURE (GEO-RCNN & SPATIO-TEMPORAL) -->
      <section class="py-16 bg-[#0D0F12] border-b border-[#2A2F38]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          ${renderSectionHeader({
            eyebrow: 'Proprietary Deep Learning',
            title: 'Geo-RCNN & Spatio-Temporal 3D AI Pipeline',
            subtitle:
              '40–60+ in-house Geo-RCNN models trained on petabyte-scale manually annotated imagery to align historical frames (t-1, t-2, t-3) and extract queryable 3D semantics.',
          })}

          <!-- Interactive Block Diagram -->
          <div class="rounded-2xl bg-[#14171C] border border-[#2A2F38] p-6 sm:p-8">
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 items-stretch">
              ${aiBlocks
                .map(
                  (block, idx) => `
                <div class="relative rounded-xl bg-[#1C2026] border border-[#2A2F38] hover:border-[#347bf1]/70 p-4 flex flex-col justify-between transition-colors">
                  <div>
                    <div class="text-xs font-mono font-bold text-[#93C5FD] mb-1.5">
                      ${block.step}
                    </div>
                    <p class="text-xs text-[#CBD5E1] leading-relaxed">${block.detail}</p>
                  </div>
                  ${
                    idx < 5
                      ? `<div class="hidden lg:flex justify-end mt-3">
                          <i data-lucide="arrow-right" class="w-4 h-4 text-[#155ae5]"></i>
                        </div>`
                      : ''
                  }
                </div>
              `
                )
                .join('')}
            </div>

            <!-- 4 Detailed Output Heads -->
            <div class="mt-6 pt-6 border-t border-[#2A2F38] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              ${aiOutputs
                .map(
                  (out) => `
                <div class="rounded-xl bg-[#0D0F12] border border-[#155ae5]/30 p-4">
                  <div class="text-xs font-bold uppercase tracking-wider text-white mb-2">
                    ${out.title}
                  </div>
                  ${out.items
                    .map(
                      (it) => `
                    <div class="text-xs text-[#94A3B8] flex items-center gap-1.5 mt-1">
                      <span class="w-1.5 h-1.5 rounded-full bg-[#347bf1]"></span>
                      ${it}
                    </div>
                  `
                    )
                    .join('')}
                </div>
              `
                )
                .join('')}
            </div>
          </div>
        </div>
      </section>

      <!-- IMMERSIVE COMMAND CENTERS & GEN AI -->
      <section class="py-16 bg-[#14171C] border-b border-[#2A2F38]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          ${renderSectionHeader({
            eyebrow: 'Next-Gen Interfaces',
            title: 'Immersive Command Centers, Gen AI & Enterprise APIs',
          })}
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="rounded-2xl bg-[#1C2026] border border-[#2A2F38] p-6">
              <i data-lucide="sparkles" class="w-6 h-6 text-[#93C5FD] mb-4"></i>
              <h3 class="text-lg font-bold text-white mb-2">
                Text-to-Speech Gen AI Co-Pilots
              </h3>
              <p class="text-sm text-[#94A3B8] leading-relaxed">
                Voice-enabled AI strategy co-pilots trainable on any enterprise geospatial or MIS
                dataset, enabling decision makers to query corridor metrics conversationally.
              </p>
            </div>
            <div class="rounded-2xl bg-[#1C2026] border border-[#2A2F38] p-6">
              <i data-lucide="box" class="w-6 h-6 text-[#93C5FD] mb-4"></i>
              <h3 class="text-lg font-bold text-white mb-2">
                Synthetic Data &amp; VR Digital Twins
              </h3>
              <p class="text-sm text-[#94A3B8] leading-relaxed">
                Generative AI pipelines for augmenting edge-case training datasets, paired with
                VR/Metaverse Digital Twin layers for immersive city and highway walkthroughs.
              </p>
            </div>
            <div class="rounded-2xl bg-[#1C2026] border border-[#2A2F38] p-6">
              <i data-lucide="database" class="w-6 h-6 text-[#93C5FD] mb-4"></i>
              <h3 class="text-lg font-bold text-white mb-2">
                Seamless Enterprise Integrations
              </h3>
              <p class="text-sm text-[#94A3B8] leading-relaxed">
                Native connectors for <strong class="text-white">ArcGIS, SAP, mSeva</strong>,
                and open REST APIs — deployable on-cloud or on-premise for strict GovTech security.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- THE 5 STAGES OF DRONE AUTONOMY -->
      <section class="py-16 bg-[#0D0F12]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          ${renderSectionHeader({
            eyebrow: 'Autonomy Roadmap',
            title: 'The 5 Stages of Drone Autonomy',
            subtitle: 'Moving the industry from manual hardware tools to fully autonomous Drone-as-a-Service.',
          })}

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-6">
            ${autonomyStages
              .map(
                (st, idx) => `
              <button
                type="button"
                onclick="setActiveStage(${idx})"
                class="text-left p-4 rounded-xl border transition-all ${
                  state.activeStage === idx
                    ? 'bg-gradient-to-br from-[#1044b3]/25 to-[#347bf1]/25 border-[#347bf1] text-white'
                    : 'bg-[#1C2026] border-[#2A2F38] text-[#94A3B8] hover:text-white'
                }"
              >
                <div class="font-mono text-xs font-bold text-[#93C5FD]">${st.stage}</div>
                <div class="text-sm font-bold mt-1">${st.title}</div>
                <div class="text-[11px] font-mono text-[#CBD5E1] mt-2 opacity-80">
                  ${st.mode}
                </div>
              </button>
            `
              )
              .join('')}
          </div>

          <div class="rounded-2xl bg-[#14171C] border border-[#155ae5]/40 p-6">
            <div class="flex flex-wrap items-center gap-3 mb-2">
              <span class="px-2.5 py-1 rounded bg-[#155ae5]/20 text-[#93C5FD] font-mono text-xs font-bold">
                ${currentStage.stage}
              </span>
              <span class="text-xs font-mono text-[#CBD5E1]">
                ${currentStage.mode}
              </span>
            </div>
            <h3 class="text-xl font-bold text-white">${currentStage.title}</h3>
            <p class="mt-1.5 text-sm sm:text-base text-[#CBD5E1]">
              ${currentStage.desc}
            </p>
          </div>
        </div>
      </section>
    </div>
  `;
}

// ============================================================================
// PAGE 5: CASE STUDIES & IMPACT
// ============================================================================

function renderCaseStudiesPage() {
  const categories = [
    'All',
    'Highways',
    'Urban & ULB',
    'Governance',
    'Disaster & Health',
    'Utilities & Mining',
  ];

  const filtered =
    state.caseFilter === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((c) => c.category === state.caseFilter);

  const testimonials = [
    {
      quote:
        'DronaMaps has worked across departments to develop over a hundred web applications spanning multiple functionalities like Mandis, Road Management, Property Taxes for Urban Local bodies, COVID-19 etc.',
      role: 'Senior Executive, Department of Governance Reforms & Public Grievances, Punjab',
    },
    {
      quote:
        'The goal of the creation of one GIS database with integrated master plans is to ensure that the present and future of the state is captured in a standardised database. Geotagged images, property data, and payment history has helped in identification of tax defaulters, highlighting properties where areas do not corroborate with observations on the ground.',
      role: 'Senior Executive, Punjab Municipal Infrastructure Development Company (PMIDC)',
    },
  ];

  const heroInner = `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      <div class="max-w-4xl">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1C2026] border border-[#155ae5]/50 text-[#93C5FD] text-xs font-bold uppercase tracking-wider mb-5">
          <i data-lucide="target" class="w-3.5 h-3.5"></i> Verified Production Impact
        </div>
        <h1 class="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">Mapping projects across India</h1>
        <p class="mt-4 text-lg text-[#CBD5E1] leading-relaxed">
          From India's entire National Highway corridor network to state-wide urban
          governance, disaster response, and public health deployments.
        </p>
      </div>
    </div>
  `;

  return `
    <div class="bg-[#0D0F12]">
      ${renderPageHero(heroInner)}

      <!-- FILTERABLE CASE STUDIES GRID -->
      <section class="py-16 bg-[#14171C] border-b border-[#2A2F38]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex flex-wrap gap-2 mb-10">
            ${categories
              .map(
                (cat, idx) => `
              <button
                type="button"
                onclick="setCaseFilterByIndex(${idx})"
                class="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  state.caseFilter === cat
                    ? 'bg-gradient-to-r from-[#1044b3] to-[#347bf1] text-white shadow'
                    : 'bg-[#1C2026] text-[#94A3B8] hover:text-white border border-[#2A2F38]'
                }"
              >
                ${cat}
              </button>
            `
              )
              .join('')}
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            ${filtered
              .map(
                (study) => `
              <div class="rounded-2xl bg-[#1C2026] border border-[#2A2F38] hover:border-[#155ae5]/60 p-6 sm:p-7 flex flex-col justify-between transition-all">
                <div>
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span class="px-2.5 py-1 rounded-md bg-[#155ae5]/15 border border-[#155ae5]/40 text-xs font-bold text-[#93C5FD]">
                      ${study.category}
                    </span>
                    <span class="text-xs font-mono text-[#94A3B8]">${study.location}</span>
                  </div>
                  <h3 class="text-xl font-extrabold text-white">${study.title}</h3>
                  <div class="mt-1.5 text-xs font-semibold text-[#93C5FD]">${study.badge}</div>
                  <p class="mt-3 text-sm text-[#CBD5E1] leading-relaxed">${study.summary}</p>
                </div>

                <div class="mt-6 pt-5 border-t border-[#2A2F38] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  ${study.metrics
                    .map(
                      (m) => `
                    <div class="flex items-start gap-2 text-xs text-[#CBD5E1]">
                      <i data-lucide="check-circle-2" class="w-3.5 h-3.5 text-[#155ae5] shrink-0 mt-0.5"></i>
                      <span>${m}</span>
                    </div>
                  `
                    )
                    .join('')}
                </div>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- CLIENT TESTIMONIALS -->
      <section class="py-16 bg-[#0D0F12] border-b border-[#2A2F38]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          ${renderSectionHeader({
            eyebrow: 'Government Endorsements',
            title: 'Executive Testimonials',
          })}
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            ${testimonials
              .map(
                (t) => `
              <div class="rounded-2xl bg-[#14171C] border border-[#2A2F38] p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <i data-lucide="quote" class="w-8 h-8 text-[#155ae5] mb-4 opacity-80"></i>
                  <p class="text-base text-[#CBD5E1] leading-relaxed italic">
                    &ldquo;${t.quote}&rdquo;
                  </p>
                </div>
                <div class="mt-6 pt-4 border-t border-[#2A2F38]">
                  ${t.author ? `<div class="text-sm font-bold text-white">${t.author}</div>` : ''}
                  <div class="text-xs text-[#94A3B8] mt-0.5">${t.role}</div>
                </div>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- PUBLISHED RESEARCH HIGHLIGHT -->
      <section class="py-16 bg-[#14171C]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="rounded-2xl bg-[#0D0F12] border border-[#155ae5]/40 p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div class="max-w-3xl">
              <div class="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#93C5FD] mb-3">
                <i data-lucide="book-open" class="w-4 h-4"></i> Published Government Compendium • Chapter 12
              </div>
              <h3 class="text-xl sm:text-2xl font-extrabold text-white">
                &ldquo;A Novel Approach to Power Decision Making in Governance Using UAVs,
                Artificial Intelligence, and Geospatial Analytics in Dynamically Updating
                Geodatabases&rdquo;
              </h3>
              <p class="mt-3 text-sm text-[#94A3B8] leading-relaxed">
                Published in the <strong class="text-white">DARPG</strong> (Department of
                Administrative Reforms &amp; Public Grievances) Compendium of e-Governance
                Initiatives, co-authored with the Department of Governance Reforms, Government of
                Punjab.
              </p>
            </div>
            <div class="shrink-0 px-4 py-3 rounded-xl bg-[#1C2026] border border-[#2A2F38] text-xs font-mono text-[#CBD5E1]">
              DARPG • e-Governance Compendium
            </div>
          </div>
        </div>
      </section>
    </div>
  `;
}

// ============================================================================
// PAGE 6: ABOUT US, LEADERSHIP & AWARDS
// ============================================================================

function renderAboutPage() {
  const heroInner = `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      <div class="max-w-4xl">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1C2026] border border-[#155ae5]/50 text-[#93C5FD] text-xs font-bold uppercase tracking-wider mb-5">
          <i data-lucide="globe" class="w-3.5 h-3.5"></i> Mapping With A Purpose
        </div>
        <h1 class="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">About DronaMaps</h1>
        <p class="mt-5 text-lg text-[#CBD5E1] leading-relaxed">
          Built on research from <strong class="text-white">Johns Hopkins University</strong>,
          registered in Indore (Madhya Pradesh), and incubated at
          <strong class="text-white">NASSCOM CoE Gurugram (IoT &amp; AI)</strong>, DronaMaps
          is a deep-tech geospatial AI company closing the gap between physical infrastructure and
          actionable ground intelligence through 1–5 cm/pixel 3D drone mapping.
        </p>
      </div>
    </div>
  `;

  const milestones = [
    {
      year: '2016',
      title: 'Foundation & Ayodhya 3D',
      desc: 'Inception of Command & Control Center architecture and delivery of Ayodhya’s first city-scale 3D map.',
    },
    {
      year: '2018',
      title: 'AI Mother Database',
      desc: 'Created foundational geospatial AI training library spanning 600 sq. km across 14 cities and 200 villages.',
    },
    {
      year: '2020',
      title: '7-State Governance & Grants',
      desc: 'Deployed COVID-19 Command Centers across 7 states, Punjab GIS rollout, NDRF Uttarakhand, and MeitY & ACT Grants (with Lightspeed).',
    },
    {
      year: '2022–2024',
      title: 'Enterprise & NHAI DAMS',
      desc: 'Scaled across Reliance, L&T, Indian Army/Navy, GIZ, formed KPMG JV, and launched NHAI DAMS nationwide.',
    },
    {
      year: '2025–2026',
      title: 'National AI Scale',
      desc: '400,000+ km 3D portfolio, 25,000+ km/month, 2025 Gold National e-Governance Award, and international highway pilots.',
    },
  ];

  const leaders = [
    {
      initials: 'US',
      name: 'Utkarsh Singh',
      role: 'Founder & CEO',
      creds: 'Forbes 30 Under 30 • BS Computer Science, Johns Hopkins University',
    },
    {
      initials: 'PG',
      name: 'Poonam Gupta',
      role: 'Chief Business Officer (CBO)',
      creds: 'MBA, Narsee Monjee Institute of Management and Sciences • Delhi University',
    },
  ];

  const advisors = [
    {
      initials: 'LA',
      name: 'Lawrence Aronhime',
      role: 'Director, International Programs',
      org: 'Johns Hopkins University',
    },
    {
      initials: 'MK',
      name: 'Michael Kazhdan',
      role: 'Professor, Computer Science',
      org: 'Johns Hopkins University',
    },
  ];

  return `
    <div class="bg-[#0D0F12]">
      ${renderPageHero(heroInner)}

      <!-- COMPANY MILESTONES TIMELINE (2016–2026) -->
      <section class="py-16 bg-[#14171C] border-b border-[#2A2F38]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          ${renderSectionHeader({
            eyebrow: 'Our Journey',
            title: 'Company Milestones (2016 – 2026)',
          })}
          <div class="grid grid-cols-1 md:grid-cols-5 gap-4">
            ${milestones
              .map(
                (m) => `
              <div class="rounded-2xl bg-[#1C2026] border border-[#2A2F38] hover:border-[#155ae5]/60 p-5 transition-colors">
                <div class="font-mono text-lg font-extrabold text-[#93C5FD] mb-2">${m.year}</div>
                <h3 class="text-sm font-bold text-white mb-2">${m.title}</h3>
                <p class="text-xs text-[#94A3B8] leading-relaxed">${m.desc}</p>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- LEADERSHIP TEAM & ADVISORS -->
      <section class="py-16 bg-[#0D0F12] border-b border-[#2A2F38]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          ${renderSectionHeader({
            eyebrow: 'Leadership & Advisory',
            title: 'Global Vision with Strong Indian Roots',
          })}

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            ${leaders
              .map(
                (leader) => `
              <div class="group rounded-2xl bg-[#14171C] border border-[#2A2F38] hover:border-[#347bf1] p-6 sm:p-7 flex items-center gap-5 transition-all">
                <div class="w-20 h-20 rounded-2xl bg-[#1C2026] border-2 border-[#2A2F38] group-hover:border-[#155ae5] flex items-center justify-center shrink-0 font-extrabold text-2xl text-white tracking-tight transition-colors">
                  ${leader.initials}
                </div>
                <div>
                  <h3 class="text-xl font-extrabold text-white">${leader.name}</h3>
                  <div class="text-sm font-bold text-[#93C5FD]">${leader.role}</div>
                  <p class="mt-1.5 text-xs sm:text-sm text-[#94A3B8]">${leader.creds}</p>
                </div>
              </div>
            `
              )
              .join('')}
          </div>

          <!-- Advisors -->
          <h3 class="text-sm font-bold uppercase tracking-widest text-[#94A3B8] mb-4">
            Academic &amp; Strategic Advisors
          </h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            ${advisors
              .map(
                (adv) => `
              <div class="rounded-2xl bg-[#1C2026] border border-[#2A2F38] hover:border-[#155ae5]/60 p-5 flex items-center gap-4 transition-colors">
                <div class="w-14 h-14 rounded-xl bg-[#14171C] border border-[#2A2F38] flex items-center justify-center font-bold text-lg text-[#CBD5E1] shrink-0">
                  ${adv.initials}
                </div>
                <div>
                  <div class="text-base font-bold text-white">${adv.name}</div>
                  <div class="text-xs font-semibold text-[#93C5FD]">${adv.role}</div>
                  <div class="text-xs text-[#94A3B8] mt-0.5">${adv.org}</div>
                </div>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- AWARDS & RECOGNITIONS WALL (11 BADGES) -->
      <section class="py-16 bg-[#14171C]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          ${renderSectionHeader({
            eyebrow: 'National & Global Recognition',
            title: 'Awards & Recognitions',
          })}
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            ${AWARDS_LIST.map(
              (award) => `
              <div class="rounded-xl bg-[#1C2026] border border-[#2A2F38] hover:border-[#155ae5]/60 p-5 flex items-start gap-3.5 transition-colors">
                <div class="w-10 h-10 rounded-lg bg-gradient-to-br from-[#1044b3]/20 to-[#347bf1]/20 border border-[#155ae5]/40 flex items-center justify-center shrink-0">
                  <i data-lucide="award" class="w-5 h-5 text-[#93C5FD]"></i>
                </div>
                <div>
                  <div class="text-sm font-bold text-white leading-snug">${award.title}</div>
                  <div class="text-xs text-[#94A3B8] mt-1">${award.org}</div>
                </div>
              </div>
            `
            ).join('')}
          </div>
        </div>
      </section>
    </div>
  `;
}

// ============================================================================
// PAGE 7: CAREERS (13 OFFICIAL JD ROLES GROUPED & LINKED TO careers.html)
// ============================================================================

function renderCareersPage() {
  const filteredRoles =
    state.selectedDept === 'All'
      ? OPEN_ROLES
      : OPEN_ROLES.filter((r) => r.department === state.selectedDept);

  const perks = [
    {
      title: 'Petabyte-Scale Geospatial Data',
      desc: 'Train and deploy production computer vision and 3D reconstruction models on one of the largest aerial datasets on earth.',
    },
    {
      title: 'Johns Hopkins Research DNA',
      desc: 'Bridge cutting-edge academic research in 3D vision, spatial attention, and NeRFs with rugged national-scale engineering.',
    },
    {
      title: 'Direct Field-to-Cloud Ownership',
      desc: 'See your algorithms ship directly to national command centers used by thousands of engineers and administrators.',
    },
  ];

  const heroInner = `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      <div class="max-w-4xl">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1C2026] border border-[#155ae5]/50 text-[#93C5FD] text-xs font-bold uppercase tracking-wider mb-5">
          <i data-lucide="briefcase" class="w-3.5 h-3.5"></i> Careers at DronaMaps
        </div>
        <h1 class="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">Build the next generation of 3D maps</h1>
        <p class="mt-4 text-lg text-[#CBD5E1] leading-relaxed">
          Work on <strong class="text-white">petabyte-scale geospatial data</strong>, custom
          Geo-RCNN &amp; Gaussian Splatting / NeRF pipelines, and 25,000+ km/month of real-world national impact —
          across AI, Software Development, Geospatial &amp; GIS, Hardware, Cybersecurity, and Project Management &amp; Operations.
        </p>

        <!-- Prominent External Redirect CTA to https://dronamaps.com/careers.html -->
        <div class="mt-7 flex flex-wrap items-center gap-4">
          <a
            href="${CAREERS_PORTAL_URL}"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#1044b3] via-[#155ae5] to-[#347bf1] hover:brightness-110 text-white font-bold text-sm sm:text-base shadow-lg shadow-[#155ae5]/25 transition-all"
          >
            View All Current Openings &amp; Apply
            <i data-lucide="arrow-right" class="w-4 h-4"></i>
          </a>
        </div>
      </div>


    </div>
  `;

  return `
    <div class="bg-[#0D0F12]">
      ${renderPageHero(heroInner)}
      <div class="summary-strip grid grid-cols-1 md:grid-cols-3 gap-5">
        ${perks
          .map(
            (perk) => `
          <div class="rounded-xl bg-[#14171C] border border-[#2A2F38] p-5">
            <h3 class="text-base font-bold text-white mb-1.5">${perk.title}</h3>
            <p class="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">${perk.desc}</p>
          </div>
        `
          )
          .join('')}
      </div>

      <!-- OPEN ROLES -->
      <section class="py-16 bg-[#14171C]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <!-- Open Positions Section Header + Prominent External Redirect CTA -->
          <div class="mb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div class="max-w-3xl">
              <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1C2026] border border-[#155ae5]/40 text-[#93C5FD] text-xs font-semibold uppercase tracking-widest mb-4">
                <span class="w-1.5 h-1.5 rounded-full bg-[#155ae5]"></span>
                Open Positions
              </div>
              <h2 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                Explore Roles Across AI, Engineering, GIS, Hardware &amp; Operations
              </h2>
            </div>
            <div class="flex flex-col sm:items-end gap-2 shrink-0">
              <a
                href="${CAREERS_PORTAL_URL}"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#1044b3] via-[#155ae5] to-[#347bf1] hover:brightness-110 text-white font-bold text-sm shadow-lg shadow-[#155ae5]/25 transition-all"
              >
                View All Current Openings &amp; Apply
                <i data-lucide="arrow-right" class="w-4 h-4"></i>
              </a>
            </div>
          </div>

          <!-- 6 Consolidated Department Filter Tabs (+ All) -->
          <div class="flex flex-wrap gap-2 mb-8">
            ${CAREER_DEPARTMENTS.map(
              (dept, idx) => `
              <button
                type="button"
                onclick="setSelectedDeptByIndex(${idx})"
                class="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  state.selectedDept === dept
                    ? 'bg-gradient-to-r from-[#1044b3] to-[#347bf1] text-white shadow'
                    : 'bg-[#1C2026] text-[#94A3B8] hover:text-white border border-[#2A2F38]'
                }"
              >
                ${dept}
              </button>
            `
            ).join('')}
          </div>

          ${
            filteredRoles.length === 0
              ? `
            <div class="rounded-2xl bg-[#1C2026] border border-[#2A2F38] p-8 text-center">
              <p class="text-white font-bold">
                No specific openings listed under ${state.selectedDept} right now.
              </p>
              <p class="text-sm text-[#94A3B8] mt-1">
                We always welcome exceptional talent — view all live openings or submit a general application on our careers portal.
              </p>
              <div class="mt-5 flex flex-col items-center gap-2">
                <a
                  href="${CAREERS_PORTAL_URL}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#1044b3] to-[#347bf1] hover:brightness-110 text-white text-sm font-bold transition-all"
                >
                  Submit General Application <i data-lucide="arrow-right" class="w-4 h-4"></i>
                </a>
              </div>
            </div>
          `
              : `
            <div class="space-y-4">
              ${filteredRoles
                .map(
                  (role) => `
                    <div class="rounded-2xl bg-[#1C2026] border border-[#2A2F38] hover:border-[#155ae5]/60 p-6 flex flex-col md:flex-row md:items-center justify-between gap-5 transition-colors">
                      <div class="max-w-3xl">
                        <!-- Card Metadata Badges: Grouped Department, Location / Mode, and Joining -->
                        <div class="flex flex-wrap items-center gap-2 mb-2.5">
                          <span class="px-2.5 py-0.5 rounded bg-[#155ae5]/15 border border-[#155ae5]/40 text-xs font-bold text-[#93C5FD]">
                            ${role.department}
                          </span>
                          <span class="px-2.5 py-0.5 rounded bg-[#0D0F12] border border-[#2A2F38] text-xs font-mono text-[#CBD5E1]">
                            ${role.modeBadge}
                          </span>
                          <span class="text-xs font-mono text-[#94A3B8]">
                            • ${role.joining}
                          </span>
                        </div>
                        <h3 class="text-lg font-extrabold text-white">${role.title}</h3>
                        <p class="mt-1 text-xs font-semibold text-[#CBD5E1]">${role.qualification}</p>
                        <p class="mt-2 text-sm text-[#94A3B8] leading-relaxed">${role.summary}</p>
                      </div>
                      <a
                        href="${role.applyLink}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#1044b3] to-[#347bf1] hover:brightness-110 text-white font-bold text-sm transition-all"
                      >
                        Apply Now <i data-lucide="arrow-right" class="w-4 h-4"></i>
                      </a>
                    </div>
                  `
                )
                .join('')}
            </div>
          `
          }
        </div>
      </section>
    </div>
  `;
}

// ============================================================================
// PAGE 8: CONTACT & BOOK A DEMO
// ============================================================================

function renderContactPage() {
  const heroInner = `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      <div class="max-w-3xl">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1C2026] border border-[#155ae5]/50 text-[#93C5FD] text-xs font-bold uppercase tracking-wider mb-5">
          <i data-lucide="mail" class="w-3.5 h-3.5"></i> Enterprise &amp; Government Inquiries
        </div>
        <h1 class="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">Talk to our team</h1>
        <p class="mt-4 text-lg text-[#CBD5E1] leading-relaxed">
          Connect with our enterprise team for corridor-scale deployments, DAMS walkthroughs, or media and investor inquiries.
        </p>
      </div>
    </div>
  `;

  const tabs = [
    { id: 'sales', label: 'Enterprise / Gov Demo' },
    { id: 'dsp', label: 'Drone Service Provider (DSP)' },
    { id: 'general', label: 'General / Media / Investor' },
  ];

  let formFieldsHtml = '';
  if (state.contactTab === 'sales') {
    formFieldsHtml = `
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label class="block text-xs font-bold uppercase tracking-wider text-[#CBD5E1] mb-1.5">
            Full Name *
          </label>
          <input
            type="text"
            name="name"
            required
            autocomplete="name"
            placeholder="Your name"
            class="w-full rounded-xl bg-[#14171C] border border-[#2A2F38] focus:border-[#155ae5] px-4 py-3 text-sm text-white outline-none"
          />
        </div>
        <div>
          <label class="block text-xs font-bold uppercase tracking-wider text-[#CBD5E1] mb-1.5">
            Organization / Department *
          </label>
          <input
            type="text"
            required
            name="organization"
            autocomplete="organization"
            placeholder="e.g. NHAI / State PWD / EPC Firm"
            class="w-full rounded-xl bg-[#14171C] border border-[#2A2F38] focus:border-[#155ae5] px-4 py-3 text-sm text-white outline-none"
          />
        </div>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label class="block text-xs font-bold uppercase tracking-wider text-[#CBD5E1] mb-1.5">
            Capability of Interest *
          </label>
          <select
            name="capability"
            required
            class="w-full rounded-xl bg-[#14171C] border border-[#2A2F38] focus:border-[#155ae5] px-4 py-3 text-sm text-white outline-none"
          >
            <option value="DAMS Platform">DAMS Platform (Drone Analytics Monitoring System)</option>
            <option value="Highways & Roads">Highways &amp; Roads</option>
            <option value="Urban">Urban</option>
            <option value="Mining">Mining</option>
            <option value="Agriculture">Agriculture</option>
            <option value="Disaster Management">Disaster Management</option>
            <option value="Pipeline & Utilities">Pipeline &amp; Utilities</option>
          </select>
        </div>
        <div>
          <label class="block text-xs font-bold uppercase tracking-wider text-[#CBD5E1] mb-1.5">
            Estimated Project Scale (km or sq. km)
          </label>
          <input
            type="text"
            name="project_scale"
            placeholder="e.g. 500 km / 120 sq. km"
            class="w-full rounded-xl bg-[#14171C] border border-[#2A2F38] focus:border-[#155ae5] px-4 py-3 text-sm text-white outline-none"
          />
        </div>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label class="block text-xs font-bold uppercase tracking-wider text-[#CBD5E1] mb-1.5">
            Work Email *
          </label>
          <input
            type="email"
            name="email"
            required
            autocomplete="email"
            placeholder="name@organization.gov.in"
            class="w-full rounded-xl bg-[#14171C] border border-[#2A2F38] focus:border-[#155ae5] px-4 py-3 text-sm text-white outline-none"
          />
        </div>
        <div>
          <label class="block text-xs font-bold uppercase tracking-wider text-[#CBD5E1] mb-1.5">
            Phone
          </label>
          <input
            type="tel"
            name="phone"
            autocomplete="tel"
            placeholder="+91-XXXXXXXXXX"
            class="w-full rounded-xl bg-[#14171C] border border-[#2A2F38] focus:border-[#155ae5] px-4 py-3 text-sm text-white outline-none"
          />
        </div>
      </div>
      <div>
        <label class="block text-xs font-bold uppercase tracking-wider text-[#CBD5E1] mb-1.5">
          Project Requirements &amp; Message *
        </label>
        <textarea
          rows="4"
          name="message"
          required
          placeholder="Tell us about your corridor, smart city, or monitoring requirements..."
          class="w-full rounded-xl bg-[#14171C] border border-[#2A2F38] focus:border-[#155ae5] px-4 py-3 text-sm text-white outline-none resize-none"
        ></textarea>
      </div>
    `;
  } else if (state.contactTab === 'dsp') {
    formFieldsHtml = `
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label class="block text-xs font-bold uppercase tracking-wider text-[#CBD5E1] mb-1.5">
            Pilot / DSP Company Name *
          </label>
          <input
            type="text"
            required
            name="company"
            autocomplete="organization"
            placeholder="Company or Pilot Name"
            class="w-full rounded-xl bg-[#14171C] border border-[#2A2F38] focus:border-[#155ae5] px-4 py-3 text-sm text-white outline-none"
          />
        </div>
        <div>
          <label class="block text-xs font-bold uppercase tracking-wider text-[#CBD5E1] mb-1.5">
            DGCA Certification Status *
          </label>
          <select
            name="dgca_status"
            required
            class="w-full rounded-xl bg-[#14171C] border border-[#2A2F38] focus:border-[#155ae5] px-4 py-3 text-sm text-white outline-none"
          >
            <option value="RPC Certified">DGCA RPC Certified</option>
            <option value="In Process">Certification In Process</option>
            <option value="Enterprise Fleet">DGCA Registered Fleet Operator</option>
          </select>
        </div>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label class="block text-xs font-bold uppercase tracking-wider text-[#CBD5E1] mb-1.5">
            Active Fleet Size *
          </label>
          <input
            type="number"
            name="fleet_size"
            min="1"
            required
            placeholder="Number of drones"
            class="w-full rounded-xl bg-[#14171C] border border-[#2A2F38] focus:border-[#155ae5] px-4 py-3 text-sm text-white outline-none"
          />
        </div>
        <div>
          <label class="block text-xs font-bold uppercase tracking-wider text-[#CBD5E1] mb-1.5">
            Operating States *
          </label>
          <input
            type="text"
            required
            name="operating_states"
            placeholder="e.g. Maharashtra, UP, Gujarat"
            class="w-full rounded-xl bg-[#14171C] border border-[#2A2F38] focus:border-[#155ae5] px-4 py-3 text-sm text-white outline-none"
          />
        </div>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label class="block text-xs font-bold uppercase tracking-wider text-[#CBD5E1] mb-1.5">
            Work Email *
          </label>
          <input
            type="email"
            name="email"
            required
            autocomplete="email"
            placeholder="email@company.com"
            class="w-full rounded-xl bg-[#14171C] border border-[#2A2F38] focus:border-[#155ae5] px-4 py-3 text-sm text-white outline-none"
          />
        </div>
        <div>
          <label class="block text-xs font-bold uppercase tracking-wider text-[#CBD5E1] mb-1.5">
            Phone *
          </label>
          <input
            type="tel"
            name="phone"
            required
            autocomplete="tel"
            placeholder="+91-XXXXXXXXXX"
            class="w-full rounded-xl bg-[#14171C] border border-[#2A2F38] focus:border-[#155ae5] px-4 py-3 text-sm text-white outline-none"
          />
        </div>
      </div>
    `;
  } else {
    formFieldsHtml = `
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label class="block text-xs font-bold uppercase tracking-wider text-[#CBD5E1] mb-1.5">
            Full Name *
          </label>
          <input
            type="text"
            name="name"
            required
            autocomplete="name"
            placeholder="Your name"
            class="w-full rounded-xl bg-[#14171C] border border-[#2A2F38] focus:border-[#155ae5] px-4 py-3 text-sm text-white outline-none"
          />
        </div>
        <div>
          <label class="block text-xs font-bold uppercase tracking-wider text-[#CBD5E1] mb-1.5">
            Email Address *
          </label>
          <input
            type="email"
            name="email"
            required
            autocomplete="email"
            placeholder="name@organization.com"
            class="w-full rounded-xl bg-[#14171C] border border-[#2A2F38] focus:border-[#155ae5] px-4 py-3 text-sm text-white outline-none"
          />
        </div>
      </div>
      <div>
        <label class="block text-xs font-bold uppercase tracking-wider text-[#CBD5E1] mb-1.5">
          Inquiry Type
        </label>
        <select name="inquiry_type" class="w-full rounded-xl bg-[#14171C] border border-[#2A2F38] focus:border-[#155ae5] px-4 py-3 text-sm text-white outline-none">
          <option value="Investor Relations">Investor Relations</option>
          <option value="Media & Press">Media &amp; Press</option>
          <option value="Strategic Partnership">Strategic Partnership</option>
          <option value="General">General Inquiry</option>
        </select>
      </div>
      <div>
        <label class="block text-xs font-bold uppercase tracking-wider text-[#CBD5E1] mb-1.5">
          Message *
        </label>
        <textarea
          rows="4"
          name="message"
          required
          placeholder="How can we help?"
          class="w-full rounded-xl bg-[#14171C] border border-[#2A2F38] focus:border-[#155ae5] px-4 py-3 text-sm text-white outline-none resize-none"
        ></textarea>
      </div>
    `;
  }

  return `
    <div class="bg-[#0D0F12]">
      ${renderPageHero(heroInner)}

      <section class="py-16 bg-[#14171C]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <!-- Left: Interactive Tabbed Inquiry Form -->
            <div class="lg:col-span-8 rounded-2xl bg-[#0D0F12] border border-[#2A2F38] p-6 sm:p-8">
              <div class="flex flex-wrap gap-2 mb-8">
                ${tabs
                  .map(
                    (t) => `
                  <button
                    type="button"
                    onclick="resetContactTab('${t.id}')"
                    class="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                      state.contactTab === t.id
                        ? 'bg-gradient-to-r from-[#1044b3] to-[#347bf1] text-white shadow'
                        : 'bg-[#1C2026] text-[#94A3B8] hover:text-white border border-[#2A2F38]'
                    }"
                  >
                    ${t.label}
                  </button>
                `
                  )
                  .join('')}
              </div>

              ${
                state.contactSubmitted
                  ? `
                <div class="py-12 text-center">
                  <div class="w-14 h-14 rounded-full bg-[#155ae5]/20 border border-[#155ae5] flex items-center justify-center mx-auto mb-4">
                    <i data-lucide="check-circle-2" class="w-7 h-7 text-[#93C5FD]"></i>
                  </div>
                  <h3 class="text-2xl font-extrabold text-white">Inquiry Submitted</h3>
                  <p class="text-sm text-[#94A3B8] mt-2 max-w-md mx-auto">
                    Thank you for reaching out to DronaMaps Private Limited. Our team will respond
                    within two to five business days.
                  </p>
                  <button
                    type="button"
                    onclick="setContactSubmitted(false)"
                    class="mt-6 px-5 py-2.5 rounded-xl bg-[#1C2026] border border-[#2A2F38] hover:border-[#155ae5] text-white text-sm font-bold"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              `
                  : `
                <form
                  name="${CONTACT_FORM_NAMES[state.contactTab]}"
                  method="POST"
                  data-netlify="true"
                  netlify-honeypot="bot-field"
                  onsubmit="handleContactSubmit(event)"
                  class="space-y-5"
                >
                  <input type="hidden" name="form-name" value="${CONTACT_FORM_NAMES[state.contactTab]}" />
                  <p class="hidden"><label>Leave this field empty <input name="bot-field" tabindex="-1" autocomplete="off" /></label></p>
                  ${formFieldsHtml}
                  <p class="text-xs text-[#94A3B8] leading-relaxed">
                    Your details go to our team at info@dronamaps.com and are used only to respond to this inquiry.
                  </p>
                  <p role="alert" data-form-error hidden class="text-sm text-[#FCA5A5]">
                    We couldn't send your inquiry. Please try again, or email
                    <a class="underline" href="mailto:info@dronamaps.com">info@dronamaps.com</a> directly.
                  </p>
                  <button
                    type="submit"
                    class="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#1044b3] via-[#155ae5] to-[#347bf1] hover:brightness-110 text-white font-bold text-sm shadow-lg shadow-[#155ae5]/25 transition-all"
                  >
                    <span data-submit-label>Submit Inquiry</span> <i data-lucide="arrow-right" class="w-4 h-4"></i>
                  </button>
                </form>
              `
              }
            </div>

            <!-- Right: Direct Leadership & Corporate Contacts -->
            <div class="lg:col-span-4 space-y-5">
              <div class="rounded-2xl bg-[#1C2026] border border-[#2A2F38] p-6">
                <h3 class="text-lg font-extrabold text-white mb-3">
                  Write to us
                </h3>
                <p class="text-sm text-[#94A3B8] leading-relaxed mb-4">
                  Sales, government partnerships, DSP onboarding, media and investor relations all reach our team through one inbox.
                </p>
                <a href="mailto:info@dronamaps.com" class="inline-flex items-center gap-2 text-sm font-mono text-white hover:text-[#93C5FD]">
                  <i data-lucide="mail" class="w-4 h-4 text-[#93C5FD]"></i> info@dronamaps.com
                </a>
              </div>

              <div class="rounded-2xl bg-[#0D0F12] border border-[#2A2F38] p-6">
                <div class="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#93C5FD] mb-2">
                  <i data-lucide="map-pin" class="w-4 h-4"></i> Footprint
                </div>
                <p class="text-sm font-bold text-white">DronaMaps Private Limited</p>
                <p class="text-xs text-[#94A3B8] mt-1 leading-relaxed">
                  Registered Office: 521, Sai Kripa Colony, Near Bombay Hospital, Indore(M.P.) - 452010.
                  <br />
                  Corporate Office: Unit 311, DLF Tower B, Jasola, New Delhi - 110025.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;
}

// ============================================================================
// CHART.JS INITIALIZER FOR DAMS PAGE
// ============================================================================

function initDamsCharts() {
  if (throughputChartInstance) {
    throughputChartInstance.destroy();
    throughputChartInstance = null;
  }
  if (suiteChartInstance) {
    suiteChartInstance.destroy();
    suiteChartInstance = null;
  }

  if (state.currentPage !== 'dams' || typeof Chart === 'undefined') return;

  const throughputCanvas = document.getElementById('damsThroughputChart');
  const suiteCanvas = document.getElementById('damsSuiteChart');

  if (throughputCanvas) {
    const ctx = throughputCanvas.getContext('2d');
    const blueGrad = ctx.createLinearGradient(0, 0, 0, 260);
    blueGrad.addColorStop(0, 'rgba(37, 99, 235, 0.45)');
    blueGrad.addColorStop(1, 'rgba(37, 99, 235, 0)');

    const skyGrad = ctx.createLinearGradient(0, 0, 0, 260);
    skyGrad.addColorStop(0, 'rgba(69, 168, 238, 0.45)');
    skyGrad.addColorStop(1, 'rgba(69, 168, 238, 0)');

    throughputChartInstance = new Chart(ctx, {
      type: 'line',
      data: {
        labels: DAMS_THROUGHPUT_DATA.map((d) => d.month),
        datasets: [
          {
            label: 'Data Uploaded (km)',
            data: DAMS_THROUGHPUT_DATA.map((d) => d.uploaded),
            borderColor: '#5794ff',
            backgroundColor: blueGrad,
            borderWidth: 2,
            fill: true,
            tension: 0.35,
            pointRadius: 3,
            pointBackgroundColor: '#5794ff',
          },
          {
            label: 'AI Analytics Published (km)',
            data: DAMS_THROUGHPUT_DATA.map((d) => d.published),
            borderColor: '#45a8ee',
            backgroundColor: skyGrad,
            borderWidth: 2,
            fill: true,
            tension: 0.35,
            pointRadius: 3,
            pointBackgroundColor: '#45a8ee',
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: { duration: 400 },
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: {
            position: 'bottom',
            labels: { color: '#d3ddec', font: { size: 12 } },
          },
          tooltip: {
            backgroundColor: '#1C2026',
            borderColor: '#5794ff',
            borderWidth: 1,
            titleColor: '#FFFFFF',
            bodyColor: '#CBD5E1',
            padding: 10,
          },
        },
        scales: {
          x: {
            grid: { color: '#2a303b' },
            ticks: { color: '#b4c0d3', font: { size: 12 } },
          },
          y: {
            grid: { color: '#2a303b' },
            ticks: { color: '#b4c0d3', font: { size: 12 } },
          },
        },
      },
    });
  }

  if (suiteCanvas) {
    const ctx2 = suiteCanvas.getContext('2d');
    suiteChartInstance = new Chart(ctx2, {
      type: 'bar',
      data: {
        labels: DAMS_SUITE_DATA.map((d) => d.suite),
        datasets: [
          {
            label: 'Analyzed Length (km)',
            data: DAMS_SUITE_DATA.map((d) => d.kms),
            backgroundColor: '#155ae5',
            borderRadius: { topRight: 6, bottomRight: 6 },
            borderSkipped: false,
          },
        ],
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        animation: { duration: 400 },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#1C2026',
            borderColor: '#347bf1',
            borderWidth: 1,
            titleColor: '#FFFFFF',
            bodyColor: '#CBD5E1',
            padding: 10,
          },
        },
        scales: {
          x: {
            grid: { color: '#2a303b' },
            ticks: { color: '#b4c0d3', font: { size: 12 } },
          },
          y: {
            grid: { color: '#2a303b' },
            ticks: { color: '#d3ddec', font: { size: 11 } },
          },
        },
      },
    });
  }
}

// ============================================================================
// INTERACTIVE EVENT HANDLERS & SHELL RENDERER
// ============================================================================

const CASE_CATEGORIES = [
  'All',
  'Highways',
  'Urban & ULB',
  'Governance',
  'Disaster & Health',
  'Utilities & Mining',
];

// 6 Consolidated Department Tabs (+ All)
const CAREER_DEPARTMENTS = [
  'All',
  'AI',
  'Software Development',
  'Geospatial & GIS',
  'Hardware',
  'Cybersecurity',
  'Project Management & Operations',
];


function navigate(pageId) {
  window.location.href = routeOf(pageId);
}

function toggleCapDropdown(event) {
  event.stopPropagation();
  state.capDropdownOpen = !state.capDropdownOpen;
  renderApp();
}

function toggleMobileMenu() {
  state.mobileMenuOpen = !state.mobileMenuOpen;
  renderApp();
}

function toggleMobileCap() {
  state.mobileCapOpen = !state.mobileCapOpen;
  renderApp();
}

function setActiveSuite(suiteId) {
  state.activeSuiteId = suiteId;
  renderApp();
}

function setActivePhase(idx) {
  state.activePhase = idx;
  renderApp();
}

function setActiveLayer(idx) {
  state.activeLayer = idx;
  renderApp();
}

function setActiveStage(idx) {
  state.activeStage = idx;
  renderApp();
}

function setCaseFilterByIndex(idx) {
  state.caseFilter = CASE_CATEGORIES[idx] || 'All';
  renderApp();
}

function setSelectedDeptByIndex(idx) {
  state.selectedDept = CAREER_DEPARTMENTS[idx] || 'All';
  renderApp();
}

function resetContactTab(tabId) {
  state.contactTab = tabId;
  state.contactSubmitted = false;
  renderApp();
}

function setContactSubmitted(val) {
  state.contactSubmitted = val;
  renderApp();
}

async function handleContactSubmit(event) {
  event.preventDefault();
  const form = event.target;
  const body = new URLSearchParams(new FormData(form)).toString();
  const button = form.querySelector('button[type="submit"]');
  const label = form.querySelector('[data-submit-label]');
  const error = form.querySelector('[data-form-error]');
  // Update the DOM directly: a full renderApp() would wipe what the user typed if sending fails.
  button.disabled = true;
  label.textContent = 'Sending…';
  error.hidden = true;
  try {
    const res = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    state.contactSubmitted = true;
    renderApp();
  } catch (err) {
    console.error('Contact form submission failed:', err);
    button.disabled = false;
    label.textContent = 'Submit Inquiry';
    error.hidden = false;
  }
}


function renderActivePage() {
  switch (state.currentPage) {
    case 'home':
      return renderHomePage();
    case 'dams':
      return renderDamsPage();
    case 'cap-highways':
    case 'cap-urban':
    case 'cap-mining':
    case 'cap-agriculture':
    case 'cap-disaster':
    case 'cap-pipeline':
      return renderCapabilityPage(state.currentPage);
    case 'technology':
      return renderTechnologyPage();
    case 'case-studies':
      return renderCaseStudiesPage();
    case 'about':
      return renderAboutPage();
    case 'careers':
      return renderCareersPage();
    case 'contact':
      return renderContactPage();
    default:
      return renderHomePage();
  }
}

let disposePointCloud;

// Pure HTML for the whole page (header, main, footer). Used at build time and in the browser.
export function renderShell() {
  const isCapabilityActive = state.currentPage.startsWith('cap-');
  return `
    <!-- STICKY TOP NAVBAR -->
    <header class="${state.currentPage === 'home' ? 'home-header' : ''} sticky top-0 z-40 bg-[#0D0F12]/85 backdrop-blur-md border-b border-[#2A2F38]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="h-16 sm:h-18 flex items-center justify-between gap-4">
          <!-- Brand Left -->
          <a href="${routeOf('home')}"
            class="brand flex items-center gap-2.5">
            ${renderDronaMapsLogo('w-9 h-9')}
            <span>DronaMaps</span>
          </a>

          <!-- Desktop Center Nav -->
          <nav class="hidden lg:flex items-center gap-1">
            ${[
              { id: 'home', label: 'Home' },
              { id: 'dams', label: 'DAMS Platform' },
            ]
              .map(
                (link) => `
              <a href="${routeOf(link.id)}"
                aria-current="${state.currentPage === link.id ? 'page' : 'false'}"
                class="px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  state.currentPage === link.id
                    ? 'bg-[#155ae5]/15 text-[#93C5FD]'
                    : 'text-[#CBD5E1] hover:text-white hover:bg-[#1C2026]'
                }">
                ${link.label}
              </a>
            `
              )
              .join('')}

            <!-- Capabilities Dropdown -->
            <div class="relative" id="capDropdownContainer">
              <button
                type="button"
                onclick="toggleCapDropdown(event)"
                class="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  isCapabilityActive || state.capDropdownOpen
                    ? 'bg-[#155ae5]/15 text-[#93C5FD]'
                    : 'text-[#CBD5E1] hover:text-white hover:bg-[#1C2026]'
                }"
              >
                Capabilities
                <i data-lucide="chevron-down" class="w-4 h-4 transition-transform ${
                  state.capDropdownOpen ? 'rotate-180' : ''
                }"></i>
              </button>

              ${
                state.capDropdownOpen
                  ? `
                <div class="absolute left-0 mt-2 w-80 rounded-2xl bg-[#14171C] border border-[#2A2F38] shadow-2xl p-2 z-50">
                  ${CAPABILITIES_MENU.map((cap) => {
                    const active = state.currentPage === cap.id;
                    return `
                      <a href="${routeOf(cap.id)}"
                        class="w-full flex items-start gap-3 p-3 rounded-xl text-left transition-all ${
                          active
                            ? 'bg-gradient-to-r from-[#1044b3]/25 to-[#347bf1]/25 border border-[#155ae5]/50'
                            : 'hover:bg-[#155ae5]/15 border border-transparent'
                        }">
                        <div class="w-8 h-8 rounded-lg bg-[#1C2026] border border-[#2A2F38] flex items-center justify-center shrink-0 mt-0.5">
                          <i data-lucide="${cap.icon}" class="w-4 h-4 text-[#93C5FD]"></i>
                        </div>
                        <div>
                          <div class="text-sm font-bold text-white">${cap.title}</div>
                          <div class="text-xs text-[#94A3B8] line-clamp-1 mt-0.5">
                            ${cap.shortDesc}
                          </div>
                        </div>
                      </a>
                    `;
                  }).join('')}
                </div>
              `
                  : ''
              }
            </div>

            ${[
              { id: 'technology', label: 'Technology' },
              { id: 'case-studies', label: 'Case Studies' },
              { id: 'about', label: 'About Us' },
              { id: 'careers', label: 'Careers' },
            ]
              .map(
                (link) => `
              <a href="${routeOf(link.id)}"
                aria-current="${state.currentPage === link.id ? 'page' : 'false'}"
                class="px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  state.currentPage === link.id
                    ? 'bg-[#155ae5]/15 text-[#93C5FD]'
                    : 'text-[#CBD5E1] hover:text-white hover:bg-[#1C2026]'
                }">
                ${link.label}
              </a>
            `
              )
              .join('')}
          </nav>

          <!-- Right CTA & Mobile Menu Toggle -->
          <div class="flex items-center gap-3">
            <a href="${routeOf('contact')}"
              class="demo">
              Book a Demo <i data-lucide="arrow-up-right"></i>
            </a>
            <button
              type="button"
              onclick="toggleMobileMenu()"
              class="lg:hidden p-2 rounded-lg bg-[#1C2026] border border-[#2A2F38] text-white"
              aria-label="Toggle navigation menu"
            >
              ${
                state.mobileMenuOpen
                  ? '<i data-lucide="x" class="w-5 h-5"></i>'
                  : '<i data-lucide="menu" class="w-5 h-5"></i>'
              }
            </button>
          </div>
        </div>
      </div>

      <!-- MOBILE SLIDE-OUT DRAWER -->
      ${
        state.mobileMenuOpen
          ? `
        <div class="lg:hidden bg-[#14171C] border-t border-[#2A2F38] px-4 py-4 space-y-1.5 max-h-[80vh] overflow-y-auto">
          ${[
            { id: 'home', label: 'Home' },
            { id: 'dams', label: 'DAMS Platform' },
          ]
            .map(
              (link) => `
            <a href="${routeOf(link.id)}"
              class="block w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-bold ${
                state.currentPage === link.id
                  ? 'bg-[#155ae5]/20 text-[#93C5FD]'
                  : 'text-[#CBD5E1] hover:bg-[#1C2026]'
              }">
              ${link.label}
            </a>
          `
            )
            .join('')}

          <!-- Expandable Capabilities Accordion -->
          <div class="rounded-lg bg-[#0D0F12] border border-[#2A2F38]">
            <button
              type="button"
              onclick="toggleMobileCap()"
              class="w-full flex items-center justify-between px-3.5 py-2.5 text-sm font-bold text-white"
            >
              <span>Capabilities</span>
              <i data-lucide="chevron-down" class="w-4 h-4 text-[#93C5FD] transition-transform ${
                state.mobileCapOpen ? 'rotate-180' : ''
              }"></i>
            </button>
            ${
              state.mobileCapOpen
                ? `
              <div class="px-2 pb-2 space-y-1">
                ${CAPABILITIES_MENU.map(
                  (cap) => `
                  <a href="${routeOf(cap.id)}"
                    class="block w-full text-left px-3 py-2 rounded-lg text-xs font-semibold ${
                      state.currentPage === cap.id
                        ? 'bg-[#155ae5]/20 text-[#93C5FD]'
                        : 'text-[#94A3B8] hover:text-white hover:bg-[#1C2026]'
                    }">
                    ${cap.title}
                  </a>
                `
                ).join('')}
              </div>
            `
                : ''
            }
          </div>

          ${[
            { id: 'technology', label: 'Technology' },
            { id: 'case-studies', label: 'Case Studies' },
            { id: 'about', label: 'About Us' },
            { id: 'careers', label: 'Careers' },
          ]
            .map(
              (link) => `
            <a href="${routeOf(link.id)}"
              class="block w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-bold ${
                state.currentPage === link.id
                  ? 'bg-[#155ae5]/20 text-[#93C5FD]'
                  : 'text-[#CBD5E1] hover:bg-[#1C2026]'
              }">
              ${link.label}
            </a>
          `
            )
            .join('')}

          <a href="${routeOf('contact')}"
            class="block text-center w-full mt-3 py-3 rounded-xl bg-gradient-to-r from-[#1044b3] to-[#347bf1] text-white font-bold text-sm">
            Book a Demo
          </a>
        </div>
      `
          : ''
      }
    </header>

    <!-- ACTIVE PAGE CONTENT -->
    <main class="flex-1">${renderActivePage()}</main>

    <!-- GLOBAL FOOTER -->
    <footer class="bg-[#0D0F12] border-t border-[#2A2F38] pt-14 pb-10">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#2A2F38]">
          <!-- Brand & Incubation -->
          <div class="lg:col-span-4">
            <div class="flex items-center gap-2.5 mb-4">
              ${renderDronaMapsLogo('w-8 h-8')}
              <span class="wordmark">DronaMaps</span>
            </div>
            <p class="text-sm text-[#94A3B8] leading-relaxed">
              Corridor-Scale AI and Spatial AI platform recreating national
              infrastructure in 3D with centimeter-level fidelity.
            </p>
            <p class="mt-3 text-xs font-semibold text-[#CBD5E1]">
              A NASSCOM CoE Gurugram incubated startup — MeitY initiative.
            </p>
            <div class="mt-4 flex flex-wrap gap-2">
              <span class="px-2.5 py-1 rounded bg-[#1C2026] border border-[#155ae5]/40 text-[11px] font-bold text-[#93C5FD]">
                2025 Gold National e-Governance Award
              </span>
              <span class="px-2.5 py-1 rounded bg-[#1C2026] border border-[#2A2F38] text-[11px] font-bold text-white">
                Forbes 30 Under 30
              </span>
            </div>
          </div>

          <!-- Quick Links -->
          <div class="lg:col-span-2">
            <h4 class="text-xs font-bold uppercase tracking-widest text-white mb-4">
              Platform
            </h4>
            <ul class="space-y-2.5 text-sm text-[#94A3B8]">
              ${[
                { id: 'home', label: 'Home' },
                { id: 'dams', label: 'DAMS Platform' },
                { id: 'technology', label: 'Technology' },
                { id: 'case-studies', label: 'Case Studies' },
                { id: 'about', label: 'About Us' },
                { id: 'careers', label: 'Careers' },
                { id: 'contact', label: 'Book a Demo' },
              ]
                .map(
                  (item) => `
                <li>
                  <a href="${routeOf(item.id)}"
                    class="hover:text-[#93C5FD] transition-colors">
                    ${item.label}
                  </a>
                </li>
              `
                )
                .join('')}
            </ul>
          </div>

          <!-- 6 Capabilities Links -->
          <div class="lg:col-span-3">
            <h4 class="text-xs font-bold uppercase tracking-widest text-white mb-4">
              Capabilities
            </h4>
            <ul class="space-y-2.5 text-sm text-[#94A3B8]">
              ${CAPABILITIES_MENU.map(
                (cap) => `
                <li>
                  <a href="${routeOf(cap.id)}"
                    class="hover:text-[#93C5FD] transition-colors">
                    ${cap.title}
                  </a>
                </li>
              `
              ).join('')}
            </ul>
          </div>

          <!-- Contact Info -->
          <div class="lg:col-span-3">
            <h4 class="text-xs font-bold uppercase tracking-widest text-white mb-4">
              Contact
            </h4>
            <ul class="space-y-2.5 text-xs font-mono text-[#CBD5E1]">
              <li><a href="mailto:info@dronamaps.com" class="text-white hover:text-[#93C5FD]">info@dronamaps.com</a></li>
              <li class="font-sans text-[#94A3B8] pt-2 leading-relaxed">
                Registered Office: 521, Sai Kripa Colony, Near Bombay Hospital, Indore, MP - 452010.
              </li>
              <li class="font-sans text-[#94A3B8] pt-1 leading-relaxed">
                Corporate Office: Unit 311, DLF Tower B, Jasola, New Delhi - 110025.
              </li>
            </ul>
          </div>
        </div>

        <div class="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#94A3B8]">
          <span>© 2026 DronaMaps Private Limited. All rights reserved.</span>
          <span class="font-mono text-[#CBD5E1]">
            Corridor-Scale AI · Spatial AI
          </span>
        </div>
      </div>
    </footer>
  `;
}

// Browser only: re-render after an interaction (tabs, filters, menus) and re-attach widgets.
export function renderApp() {
  const appEl = document.getElementById('app');
  disposePointCloud?.();
  appEl.innerHTML = renderShell();
  hydrate(appEl);
}

export function hydrate(appEl) {
  disposePointCloud = window.mountPointCloud?.(appEl.querySelector('.cloud-viewer'));

  try {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  } catch (err) {
    console.error('Icon hydration error:', err);
  }

  try {
    initDamsCharts();
  } catch (err) {
    console.error('Chart initialization error:', err);
  }
}

// Inline onclick="" handlers in the markup call these as globals (see client.js).
export {
  state, navigate, playOverview, toggleCapDropdown, toggleMobileMenu, toggleMobileCap,
  setActiveSuite, setActivePhase, setActiveLayer, setActiveStage, setCaseFilterByIndex,
  setSelectedDeptByIndex, resetContactTab, setContactSubmitted, handleContactSubmit,
};

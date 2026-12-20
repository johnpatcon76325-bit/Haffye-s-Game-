/* Source-backed Summit Design & Engineering portfolio data.
   Departments, project types, client types, pitches, and the 146 project
   classifications come from the Portfolio Flow Map and projects_compact.json.
   classified_146.json differs on four project classifications; the flow map
   tuples are used wherever the two disagree. */
window.SUMMIT_DATA = {
  "departments": [
    {
      "id": "survey",
      "name": "Surveying & Geomatics",
      "short": "Surveying",
      "what": "Measures and maps land and structures: boundaries, topography, ALTA surveys, plats, drone surveys, 3D laser scanning, and construction staking verification.",
      "why": "Summit's #1 most-used discipline across the portfolio—accurate survey data is the starting line that feeds Land Development, Transportation, Architecture, and Water Resources.",
      "lead": "Valerie Welbourn, Survey Department Manager (other pages list Brantley Wells, PLS and Brendan Flannery, PLS, PMP)",
      "leads": [
        "Valerie Welbourn",
        "Brantley Wells",
        "Brendan Flannery"
      ]
    },
    {
      "id": "cmt",
      "name": "CMT & Special Inspections",
      "short": "CMT & SI",
      "what": "Tests soils, concrete, steel, masonry, and fireproofing during construction and performs code-required special inspections backed by an AASHTO-accredited lab.",
      "why": "Independent quality verification keeps contractors on schedule and protects owners—and it pairs heavily with Geotechnical and Land Development for multi-team wins.",
      "lead": "Steve Fenton, PE, MSI, CMT/SI & Geotechnical Dept. Manager; Ben Jackson, EI, ICC, Operations Manager",
      "leads": [
        "Steve Fenton",
        "Ben Jackson"
      ]
    },
    {
      "id": "landdev",
      "name": "Land Development",
      "short": "Land Development",
      "what": "Civil site design for private and institutional developments: due diligence, rezoning/entitlements, grading, utilities, stormwater, and solar site design.",
      "why": "Summit's #1 cross-sell engine—83% of its featured projects involve 3+ Summit departments, turning an early due diligence study into full multi-discipline delivery.",
      "lead": "Brandon Johnson, PE, Civil Engineering Dept. Manager; Russ Davis, PE, Site Design Manager; Matt Hastings, PE, Civil Engineering Manager (VA)",
      "leads": [
        "Brandon Johnson",
        "Russ Davis",
        "Matt Hastings"
      ]
    },
    {
      "id": "geotech",
      "name": "Geotechnical Engineering",
      "short": "Geotechnical",
      "what": "Investigates soil and rock with three in-house drill rigs, designs foundations for roads, bridges, and buildings, and performs Phase I Environmental Site Assessments.",
      "why": "Catching subsurface issues early prevents costly surprises—and naturally hands off to Structural Engineering and CMT/SI during construction.",
      "lead": "Steve Fenton, PE, MSI, CMT/SI & Geotechnical Dept. Manager; Mike Lear, PG, Principal Geologist",
      "leads": [
        "Steve Fenton",
        "Mike Lear"
      ]
    },
    {
      "id": "structural",
      "name": "Structural Engineering",
      "short": "Structural",
      "what": "Structural design for buildings (vertical) and bridges, culverts, and retaining walls (transportation), plus assessments, forensics, and disaster mitigation.",
      "why": "Works hand-in-hand with Architecture on commercial, civic, and banking buildings and with Transportation Design on NCDOT and municipal bridges.",
      "lead": "Anthony Rentz, PE, Structural Engineering Dept. Manager; Wendy Bruss, PE, Vertical Structures; Jennifer McRoy, PE & Greg Dickey, PE, Transportation Structures",
      "leads": [
        "Anthony Rentz",
        "Wendy Bruss",
        "Jennifer McRoy",
        "Greg Dickey"
      ]
    },
    {
      "id": "arch",
      "name": "Architecture",
      "short": "Architecture",
      "what": "Designs buildings from concept through construction administration: new construction, renovations, adaptive reuse, prototype programs, interiors, and 3D renders.",
      "why": "Because Summit's architects sit beside its civil, structural, and landscape engineers, clients get coordinated building + site delivery under one roof.",
      "lead": "Michael Celauro, AIA, NCARB, Principal Architect",
      "leads": [
        "Michael Celauro"
      ]
    },
    {
      "id": "cei",
      "name": "Construction Services (CEI)",
      "short": "CEI",
      "what": "Construction engineering and inspection, construction management, bid administration, and contractor staking verification for transportation and municipal projects.",
      "why": "Protects public owners during construction and speeds up NCDOT and federal grant reimbursements through tight documentation and close-out.",
      "lead": "Rob Cousins, PE, Regional Construction Services Manager (some pages list Kevin O'Dell, PE)",
      "leads": [
        "Rob Cousins",
        "Kevin O'Dell"
      ]
    },
    {
      "id": "transpo",
      "name": "Transportation Design",
      "short": "Transportation",
      "what": "Roadway design from multi-lane highways and interchanges to roundabouts, turn lanes, sidewalks, greenways, and streetscapes.",
      "why": "Engineers who also know construction and inspection design roads that are practical to build and maintain.",
      "lead": "Spencer Merritt, PE, Transportation Design Department Manager",
      "leads": [
        "Spencer Merritt"
      ]
    },
    {
      "id": "traffic",
      "name": "Traffic/ITS Systems",
      "short": "Traffic/ITS",
      "what": "Traffic signal design and upgrades, intelligent transportation systems (ITS), long-haul broadband fiber routing, and traffic impact analyses (TIAs).",
      "why": "Reduces congestion and improves safety for municipalities and DOTs while supporting private developments that need traffic studies to get permitted.",
      "lead": "Greg Fuller, PE, Traffic/ITS Systems Department Manager",
      "leads": [
        "Greg Fuller"
      ]
    },
    {
      "id": "planning",
      "name": "Planning",
      "short": "Planning",
      "what": "Comprehensive plans, zoning ordinance/UDO updates, downtown revitalization, feasibility studies, and grant preparation and management for towns and counties.",
      "why": "Often the very first door into a municipality—every planner has public-sector experience and helps communities win CDBG and state grants.",
      "lead": "Anne Darby, AICP, Planning Department Manager",
      "leads": [
        "Anne Darby"
      ]
    },
    {
      "id": "landscape",
      "name": "Landscape Architecture",
      "short": "Landscape",
      "what": "Site master planning, parks, greenways, urban streetscapes, hardscape, wayfinding, and planting design that meets local municipal codes.",
      "why": "Elevates banks, retail, parks, and residential developments—frequently teaming up with Architecture and Land Development on multi-site programs.",
      "lead": "Tim Guadagno, PLA, Principal Landscape Architect",
      "leads": [
        "Tim Guadagno"
      ]
    },
    {
      "id": "water",
      "name": "Water Resources",
      "short": "Water Resources",
      "what": "Hydraulic and hydrologic modeling, floodplain mapping, FEMA No-Rise bridge/culvert hydraulics, stormwater drainage, and dam breach analysis.",
      "why": "Solves flooding and regulatory bottlenecks so bridges, roads, and sites clear FEMA and state environmental reviews.",
      "lead": "Ken Ashe, PE, PMP, Water Resources Manager (some pages list David Markwood, PE)",
      "leads": [
        "Ken Ashe",
        "David Markwood"
      ]
    },
    {
      "id": "maint",
      "name": "Maintenance Management",
      "short": "Maintenance",
      "what": "Pavement condition assessments, GIS asset inventories, sidewalk/ADA ratings, CCTV stormwater pipe inspections, Payver AI dashcam analysis, and disaster debris monitoring.",
      "why": "Low-friction assessment projects give towns and DOTs a mapped priority list—and open the door to design, paving contracts, and inspection.",
      "lead": "Jonathan Arnold, PE, Transportation Maintenance Manager (some pages list Scott Capps, PE)",
      "leads": [
        "Jonathan Arnold",
        "Scott Capps"
      ]
    },
    {
      "id": "coatings",
      "name": "Industrial Coatings",
      "short": "Coatings",
      "what": "Protective coatings inspection on steel and concrete structures—primarily bridges—covering abrasive blasting, surface profile, paint mixing, and dry film thickness.",
      "why": "NACE, SSPC, and AMPP-certified inspectors extend bridge service life at a fraction of replacement cost.",
      "lead": "Not listed on website",
      "leads": []
    },
    {
      "id": "spc",
      "name": "Stormwater Planning & Compliance",
      "short": "Stormwater Compliance",
      "what": "Construction stormwater and erosion control compliance: SWPPPs, NPDES inspections, flocculant testing, lots-only homebuilder packages, and permitting audits.",
      "why": "Added in 2023 to keep developers, contractors, and solar builders free of permit violations, fines, and stop-work orders during active construction.",
      "lead": "Patrick Sullivan, CPESC, CESSWI, Stormwater Planning & Compliance Dept. Manager",
      "leads": [
        "Patrick Sullivan"
      ],
      "note": "0 featured project pages on summitde.com yet (added in 2023). The Land Development page notes full-site SWPPP and E&S monitoring on the Water Strider, Watlington, and Pleasant Hill solar sites."
    }
  ],
  "projectTypes": [
    {
      "id": "roadways",
      "name": "Roadways & Intersections",
      "desc": "Highway widenings, expressways, turn lanes, roundabouts, pavement preservation, and on-call roadway engineering."
    },
    {
      "id": "parks",
      "name": "Parks, Greenways & Sidewalks",
      "desc": "Greenways, multi-use trails, pedestrian paths, community parks, sports fields, and ADA sidewalk connections."
    },
    {
      "id": "planning_dt",
      "name": "Planning & Revitalization",
      "desc": "Comprehensive plans, zoning/UDO updates, downtown revitalization, and adaptive-reuse feasibility studies."
    },
    {
      "id": "edu",
      "name": "K–12 & Higher Education",
      "desc": "Public/charter/private K–12 campuses, community college facilities, and UNC/NC State university buildings."
    },
    {
      "id": "retail",
      "name": "Retail, ABC & Hospitality",
      "desc": "County/city ABC stores and warehouses, commercial retail pads, restaurants, wellness spas, and auto service sites."
    },
    {
      "id": "bridges",
      "name": "Bridges & Structures",
      "desc": "Bridge replacements, pedestrian bridges, NBIS inspections, structural rehabilitation, and bridge coatings QA."
    },
    {
      "id": "civic",
      "name": "Civic, Public Safety & Health",
      "desc": "Justice centers, police/fire stations, emergency operations centers, hospitals, and public rest areas."
    },
    {
      "id": "res",
      "name": "Residential & Subdivisions",
      "desc": "Single-family subdivisions, townhomes, condominiums, and multi-family apartment complexes."
    },
    {
      "id": "traffic_its",
      "name": "Traffic Signals & ITS/Fiber",
      "desc": "Municipal computerized traffic signal upgrades, long-haul broadband fiber routing, and electrical safety programs."
    },
    {
      "id": "comm",
      "name": "Commercial & Mixed-Use",
      "desc": "Class-A office towers, parking decks, flex-space campuses, and mixed-use commercial developments."
    },
    {
      "id": "ind",
      "name": "Industrial & Warehouses",
      "desc": "Manufacturing plants, aerospace and pharma expansions, and industrial distribution warehouses."
    },
    {
      "id": "water_fp",
      "name": "Water, Culverts & Floodplains",
      "desc": "FEMA-regulated culvert replacements, stream restorations, wetland parks, and floodplain hydraulic modeling."
    },
    {
      "id": "bank",
      "name": "Credit Union & Bank Branches",
      "desc": "Multi-site credit union branch prototypes (45+ SECU sites) and flagship bank headquarters."
    }
  ],
  "clientTypes": [
    {
      "id": "muni",
      "name": "Municipalities & Counties",
      "mkt": "public",
      "pitch": "700+ municipal projects—start with planning, pavement, or sidewalk assessments and expand into design and inspection."
    },
    {
      "id": "dot",
      "name": "State DOTs & Transit",
      "mkt": "public",
      "pitch": "End-to-end delivery from geotech and roadway/bridge design through Prime CEI, maintenance, and coatings."
    },
    {
      "id": "dev",
      "name": "Private Developers & Mixed-Use",
      "mkt": "private",
      "pitch": "High cross-sell market: turn an early due diligence or survey assignment into full site, structural, landscape, and CMT/SI work."
    },
    {
      "id": "edu_c",
      "name": "Schools & Universities",
      "mkt": "inst",
      "pitch": "200+ educational projects with deep State Construction Office (SCO) scheduling and submittal fluency."
    },
    {
      "id": "ret_c",
      "name": "Retail, ABC & Hospitality",
      "mkt": "private",
      "pitch": "400+ retail projects statewide and a standout niche in ABC Board stores, offices, and distribution warehouses."
    },
    {
      "id": "civ_c",
      "name": "Civic, Public Safety & Health",
      "mkt": "inst",
      "pitch": "Trusted repeat partner for counties, public safety facilities, and UNC Hospitals campus expansions."
    },
    {
      "id": "ind_c",
      "name": "Industrial & Manufacturing",
      "mkt": "private",
      "pitch": "Fast-turn structural, site, architectural, and geotechnical support for plant additions and logistics warehouses."
    },
    {
      "id": "bank_c",
      "name": "Credit Unions & Banks",
      "mkt": "inst",
      "pitch": "100% multi-team cross-sell: SECU Architect of Record across 45+ NC sites plus full-service bank headquarters."
    }
  ],
  "projects": [
    {
      "slug": "1000-social-office-building-parking-garage",
      "title": "1000 Social Office Building & Parking Garage",
      "loc": "Raleigh, NC",
      "client": "1000 Social / Midtown Exchange",
      "pt": "comm",
      "ct": "dev",
      "depts": [
        "arch",
        "cmt",
        "geotech",
        "survey"
      ]
    },
    {
      "slug": "10000-brighton-road",
      "title": "10000 Brighton",
      "loc": "Henderson, CO",
      "client": "Complete Trailers Colorado",
      "pt": "retail",
      "ct": "ret_c",
      "depts": [
        "arch",
        "structural"
      ]
    },
    {
      "slug": "11th-street-apartment-complex",
      "title": "Eleventh Street Apartments",
      "loc": "Mebane, NC",
      "client": "Private Developer (Mebane)",
      "pt": "res",
      "ct": "dev",
      "depts": [
        "arch",
        "landscape",
        "landdev",
        "structural",
        "survey"
      ]
    },
    {
      "slug": "515-n-churton-condominiums",
      "title": "515 N. Churton Condominiums",
      "loc": "Hillsborough Historic District, NC",
      "client": "Private Developer (Hillsborough)",
      "pt": "res",
      "ct": "dev",
      "depts": [
        "arch",
        "landdev",
        "cmt",
        "survey",
        "geotech",
        "structural"
      ]
    },
    {
      "slug": "abc-retail-store",
      "title": "ABC Retail Store",
      "loc": "Hillsborough, NC",
      "client": "Orange County ABC Board",
      "pt": "retail",
      "ct": "ret_c",
      "depts": [
        "arch",
        "landdev",
        "cmt",
        "survey",
        "structural"
      ]
    },
    {
      "slug": "abc-warehouse-and-office",
      "title": "ABC Warehouse & Office",
      "loc": "Orange County, NC",
      "client": "Orange County ABC Board",
      "pt": "retail",
      "ct": "ret_c",
      "depts": [
        "landdev",
        "arch",
        "cmt",
        "structural"
      ]
    },
    {
      "slug": "appomattox-downtown-revitalization",
      "title": "Appomattox Downtown Revitalization",
      "loc": "Appomattox, VA",
      "client": "Town of Appomattox",
      "pt": "planning_dt",
      "ct": "muni",
      "depts": [
        "planning",
        "landscape"
      ]
    },
    {
      "slug": "audubon-drive-sidewalk-addition",
      "title": "Audubon Drive Sidewalk Addition",
      "loc": "Danville, VA",
      "client": "Audubon Drive Sidewalk Addition",
      "pt": "parks",
      "ct": "muni",
      "depts": [
        "transpo",
        "water",
        "cei",
        "traffic"
      ]
    },
    {
      "slug": "aurobindo-expansion-focus-study",
      "title": "Aurobindo Expansion Focus Study",
      "loc": "Durham, NC",
      "client": "Aurobindo Pharma",
      "pt": "ind",
      "ct": "ind_c",
      "depts": [
        "arch",
        "landdev",
        "structural",
        "landscape"
      ]
    },
    {
      "slug": "b-4962-bridge-046-replacement",
      "title": "B-4962 Bridge 046 Replacement",
      "loc": "Orange County, NC",
      "client": "NCDOT",
      "pt": "bridges",
      "ct": "dot",
      "depts": [
        "transpo",
        "water",
        "cmt",
        "geotech"
      ]
    },
    {
      "slug": "b-5989-madison-county-bridge-071",
      "title": "B-5989 Madison County Bridge 071",
      "loc": "Madison County, NC",
      "client": "NCDOT",
      "pt": "bridges",
      "ct": "dot",
      "depts": [
        "transpo",
        "water",
        "structural"
      ]
    },
    {
      "slug": "b-5993-louise-street-over-beaver-creek",
      "title": "B-5993 Louise Street Over Beaver Creek",
      "loc": "Cumberland County, NC",
      "client": "NCDOT",
      "pt": "bridges",
      "ct": "dot",
      "depts": [
        "transpo",
        "water",
        "survey"
      ]
    },
    {
      "slug": "baxter-north-mixing-project",
      "title": "Baxter North Mixing Project",
      "loc": "Marion, NC",
      "client": "Baxter Healthcare",
      "pt": "ind",
      "ct": "ind_c",
      "depts": [
        "structural"
      ]
    },
    {
      "slug": "belfield-business-district-improvements",
      "title": "Belfield Business District Improvements",
      "loc": "Emporia, VA",
      "client": "City of Emporia",
      "pt": "planning_dt",
      "ct": "muni",
      "depts": [
        "landdev",
        "survey",
        "cei"
      ]
    },
    {
      "slug": "bella-rosa-golf-master-plan",
      "title": "Bella Rosa Golf Master Plan",
      "loc": "Frederick, CO",
      "client": "Town of Frederick, CO",
      "pt": "parks",
      "ct": "muni",
      "depts": [
        "arch",
        "landdev"
      ]
    },
    {
      "slug": "bennett-farms-due-diligence-study",
      "title": "Bennett Farms Subdivision",
      "loc": "Stokesdale, NC",
      "client": "Private Developer (Stokesdale)",
      "pt": "res",
      "ct": "dev",
      "depts": [
        "landscape",
        "landdev",
        "cmt",
        "survey",
        "geotech"
      ]
    },
    {
      "slug": "bloc-83",
      "title": "Bloc 83",
      "loc": "Wake County, NC",
      "client": "Bloc 83 (Raleigh)",
      "pt": "comm",
      "ct": "dev",
      "depts": [
        "survey"
      ]
    },
    {
      "slug": "bridge-over-french-broad-river-b-5992",
      "title": "Bridge Over French Broad River (B-5992)",
      "loc": "Alexander, NC",
      "client": "NCDOT",
      "pt": "bridges",
      "ct": "dot",
      "depts": [
        "transpo",
        "water"
      ]
    },
    {
      "slug": "brookwood-farms-master-plan",
      "title": "Brookwood Farms Master Plan",
      "loc": "Chatham County, NC",
      "client": "Private Developer (Chatham County)",
      "pt": "res",
      "ct": "dev",
      "depts": [
        "survey",
        "landscape",
        "landdev"
      ]
    },
    {
      "slug": "burke-county-detention-facility",
      "title": "Burke County Detention Facility",
      "loc": "Burke County, NC",
      "client": "Burke County",
      "pt": "civic",
      "ct": "civ_c",
      "depts": [
        "cmt"
      ]
    },
    {
      "slug": "burlington-graham-signals",
      "title": "Burlington-Graham Traffic Signal System Upgrade",
      "loc": "Alamance County, NC",
      "client": "Burlington-Graham Traffic Signal System Upgrade",
      "pt": "traffic_its",
      "ct": "muni",
      "depts": [
        "traffic"
      ]
    },
    {
      "slug": "cape-carteret-plan",
      "title": "Cape Carteret Comprehensive and CAMA Land Use Plan",
      "loc": "Cape Carteret, NC",
      "client": "Town of Cape Carteret",
      "pt": "planning_dt",
      "ct": "muni",
      "depts": [
        "planning",
        "landdev"
      ]
    },
    {
      "slug": "cape-carteret-unified-development-ordinance-udo",
      "title": "Cape Carteret Unified Development Ordinance (UDO)",
      "loc": "Cape Carteret, NC",
      "client": "Town of Cape Carteret",
      "pt": "planning_dt",
      "ct": "muni",
      "depts": [
        "planning",
        "landdev"
      ]
    },
    {
      "slug": "capital-blvd-superelevation-improvements",
      "title": "Capitol Boulevard Superelevation Improvements",
      "loc": "Wake County, NC",
      "client": "Wake County",
      "pt": "roadways",
      "ct": "dot",
      "depts": [
        "transpo",
        "survey"
      ]
    },
    {
      "slug": "carolina-legacy-volleyball-club",
      "title": "Carolina Legacy Volleyball Club",
      "loc": "Rolesville, NC",
      "client": "Carolina Legacy Volleyball Club",
      "pt": "retail",
      "ct": "ret_c",
      "depts": [
        "arch",
        "structural"
      ]
    },
    {
      "slug": "carrier-park-pedestrian-bridge-feasibility-study",
      "title": "Carrier Park Pedestrian Bridge Feasibility Study",
      "loc": "Asheville, NC",
      "client": "City of Asheville",
      "pt": "bridges",
      "ct": "muni",
      "depts": [
        "landscape",
        "structural"
      ]
    },
    {
      "slug": "catawba-county-jail-expansion",
      "title": "Catawba County Jail Expansion",
      "loc": "Catawba County, NC",
      "client": "Catawba County",
      "pt": "civic",
      "ct": "civ_c",
      "depts": [
        "structural"
      ]
    },
    {
      "slug": "cdot-electrical-safety-program",
      "title": "CDOT Electrical Safety Program",
      "loc": "Charlotte, NC",
      "client": "City of Charlotte",
      "pt": "traffic_its",
      "ct": "muni",
      "depts": [
        "traffic"
      ]
    },
    {
      "slug": "charlotte-fire-station-43",
      "title": "Charlotte Fire Station #43",
      "loc": "Charlotte, NC",
      "client": "City of Charlotte",
      "pt": "civic",
      "ct": "civ_c",
      "depts": [
        "cmt",
        "geotech"
      ]
    },
    {
      "slug": "chatham-county-central-services-building",
      "title": "Chatham County Central Services Building",
      "loc": "Chatham County, NC",
      "client": "Chatham County Schools",
      "pt": "edu",
      "ct": "edu_c",
      "depts": [
        "cmt",
        "geotech"
      ]
    },
    {
      "slug": "chesapeake-redevelopment-and-housing-authority-master-plan",
      "title": "Chesapeake Redevelopment & Housing Authority Master Plan",
      "loc": "Chesapeake, VA",
      "client": "Chesapeake Redevelopment & Housing Authority",
      "pt": "planning_dt",
      "ct": "muni",
      "depts": [
        "arch",
        "landdev",
        "planning",
        "structural"
      ]
    },
    {
      "slug": "christian-brothers-automotive",
      "title": "Christian Brothers Automotive Sites",
      "loc": "Multiple Locations, SC",
      "client": "Christian Brothers Automotive",
      "pt": "retail",
      "ct": "ret_c",
      "depts": [
        "landdev",
        "survey",
        "geotech"
      ]
    },
    {
      "slug": "churton-street-access-improvements",
      "title": "Churton Street Access Improvements",
      "loc": "Hillsborough, NC",
      "client": "Churton Street Access Improvements",
      "pt": "parks",
      "ct": "muni",
      "depts": [
        "transpo",
        "cei",
        "cmt",
        "survey"
      ]
    },
    {
      "slug": "city-of-raleigh-msa-engineering",
      "title": "City of Raleigh MSA - Engineering",
      "loc": "Raleigh, NC",
      "client": "City of Raleigh",
      "pt": "parks",
      "ct": "muni",
      "depts": [
        "maint",
        "cei",
        "cmt"
      ]
    },
    {
      "slug": "cmaq-sidewalk-connections",
      "title": "CMAQ Sidewalk Connections",
      "loc": "Hillsborough, NC",
      "client": "CMAQ Sidewalk Connections",
      "pt": "parks",
      "ct": "muni",
      "depts": [
        "transpo",
        "survey",
        "cei"
      ]
    },
    {
      "slug": "cmpd-independence-station",
      "title": "CMPD Independence Station",
      "loc": "Charlotte, NC",
      "client": "City of Charlotte",
      "pt": "civic",
      "ct": "civ_c",
      "depts": [
        "cmt",
        "geotech"
      ]
    },
    {
      "slug": "commercial-boulevard-extension-ha-0003",
      "title": "Commercial Boulevard Extension",
      "loc": "Henderson County, NC",
      "client": "Henderson County",
      "pt": "roadways",
      "ct": "dot",
      "depts": [
        "transpo",
        "water"
      ]
    },
    {
      "slug": "craft-solutions-llc",
      "title": "Craft Solutions, LLC",
      "loc": "Frederick, CO",
      "client": "Craft Solutions, LLC",
      "pt": "comm",
      "ct": "dev",
      "depts": [
        "arch",
        "structural"
      ]
    },
    {
      "slug": "cumberland-county-comprehensive-plan",
      "title": "Cumberland County",
      "loc": "Cumberland County, VA",
      "client": "Cumberland County",
      "pt": "planning_dt",
      "ct": "muni",
      "depts": [
        "planning"
      ]
    },
    {
      "slug": "discovery-charter-school",
      "title": "Discovery Charter School",
      "loc": "Durham, NC",
      "client": "Discovery Charter School",
      "pt": "edu",
      "ct": "edu_c",
      "depts": [
        "landdev",
        "survey",
        "geotech",
        "cmt"
      ]
    },
    {
      "slug": "durham-academy-campus",
      "title": "Durham Academy Campus",
      "loc": "Durham, NC",
      "client": "Durham Academy",
      "pt": "edu",
      "ct": "edu_c",
      "depts": [
        "survey",
        "cmt",
        "geotech"
      ]
    },
    {
      "slug": "durham-county-justice-center",
      "title": "Durham County Justice Center",
      "loc": "Durham County, NC",
      "client": "Durham County",
      "pt": "civic",
      "ct": "civ_c",
      "depts": [
        "structural"
      ]
    },
    {
      "slug": "durham-tech-facilities-building",
      "title": "Durham Tech Facilities Building",
      "loc": "Durham, NC",
      "client": "Durham Tech Community College",
      "pt": "edu",
      "ct": "edu_c",
      "depts": [
        "structural",
        "cmt",
        "geotech"
      ]
    },
    {
      "slug": "durham-traffic-signal-system-upgrade",
      "title": "Durham Traffic Signal System Upgrade",
      "loc": "Durham, NC",
      "client": "City of Durham",
      "pt": "traffic_its",
      "ct": "muni",
      "depts": [
        "traffic"
      ]
    },
    {
      "slug": "emerson-waldorf-school",
      "title": "Emerson Waldorf School",
      "loc": "Chapel Hill, NC",
      "client": "Emerson Waldorf School",
      "pt": "edu",
      "ct": "edu_c",
      "depts": [
        "landdev",
        "survey",
        "cmt"
      ]
    },
    {
      "slug": "emporia-south-main-street-revitalization",
      "title": "Emporia South Main Street Revitalization",
      "loc": "Emporia, VA",
      "client": "City of Emporia",
      "pt": "planning_dt",
      "ct": "muni",
      "depts": [
        "planning"
      ]
    },
    {
      "slug": "eno-river-academy",
      "title": "Eno River Academy",
      "loc": "Orange County, NC",
      "client": "Eno River Academy",
      "pt": "edu",
      "ct": "edu_c",
      "depts": [
        "cmt",
        "geotech",
        "landdev",
        "structural",
        "survey"
      ]
    },
    {
      "slug": "fayetteville-tennis-pavilion",
      "title": "Mazarick Park Tennis Pavilion",
      "loc": "Fayetteville, NC",
      "client": "City of Fayetteville",
      "pt": "parks",
      "ct": "dev",
      "depts": [
        "arch",
        "structural"
      ]
    },
    {
      "slug": "front-royal-comp-plan-zoning-ordinance-update",
      "title": "Front Royal Comprehensive Plan & Zoning Ordinance Update",
      "loc": "Front Royal, VA",
      "client": "Town of Front Royal",
      "pt": "planning_dt",
      "ct": "muni",
      "depts": [
        "planning"
      ]
    },
    {
      "slug": "galax-small-area-plan",
      "title": "Galax Small Area Plan",
      "loc": "Galax, VA",
      "client": "Galax Small Area Plan",
      "pt": "planning_dt",
      "ct": "muni",
      "depts": [
        "planning"
      ]
    },
    {
      "slug": "gastonia-signal-system-upgrade",
      "title": "Gastonia Signal System Upgrade",
      "loc": "Gastonia, NC",
      "client": "Gastonia Signal System Upgrade",
      "pt": "traffic_its",
      "ct": "muni",
      "depts": [
        "traffic"
      ]
    },
    {
      "slug": "greene-county-emergency-operations-center",
      "title": "Greene County Emergency Operations Center",
      "loc": "Greene County, NC",
      "client": "Greene County",
      "pt": "civic",
      "ct": "civ_c",
      "depts": [
        "arch",
        "structural"
      ]
    },
    {
      "slug": "greensboro-abc-on-call",
      "title": "Greensboro ABC On-Call",
      "loc": "Greensboro, NC",
      "client": "Greensboro ABC Board",
      "pt": "retail",
      "ct": "ret_c",
      "depts": [
        "arch",
        "landscape",
        "cmt",
        "survey",
        "structural"
      ]
    },
    {
      "slug": "greenville-signal-system-upgrades",
      "title": "Greenville Signal System Upgrade",
      "loc": "Greenville, NC",
      "client": "City of Greenville",
      "pt": "traffic_its",
      "ct": "muni",
      "depts": [
        "traffic"
      ]
    },
    {
      "slug": "grove-park-luxury-condominiums",
      "title": "Grove Park Luxury Condominiums",
      "loc": "Chapel Hill, NC",
      "client": "Greystar",
      "pt": "parks",
      "ct": "dev",
      "depts": [
        "cmt"
      ]
    },
    {
      "slug": "heck-andrews-house-renovation",
      "title": "Heck-Andrews House Renovation",
      "loc": "Wake County, NC",
      "client": "State of North Carolina",
      "pt": "civic",
      "ct": "civ_c",
      "depts": [
        "survey"
      ]
    },
    {
      "slug": "highway-55-turning-lane-widening",
      "title": "Highway 55 Turn Lane Addition",
      "loc": "Holly Springs, NC",
      "client": "Town of Holly Springs",
      "pt": "roadways",
      "ct": "muni",
      "depts": [
        "transpo",
        "water",
        "survey",
        "traffic",
        "geotech"
      ]
    },
    {
      "slug": "highway86-development",
      "title": "Highway 86 Development",
      "loc": "Orange County, NC",
      "client": "Auto Dealership (Hillsborough)",
      "pt": "retail",
      "ct": "ret_c",
      "depts": [
        "landdev",
        "survey"
      ]
    },
    {
      "slug": "hindle-building-feasibility-study",
      "title": "Hindle Building Feasibility Study",
      "loc": "Amelia County, VA",
      "client": "Amelia County",
      "pt": "planning_dt",
      "ct": "muni",
      "depts": [
        "planning",
        "arch"
      ]
    },
    {
      "slug": "honda-aerospace-engine-plant",
      "title": "Honda Aerospace Engine Plant",
      "loc": "Alamance County, NC",
      "client": "Honda Aero Inc.",
      "pt": "ind",
      "ct": "ind_c",
      "depts": [
        "structural"
      ]
    },
    {
      "slug": "i5986c-r5777d-broadband-infrastructure",
      "title": "I-95/US 70/US 74 Broadband Infrastructure",
      "loc": "Multiple Counties Across NC",
      "client": "NCDOT",
      "pt": "traffic_its",
      "ct": "dot",
      "depts": [
        "traffic"
      ]
    },
    {
      "slug": "irvington-comprehensive-plan",
      "title": "Irvington Comprehensive Plan",
      "loc": "Irvington, VA",
      "client": "Lancaster County",
      "pt": "planning_dt",
      "ct": "muni",
      "depts": [
        "planning"
      ]
    },
    {
      "slug": "junction-rd-subdivision",
      "title": "Junction Road Subdivision",
      "loc": "Durham, NC",
      "client": "Private Developer (Durham)",
      "pt": "res",
      "ct": "dev",
      "depts": [
        "landdev",
        "survey",
        "cmt",
        "geotech"
      ]
    },
    {
      "slug": "kitt-creek-commons",
      "title": "Kitt Creek Commons",
      "loc": "Durham, NC",
      "client": "Kitt Creek Commons (Durham)",
      "pt": "retail",
      "ct": "ret_c",
      "depts": [
        "arch",
        "landdev",
        "structural"
      ]
    },
    {
      "slug": "lake-rogers-park",
      "title": "Lake Rogers Park",
      "loc": "Creedmoor, NC",
      "client": "City of Creedmoor",
      "pt": "parks",
      "ct": "muni",
      "depts": [
        "landdev",
        "cei",
        "survey",
        "arch",
        "structural"
      ]
    },
    {
      "slug": "lake-wheeler-road-improvements",
      "title": "Lake Wheeler Road Improvements",
      "loc": "Raleigh, NC",
      "client": "City of Raleigh Engineering",
      "pt": "roadways",
      "ct": "muni",
      "depts": [
        "survey"
      ]
    },
    {
      "slug": "mable-c-smith-community-center",
      "title": "Mable C. Smith Community Center",
      "loc": "Fayetteville, NC",
      "client": "City of Fayetteville",
      "pt": "parks",
      "ct": "muni",
      "depts": [
        "arch",
        "structural",
        "landscape",
        "geotech",
        "survey",
        "landdev",
        "cmt"
      ]
    },
    {
      "slug": "mccrimmon-parkway-u-5828",
      "title": "McCrimmon Parkway",
      "loc": "Morrisville, NC",
      "client": "McCrimmon Parkway",
      "pt": "roadways",
      "ct": "dot",
      "depts": [
        "survey"
      ]
    },
    {
      "slug": "meadowmont-farms",
      "title": "Meadowmont Farms Due Diligence Study",
      "loc": "Hillsborough, NC",
      "client": "Private Developer (Hillsborough)",
      "pt": "parks",
      "ct": "edu_c",
      "depts": [
        "landscape",
        "landdev"
      ]
    },
    {
      "slug": "meadowstone-townhomes-subdivision",
      "title": "Meadowstone Townhomes",
      "loc": "Orange County, NC",
      "client": "Private Developer (Orange County)",
      "pt": "res",
      "ct": "dev",
      "depts": [
        "landdev",
        "survey",
        "traffic"
      ]
    },
    {
      "slug": "meridian-recreation-fields",
      "title": "Meridian Recreation Fields",
      "loc": "Efland, NC",
      "client": "Orange County",
      "pt": "parks",
      "ct": "muni",
      "depts": [
        "landscape",
        "landdev"
      ]
    },
    {
      "slug": "metta-wellness-center",
      "title": "Metta Wellness",
      "loc": "Denver, CO",
      "client": "Metta Wellness Center",
      "pt": "parks",
      "ct": "ret_c",
      "depts": [
        "arch"
      ]
    },
    {
      "slug": "mickley-avenue-bridge-165",
      "title": "Mickley Avenue Bridge #165",
      "loc": "Bessemer City, NC",
      "client": "Mickley Avenue Bridge #165",
      "pt": "bridges",
      "ct": "muni",
      "depts": [
        "cei",
        "cmt",
        "survey"
      ]
    },
    {
      "slug": "mid-atlantic-broadband-communities-design-on-call",
      "title": "Mid-Atlantic Broadband Communities Design On-Call",
      "loc": "Various Locations in VA",
      "client": "Mid-Atlantic Broadband Communities",
      "pt": "traffic_its",
      "ct": "muni",
      "depts": [
        "traffic",
        "landdev",
        "cei",
        "planning"
      ]
    },
    {
      "slug": "morganton-savings-bank",
      "title": "Morganton Savings Bank",
      "loc": "Morganton, NC",
      "client": "Morganton Savings Bank",
      "pt": "bank",
      "ct": "bank_c",
      "depts": [
        "arch",
        "landscape",
        "geotech",
        "structural",
        "cmt"
      ]
    },
    {
      "slug": "mountain-view-montessori-school",
      "title": "Mountain View Montessori",
      "loc": "Mountain View, CO",
      "client": "Mountain View Montessori",
      "pt": "edu",
      "ct": "edu_c",
      "depts": [
        "arch"
      ]
    },
    {
      "slug": "nbis-structure-inspection-and-management-on-call",
      "title": "NBIS Structure Inspection and Management On-Call",
      "loc": "Statewide, NC",
      "client": "NCDOT",
      "pt": "bridges",
      "ct": "dot",
      "depts": [
        "maint",
        "structural"
      ]
    },
    {
      "slug": "nc-highway-66-widening-u-5824",
      "title": "NC Highway 66 Widening (U-5824)",
      "loc": "Walkertown, NC",
      "client": "NCDOT",
      "pt": "roadways",
      "ct": "dot",
      "depts": [
        "transpo",
        "water",
        "geotech",
        "survey"
      ]
    },
    {
      "slug": "nc-turnpike-authority",
      "title": "NC Turnpike Authority",
      "loc": "Statewide, NC",
      "client": "NC Turnpike Authority",
      "pt": "bridges",
      "ct": "dot",
      "depts": [
        "cei"
      ]
    },
    {
      "slug": "nc-wetlands-park",
      "title": "NC Wetland Park at Walnut Creek",
      "loc": "Raleigh, NC",
      "client": "City of Raleigh",
      "pt": "water_fp",
      "ct": "muni",
      "depts": [
        "transpo",
        "water",
        "survey",
        "cmt",
        "structural"
      ]
    },
    {
      "slug": "ncdot-bridge-rehabilitation",
      "title": "NCDOT Bridge Rehabilitation",
      "loc": "Smithfield, NC",
      "client": "NCDOT",
      "pt": "bridges",
      "ct": "dot",
      "depts": [
        "cei"
      ]
    },
    {
      "slug": "ncdot-complete-540-r-2829",
      "title": "NCDOT Complete 540 (R-2829)",
      "loc": "Wake & Johnston Counties, NC",
      "client": "NCDOT",
      "pt": "roadways",
      "ct": "dot",
      "depts": [
        "geotech"
      ]
    },
    {
      "slug": "ncdot-complete-540",
      "title": "NCDOT Complete 540",
      "loc": "Wake County, NC",
      "client": "NCDOT",
      "pt": "roadways",
      "ct": "dot",
      "depts": [
        "cei",
        "coatings",
        "cmt",
        "traffic"
      ]
    },
    {
      "slug": "ncdot-fayetteville-outer-loop",
      "title": "NCDOT Fayetteville Outer Loop",
      "loc": "Fayetteville, NC",
      "client": "NCDOT",
      "pt": "roadways",
      "ct": "dot",
      "depts": [
        "cei",
        "geotech",
        "cmt"
      ]
    },
    {
      "slug": "ncdot-guardrail-inspection-repair",
      "title": "NCDOT Guardrail Inspection and Repair",
      "loc": "Multiple Counties, NC",
      "client": "NCDOT",
      "pt": "roadways",
      "ct": "dot",
      "depts": [
        "maint"
      ]
    },
    {
      "slug": "ncdot-i-26-rest-area",
      "title": "NCDOT I-26 Rest Area",
      "loc": "Buncombe & Henderson Counties, NC",
      "client": "NCDOT",
      "pt": "civic",
      "ct": "dot",
      "depts": [
        "arch",
        "structural"
      ]
    },
    {
      "slug": "ncdot-i-40-widening",
      "title": "NCDOT I-40 Widening",
      "loc": "Wake & Johnston Counties, NC",
      "client": "NCDOT",
      "pt": "roadways",
      "ct": "dot",
      "depts": [
        "cei"
      ]
    },
    {
      "slug": "ncdot-i-485-express-lanes-design-build",
      "title": "NCDOT I-485 Express Lanes Design Build",
      "loc": "Mecklenburg County, NC",
      "client": "NCDOT",
      "pt": "roadways",
      "ct": "dot",
      "depts": [
        "transpo",
        "cei"
      ]
    },
    {
      "slug": "ncdot-i-73-greensboro-outer-loop",
      "title": "NCDOT I-73 Greensboro Outer Loop",
      "loc": "Greensboro, NC",
      "client": "NCDOT",
      "pt": "roadways",
      "ct": "dot",
      "depts": [
        "cei",
        "cmt",
        "survey"
      ]
    },
    {
      "slug": "ncdot-i85-rehabilitation",
      "title": "NCDOT I-85 Rehabilitation",
      "loc": "Warren County, NC",
      "client": "NCDOT",
      "pt": "roadways",
      "ct": "dot",
      "depts": [
        "transpo"
      ]
    },
    {
      "slug": "ncdot-maysville-bypass",
      "title": "NCDOT Maysville Bypass",
      "loc": "NCDOT Division 2",
      "client": "NCDOT",
      "pt": "roadways",
      "ct": "dot",
      "depts": [
        "cei",
        "geotech",
        "cmt"
      ]
    },
    {
      "slug": "ncdot-monroe-expressway",
      "title": "NCDOT Monroe Expressway",
      "loc": "Mecklenburg & Union Counties, NC",
      "client": "NCDOT",
      "pt": "roadways",
      "ct": "dot",
      "depts": [
        "cei",
        "traffic",
        "survey",
        "cmt",
        "maint"
      ]
    },
    {
      "slug": "ncdot-r-4045-br-0012-design-build",
      "title": "NCDOT R-4045/BR-0012 Design Build",
      "loc": "Cleveland County, NC",
      "client": "NCDOT",
      "pt": "roadways",
      "ct": "dot",
      "depts": [
        "transpo",
        "cei",
        "water",
        "traffic"
      ]
    },
    {
      "slug": "ncsu-plant-sciences-building",
      "title": "NCSU Plant Sciences Building",
      "loc": "Raleigh, NC",
      "client": "NC State University",
      "pt": "edu",
      "ct": "edu_c",
      "depts": [
        "geotech",
        "cmt"
      ]
    },
    {
      "slug": "nomad-restaurant",
      "title": "Nomad Restaurant at the Osbunn",
      "loc": "Hillsborough, NC",
      "client": "Nomad Restaurant",
      "pt": "retail",
      "ct": "ret_c",
      "depts": [
        "arch",
        "landdev",
        "structural",
        "survey"
      ]
    },
    {
      "slug": "northside-elementary-school",
      "title": "Northside Elementary School",
      "loc": "Chapel Hill, NC",
      "client": "Chapel Hill-Carrboro City Schools",
      "pt": "edu",
      "ct": "edu_c",
      "depts": [
        "cmt",
        "geotech"
      ]
    },
    {
      "slug": "odyssey-drive-culvert-replacement",
      "title": "Odyssey Drive Culvert Replacement",
      "loc": "Durham, NC",
      "client": "City of Durham",
      "pt": "water_fp",
      "ct": "muni",
      "depts": [
        "water"
      ]
    },
    {
      "slug": "one-place",
      "title": "ONE Place",
      "loc": "Jacksonville, NC",
      "client": "ONE Place (Jacksonville)",
      "pt": "parks",
      "ct": "muni",
      "depts": [
        "landscape",
        "landdev"
      ]
    },
    {
      "slug": "orange-county-northern-campus-expansion",
      "title": "Northern Campus Expansion",
      "loc": "Orange County, NC",
      "client": "Orange County",
      "pt": "civic",
      "ct": "civ_c",
      "depts": [
        "cmt",
        "geotech"
      ]
    },
    {
      "slug": "oxford-preparatory-school",
      "title": "Oxford Preparatory School",
      "loc": "Granville County, NC",
      "client": "Oxford Preparatory School",
      "pt": "edu",
      "ct": "edu_c",
      "depts": [
        "landdev",
        "survey",
        "cmt",
        "geotech"
      ]
    },
    {
      "slug": "patrick-co-feasibility-study",
      "title": "Patrick County Feasibility Study",
      "loc": "Patrick County, VA",
      "client": "Patrick County",
      "pt": "planning_dt",
      "ct": "muni",
      "depts": [
        "planning"
      ]
    },
    {
      "slug": "pavement-condition-assessments",
      "title": "Pavement Condition Assessments",
      "loc": "NCDOT Divisions 5 & 7 Seven Lakes Private Subdivision",
      "client": "NCDOT",
      "pt": "roadways",
      "ct": "dot",
      "depts": [
        "maint"
      ]
    },
    {
      "slug": "piedmont-community-college-ada-improvements",
      "title": "Piedmont Community College ADA Improvements",
      "loc": "Roxboro and Yanceyville, NC",
      "client": "Piedmont Community College",
      "pt": "edu",
      "ct": "edu_c",
      "depts": [
        "arch",
        "structural"
      ]
    },
    {
      "slug": "rainbow-pediatrics",
      "title": "Rainbow Pediatrics",
      "loc": "Fayetteville, NC",
      "client": "Rainbow Pediatrics",
      "pt": "civic",
      "ct": "civ_c",
      "depts": [
        "structural"
      ]
    },
    {
      "slug": "raleigh-on-call-signal-design",
      "title": "City of Raleigh On-Call Signal Design",
      "loc": "Raleigh, NC",
      "client": "City of Raleigh",
      "pt": "traffic_its",
      "ct": "muni",
      "depts": [
        "traffic"
      ]
    },
    {
      "slug": "rdu-taxiway-rehabilitation",
      "title": "RDU Taxiway B Rehabilitation",
      "loc": "Wake County, NC",
      "client": "RDU Airport Authority",
      "pt": "roadways",
      "ct": "dot",
      "depts": [
        "survey",
        "cei"
      ]
    },
    {
      "slug": "rhetson-companies-commercial-sites",
      "title": "Rhetson Companies Commercial Sites",
      "loc": "Statewide, VA & NC",
      "client": "Rhetson Companies",
      "pt": "retail",
      "ct": "ret_c",
      "depts": [
        "landdev",
        "survey",
        "traffic"
      ]
    },
    {
      "slug": "sacred-society-day-spa",
      "title": "Sacred Society Day Spa",
      "loc": "Denver, CO",
      "client": "Sacred Society Day Spa",
      "pt": "parks",
      "ct": "ret_c",
      "depts": [
        "arch"
      ]
    },
    {
      "slug": "sandy-branch-stream-restoration",
      "title": "Sandy Branch Stream Restoration",
      "loc": "Chatham County, NC",
      "client": "NC State / Chatham County",
      "pt": "water_fp",
      "ct": "muni",
      "depts": [
        "survey"
      ]
    },
    {
      "slug": "secu-midtown-market",
      "title": "SECU Midtown Market",
      "loc": "Raleigh, NC",
      "client": "State Employees’ Credit Union (SECU)",
      "pt": "bank",
      "ct": "bank_c",
      "depts": [
        "landscape",
        "landdev",
        "arch"
      ]
    },
    {
      "slug": "sounds-colors-daycare",
      "title": "Sounds and Colors Daycare",
      "loc": "Hillsborough, NC",
      "client": "Sounds & Colors Daycare",
      "pt": "edu",
      "ct": "edu_c",
      "depts": [
        "landdev",
        "survey",
        "cmt",
        "geotech"
      ]
    },
    {
      "slug": "ss4905bm-mini-roundabout",
      "title": "SS-4905BM Mini Roundabout",
      "loc": "Durham, NC",
      "client": "NCDOT",
      "pt": "roadways",
      "ct": "dot",
      "depts": [
        "transpo",
        "survey"
      ]
    },
    {
      "slug": "state-employees-credit-union",
      "title": "State Employees' Credit Union",
      "loc": "40+ locations statewide in NC",
      "client": "State Employees’ Credit Union (SECU)",
      "pt": "bank",
      "ct": "bank_c",
      "depts": [
        "arch",
        "cmt",
        "landdev",
        "geotech",
        "survey",
        "landscape",
        "structural",
        "traffic"
      ]
    },
    {
      "slug": "stihl-warehouse-addition",
      "title": "Mid-Atlantic STIHL Warehouse Addition",
      "loc": "Hillsborough, NC",
      "client": "Mid-Atlantic STIHL",
      "pt": "ind",
      "ct": "ind_c",
      "depts": [
        "landdev",
        "arch",
        "survey",
        "geotech",
        "structural"
      ]
    },
    {
      "slug": "strasburg-downtown-revitalization",
      "title": "Strasburg Downtown Revitalization",
      "loc": "Strasburg, VA",
      "client": "Town of Strasburg",
      "pt": "planning_dt",
      "ct": "muni",
      "depts": [
        "planning"
      ]
    },
    {
      "slug": "tappahannock-downtown-revitalization",
      "title": "Tappahannock",
      "loc": "Tappahannock, VA",
      "client": "Town of Tappahannock",
      "pt": "planning_dt",
      "ct": "muni",
      "depts": [
        "planning"
      ]
    },
    {
      "slug": "tasty-8s-restaurant",
      "title": "Tasty 8's Restaurant",
      "loc": "Previously in Raleigh, NC",
      "client": "Tasty 8’s Restaurant",
      "pt": "retail",
      "ct": "ret_c",
      "depts": [
        "arch"
      ]
    },
    {
      "slug": "the-retreat-at-lake-michael",
      "title": "The Retreat at Lake Michael",
      "loc": "Mebane, NC",
      "client": "Private Developer (Mebane)",
      "pt": "res",
      "ct": "dev",
      "depts": [
        "survey",
        "landdev",
        "geotech",
        "cmt",
        "structural"
      ]
    },
    {
      "slug": "the-shortbread-lofts",
      "title": "The Shortbread Lofts",
      "loc": "Chapel Hill, NC",
      "client": "Shortbread Lofts (Chapel Hill)",
      "pt": "res",
      "ct": "dev",
      "depts": [
        "cmt",
        "geotech"
      ]
    },
    {
      "slug": "town-of-angier-sidewalk-expansion",
      "title": "Town of Angier Sidewalk Expansion",
      "loc": "Angier, NC",
      "client": "Town of Angier",
      "pt": "parks",
      "ct": "muni",
      "depts": [
        "transpo",
        "water",
        "survey"
      ]
    },
    {
      "slug": "town-of-blackstone-feasibility-study",
      "title": "Town of Blackstone Feasibility Study",
      "loc": "Blackstone, VA",
      "client": "Town of Blackstone Feasibility Study",
      "pt": "planning_dt",
      "ct": "muni",
      "depts": [
        "planning"
      ]
    },
    {
      "slug": "town-of-hillsborough-pavement-preservation",
      "title": "Hillsborough Pavement Preservation",
      "loc": "Hillsborough, NC",
      "client": "Hillsborough Pavement Preservation",
      "pt": "roadways",
      "ct": "muni",
      "depts": [
        "maint",
        "cei"
      ]
    },
    {
      "slug": "town-of-hillsborough-riverwalk",
      "title": "Town of Hillsborough Riverwalk",
      "loc": "Hillsborough, NC",
      "client": "Town of Hillsborough",
      "pt": "parks",
      "ct": "muni",
      "depts": [
        "landdev",
        "survey",
        "cei",
        "geotech",
        "cmt",
        "transpo"
      ]
    },
    {
      "slug": "town-of-smithfield-comprehensive-plan",
      "title": "Town of Smithfield Comprehensive Plan",
      "loc": "Irvington, VA",
      "client": "Town of Smithfield",
      "pt": "planning_dt",
      "ct": "muni",
      "depts": [
        "planning"
      ]
    },
    {
      "slug": "triangle-expressway-toll-nc-540",
      "title": "Triangle Expressway Toll NC-540",
      "loc": "Wake County, NC",
      "client": "NCDOT",
      "pt": "roadways",
      "ct": "dot",
      "depts": [
        "survey",
        "geotech"
      ]
    },
    {
      "slug": "tryon-ii-flex-space",
      "title": "Tryon II Flex Space",
      "loc": "Hillsborough, NC",
      "client": "Tryon II Flex Space (Hillsborough)",
      "pt": "comm",
      "ct": "dev",
      "depts": [
        "arch",
        "landdev",
        "cmt",
        "structural",
        "survey"
      ]
    },
    {
      "slug": "tupelo-junction-subdivision",
      "title": "Tupelo Junction",
      "loc": "Mebane, NC",
      "client": "Private Developer (Mebane)",
      "pt": "res",
      "ct": "dev",
      "depts": [
        "landscape",
        "landdev",
        "structural",
        "survey",
        "geotech",
        "cmt",
        "traffic"
      ]
    },
    {
      "slug": "u-6038-signal-system-upgrade",
      "title": "U-6038 Signal System Upgrade",
      "loc": "Belmont, NC",
      "client": "NCDOT",
      "pt": "traffic_its",
      "ct": "dot",
      "depts": [
        "traffic"
      ]
    },
    {
      "slug": "u5947-interchange-roundabout",
      "title": "US 64 & NC 43/48 Interchange Roundabout (U-5947)",
      "loc": "Rocky Mount, NC",
      "client": "NCDOT",
      "pt": "roadways",
      "ct": "dot",
      "depts": [
        "transpo",
        "water",
        "cmt",
        "geotech"
      ]
    },
    {
      "slug": "unc-hospitals-hillsborough-campus",
      "title": "UNC Hospitals, Hillsborough Campus",
      "loc": "Hillsborough, NC",
      "client": "UNC Hospitals",
      "pt": "civic",
      "ct": "civ_c",
      "depts": [
        "landdev",
        "survey",
        "geotech",
        "cmt"
      ]
    },
    {
      "slug": "unc-media-communications-building",
      "title": "UNC Media & Communications Building",
      "loc": "Chapel Hill, NC",
      "client": "UNC Chapel Hill",
      "pt": "edu",
      "ct": "edu_c",
      "depts": [
        "cmt"
      ]
    },
    {
      "slug": "unc-parking-deck-s1",
      "title": "UNC Parking Deck S-1",
      "loc": "Chapel Hill",
      "client": "UNC Chapel Hill",
      "pt": "edu",
      "ct": "edu_c",
      "depts": [
        "cmt"
      ]
    },
    {
      "slug": "union-street-condominiums",
      "title": "Union Street Condominiums",
      "loc": "Hillsborough, NC",
      "client": "Private Developer (Hillsborough)",
      "pt": "res",
      "ct": "dev",
      "depts": [
        "arch",
        "landdev",
        "structural",
        "survey"
      ]
    },
    {
      "slug": "valley-forge-culvert-replacement",
      "title": "Valley Forge Culvert Replacement",
      "loc": "Hillsborough, NC",
      "client": "Town of Hillsborough",
      "pt": "water_fp",
      "ct": "muni",
      "depts": [
        "cmt",
        "transpo",
        "water"
      ]
    },
    {
      "slug": "valley-forge-office-concept",
      "title": "Valley Forge Office Concept",
      "loc": "Hillsborough, NC (Proposed)",
      "client": "Private Developer (Hillsborough)",
      "pt": "comm",
      "ct": "dev",
      "depts": [
        "arch",
        "geotech",
        "landdev",
        "structural"
      ]
    },
    {
      "slug": "vaughan-building-feasibility-study",
      "title": "Vaughan Building Feasibility Study",
      "loc": "Galax, VA",
      "client": "City of Galax",
      "pt": "planning_dt",
      "ct": "muni",
      "depts": [
        "planning"
      ]
    },
    {
      "slug": "vickers-memorial-bridge-rehab",
      "title": "Earl M. Vickers Memorial Bridge Rehab",
      "loc": "Fayette and Kanawha Counties, WV",
      "client": "WVDOH",
      "pt": "bridges",
      "ct": "dot",
      "depts": [
        "coatings",
        "cei"
      ]
    },
    {
      "slug": "village-point-lake-greenway",
      "title": "Village Point Lake Greenway",
      "loc": "Village of Clemmons, NC",
      "client": "Village of Clemmons",
      "pt": "parks",
      "ct": "muni",
      "depts": [
        "cei",
        "cmt"
      ]
    },
    {
      "slug": "wake-county-justice-center",
      "title": "Wake County Justice Center",
      "loc": "Wake County, NC",
      "client": "Wake County",
      "pt": "civic",
      "ct": "civ_c",
      "depts": [
        "structural"
      ]
    },
    {
      "slug": "walkers-funeral-home-of-mebane",
      "title": "Walker's Funeral Home of Mebane",
      "loc": "Mebane, NC",
      "client": "Walker’s Funeral Home",
      "pt": "retail",
      "ct": "ret_c",
      "depts": [
        "arch",
        "landdev",
        "geotech",
        "survey"
      ]
    },
    {
      "slug": "waterstone-community-restroom-facility",
      "title": "Waterstone Community Restroom Facility",
      "loc": "Hillsborough, NC",
      "client": "Waterstone Mixed-Use Development",
      "pt": "parks",
      "ct": "dev",
      "depts": [
        "arch",
        "cei"
      ]
    },
    {
      "slug": "western-wake-freeway",
      "title": "Western Wake Freeway",
      "loc": "Wake County, NC",
      "client": "NCDOT",
      "pt": "roadways",
      "ct": "dot",
      "depts": [
        "cei"
      ]
    },
    {
      "slug": "wtcc-central-energy-plant",
      "title": "WTCC Central Energy Plant",
      "loc": "Wendell, NC",
      "client": "Wake Tech Community College",
      "pt": "edu",
      "ct": "edu_c",
      "depts": [
        "cmt",
        "geotech"
      ]
    },
    {
      "slug": "wtcc-public-safety-simulation-complex",
      "title": "WTCC Public Safety Simulation Complex",
      "loc": "Wendell, NC",
      "client": "Wake Tech Community College",
      "pt": "edu",
      "ct": "edu_c",
      "depts": [
        "cmt",
        "geotech"
      ]
    },
    {
      "slug": "wvdoh-district-5-cei-on-call",
      "title": "WVDOH District 5 CEI On-Call",
      "loc": "District 5, WV",
      "client": "WVDOH",
      "pt": "bridges",
      "ct": "dot",
      "depts": [
        "cei"
      ]
    },
    {
      "slug": "wvdoh-i-81-exit-5-interchange-inwood-phase-2",
      "title": "WVDOH I-81 Exit 5 Interchange/Inwood Phase 2",
      "loc": "Berkeley County, WV",
      "client": "WVDOH",
      "pt": "bridges",
      "ct": "dot",
      "depts": [
        "cei"
      ]
    }
  ],
  "facts": {
    "projectCount": 146,
    "departmentCount": 15,
    "projectTypeCount": 13,
    "clientTypeCount": 8,
    "crossSellCount": 59,
    "crossSellPercent": 40,
    "publicProjectCount": 79,
    "privateSpotlightPercent": 61,
    "landDevelopmentCrossSellPercent": 83,
    "bankCrossSellPercent": 100,
    "breadAndButterMinProjects": 12,
    "crossSellWinnerMinRate": 0.5
  }
};

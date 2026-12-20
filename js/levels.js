(function (root) {
  const D = root.SUMMIT_DATA;
  const dept = Object.fromEntries(D.departments.map((d) => [d.id, d]));
  const pt = Object.fromEntries(D.projectTypes.map((p) => [p.id, p]));
  const ct = Object.fromEntries(D.clientTypes.map((c) => [c.id, c]));
  const proj = Object.fromEntries(D.projects.map((p) => [p.slug, p]));

  function deptNames(ids) {
    return ids.map((id) => dept[id].name).join(", ");
  }

  function q(prompt, choices, answer, explain) {
    return { prompt, choices, answer, explain };
  }

  const mazeLabel = {
    survey: "Surveying",
    cmt: "CMT & SI",
    landdev: "Land Dev",
    geotech: "Geotech",
    structural: "Structural",
    arch: "Architecture",
    cei: "CEI",
    transpo: "Transport",
    traffic: "Traffic",
    planning: "Planning",
    landscape: "Landscape",
    water: "Water Res",
    maint: "Maintenance",
    coatings: "Coatings",
    spc: "Stormwater"
  };

  function mcqLevel(id, title, focus, questions) {
    return { id, type: "mcq", title, focus, questions };
  }

  const levels = [
    mcqLevel(1, "Meet the Departments", "What Summit's teams actually do", [
      q("Which department measures and maps land and structures, including ALTA surveys, plats, and drone surveys?",
        ["Surveying & Geomatics", "Planning", "Industrial Coatings", "Traffic/ITS Systems"],
        "Surveying & Geomatics",
        "Surveying & Geomatics measures and maps land and structures: boundaries, topography, ALTA surveys, plats, drone surveys, 3D laser scanning, and construction staking verification."),
      q("Which department is Summit's #1 most-used discipline across the portfolio?",
        ["Surveying & Geomatics", "Architecture", "Planning", "Maintenance Management"],
        "Surveying & Geomatics",
        "The flow map calls Surveying & Geomatics Summit's #1 most-used discipline. Accurate survey data is the starting line that feeds Land Development, Transportation, Architecture, and Water Resources."),
      q("What does CMT & Special Inspections do during construction?",
        ["Tests soils, concrete, steel, masonry, and fireproofing, and performs code-required special inspections", "Writes comprehensive plans and zoning updates", "Designs traffic signals and broadband fiber routes", "Paints bridge steel"],
        "Tests soils, concrete, steel, masonry, and fireproofing, and performs code-required special inspections",
        "CMT & Special Inspections tests those materials during construction and performs code-required special inspections backed by an AASHTO-accredited lab."),
      q("Land Development is described as Summit's #1 cross-sell engine. What share of its featured projects involve 3+ departments?",
        ["83%", "40%", "61%", "100%"],
        "83%",
        "83% of Land Development's featured projects involve 3+ Summit departments, turning an early due diligence study into full multi-discipline delivery."),
      q("Which department investigates soil and rock with three in-house drill rigs?",
        ["Geotechnical Engineering", "Water Resources", "Maintenance Management", "Landscape Architecture"],
        "Geotechnical Engineering",
        "Geotechnical Engineering investigates soil and rock with three in-house drill rigs, designs foundations, and performs Phase I Environmental Site Assessments."),
      q("How many departments does the portfolio flow map list?",
        ["15", "13", "8", "146"],
        "15",
        "The flow map lists 15 Summit departments, 13 project types, 8 client industries, and 146 summitde.com projects.")
    ]),
    {
      id: 2,
      type: "match",
      title: "Match the Work",
      focus: "Pair each department with what it does",
      prompt: "Match each department to the work it performs.",
      pairs: [
        { left: "Architecture", right: "Designs buildings from concept through construction administration", explain: "Architecture covers new construction, renovations, adaptive reuse, prototype programs, interiors, and 3D renders." },
        { left: "Planning", right: "Comprehensive plans, zoning/UDO updates, and downtown revitalization", explain: "Planning also handles feasibility studies and grant preparation for towns and counties." },
        { left: "Traffic/ITS Systems", right: "Signal design, ITS, broadband fiber routing, and traffic impact analyses", explain: "Traffic/ITS Systems supports municipalities, DOTs, and private developments that need traffic studies to get permitted." },
        { left: "Water Resources", right: "Floodplain mapping, FEMA No-Rise hydraulics, and dam breach analysis", explain: "Water Resources also performs hydraulic and hydrologic modeling and stormwater drainage work." }
      ]
    },
    {
      id: 3,
      type: "maze",
      title: "Survey Starting Line",
      focus: "Steer the maze and collect the right department",
      brief: "Collect the department that belongs on this route, then reach EXIT. A wrong token costs points and teaches the correction.",
      maze: {
        cols: 9,
        rows: 11,
        seed: 11,
        required: [
          { id: "survey", label: "Surveying", explain: "Surveying & Geomatics is the department that measures and maps land and structures." }
        ],
        decoys: [
          { id: "planning", label: "Planning", explain: "Planning writes comprehensive plans, zoning updates, and downtown revitalization work. It does not measure and map land." },
          { id: "coatings", label: "Coatings", explain: "Industrial Coatings inspects protective coatings on steel and concrete, primarily bridges." },
          { id: "traffic", label: "Traffic", explain: "Traffic/ITS Systems handles signals, ITS, fiber routing, and traffic impact analyses." }
        ]
      }
    },
    mcqLevel(4, "Who Leads the Team", "Department leads named in the source", [
      q("Who is named as Survey Department Manager?",
        ["Valerie Welbourn", "Anne Darby", "Greg Fuller", "Tim Guadagno"],
        "Valerie Welbourn",
        "Valerie Welbourn is listed as Survey Department Manager. Other pages also list Brantley Wells, PLS and Brendan Flannery, PLS, PMP."),
      q("Who is the Planning Department Manager?",
        ["Anne Darby, AICP", "Michael Celauro, AIA", "Spencer Merritt, PE", "Patrick Sullivan"],
        "Anne Darby, AICP",
        "Anne Darby, AICP, is the Planning Department Manager."),
      q("Who is Principal Architect?",
        ["Michael Celauro, AIA, NCARB", "Tim Guadagno, PLA", "Anthony Rentz, PE", "Steve Fenton, PE"],
        "Michael Celauro, AIA, NCARB",
        "Michael Celauro, AIA, NCARB, is Principal Architect."),
      q("Who manages Traffic/ITS Systems?",
        ["Greg Fuller, PE", "Ken Ashe, PE", "Rob Cousins, PE", "Jonathan Arnold, PE"],
        "Greg Fuller, PE",
        "Greg Fuller, PE, is the Traffic/ITS Systems Department Manager."),
      q("Industrial Coatings has which lead listed on the website?",
        ["Not listed on website", "Patrick Sullivan", "Ken Ashe", "Wendy Bruss"],
        "Not listed on website",
        "The flow map lists the Industrial Coatings lead as Not listed on website."),
      q("Who leads Stormwater Planning & Compliance?",
        ["Patrick Sullivan, CPESC, CESSWI", "Brandon Johnson, PE", "Mike Lear, PG", "Ben Jackson"],
        "Patrick Sullivan, CPESC, CESSWI",
        "Patrick Sullivan, CPESC, CESSWI, is the Stormwater Planning & Compliance Department Manager.")
    ]),
    {
      id: 5,
      type: "connect",
      title: "Department to Project Type",
      focus: "Connect teams to work they actually appear on",
      prompt: "Connect each department to a project type it serves on the published portfolio.",
      pairs: [
        { left: "Planning", right: "Planning & Revitalization", explain: "Planning appears on 16 of the Planning & Revitalization projects in the flow-map data, more than on any other project type." },
        { left: "Traffic/ITS Systems", right: "Traffic Signals & ITS/Fiber", explain: "All 9 Traffic Signals & ITS/Fiber projects in the portfolio include Traffic/ITS Systems." },
        { left: "Transportation Design", right: "Roadways & Intersections", explain: "Transportation Design is a core department on roadway projects such as widenings, turn lanes, and roundabouts." },
        { left: "Architecture", right: "Retail, ABC & Hospitality", explain: "Architecture appears on many retail and hospitality projects, including ABC stores, restaurants, and commercial pads." }
      ]
    },
    {
      id: 6,
      type: "maze",
      title: "Gate Check: Department Facts",
      focus: "Answer each gate correctly to open the path",
      brief: "Each gate asks a department question. A wrong answer costs points and shows the correct fact. The exit opens only after every gate is answered correctly.",
      maze: {
        cols: 9,
        rows: 11,
        seed: 23,
        required: [],
        decoys: [],
        gates: [
          {
            prompt: "Which department designs roads from highways and interchanges to roundabouts, sidewalks, and greenways?",
            choices: ["Transportation Design", "Planning", "Industrial Coatings"],
            answer: "Transportation Design",
            explain: "Transportation Design covers roadway design from multi-lane highways and interchanges to roundabouts, turn lanes, sidewalks, greenways, and streetscapes."
          },
          {
            prompt: "Which department was added in 2023 for construction stormwater and erosion-control compliance?",
            choices: ["Stormwater Planning & Compliance", "Water Resources", "Maintenance Management"],
            answer: "Stormwater Planning & Compliance",
            explain: "Stormwater Planning & Compliance was added in 2023 to keep developers, contractors, and solar builders free of permit violations, fines, and stop-work orders."
          },
          {
            prompt: "Which department protects public owners during construction and helps speed NCDOT and federal grant reimbursements?",
            choices: ["Construction Services (CEI)", "Landscape Architecture", "Surveying & Geomatics"],
            answer: "Construction Services (CEI)",
            explain: "Construction Services (CEI) provides construction engineering and inspection, construction management, bid administration, and contractor staking verification."
          }
        ]
      }
    },
    mcqLevel(7, "Thirteen Project Types", "What each project type covers", [
      q("Which project type includes highway widenings, expressways, turn lanes, and roundabouts?",
        ["Roadways & Intersections", "Bridges & Structures", "Traffic Signals & ITS/Fiber", "Parks, Greenways & Sidewalks"],
        "Roadways & Intersections",
        "Roadways & Intersections covers highway widenings, expressways, turn lanes, roundabouts, pavement preservation, and on-call roadway engineering."),
      q("Credit Union & Bank Branches includes which of these?",
        ["Multi-site credit union branch prototypes and flagship bank headquarters", "Only ATM kiosks", "County ABC warehouses", "FEMA culvert replacements"],
        "Multi-site credit union branch prototypes and flagship bank headquarters",
        "That project type covers multi-site credit union branch prototypes (45+ SECU sites) and flagship bank headquarters."),
      q("Which project type is the highest-volume type on the 146-project map?",
        ["Roadways & Intersections", "Planning & Revitalization", "Parks, Greenways & Sidewalks", "Credit Union & Bank Branches"],
        "Roadways & Intersections",
        "Roadways & Intersections has 24 published projects, the most of any project type. The flow map marks a project type as Bread & Butter when it has at least 12 projects."),
      q("K–12 & Higher Education includes which campuses?",
        ["Public, charter, and private K–12 campuses, community colleges, and UNC/NC State buildings", "Only private daycare centers", "Only highway rest areas", "Only bank branches"],
        "Public, charter, and private K–12 campuses, community colleges, and UNC/NC State buildings",
        "That is the flow map's description of K–12 & Higher Education."),
      q("How many project types does the flow map use?",
        ["13", "15", "8", "3"],
        "13",
        "The portfolio is classified into 13 project types."),
      q("Water, Culverts & Floodplains includes which work?",
        ["FEMA-regulated culvert replacements, stream restorations, wetland parks, and floodplain modeling", "Traffic signal upgrades", "Bank prototype branches", "ABC store architecture only"],
        "FEMA-regulated culvert replacements, stream restorations, wetland parks, and floodplain modeling",
        "That is the project-type description on the flow map.")
    ]),
    {
      id: 8,
      type: "match",
      title: "Project Type Cards",
      focus: "Match project types to their descriptions",
      prompt: "Match each project type to its description.",
      pairs: [
        { left: "Residential & Subdivisions", right: "Single-family subdivisions, townhomes, condominiums, and apartments", explain: "That is the Residential & Subdivisions description." },
        { left: "Civic, Public Safety & Health", right: "Justice centers, police and fire stations, EOCs, hospitals, and rest areas", explain: "That is the Civic, Public Safety & Health description." },
        { left: "Industrial & Warehouses", right: "Manufacturing plants, aerospace and pharma expansions, and distribution warehouses", explain: "That is the Industrial & Warehouses description." },
        { left: "Commercial & Mixed-Use", right: "Class-A office towers, parking decks, flex space, and mixed-use developments", explain: "That is the Commercial & Mixed-Use description." }
      ]
    },
    mcqLevel(9, "Who Buys the Work", "Client industries and pitches", [
      q("How many client and industry types does the flow map use?",
        ["8", "15", "13", "3"],
        "8",
        "The eight client types are grouped into private, institutional, and public market lenses."),
      q("Which client group is pitched as a 100% multi-team cross-sell market?",
        ["Credit Unions & Banks", "Municipalities & Counties", "State DOTs & Transit", "Civic, Public Safety & Health"],
        "Credit Unions & Banks",
        "The pitch for Credit Unions & Banks is: 100% multi-team cross-sell: SECU Architect of Record across 45+ NC sites plus full-service bank headquarters."),
      q("The municipal pitch says Summit should start with what, then expand?",
        ["Planning, pavement, or sidewalk assessments, then design and inspection", "Only bridge coatings", "Only bank prototypes", "Only solar site design"],
        "Planning, pavement, or sidewalk assessments, then design and inspection",
        "Municipalities & Counties: 700+ municipal projects—start with planning, pavement, or sidewalk assessments and expand into design and inspection."),
      q("Which market lens includes Private Developers, Commercial, and Retail?",
        ["Private", "Institutional", "Public", "None"],
        "Private",
        "Private Developers & Mixed-Use, Retail/ABC/Hospitality, and Industrial & Manufacturing sit in the private market. The spotlight label on the flow map is Private Developers, Commercial & Retail."),
      q("Schools & Universities are pitched with fluency in which office's scheduling and submittals?",
        ["State Construction Office (SCO)", "FEMA", "NCDOT Division 2 only", "ABC Board"],
        "State Construction Office (SCO)",
        "The schools pitch cites 200+ educational projects and deep State Construction Office (SCO) scheduling and submittal fluency."),
      q("Public infrastructure accounts for how many of the 146 projects?",
        ["79", "59", "36", "31"],
        "79",
        "The flow map takeaway says public infrastructure drives Summit's highest project volume: 79 of 146 projects.")
    ]),
    {
      id: 10,
      type: "maze",
      title: "ABC Retail Store Run",
      focus: "Collect the departments that worked on a real project",
      brief: "Collect the departments that worked on ABC Retail Store in Hillsborough, then exit. The maze will not mark which tokens belong.",
      maze: {
        cols: 9,
        rows: 11,
        seed: 41,
        required: proj["abc-retail-store"].depts.map((id) => ({
          id,
          label: mazeLabel[id],
          explain: dept[id].name + " is on the ABC Retail Store project in Hillsborough for the Orange County ABC Board."
        })),
        decoys: ["planning", "coatings", "maint"].map((id) => ({
          id,
          label: mazeLabel[id],
          explain: dept[id].name + " is not listed on the ABC Retail Store project. That project used " + deptNames(proj["abc-retail-store"].depts) + "."
        }))
      }
    },
    mcqLevel(11, "Named Projects", "Real summitde.com projects", [
      q("State Employees' Credit Union is listed with how many Summit departments?",
        ["8", "3", "1", "5"],
        "8",
        "SECU, spanning 40+ locations statewide in NC, lists Architecture, CMT, Land Development, Geotechnical, Surveying, Landscape Architecture, Structural, and Traffic/ITS."),
      q("Morganton Savings Bank is in which city?",
        ["Morganton, NC", "Raleigh, NC", "Durham, NC", "Charlotte, NC"],
        "Morganton, NC",
        "Morganton Savings Bank is a Morganton, NC project for Morganton Savings Bank."),
      q("Which departments are listed on Honda Aerospace Engine Plant?",
        ["Structural Engineering only", "Architecture and Landscape Architecture", "Planning and Traffic/ITS", "CEI and Coatings"],
        "Structural Engineering only",
        "Honda Aerospace Engine Plant in Alamance County for Honda Aero Inc. lists Structural Engineering."),
      q("NCDOT Complete 540 in Wake County includes Industrial Coatings plus which other departments?",
        ["CEI, CMT, and Traffic/ITS", "Planning and Landscape", "Architecture only", "Water Resources and Planning"],
        "CEI, CMT, and Traffic/ITS",
        "NCDOT Complete 540 lists Construction Services (CEI), Industrial Coatings, CMT & Special Inspections, and Traffic/ITS Systems."),
      q("Odyssey Drive Culvert Replacement in Durham lists which department?",
        ["Water Resources", "Architecture", "Planning", "Industrial Coatings"],
        "Water Resources",
        "Odyssey Drive Culvert Replacement for the City of Durham lists Water Resources."),
      q("Stormwater Planning & Compliance currently has how many featured project pages on summitde.com?",
        ["0", "15", "41", "3"],
        "0",
        "The department was added in 2023 and has 0 featured project pages yet. The Land Development page notes SWPPP and E&S monitoring on the Water Strider, Watlington, and Pleasant Hill solar sites.")
    ]),
    {
      id: 12,
      type: "order",
      title: "Starting Lines",
      focus: "Order handoffs the flow map actually describes",
      prompt: "Put these source-backed steps in the order the flow map describes. Survey is the starting line. Geotechnical work hands off later. CMT happens during construction.",
      items: [
        { id: "survey", label: "Surveying & Geomatics collects the starting-line data", explain: "Survey data is the starting line that feeds Land Development, Transportation, Architecture, and Water Resources." },
        { id: "geotech", label: "Geotechnical Engineering investigates soil and rock", explain: "Geotechnical work catches subsurface issues early and hands off to Structural Engineering and CMT/SI during construction." },
        { id: "cmt", label: "CMT & Special Inspections tests materials during construction", explain: "CMT tests soils, concrete, steel, masonry, and fireproofing during construction." }
      ],
      order: ["survey", "geotech", "cmt"]
    },
    {
      id: 13,
      type: "connect",
      title: "Client Pitches",
      focus: "Connect each client group to its pitch",
      prompt: "Connect each client group to the pitch written for it.",
      pairs: [
        { left: "State DOTs & Transit", right: "Geotech and roadway/bridge design through Prime CEI, maintenance, and coatings", explain: ct.dot.pitch },
        { left: "Retail, ABC & Hospitality", right: "400+ retail projects and a niche in ABC Board stores and warehouses", explain: ct.ret_c.pitch },
        { left: "Industrial & Manufacturing", right: "Fast-turn structural, site, architectural, and geotechnical support", explain: ct.ind_c.pitch },
        { left: "Civic, Public Safety & Health", right: "Repeat partner for counties, public safety facilities, and UNC Hospitals", explain: ct.civ_c.pitch }
      ]
    },
    {
      id: 14,
      type: "maze",
      title: "Bank Branch Gates",
      focus: "Open gates with credit-union and bank facts",
      brief: "Answer each gate. Credit union and bank projects are a cross-sell market, and the named projects have specific department lists.",
      maze: {
        cols: 9,
        rows: 11,
        seed: 57,
        required: [],
        decoys: [],
        gates: [
          {
            prompt: "What cross-sell rate does the flow map give Credit Union & Bank branch projects?",
            choices: ["100%", "61%", "40%", "83%"],
            answer: "100%",
            explain: "Credit Union & Bank branches are a 100% cross-sell market: every published project in that group uses 3+ departments."
          },
          {
            prompt: "SECU Midtown Market in Raleigh lists which three departments?",
            choices: ["Landscape, Land Development, and Architecture", "CEI, Coatings, and Maintenance", "Planning, Traffic, and Water Resources", "Survey only"],
            answer: "Landscape, Land Development, and Architecture",
            explain: "SECU Midtown Market lists Landscape Architecture, Land Development, and Architecture."
          },
          {
            prompt: "Morganton Savings Bank includes Architecture, Landscape, Geotechnical, Structural, and which fifth department?",
            choices: ["CMT & Special Inspections", "Planning", "Industrial Coatings", "Maintenance Management"],
            answer: "CMT & Special Inspections",
            explain: "Morganton Savings Bank lists Architecture, Landscape Architecture, Geotechnical Engineering, Structural Engineering, and CMT & Special Inspections."
          }
        ]
      }
    },
    mcqLevel(15, "Cross-Sell Math", "The rates John highlighted", [
      q("What share of Summit's 146-project portfolio pulls in 3+ departments?",
        ["40%", "61%", "83%", "100%"],
        "40%",
        "59 of 146 projects use 3+ departments, which the portfolio summary rounds to 40%."),
      q("Private Developers, Commercial & Retail are cited at what cross-sell rate?",
        ["61%", "40%", "83%", "100%"],
        "61%",
        "The flow map takeaway says Private Developers, Commercial & Retail have a 61% cross-sell rate."),
      q("Land Development's featured projects are what percent cross-sell?",
        ["83%", "61%", "40%", "12%"],
        "83%",
        "Land Development is Summit's #1 cross-sell engine: 83% of its featured projects involve 3+ departments."),
      q("Credit Union & Bank branches have what cross-sell rate?",
        ["100%", "61%", "50%", "40%"],
        "100%",
        "All 3 Credit Union & Bank branch projects use 3+ departments."),
      q("A project counts as cross-sell on the flow map when it involves how many departments?",
        ["3 or more", "2 or more", "5 or more", "All 15"],
        "3 or more",
        "The focus lens is Cross-Sell (3+ Depts). Bread & Butter is the high-volume lens."),
      q("The flow map marks a project type Bread & Butter when it has at least how many projects?",
        ["12", "3", "40", "8"],
        "12",
        "Bread & Butter means high volume: at least 12 projects. A Cross-Sell Winner has at least 50% of its projects using 3+ departments.")
    ]),
    {
      id: 16,
      type: "multi",
      title: "SECU Department List",
      focus: "Select every department on the statewide SECU program",
      prompt: "Select every department listed on State Employees' Credit Union.",
      choices: D.departments.map((d) => d.name),
      answers: proj["state-employees-credit-union"].depts.map((id) => dept[id].name),
      explain: "State Employees' Credit Union lists " + deptNames(proj["state-employees-credit-union"].depts) + ". It is the portfolio's widest department combination, with 8 teams."
    },
    {
      id: 17,
      type: "maze",
      title: "Morganton Savings Maze",
      focus: "Collect the five departments on Morganton Savings Bank",
      brief: "Collect the departments listed on Morganton Savings Bank, then exit. The maze will not mark which tokens belong.",
      maze: {
        cols: 9,
        rows: 13,
        seed: 73,
        required: proj["morganton-savings-bank"].depts.map((id) => ({
          id,
          label: mazeLabel[id],
          explain: dept[id].name + " worked on Morganton Savings Bank."
        })),
        decoys: ["planning", "coatings"].map((id) => ({
          id,
          label: mazeLabel[id],
          explain: dept[id].name + " is not on Morganton Savings Bank. The listed departments are " + deptNames(proj["morganton-savings-bank"].depts) + "."
        }))
      }
    },
    {
      id: 18,
      type: "match",
      title: "Lead Roll Call",
      focus: "Match leaders to departments",
      prompt: "Match each person to the department the source names them with.",
      pairs: [
        { left: "Spencer Merritt, PE", right: "Transportation Design", explain: "Spencer Merritt, PE, is Transportation Design Department Manager." },
        { left: "Tim Guadagno, PLA", right: "Landscape Architecture", explain: "Tim Guadagno, PLA, is Principal Landscape Architect." },
        { left: "Ken Ashe, PE, PMP", right: "Water Resources", explain: "Ken Ashe, PE, PMP, is Water Resources Manager. Some pages also list David Markwood, PE." },
        { left: "Brandon Johnson, PE", right: "Land Development", explain: "Brandon Johnson, PE, is Civil Engineering Dept. Manager. Russ Davis, PE, and Matt Hastings, PE, are also named with Land Development." },
        { left: "Steve Fenton, PE, MSI", right: "CMT/SI and Geotechnical", explain: "Steve Fenton, PE, MSI, is CMT/SI & Geotechnical Dept. Manager." }
      ]
    },
    mcqLevel(19, "Spotlights and Volume", "Market filters and bread-and-butter work", [
      q("Which spotlight does the flow map use for private work?",
        ["Private Developers, Commercial & Retail", "Municipalities, DOTs & Public Infrastructure", "Credit Unions, Banks, Schools & Civic", "Industrial Coatings only"],
        "Private Developers, Commercial & Retail",
        "The market spotlight labels are Private Developers, Commercial & Retail; Credit Unions, Banks, Schools & Civic; and Municipalities, DOTs & Public Infrastructure."),
      q("Which client groups sit in the institutional spotlight?",
        ["Credit unions, banks, schools, and civic clients", "Only NCDOT", "Only private developers", "Only ABC boards"],
        "Credit unions, banks, schools, and civic clients",
        "The institutional spotlight is Credit Unions, Banks, Schools & Civic."),
      q("Which project type is Bread & Butter by volume and also a cross-sell winner?",
        ["Retail, ABC & Hospitality", "Roadways & Intersections", "Planning & Revitalization", "Civic, Public Safety & Health"],
        "Retail, ABC & Hospitality",
        "Retail, ABC & Hospitality has 12 projects, so it is Bread & Butter, and 8 of those 12 use 3+ departments, a 67% cross-sell rate."),
      q("Roadways & Intersections is high volume. Is it a cross-sell winner at the 50% threshold?",
        ["No. 9 of 24 roadway projects use 3+ departments", "Yes. Every roadway project uses 3+ departments", "Yes. 83% of roadway projects cross-sell", "No. It has fewer than 12 projects"],
        "No. 9 of 24 roadway projects use 3+ departments",
        "Roadways & Intersections has 24 projects, so it is Bread & Butter, but only 9 use 3+ departments, a 38% rate, below the 50% Cross-Sell Winner line."),
      q("Residential & Subdivisions has a high cross-sell rate. How many published projects does it have?",
        ["10", "24", "3", "18"],
        "10",
        "Residential & Subdivisions has 10 projects, so it is below the Bread & Butter volume line of 12, even though 9 of those 10 use 3+ departments."),
      q("The Bread & Butter focus lens keeps project types with at least how many projects?",
        ["12", "3", "1", "50"],
        "12",
        "On the flow map, Bread & Butter means a project type with at least 12 projects.")
    ]),
    {
      id: 20,
      type: "connect",
      title: "Project to Client",
      focus: "Connect real projects to the client named on the page",
      prompt: "Connect each project to its client.",
      pairs: [
        { left: "Honda Aerospace Engine Plant", right: "Honda Aero Inc.", explain: "Honda Aerospace Engine Plant in Alamance County lists Honda Aero Inc." },
        { left: "Discovery Charter School", right: "Discovery Charter School", explain: "Discovery Charter School in Durham lists Discovery Charter School as the client." },
        { left: "NC Wetland Park at Walnut Creek", right: "City of Raleigh", explain: "NC Wetland Park at Walnut Creek is a City of Raleigh project." },
        { left: "Earl M. Vickers Memorial Bridge Rehab", right: "WVDOH", explain: "The Vickers bridge rehab in Fayette and Kanawha Counties, WV, lists WVDOH and used Industrial Coatings and CEI." }
      ]
    },
    {
      id: 21,
      type: "maze",
      title: "Cross-Sell Gates",
      focus: "Use rates and department pairings to open the path",
      brief: "Three harder gates. Wrong answers cost points and explain the portfolio fact.",
      maze: {
        cols: 11,
        rows: 13,
        seed: 89,
        required: [],
        decoys: [],
        gates: [
          {
            prompt: "Which department's why-it-matters note says it pairs heavily with Geotechnical and Land Development?",
            choices: ["CMT & Special Inspections", "Planning", "Industrial Coatings"],
            answer: "CMT & Special Inspections",
            explain: "CMT & Special Inspections pairs heavily with Geotechnical and Land Development for multi-team wins."
          },
          {
            prompt: "Which department is called the starting line that feeds Land Development, Transportation, Architecture, and Water Resources?",
            choices: ["Surveying & Geomatics", "Maintenance Management", "Architecture"],
            answer: "Surveying & Geomatics",
            explain: "Surveying & Geomatics is the starting line. Accurate survey data feeds those four departments."
          },
          {
            prompt: "Private Developers & Mixed-Use are pitched as a high cross-sell market that can turn what early assignment into wider work?",
            choices: ["Due diligence or survey", "Only bridge coatings", "Only pavement ratings", "Only bank interiors"],
            answer: "Due diligence or survey",
            explain: "The private-developer pitch: turn an early due diligence or survey assignment into full site, structural, landscape, and CMT/SI work."
          }
        ]
      }
    },
    {
      id: 22,
      type: "multi",
      title: "Tupelo Junction Crew",
      focus: "Select the departments on a 7-team residential project",
      prompt: "Select every department listed on Tupelo Junction in Mebane.",
      choices: D.departments.map((d) => d.name),
      answers: proj["tupelo-junction-subdivision"].depts.map((id) => dept[id].name),
      explain: "Tupelo Junction for a private developer in Mebane lists " + deptNames(proj["tupelo-junction-subdivision"].depts) + "."
    },
    mcqLevel(23, "Specialties and Gaps", "Coatings, compliance, and maintenance", [
      q("Industrial Coatings inspection covers which activities?",
        ["Abrasive blasting, surface profile, paint mixing, and dry film thickness", "ALTA surveys and plats", "Zoning ordinance updates", "Traffic impact analyses"],
        "Abrasive blasting, surface profile, paint mixing, and dry film thickness",
        "Industrial Coatings inspects protective coatings on steel and concrete structures, primarily bridges, covering those activities."),
      q("Which certifications are named for Industrial Coatings inspectors?",
        ["NACE, SSPC, and AMPP", "AICP only", "AIA and NCARB", "PLS and PMP only"],
        "NACE, SSPC, and AMPP",
        "NACE, SSPC, and AMPP-certified inspectors extend bridge service life at a fraction of replacement cost."),
      q("Maintenance Management work includes which of these?",
        ["Pavement condition assessments, GIS inventories, and CCTV stormwater pipe inspections", "Bank prototype architecture", "Phase I ESAs only", "Downtown rezoning hearings only"],
        "Pavement condition assessments, GIS inventories, and CCTV stormwater pipe inspections",
        "Maintenance Management also covers sidewalk/ADA ratings, Payver AI dashcam analysis, and disaster debris monitoring."),
      q("Who is named Transportation Maintenance Manager?",
        ["Jonathan Arnold, PE", "Greg Fuller, PE", "Anne Darby, AICP", "Michael Celauro"],
        "Jonathan Arnold, PE",
        "Jonathan Arnold, PE, is Transportation Maintenance Manager. Some pages also list Scott Capps, PE."),
      q("Stormwater Planning & Compliance work includes which items?",
        ["SWPPPs, NPDES inspections, flocculant testing, and permitting audits", "Bridge coatings thickness only", "Bank interiors", "NBIS inspections only"],
        "SWPPPs, NPDES inspections, flocculant testing, and permitting audits",
        "The department also handles lots-only homebuilder packages."),
      q("Which two published projects list Industrial Coatings?",
        ["NCDOT Complete 540 and Earl M. Vickers Memorial Bridge Rehab", "SECU and Morganton Savings Bank", "Honda Aerospace and Baxter North", "Cape Carteret plan and UDO"],
        "NCDOT Complete 540 and Earl M. Vickers Memorial Bridge Rehab",
        "Those are the only two of the 146 projects that list Industrial Coatings.")
    ]),
    {
      id: 24,
      type: "maze",
      title: "Riverwalk Collection",
      focus: "Collect the six departments on the Hillsborough Riverwalk",
      brief: "Collect the departments listed on the Town of Hillsborough Riverwalk, then exit. The maze will not mark which tokens belong.",
      maze: {
        cols: 11,
        rows: 13,
        seed: 101,
        required: proj["town-of-hillsborough-riverwalk"].depts.map((id) => ({
          id,
          label: mazeLabel[id],
          explain: dept[id].name + " is listed on the Town of Hillsborough Riverwalk."
        })),
        decoys: ["arch", "planning", "coatings"].map((id) => ({
          id,
          label: mazeLabel[id],
          explain: dept[id].name + " is not listed on the Town of Hillsborough Riverwalk. The project used " + deptNames(proj["town-of-hillsborough-riverwalk"].depts) + "."
        }))
      }
    },
    mcqLevel(25, "Project Files", "Locations, clients, and department lists", [
      q("1000 Social Office Building & Parking Garage is in which city?",
        ["Raleigh, NC", "Hillsborough, NC", "Durham, NC", "Mebane, NC"],
        "Raleigh, NC",
        "That commercial project is in Raleigh for 1000 Social / Midtown Exchange and lists Architecture, CMT, Geotechnical, and Surveying."),
      q("Eno River Academy lists how many departments?",
        ["5", "1", "8", "2"],
        "5",
        "Eno River Academy in Orange County lists CMT, Geotechnical, Land Development, Structural, and Surveying."),
      q("Which client is named on Highway 55 Turn Lane Addition?",
        ["Town of Holly Springs", "NCDOT", "City of Raleigh", "Orange County ABC Board"],
        "Town of Holly Springs",
        "Highway 55 Turn Lane Addition in Holly Springs lists the Town of Holly Springs and five departments: Transportation, Water Resources, Surveying, Traffic/ITS, and Geotechnical."),
      q("Mid-Atlantic STIHL Warehouse Addition lists which departments?",
        ["Land Development, Architecture, Surveying, Geotechnical, and Structural", "Planning only", "CEI and Coatings", "Traffic/ITS only"],
        "Land Development, Architecture, Surveying, Geotechnical, and Structural",
        "That Hillsborough industrial project for Mid-Atlantic STIHL lists those five departments."),
      q("UNC Hospitals, Hillsborough Campus lists which departments?",
        ["Land Development, Surveying, Geotechnical, and CMT", "Architecture and Landscape only", "Planning and Traffic", "Maintenance and Coatings"],
        "Land Development, Surveying, Geotechnical, and CMT",
        "The UNC Hospitals Hillsborough campus project lists those four departments."),
      q("Mable C. Smith Community Center in Fayetteville lists how many departments?",
        ["7", "2", "8", "1"],
        "7",
        "The City of Fayetteville community center lists Architecture, Structural, Landscape, Geotechnical, Surveying, Land Development, and CMT.")
    ]),
    {
      id: 26,
      type: "order",
      title: "Doors Into the Work",
      focus: "Order source-backed entry points and follow-on work",
      prompt: "Order these statements to match the flow map: Planning is often the first door into a municipality; Maintenance assessments open later design and inspection work; CEI protects the owner during construction.",
      items: [
        { id: "planning", label: "Planning is often the first door into a municipality", explain: "Planning is often the very first door into a municipality, including grants, comprehensive plans, and zoning updates." },
        { id: "maint", label: "Maintenance assessments open the door to design, paving, and inspection", explain: "Low-friction assessment projects give towns and DOTs a mapped priority list and open the door to design, paving contracts, and inspection." },
        { id: "cei", label: "CEI protects the public owner during construction", explain: "Construction Services protects public owners during construction and supports reimbursement documentation and close-out." }
      ],
      order: ["planning", "maint", "cei"]
    },
    {
      id: 27,
      type: "connect",
      title: "Hard Pairings",
      focus: "Connect departments, leads, and project facts",
      prompt: "Connect each prompt to the matching fact.",
      pairs: [
        { left: "Rob Cousins, PE", right: "Regional Construction Services Manager", explain: "Rob Cousins, PE, is Regional Construction Services Manager. Some pages also list Kevin O'Dell, PE." },
        { left: "Anthony Rentz, PE", right: "Structural Engineering Dept. Manager", explain: "Anthony Rentz leads Structural. Wendy Bruss covers vertical structures; Jennifer McRoy and Greg Dickey cover transportation structures." },
        { left: "Geotechnical handoff", right: "Structural Engineering and CMT/SI during construction", explain: "Geotechnical Engineering naturally hands off to Structural Engineering and CMT/SI during construction." },
        { left: "Landscape Architecture often teams with", right: "Architecture and Land Development", explain: "Landscape Architecture frequently teams with Architecture and Land Development on multi-site programs." }
      ]
    },
    {
      id: 28,
      type: "maze",
      title: "Mastery Gates",
      focus: "Harder project and market questions at each gate",
      brief: "Answer the three gates, collect only the department that belongs, then exit.",
      maze: {
        cols: 11,
        rows: 13,
        seed: 117,
        required: [
          { id: "landdev", label: "Land Dev", explain: "Land Development is the #1 cross-sell engine, with 83% of its featured projects using 3+ departments." }
        ],
        decoys: [
          { id: "spc", label: "Stormwater", explain: "Stormwater Planning & Compliance has 0 featured project pages. It is a real department, but it is not the cross-sell engine named on the flow map." }
        ],
        gates: [
          {
            prompt: "How many of the 146 projects use 3+ departments?",
            choices: ["59", "79", "15", "12"],
            answer: "59",
            explain: "59 projects use 3+ departments, which is 40% of 146."
          },
          {
            prompt: "Which project lists 8 departments?",
            choices: ["State Employees' Credit Union", "Honda Aerospace Engine Plant", "Odyssey Drive Culvert Replacement"],
            answer: "State Employees' Credit Union",
            explain: "SECU lists 8 departments. Honda Aerospace lists Structural only. Odyssey Drive lists Water Resources only."
          },
          {
            prompt: "NCDOT I-26 Rest Area lists which departments?",
            choices: ["Architecture and Structural", "Planning and Traffic", "Coatings only", "Water Resources only"],
            answer: "Architecture and Structural",
            explain: "NCDOT I-26 Rest Area in Buncombe and Henderson Counties lists Architecture and Structural Engineering."
          }
        ]
      }
    },
    mcqLevel(29, "Portfolio Pressure", "Harder mixed facts", [
      q("Surveying & Geomatics appears on how many of the 146 projects?",
        ["50", "15", "8", "83"],
        "50",
        "Surveying is tagged on 50 projects, the most of any department."),
      q("CMT & Special Inspections appears on how many projects?",
        ["48", "12", "3", "100"],
        "48",
        "CMT is tagged on 48 projects, second only to Surveying."),
      q("Which department appears on 41 projects and is the #1 cross-sell engine?",
        ["Land Development", "Planning", "Industrial Coatings", "Maintenance Management"],
        "Land Development",
        "Land Development is on 41 projects, and 34 of those use 3+ departments, which is 83%."),
      q("Planning appears on 17 projects. How many of those use 3+ departments?",
        ["2", "17", "8", "15"],
        "2",
        "Only 2 Planning projects use 3+ departments. Planning is often an early municipal door, and many of its pages are planning-led."),
      q("Which client type has the most projects on the map?",
        ["Municipalities & Counties", "Credit Unions & Banks", "Industrial & Manufacturing", "Private Developers & Mixed-Use"],
        "Municipalities & Counties",
        "Municipalities & Counties account for 45 of the 146 projects."),
      q("State DOTs & Transit account for how many projects?",
        ["34", "79", "3", "12"],
        "34",
        "State DOTs & Transit have 34 projects. Together with 45 municipal projects, public infrastructure totals 79.")
    ]),
    {
      id: 30,
      type: "multi",
      title: "Capstone: 515 N. Churton",
      focus: "Rebuild a six-department condominium team",
      prompt: "Select every department listed on 515 N. Churton Condominiums.",
      choices: D.departments.map((d) => d.name),
      answers: proj["515-n-churton-condominiums"].depts.map((id) => dept[id].name),
      explain: "515 N. Churton Condominiums in the Hillsborough Historic District lists " + deptNames(proj["515-n-churton-condominiums"].depts) + "."
    },
    {
      id: 31,
      type: "maze",
      title: "SECU Full Team",
      focus: "Collect all eight SECU departments",
      brief: "Collect the departments listed for the statewide SECU program, then exit. The maze will not mark which tokens belong.",
      maze: {
        cols: 11,
        rows: 15,
        seed: 131,
        required: proj["state-employees-credit-union"].depts.map((id) => ({
          id,
          label: mazeLabel[id],
          explain: dept[id].name + " is on the State Employees' Credit Union program."
        })),
        decoys: ["planning", "coatings", "spc"].map((id) => ({
          id,
          label: mazeLabel[id],
          explain: dept[id].name + " is not on the SECU department list. SECU used " + deptNames(proj["state-employees-credit-union"].depts) + "."
        }))
      }
    },
    mcqLevel(32, "Almost As Good", "Final mixed review", [
      q("The flow map is built from how many summitde.com project pages?",
        ["146", "15", "59", "79"],
        "146",
        "Every count on the flow map is computed from all 146 published project pages."),
      q("Which statement matches the portfolio takeaway?",
        ["Public work is the volume engine; private commercial/retail and banks pull more departments onto one project", "Every project uses all 15 departments", "Banks never cross-sell", "Planning is the highest-volume department"],
        "Public work is the volume engine; private commercial/retail and banks pull more departments onto one project",
        "Public infrastructure is 79 of 146 projects. Private Developers, Commercial & Retail are at 61% cross-sell, and Credit Unions & Banks are at 100%."),
      q("Architecture's advantage, according to the flow map, is that architects sit beside whom?",
        ["Civil, structural, and landscape engineers", "Only DOT inspectors", "Only coatings crews", "Only grant writers"],
        "Civil, structural, and landscape engineers",
        "Because Summit's architects sit beside its civil, structural, and landscape engineers, clients get coordinated building and site delivery under one roof."),
      q("Water Resources helps bridges, roads, and sites clear which reviews?",
        ["FEMA and state environmental reviews", "Only ABC Board hearings", "Only SCO furniture submittals", "Only bank branding reviews"],
        "FEMA and state environmental reviews",
        "Water Resources solves flooding and regulatory bottlenecks so projects clear FEMA and state environmental reviews."),
      q("Which person is listed for Vertical Structures?",
        ["Wendy Bruss, PE", "Anne Darby, AICP", "Valerie Welbourn", "Patrick Sullivan"],
        "Wendy Bruss, PE",
        "Wendy Bruss, PE, is named for Vertical Structures. Jennifer McRoy, PE, and Greg Dickey, PE, are named for Transportation Structures."),
      q("If Haffye can explain departments, leads, project types, clients, real projects, and cross-sell, what has NEMESIS agreed to admit?",
        ["She is almost as good as NEMESIS", "She knows the company better than the portfolio", "The calendar can be skipped", "Stormwater Compliance has 146 project pages"],
        "She is almost as good as NEMESIS",
        "NEMESIS promised to teach Haffye how to be almost as good as it. The facts still come from Summit's own portfolio.")
    ])
  ];

  root.SUMMIT_LEVELS = levels;
})(typeof window !== "undefined" ? window : globalThis);

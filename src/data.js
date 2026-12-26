export const COMPANY = {
  name: "SPREXX Manufacturing",
  tagline: "Precision. Every part. Every time.",
  city: "Ambattur, Chennai, Tamil Nadu",
  // TODO: replace these placeholders with real details before launch
  phone2: "+91 8122940403",
  phone: "+91 8148279159",
  whatsapp: "918122940403",
  email: "sales@sprexx.com",
  address: "No: 248, 2nd Floor, New Tiny Sector, Industrial Estate, Ambattur, Chennai, Tamil Nadu - 600058, India",
  gst: "GSTIN: 33CXKPP1535J1ZB",
};

export const BUSHING_PRODUCTS = [
  {
    slug: "bushes",
    name: "Bushes",
    image: "/images/bushes.jpg",
    short: "Precision-machined bushes manufactured in bulk and batch quantities for industrial tooling.",
    body:
      "General-purpose and production-grade bushes turned, hardened, and ground to tight dimensional tolerances for jigs, fixtures, and industrial assemblies.",
    uses: ["Production jigs and fixtures", "High-volume industrial assemblies", "Consistent batch repeatability"],
    specs: [
      ["Material", "EN31 / Case-Hardening Steel / Alloy Steel"],
      ["Hardness", "58–62 HRC"],
      ["Bore tolerance", "H7 / Custom"],
      ["OD tolerance", "n6 / m6 / Custom"],
      ["Finish", "Black oxide / Precision ground"],
      ["Supply", "Standard & batch production"],
    ],
  },
  {
    slug: "plain-bushes",
    name: "Plain Bushes",
    image: "/images/plain-bushes.jpg",
    short: "Headless cylindrical bushes pressed directly into the jig plate for flush, permanent guidance.",
    body:
      "Plain (headless) bushes are installed with an interference fit into a reamed hole in the jig or fixture plate, sitting flush with the surface where space above the plate is limited.",
    uses: ["Flush-mounted jig plates", "Permanent drill and pin guidance", "Compact fixture layouts"],
    specs: [
      ["Type", "Headless / Press-fit cylindrical"],
      ["Material", "EN31 / Case-Hardening Steel"],
      ["Hardness", "60–64 HRC"],
      ["Bore tolerance", "H7 / F7"],
      ["OD fit", "n6 / p6 press-fit"],
      ["Standards", "DIN 179 / IS 666 / Custom"],
    ],
  },
  {
    slug: "headed-bushes",
    name: "Headed Bushes",
    image: "/images/headed-bushes.jpg",
    short: "Press-fit bushes with a shoulder that seats on the plate and resists axial thrust.",
    body:
      "The head (shoulder) locates the bush positively against the jig plate and absorbs the axial thrust of the cutting tool, preventing the bush from being pushed through.",
    uses: ["Heavy drilling operations", "Accurate bush height control", "Thicker jig plates"],
    specs: [
      ["Type", "Headed / Shouldered press-fit"],
      ["Material", "EN31 / Case-Hardening Steel"],
      ["Hardness", "60–64 HRC"],
      ["Bore tolerance", "H7 / F7"],
      ["OD fit", "n6 / p6 press-fit"],
      ["Standards", "DIN 172 / IS 666 / Custom"],
    ],
  },
  {
    slug: "slip-fixed-bushes",
    name: "Slip Fixed Bushes",
    image: "/images/slip-fixed-bushes.png",
    short: "Renewable slip-fixed bushes with a knurled head for quick changeover and replacement.",
    body:
      "Designed to fit inside a liner with a locking recess, slip fixed bushes allow rapid tool-size changeover between drilling and reaming or easy replacement when worn.",
    uses: ["Multi-operation fixtures", "Quick bush changeover", "High-volume production tooling"],
    specs: [
      ["Type", "Slip / Fixed renewable, knurled head"],
      ["Material", "EN31 / Tool Steel"],
      ["Hardness", "60–64 HRC"],
      ["Bore tolerance", "G7 / H7"],
      ["OD fit", "g6 slip fit in liner"],
      ["Standards", "DIN 173 / Custom"],
    ],
  },
  {
    slug: "customized-bushes",
    name: "Customized Bushes",
    image: "/images/customized-bushes.jpg",
    short: "Special-profile bushes made to your drawing, sample, or application requirements.",
    body:
      "Send us your drawing or sample for custom bushes featuring non-standard bores, stepped ODs, flats, grooves, knurling, or special heat-treatment specifications.",
    uses: ["Non-standard sizes and profiles", "Special flanges, slots, and flats", "Replacement of unavailable OEM bushes"],
    specs: [
      ["Type", "Special profile / Made to drawing"],
      ["Material", "EN31 / EN8 / SS / Brass / As specified"],
      ["Hardness", "Up to 62–64 HRC or unhardened"],
      ["Features", "Stepped OD, flats, slots, grooves, knurling"],
      ["Tolerances", "Held to customer drawing"],
      ["Supply", "Prototype to production batches"],
    ],
  },
  {
    slug: "bullet-nose-bushes",
    name: "Bullet Nose Bushes",
    image: "/images/bullet-nose-bushes.jpg",
    short: "Tapered bullet-nose bushes engineered for smooth alignment and easy tool entry.",
    body:
      "Bullet nose bushes feature a chamfered/radiused entry profile that guides mating pins or cutting tools smoothly into alignment, reducing wear and setup time.",
    uses: ["Fixture alignment and locating", "Smooth pin and tool entry", "Automated assembly tooling"],
    specs: [
      ["Type", "Bullet-nose / Tapered lead-in"],
      ["Material", "EN31 / Case-Hardening Steel"],
      ["Hardness", "58–62 HRC"],
      ["Entry profile", "Precision chamfered / radiused"],
      ["Bore tolerance", "H7 / Custom"],
      ["Application", "Alignment & automated tooling"],
    ],
  },
  {
    slug: "standard-bushes",
    name: "Standard Bushes",
    image: "/images/standard-bushes.jpg",
    short: "Standard-dimension drill and jig bushes ready for everyday tooling and fixture builds.",
    body:
      "A complete range of standard bushes manufactured to industry-standard ID, OD, and length combinations for reliable interchangeability across your workshop.",
    uses: ["Standard jig and fixture builds", "General workshop tooling", "Direct replacement parts"],
    specs: [
      ["Type", "Standard drill & jig bushes"],
      ["Material", "EN31 / Case-Hardening Steel"],
      ["Hardness", "60–64 HRC"],
      ["Bore range", "Metric & imperial standard sizes"],
      ["Concentricity", "Within 0.01 mm TIR"],
      ["Standards", "DIN / ISO / IS / Custom"],
    ],
  },
  {
    slug: "slotted-bush",
    name: "Slotted Bush",
    image: "/images/liner-bushes.jpg",
    short: "Hardened slotted and locking bushes engineered for repeatable fixture alignment.",
    body:
      "Precision slotted bushes with anti-rotation slots and custom bore profiles, designed to locate and secure tooling elements accurately in jig plates.",
    uses: ["Anti-rotation fixture locating", "Receiving renewable and slip bushes", "Long-life production jigs"],
    specs: [
      ["Type", "Slotted / Locking bush"],
      ["Material", "EN31 / Case-Hardening Steel"],
      ["Hardness", "60–64 HRC"],
      ["Finish", "Black oxide / Precision ground"],
      ["Features", "Locking slot & custom bore profile"],
      ["Standards", "DIN 173 / IS 666 / Custom"],
    ],
  },
];

export const PIN_PRODUCTS = [
  {
    slug: "dowel-pins",
    name: "Dowel Pins",
    image: "/images/dowel-pins.jpg",
    short: "Hardened and ground cylindrical dowel pins for accurate part alignment and retention.",
    body:
      "Precision cylindrical dowel pins hardened and ground to tight tolerances for repeatable alignment between mating plates, dies, jigs, and machine assemblies.",
    uses: ["Die and mould alignment", "Jig and fixture assembly", "Precision component positioning"],
    specs: [
      ["Type", "Hardened & ground cylindrical dowel"],
      ["Material", "EN31 / Alloy Steel / Stainless Steel"],
      ["Hardness", "58–62 HRC"],
      ["OD tolerance", "m6 / h6 / Custom"],
      ["Surface finish", "Precision ground"],
      ["Ends", "Chamfered / Radiused"],
    ],
  },
  {
    slug: "l-and-t-pins",
    name: "L and T Pins",
    image: "/images/t-pins.jpg",
    short: "Hardened T-handle and L-handle locating pins with locking screws for quick fixture clamping.",
    body:
      "Precision-ground T-pins and L-pins with ergonomic handles and locking screws for rapid manual alignment, indexing, and positive positioning in jigs and fixtures.",
    uses: ["Quick-release fixture locating", "Welding & assembly jigs", "Manual indexing & alignment"],
    specs: [
      ["Type", "T-handle / L-handle locating pins"],
      ["Material", "EN31 / Alloy Steel"],
      ["Hardness", "58–62 HRC"],
      ["Finish", "Black oxide / Precision ground"],
      ["Features", "Ergonomic handle & locking screw"],
      ["Application", "Jigs, fixtures & indexing tooling"],
    ],
  },
  {
    slug: "locating-pins",
    name: "Locating Pins",
    image: "/images/locating-pins.jpg",
    short: "Bullet-nose, stepped, and threaded locating pins for positive workpiece positioning.",
    body:
      "Custom and standard locating pins—including bullet-nose, stepped, and threaded profiles—engineered to locate workpieces accurately in welding, machining, and assembly fixtures.",
    uses: ["Workpiece locating in fixtures", "Automated & robotic welding jigs", "Repeat clamping alignment"],
    specs: [
      ["Type", "Bullet-nose / Stepped / Threaded"],
      ["Material", "EN31 / Case-Hardening Steel / SS"],
      ["Hardness", "58–62 HRC"],
      ["OD tolerance", "g6 / h6 / Custom"],
      ["Features", "Shoulder, thread, or custom taper"],
      ["Application", "Welding, machining & assembly jigs"],
    ],
  },
];

export const JOB_WORK_PRODUCTS = [
  {
    slug: "grinding-operation",
    name: "Grinding Operation",
    image: "/images/cylindrical-grinding-operation.jpg",
    short: "Precision internal, cylindrical, and surface grinding job works to tight tolerances.",
    body:
      "High-accuracy internal (ID) and cylindrical (OD) grinding job works for hardened sleeves, bushes, shafts, and precision tooling components.",
    uses: ["Internal & cylindrical OD grinding", "Post-heat-treatment finishing", "Tight concentricity & roundness"],
    specs: [
      ["Operations", "Internal (ID), Cylindrical (OD), Surface grinding"],
      ["Materials", "EN31, EN8, Case-hardened & tool steels"],
      ["Tolerance", "Up to ±0.005 mm (or per drawing)"],
      ["Concentricity", "Within 0.005–0.01 mm TIR"],
      ["Surface finish", "≤ 0.4 Ra precision ground"],
      ["Batch size", "Prototype, small batch & job work"],
    ],
  },
  {
    slug: "honing-operation",
    name: "Honing Operation",
    image: "/images/honing-operation.jpg",
    short: "Precision bore honing for mirror finish, exact roundness, and micro-level size control.",
    body:
      "Precision bore honing job works to achieve superior geometric accuracy, cross-hatch surface finish, and tight bore tolerances on bushes, cylinders, and sleeves.",
    uses: ["High-precision bore sizing", "Mirror & cross-hatch bore finish", "Hydraulic sleeves & hardened bushes"],
    specs: [
      ["Operation", "Precision internal bore honing"],
      ["Bore finish", "Mirror / cross-hatch oil-retaining finish"],
      ["Cylindricity", "Micro-level roundness & straightness"],
      ["Tolerance", "IT5 / IT6 / Custom drawing tolerance"],
      ["Components", "Bushes, liners, sleeves & hydraulic bores"],
      ["Batch size", "Job work & production batches"],
    ],
  },
];

export const PRODUCTS = [...BUSHING_PRODUCTS, ...PIN_PRODUCTS, ...JOB_WORK_PRODUCTS];

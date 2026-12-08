/* ==========================================================================
   Project Swachh — Centralized Civic Data
   Customize wards, schedules, and local authority numbers here.
   ========================================================================== */

window.SWACHH_DATA = {
  wasteCategories: [
    {
      id: "wet",
      name: "Wet & Organic Waste",
      binLabel: "Green Bin",
      color: "#15803d",
      bgColor: "#dcfce7",
      summary: "Biodegradable kitchen scraps, cooked food, peels, tea leaves, and garden trimmings for composting or bio-CNG."
    },
    {
      id: "dry",
      name: "Dry & Recyclable Waste",
      binLabel: "Blue Bin",
      color: "#1d4ed8",
      bgColor: "#dbeafe",
      summary: "Clean, dry paper, cardboard, plastics, metal tins, glass bottles, and Tetra Paks routed to Material Recovery Facilities."
    },
    {
      id: "ewaste",
      name: "E-Waste & Batteries",
      binLabel: "Yellow / Amber Drop-off",
      color: "#b45309",
      bgColor: "#fef3c7",
      summary: "Phones, chargers, cables, laptops, LED bulbs, and batteries that contain heavy metals and recoverable minerals."
    },
    {
      id: "hazardous",
      name: "Domestic Hazardous",
      binLabel: "Red / Black Hazard Bin",
      color: "#b91c1c",
      bgColor: "#fee2e2",
      summary: "Expired medicines, paints, pesticides, cleaning acids, tube lights, and aerosols requiring isolated safe treatment."
    },
    {
      id: "sanitary",
      name: "Sanitary & Bio-Medical",
      binLabel: "Wrapped + Red Dot",
      color: "#7e22ce",
      bgColor: "#f3e8ff",
      summary: "Diapers, sanitary pads, bandages, syringes, and masks—must be securely wrapped to protect sanitation workers."
    },
    {
      id: "cd",
      name: "Construction & Bulk",
      binLabel: "Scheduled Bulk Van",
      color: "#475569",
      bgColor: "#e2e8f0",
      summary: "Rubble, tiles, cement bags, broken furniture, and mattresses—never mix with daily household bins."
    }
  ],

  wasteItems: [
    {
      id: "kitchen-scraps",
      name: "Vegetable Peels & Kitchen Scraps",
      categoryId: "wet",
      keywords: ["food", "kitchen", "peels", "fruit", "vegetables", "leftovers", "organic", "tea"],
      binInstruction: "Green Bin (Daily Door-to-Door Wet Van)",
      shortTip: "Drain excess liquid before placing in the green bin; never tie inside plastic carry bags.",
      steps: [
        "Drain water, curry, or excess oil so waste does not turn septic or leak.",
        "Collect in an open or lined compostable bin (newspaper lining works well).",
        "Hand over loose to the morning wet-waste compartment or add to a home compost tumbler."
      ],
      avoid: [
        "Do not wrap wet waste in single-use plastic bags.",
        "Do not mix tea bags with metal staples or foil wrappers."
      ],
      impact: "Composting 1 ton of wet waste prevents methane emissions in landfills and yields nutrient-rich soil."
    },
    {
      id: "used-cooking-oil",
      name: "Used Cooking Oil",
      categoryId: "wet",
      keywords: ["oil", "grease", "fat", "frying", "kitchen"],
      binInstruction: "Sealed Bottle -> Biofuel / Wet Drop-off",
      shortTip: "Never pour cooking oil down the kitchen sink; it solidifies and blocks municipal sewer lines.",
      steps: [
        "Let used cooking oil cool completely after frying.",
        "Pour into a sealed plastic or glass bottle using a funnel.",
        "Hand over at authorized biodiesel collection drives or soak tiny amounts in newspaper for wet compost."
      ],
      avoid: [
        "Never pour hot or cold oil into sinks, drains, or storm gutters."
      ],
      impact: "Keeps municipal drains clog-free and converts waste oil into clean biodiesel."
    },
    {
      id: "garden-waste",
      name: "Dry Leaves, Twigs & Garden Trimmings",
      categoryId: "wet",
      keywords: ["leaves", "garden", "branches", "grass", "plants", "flowers", "puja"],
      binInstruction: "Green Bin / Society Compost Pit",
      shortTip: "Ideal for mulching or leaf composting; book a bulk green van for heavy tree branches.",
      steps: [
        "Keep dry leaves and floral waste free of plastic ribbons or wire.",
        "Place small quantities in your society compost pit or green bin.",
        "For large pruning piles, schedule a Garden Waste pickup via Section 01."
      ],
      avoid: [
        "Never burn dry leaves—burning releases toxic PM2.5 smoke and violates civic norms."
      ],
      impact: "Turns seasonal leaf litter into organic mulch instead of hazardous urban air pollution."
    },
    {
      id: "plastic-bottles",
      name: "Plastic Bottles, Containers & Milk Pouches",
      categoryId: "dry",
      keywords: ["plastic", "pet", "bottle", "milk", "pouch", "packaging", "wrapper", "container"],
      binInstruction: "Blue Bin (Dry Recyclables)",
      shortTip: "Rinse, dry, and crush bottles to save space and keep dry recyclables clean.",
      steps: [
        "Empty contents completely and rinse quickly with used dishwater.",
        "Shake dry so food residue does not contaminate paper in the dry bin.",
        "Crush bottles flat and keep caps screwed on so small caps are recycled too."
      ],
      avoid: [
        "Do not put greasy, food-soaked wrappers without rinsing.",
        "Do not burn plastic waste."
      ],
      impact: "Clean PET and HDPE plastics retain full recycling value for fibers and new packaging."
    },
    {
      id: "cardboard-paper",
      name: "Cardboard Boxes, Newspapers & Office Paper",
      categoryId: "dry",
      keywords: ["paper", "cardboard", "amazon", "box", "newspaper", "carton", "magazine"],
      binInstruction: "Blue Bin / Local Scrap Recycler",
      shortTip: "Flatten boxes and keep paper dry; greasy pizza-box bottoms go to wet waste.",
      steps: [
        "Remove plastic shipping tape or bubble wrap from delivery cartons.",
        "Flatten cardboard boxes neatly to save space in collection vans.",
        "Tear off grease-stained pizza box sections (wet bin) and recycle only clean dry lids."
      ],
      avoid: [
        "Do not mix wet or oil-soaked paper into clean paper stacks."
      ],
      impact: "Recycling 1 ton of clean paper saves roughly 17 trees and 26,000 liters of water."
    },
    {
      id: "tetra-pak",
      name: "Tetra Paks & Beverage Cartons",
      categoryId: "dry",
      keywords: ["tetra", "juice", "milk carton", "beverage", "box"],
      binInstruction: "Blue Bin (Dry Recyclables)",
      shortTip: "Rinse, flatten, and tuck the flaps in—Tetra Paks are 100% recyclable.",
      steps: [
        "Lift the side flaps, rinse inside with a splash of water, and drain.",
        "Flatten the carton and push the straw inside if it is paper, or bin plastic straws in dry waste."
      ],
      avoid: [
        "Do not throw unwashed cartons that attract pests and spoil dry paper loads."
      ],
      impact: "Recovered cartons are pressed into eco-friendly roofing sheets and recycled paperboard."
    },
    {
      id: "glass-bottles",
      name: "Intact Glass Bottles & Jars",
      categoryId: "dry",
      keywords: ["glass", "jar", "bottle", "sauce", "pickle"],
      binInstruction: "Blue Bin (Wrapped Separately if Fragile)",
      shortTip: "Rinse jars, remove metal lids (also recyclable), and place safely with dry waste.",
      steps: [
        "Wash out food or sauce residue and let the jar dry.",
        "Separate metal lids and place both jar and lid in the blue dry bin."
      ],
      avoid: [
        "Do not mix broken glass shards loose into general dry bags (see Broken Glass entry)."
      ],
      impact: "Glass can be recycled endlessly without losing purity or strength."
    },
    {
      id: "broken-glass",
      name: "Broken Glass, Mirrors & Ceramic Crockery",
      categoryId: "hazardous",
      keywords: ["broken glass", "mirror", "plate", "cup", "ceramic", "shards", "sharp"],
      binInstruction: "Thick Cardboard Box — Marked 'SHARP GLASS'",
      shortTip: "Protect sanitation workers from severe cuts by boxing and labeling sharp shards.",
      steps: [
        "Sweep up shards using damp paper towels—never pick up splinters bare-handed.",
        "Place shards inside a rigid cardboard box or multi-layered newspaper bundle and tape shut.",
        "Write 'BROKEN GLASS / SHARP' boldly and hand separately to the collection crew."
      ],
      avoid: [
        "Never drop loose broken glass into plastic bags or standard wet/dry bins."
      ],
      impact: "Prevents serious hand injuries among waste collectors and sorting staff."
    },
    {
      id: "metal-cans",
      name: "Aluminum Cans, Tin Containers & Foil",
      categoryId: "dry",
      keywords: ["metal", "aluminum", "can", "tin", "foil", "soda", "steel"],
      binInstruction: "Blue Bin (Dry Recyclables)",
      shortTip: "Rinse tins and roll clean aluminum foil into a golf-ball size so sorters can catch it.",
      steps: [
        "Rinse food tins carefully (watch out for sharp lid edges).",
        "Wipe clean aluminum foil and roll into a ball at least 5 cm wide."
      ],
      avoid: [
        "Do not put pressurized aerosol spray cans into regular metal recycling (treat as hazardous)."
      ],
      impact: "Recycling aluminum uses 95% less energy than producing new aluminum from ore."
    },
    {
      id: "old-clothes",
      name: "Old Clothes, Shoes & Household Textiles",
      categoryId: "dry",
      keywords: ["clothes", "fabric", "textile", "shoes", "bag", "linen", "bedsheet"],
      binInstruction: "Dry Donation / Textile Recovery Drop-off",
      shortTip: "Clean wearable clothes should be donated; torn cotton can go to textile recyclers.",
      steps: [
        "Wash and dry clothes before bagging them cleanly.",
        "Donate wearable items to NGOs or RRR (Reduce-Reuse-Recycle) centers.",
        "Hand over unwearable clean rags in labeled bags during dry waste drives."
      ],
      avoid: [
        "Do not dump damp, mildewed textiles in wet garbage."
      ],
      impact: "Extends garment life and keeps synthetic fibers out of landfills."
    },
    {
      id: "batteries",
      name: "AA/AAA, Lithium & Power-Bank Batteries",
      categoryId: "ewaste",
      keywords: ["battery", "batteries", "lithium", "power bank", "cell", "aa", "aaa"],
      binInstruction: "Authorized E-Waste Drop-off / Special Pickup",
      shortTip: "Tape battery terminals to prevent fire sparks; never throw lithium cells in household bins.",
      steps: [
        "Stick clear tape over positive/negative metal terminals of lithium or 9V batteries.",
        "Store in a cool, dry non-metal box away from heat.",
        "Drop off at municipal E-Waste kiosks or schedule an E-Waste pickup in Section 01."
      ],
      avoid: [
        "Never crush, puncture, or toss lithium batteries into compacting garbage trucks—they cause truck fires."
      ],
      impact: "Prevents toxic cadmium/lead/lithium leaching and garbage-compactor fires."
    },
    {
      id: "phones-laptops",
      name: "Phones, Laptops, Chargers & Cables",
      categoryId: "ewaste",
      keywords: ["phone", "mobile", "laptop", "charger", "cable", "wire", "earphones", "electronics", "ewaste"],
      binInstruction: "E-Waste Collection Van / Authorized Recycler",
      shortTip: "Wipe personal data before handing over to certified e-waste recyclers.",
      steps: [
        "Back up and factory-reset phones, tablets, or laptops to erase personal data.",
        "Keep devices, chargers, and adapters together in a dry box.",
        "Book the monthly E-Waste van or call the E-Waste Desk in the Contact Menu."
      ],
      avoid: [
        "Never sell electronics to informal acid-burning scrap dealers."
      ],
      impact: "Safely recovers gold, copper, and rare earths while blocking toxic heavy-metal fumes."
    },
    {
      id: "bulbs-tubelights",
      name: "CFLs, Tube Lights & LED Bulbs",
      categoryId: "hazardous",
      keywords: ["bulb", "cfl", "tube light", "fluorescent", "led", "lamp"],
      binInstruction: "Intact Cardboard Sleeve -> E-Waste / Hazard Desk",
      shortTip: "CFLs and tube lights contain mercury vapor—never break them intentionally.",
      steps: [
        "Slide old tube lights or CFLs back into the cardboard sleeve of the replacement bulb.",
        "Hand over intact to authorized municipal E-Waste/Hazardous drop-off points."
      ],
      avoid: [
        "Never snap tube lights to fit inside a household dustbin."
      ],
      impact: "Keeps neurotoxic mercury out of air, groundwater, and worker lungs."
    },
    {
      id: "expired-medicines",
      name: "Expired Medicines, Syrups & Blister Strips",
      categoryId: "hazardous",
      keywords: ["medicine", "tablet", "pill", "syrup", "pharmacy", "expired", "drug"],
      binInstruction: "Pharmacy Take-Back / Domestic Hazardous Bin",
      shortTip: "Never flush antibiotics or medicines down the toilet—they pollute water supplies.",
      steps: [
        "Check if local pharmacies or municipal health centers have a medicine take-back box.",
        "If unavailable, keep tablets in blister strips, seal inside a labeled 'EXPIRED MEDICINE' packet, and hand to the hazardous waste compartment."
      ],
      avoid: [
        "Never flush pills or syrups down toilets or sinks.",
        "Do not discard loose pills where children or stray animals can ingest them."
      ],
      impact: "Prevents antimicrobial resistance and pharmaceutical contamination in rivers."
    },
    {
      id: "paints-chemicals",
      name: "Paint Tins, Thinners, Acids & Pesticides",
      categoryId: "hazardous",
      keywords: ["paint", "thinner", "acid", "harpic", "bleach", "pesticide", "insecticide", "spray", "chemical"],
      binInstruction: "Domestic Hazardous Collection / Special Pickup",
      shortTip: "Keep original labels intact and lids tightly sealed; never mix different chemicals.",
      steps: [
        "Seal remaining liquid tightly in its original container with the label readable.",
        "Let tiny latex paint residues dry solid with kitty litter or sand before disposal if permitted locally.",
        "Call the Hazardous Waste Desk via the Contact Menu for bulk chemical tins."
      ],
      avoid: [
        "Never pour solvents, pesticides, or toilet acids into storm drains or soil."
      ],
      impact: "Protects sewage treatment plants and urban groundwater tables from chemical toxicity."
    },
    {
      id: "sanitary-diapers",
      name: "Sanitary Pads, Diapers & Contaminated Bandages",
      categoryId: "sanitary",
      keywords: ["diaper", "sanitary", "pad", "napkin", "cotton", "bandage", "mask", "period"],
      binInstruction: "Wrapped in Newspaper + Red Mark (Separate Sanitary Slot)",
      shortTip: "Always wrap securely in paper and mark with a visible red dot or cross.",
      steps: [
        "Fold pad or diaper tightly and wrap completely in newspaper or a biodegradable paper pouch.",
        "Mark the outer wrap clearly with a red dot/cross so collectors never open it bare-handed.",
        "Drop into the dedicated sanitary compartment of the collection van."
      ],
      avoid: [
        "Never flush sanitary pads or diapers down toilets.",
        "Never mix unwrapped sanitary waste with wet kitchen scraps or dry recyclables."
      ],
      impact: "Upholds dignity and health safety for sanitation workers and prevents sewer blockages."
    },
    {
      id: "medical-sharps",
      name: "Home Syringes, Insulin Needles & Lancets",
      categoryId: "sanitary",
      keywords: ["syringe", "needle", "insulin", "lancet", "injection", "sharp", "medical"],
      binInstruction: "Puncture-Proof Container -> Health Center / Biohazard Desk",
      shortTip: "Use a thick hard-plastic bottle or sharps box—never put loose needles in bags.",
      steps: [
        "Place used needles/lancets immediately into a thick, puncture-proof plastic bottle (like a detergent bottle) and screw the cap tight.",
        "Label clearly: 'BIO-MEDICAL SHARPS — DO NOT OPEN'.",
        "Drop off at a nearby clinic bio-medical bin or contact the Bio-Medical Desk."
      ],
      avoid: [
        "Never recap needles forcefully or drop loose sharps in household garbage."
      ],
      impact: "Eliminates needle-stick injuries and blood-borne infection risk for waste workers."
    },
    {
      id: "mercury-thermometer",
      name: "Broken Mercury Thermometer",
      categoryId: "hazardous",
      keywords: ["thermometer", "mercury", "broken", "silver"],
      binInstruction: "Sealed Glass Jar -> Hazardous Desk (Urgent)",
      shortTip: "Do NOT vacuum mercury—it vaporizes into toxic fumes. Collect carefully on stiff paper.",
      steps: [
        "Ventilate the room immediately and keep children/pets out.",
        "Use stiff index cards to gently scoop silver mercury beads onto a paper towel and place inside a wide-mouth sealed jar with damp tissue.",
        "Call the Municipal Hazardous Desk directly from the Contact Menu for safe pickup."
      ],
      avoid: [
        "Never use a vacuum cleaner or broom on spilled mercury."
      ],
      impact: "Prevents acute indoor mercury vapor inhalation and environmental poisoning."
    },
    {
      id: "construction-debris",
      name: "Construction Rubble, Tiles, Bricks & Cement",
      categoryId: "cd",
      keywords: ["construction", "rubble", "brick", "tile", "cement", "renovation", "debris", "malba"],
      binInstruction: "Authorized C&D Debris Van / Designated Malba Site",
      shortTip: "Bag rubble cleanly and schedule a C&D pickup—never dump malba on roadsides or drains.",
      steps: [
        "Pack tiles, plaster, and broken bricks in sturdy woven sacks.",
        "Book a Construction & Demolition pickup in Section 01 or contact your Ward Inspector for designated C&D drop-off sites."
      ],
      avoid: [
        "Never put heavy rubble inside municipal street dustbins or storm drains."
      ],
      impact: "C&D debris is crushed into recycled aggregates and paver blocks for roads."
    },
    {
      id: "bulk-furniture",
      name: "Broken Furniture, Mattresses & Large Appliances",
      categoryId: "cd",
      keywords: ["furniture", "mattress", "sofa", "chair", "table", "fridge", "washing machine", "bulk"],
      binInstruction: "Scheduled Bulk / E-Waste Pickup Van",
      shortTip: "Request a scheduled doorstep slot instead of leaving bulky items beside community bins.",
      steps: [
        "Check if usable furniture can be donated locally.",
        "For broken bulk items, submit a Bulk Pickup Request in Section 01 with dimensions and landmark."
      ],
      avoid: [
        "Never abandon mattresses or sofas on footpaths or empty plots."
      ],
      impact: "Keeps footpaths clear and allows wood, foam, and metal springs to be dismantled responsibly."
    },
    {
      id: "styrofoam",
      name: "Thermocol (Styrofoam) Packaging",
      categoryId: "dry",
      keywords: ["thermocol", "styrofoam", "foam", "packaging", "cushion"],
      binInstruction: "Clean Dry Waste / Authorized EPS Recycler",
      shortTip: "Break large clean pieces neatly and bag securely so lightweight foam does not blow away.",
      steps: [
        "Keep clean white packaging thermocol free of tape and food grease.",
        "Tie securely in a dry bag so wind does not scatter foam beads during collection."
      ],
      avoid: [
        "Never burn thermocol—it releases dense toxic styrene smoke."
      ],
      impact: "Prevents microplastic litter in drains and waterways."
    }
  ],

  wards: [
    {
      id: "ward-1",
      name: "Ward 01 — Central Market & Civil Lines",
      zone: "Central Zone",
      vanCode: "SWC-VAN-101",
      vanStatus: "On Morning Route (7:00 AM - 11:30 AM)",
      nextPickupSummary: "Daily Wet & Dry Van arrives 7:30 AM - 9:15 AM • E-Waste Van: Every Saturday",
      schedules: [
        { stream: "Wet Waste (Green Bin)", color: "#15803d", days: "Daily (Mon - Sun)", window: "7:30 AM - 9:15 AM", vehicle: "Door-to-Door Tipping Van (SWC-101)" },
        { stream: "Dry Recyclables (Blue Bin)", color: "#1d4ed8", days: "Daily (Mon - Sun)", window: "7:30 AM - 9:15 AM", vehicle: "Dual-Compartment Van (SWC-101)" },
        { stream: "Sanitary & Wrapped Bio", color: "#7e22ce", days: "Daily (Mon - Sun)", window: "7:30 AM - 9:15 AM", vehicle: "Rear Sealed Box (SWC-101)" },
        { stream: "E-Waste & Batteries", color: "#b45309", days: "Saturdays", window: "10:00 AM - 2:00 PM", vehicle: "Mobile E-Waste Kiosk / On-Demand" },
        { stream: "Garden & Bulk / C&D", color: "#475569", days: "Wed & Sat (On Request)", window: "11:30 AM - 4:00 PM", vehicle: "Ward Bulk Tractor / Malba Van" }
      ]
    },
    {
      id: "ward-2",
      name: "Ward 04 — Green Park & Sector 14",
      zone: "North Zone",
      vanCode: "SWC-VAN-204",
      vanStatus: "On Morning Route (7:15 AM - 11:45 AM)",
      nextPickupSummary: "Daily Wet & Dry Van arrives 8:00 AM - 9:45 AM • E-Waste Van: 1st & 3rd Sunday",
      schedules: [
        { stream: "Wet Waste (Green Bin)", color: "#15803d", days: "Daily (Mon - Sun)", window: "8:00 AM - 9:45 AM", vehicle: "Door-to-Door EV Cart (SWC-204)" },
        { stream: "Dry Recyclables (Blue Bin)", color: "#1d4ed8", days: "Daily (Mon - Sun)", window: "8:00 AM - 9:45 AM", vehicle: "Dual-Compartment EV (SWC-204)" },
        { stream: "Sanitary & Wrapped Bio", color: "#7e22ce", days: "Daily (Mon - Sun)", window: "8:00 AM - 9:45 AM", vehicle: "Sealed Sanitary Box (SWC-204)" },
        { stream: "E-Waste & Batteries", color: "#b45309", days: "1st & 3rd Sunday", window: "9:30 AM - 1:30 PM", vehicle: "Sector 14 Community Center Booth" },
        { stream: "Garden & Bulk / C&D", color: "#475569", days: "Tue & Fri (On Request)", window: "12:00 PM - 4:30 PM", vehicle: "North Zone Bulk Loader" }
      ]
    },
    {
      id: "ward-3",
      name: "Ward 07 — Lakeview & Old Town",
      zone: "West Zone",
      vanCode: "SWC-VAN-307",
      vanStatus: "Evening Commercial Shift Scheduled (5:30 PM)",
      nextPickupSummary: "Morning Residential: 7:00 AM - 8:45 AM • Evening Market Sweep: 5:30 PM",
      schedules: [
        { stream: "Wet Waste (Green Bin)", color: "#15803d", days: "Daily + Evening Market", window: "7:00 AM - 8:45 AM", vehicle: "Auto-Tipper (SWC-307)" },
        { stream: "Dry Recyclables (Blue Bin)", color: "#1d4ed8", days: "Daily (Mon - Sun)", window: "7:00 AM - 8:45 AM", vehicle: "Auto-Tipper (SWC-307)" },
        { stream: "Sanitary & Wrapped Bio", color: "#7e22ce", days: "Daily (Mon - Sun)", window: "7:00 AM - 8:45 AM", vehicle: "Rear Hazard Box (SWC-307)" },
        { stream: "E-Waste & Batteries", color: "#b45309", days: "Every 2nd Saturday", window: "10:00 AM - 3:00 PM", vehicle: "West Zone MRF Drop-off Van" },
        { stream: "Garden & Bulk / C&D", color: "#475569", days: "Thursdays (On Request)", window: "11:00 AM - 3:30 PM", vehicle: "West Zone Bulk Truck" }
      ]
    },
    {
      id: "ward-4",
      name: "Ward 12 — Tech Park & South Enclave",
      zone: "South Zone",
      vanCode: "SWC-VAN-412",
      vanStatus: "On Morning Route (8:15 AM - 12:00 PM)",
      nextPickupSummary: "Daily Wet & Dry Van arrives 8:15 AM - 10:15 AM • Dedicated E-Waste Pickup Fridays",
      schedules: [
        { stream: "Wet Waste (Green Bin)", color: "#15803d", days: "Daily (Mon - Sun)", window: "8:15 AM - 10:15 AM", vehicle: "CNG Compactor Mini (SWC-412)" },
        { stream: "Dry Recyclables (Blue Bin)", color: "#1d4ed8", days: "Daily (Mon - Sun)", window: "8:15 AM - 10:15 AM", vehicle: "CNG Compactor Mini (SWC-412)" },
        { stream: "Sanitary & Wrapped Bio", color: "#7e22ce", days: "Daily (Mon - Sun)", window: "8:15 AM - 10:15 AM", vehicle: "Sealed Sanitary Pod (SWC-412)" },
        { stream: "E-Waste & Batteries", color: "#b45309", days: "Every Friday", window: "11:00 AM - 4:00 PM", vehicle: "Tech Park E-Waste Van" },
        { stream: "Garden & Bulk / C&D", color: "#475569", days: "Mon & Thu (On Request)", window: "1:00 PM - 5:00 PM", vehicle: "South Zone Malba Loader" }
      ]
    }
  ],

  authorities: [
    {
      id: "auth-w1-sup",
      name: "Rajesh Verma",
      role: "Sanitary Supervisor (Level 1)",
      department: "Door-to-Door Collection & Street Sweeping",
      wardId: "ward-1",
      wardLabel: "Ward 01 — Central Market & Civil Lines",
      phone: "+919811010101",
      displayPhone: "+91 98110-10101",
      whatsapp: "919811010101",
      email: "supervisor.ward1@swachhcity.gov.in",
      hours: "6:30 AM - 2:30 PM (Daily)"
    },
    {
      id: "auth-w1-si",
      name: "Anita Deshmukh",
      role: "Sanitary Inspector (Level 2)",
      department: "Central Zone Sanitation & Bin Monitoring",
      wardId: "ward-1",
      wardLabel: "Ward 01 — Central Market & Civil Lines",
      phone: "+919811010102",
      displayPhone: "+91 98110-10102",
      whatsapp: "919811010102",
      email: "inspector.central@swachhcity.gov.in",
      hours: "9:00 AM - 6:00 PM (Mon - Sat)"
    },
    {
      id: "auth-w2-sup",
      name: "Harpreet Singh",
      role: "Sanitary Supervisor (Level 1)",
      department: "North Zone Collection & Composting",
      wardId: "ward-2",
      wardLabel: "Ward 04 — Green Park & Sector 14",
      phone: "+919811020201",
      displayPhone: "+91 98110-20201",
      whatsapp: "919811020201",
      email: "supervisor.ward4@swachhcity.gov.in",
      hours: "6:30 AM - 2:30 PM (Daily)"
    },
    {
      id: "auth-w2-si",
      name: "Meenakshi Iyer",
      role: "Zonal Sanitary Inspector (Level 2)",
      department: "North Zone Enforcement & Drain Cleaning",
      wardId: "ward-2",
      wardLabel: "Ward 04 — Green Park & Sector 14",
      phone: "+919811020202",
      displayPhone: "+91 98110-20202",
      whatsapp: "919811020202",
      email: "inspector.north@swachhcity.gov.in",
      hours: "9:00 AM - 6:00 PM (Mon - Sat)"
    },
    {
      id: "auth-w3-si",
      name: "Suresh Kulkarni",
      role: "Sanitary Inspector (Level 2)",
      department: "West Zone Market & Lakefront Cleanup",
      wardId: "ward-3",
      wardLabel: "Ward 07 — Lakeview & Old Town",
      phone: "+919811030301",
      displayPhone: "+91 98110-30301",
      whatsapp: "919811030301",
      email: "inspector.west@swachhcity.gov.in",
      hours: "8:00 AM - 7:00 PM (Mon - Sat)"
    },
    {
      id: "auth-w4-si",
      name: "Farhan Siddiqui",
      role: "Sanitary Inspector (Level 2)",
      department: "South Zone & Tech Park E-Waste Drive",
      wardId: "ward-4",
      wardLabel: "Ward 12 — Tech Park & South Enclave",
      phone: "+919811040401",
      displayPhone: "+91 98110-40401",
      whatsapp: "919811040401",
      email: "inspector.south@swachhcity.gov.in",
      hours: "9:00 AM - 6:00 PM (Mon - Sat)"
    },
    {
      id: "auth-ewaste",
      name: "Dr. Kavita Nair",
      role: "Nodal Officer — E-Waste & Hazardous",
      department: "Authorized E-Waste, Mercury & Bio-Medical Desk",
      wardId: "all",
      wardLabel: "All Wards — Citywide Special Waste Desk",
      phone: "+911123456799",
      displayPhone: "+91 11-2345-6799",
      whatsapp: "919811050500",
      email: "hazardous.desk@swachhcity.gov.in",
      hours: "9:30 AM - 5:30 PM (Mon - Sat)"
    },
    {
      id: "auth-chief",
      name: "Vikramaditya Rao",
      role: "Chief Health & Sanitation Officer (Level 3)",
      department: "Municipal Escalation & Contractor Compliance",
      wardId: "all",
      wardLabel: "All Wards — Municipal Headquarters",
      phone: "+911123456700",
      displayPhone: "+91 11-2345-6700",
      whatsapp: "919811099999",
      email: "chief.sanitation@swachhcity.gov.in",
      hours: "10:00 AM - 6:00 PM (Mon - Fri)"
    }
  ]
};

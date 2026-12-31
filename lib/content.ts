import type { FlowName } from "./flows";

export const nav = [
  { href: "/solutions", label: "Solutions" },
  { href: "/technology", label: "Technology" },
  { href: "/projects", label: "Projects" },
  { href: "/impact", label: "Impact" },
  { href: "/company", label: "Company" },
  { href: "/news", label: "News" },
];

// Replace with the real address before launch. The contact form opens an email to it.
export const contactEmail = "hello@vectris.example";

export const solutions: { id: string; flow: FlowName; art: string; artAlt: string; tone: string; name: string; line: string; specs: [string, string][] }[] = [
  { id: "solar", flow: "gather", art: "solar", artAlt: "Rows of tilted solar panels", tone: "sand", name: "Solar generation", line: "Ground, roof and carport solar, sized to the load behind it.", specs: [["Scale", "100 kWp to 50 MWp"], ["Connection", "Low or medium voltage"], ["Layout", "Fixed tilt or tracking"]] },
  { id: "storage", flow: "hold", art: "battery", artAlt: "A battery container with fans on its roof", tone: "copper", name: "Battery storage", line: "Containerised batteries that carry the evening peak.", specs: [["Scale", "200 kWh to 100 MWh"], ["Chemistry", "Lithium iron phosphate"], ["Role", "Shift, backup, frequency"]] },
  { id: "mini-grids", flow: "share", art: "village", artAlt: "A small town with tin roofs, trees, solar panels and power poles", tone: "lichen", name: "Mini-grids", line: "A complete local utility for towns the main grid has not reached.", specs: [["Scale", "50 kW to 5 MW"], ["Customers", "100 to 10,000 connections"], ["Standard", "Ready for grid connection"]] },
  { id: "lines", flow: "carry", art: "lines", artAlt: "A transmission tower beside a transformer", tone: "rain", name: "Lines and substations", line: "The part of the network that decides whether power arrives.", specs: [["Voltage", "11 kV to 132 kV"], ["Transformers", "Up to 90 MVA"], ["Frequency", "50 Hz"]] },
  { id: "metering", flow: "count", art: "meter", artAlt: "A prepaid electricity meter with a keypad", tone: "blush", name: "Smart metering", line: "Know where every unit goes, and bill for it fairly.", specs: [["Phases", "Single and three phase"], ["Network", "Radio mesh, cellular"], ["Billing", "Prepaid or postpaid"]] },
  { id: "operations", flow: "watch", art: "truck", artAlt: "A service truck carrying a ladder and tools", tone: "sage", name: "Operations and care", line: "Someone watching, and someone nearby who can fix it.", specs: [["Cover", "24 hours, every day"], ["Reporting", "Monthly, by asset"], ["Term", "1 to 20 years"]] },
];

export const sectors = [
  { name: "Utilities", photo: "linecrew", need: "Reduce losses, relieve overloaded feeders and connect new customers.", fit: "Lines, substations, metering" },
  { name: "Governments", photo: "classroom", need: "Electrify towns, schools and clinics on a budget that can be audited.", fit: "Mini-grids, metering, operations" },
  { name: "Industry and mining", photo: "haultruck", need: "Cut diesel and keep production running when the grid does not.", fit: "Solar, storage, substations" },
  { name: "Healthcare", photo: "scrubs", need: "Protect theatres, oxygen and cold chain through every outage.", fit: "Solar, storage, operations" },
  { name: "Telecoms and data", photo: "masts", need: "Keep towers and server rooms up, with fewer generator visits.", fit: "Storage, solar, monitoring" },
  { name: "Property and commerce", photo: "broadstreet", need: "Give tenants steady power and one clear bill.", fit: "Solar, storage, metering" },
];

/** How each page ends: its own line, and one of its photos redrawn as points of light. */
export const closings: { path: string; art: string; ground: "dusk" | "copper" | "iron" | "clay" | "leaf"; line: string; label: string }[] = [
  { path: "/solutions", art: "end-solutions", ground: "copper", line: "Start with what keeps going off.", label: "Tell us what fails" },
  { path: "/technology", art: "end-technology", ground: "iron", line: "Try it with your own numbers.", label: "Send us your load" },
  { path: "/projects", art: "end-projects", ground: "clay", line: "The next one could be your town.", label: "Start a project" },
  { path: "/impact", art: "end-impact", ground: "leaf", line: "Hold us to it.", label: "Ask us anything" },
  { path: "/company", art: "end-company", ground: "copper", line: "Good work is made by hand.", label: "Write to us" },
  { path: "/news", art: "end-news", ground: "dusk", line: "Every light here started with a question.", label: "Ask yours" },
  { path: "/", art: "end-home", ground: "dusk", line: "Tell us about the place, and who lives there.", label: "Start a project" },
];

export const process = [
  { name: "Measure", time: "Weeks 1 to 4", text: "We log your load, walk the site and check the network around it." },
  { name: "Design", time: "Weeks 4 to 12", text: "You get the engineering, the cost and the expected output, with our assumptions written down." },
  { name: "Finance", time: "In parallel", text: "Buy it outright, or pay for the power. We prepare the case lenders ask for." },
  { name: "Build", time: "3 to 12 months", text: "One team from groundwork to energising, with local contractors wherever the skills exist." },
  { name: "Operate", time: "Up to 20 years", text: "We monitor, maintain and report. If output falls short, you see it when we do." },
];

export const projects = [
  { id: "market-town", kind: "Mini-grid", photo: "village", alt: "Aerial view of a town of metal roofs along a red dirt road", name: "Market town mini-grid", setting: "A town of 6,000, far from the main grid",
    text: "Solar and storage feed a new low-voltage network with prepaid meters. Mills and cold rooms are offered a cheaper daytime rate, which uses midday sun and shrinks the battery.",
    specs: [["Solar", "480 kWp"], ["Battery", "1.2 MWh"], ["Connections", "1,100"], ["Backup", "Diesel, storm days only"]] },
  { id: "hospital", kind: "Solar and storage", photo: "healthcare", alt: "Two surgeons at work under theatre lights", name: "Teaching hospital supply", setting: "A regional hospital on a weak feeder",
    text: "Critical circuits are split from general ones, so theatres, oxygen and vaccine fridges stay on battery while everything else waits for the grid.",
    specs: [["Solar", "900 kWp"], ["Battery", "2.4 MWh"], ["Critical load", "250 kW"], ["Ride-through", "About 9 hours"]] },
  { id: "mine", kind: "Solar and storage", photo: "redearth", alt: "Red earth plain with a road crossing it under a blue sky", name: "Mine-site hybrid", setting: "A remote mine running on diesel",
    text: "A solar field and battery join the existing generators. Control software runs fewer engines at better load, and keeps enough spinning reserve for the crusher.",
    specs: [["Solar", "12 MWp"], ["Battery", "20 MWh"], ["Site load", "6 MW"], ["Solar share", "About 40% of energy"]] },
  { id: "industrial-park", kind: "Lines and substations", photo: "substation", alt: "Steel substation frame with the sun low behind it", name: "Industrial park substation", setting: "A growing park at the end of a long line",
    text: "Two transformers share the load, and either one can carry the park alone. Space and ducts for a third are built in from the start.",
    specs: [["Voltage", "132/33 kV"], ["Transformers", "2 x 45 MVA"], ["Firm capacity", "45 MVA"], ["Expansion", "Third bay prepared"]] },
];

export const materials = [
  { name: "Sand", tone: "sand", role: "Becomes the solar panel", photo: "sand", alt: "Wind-rippled sand", text: "Sand holds silicon. Refined and cut thinner than card, it turns daylight into electricity." },
  { name: "Copper", tone: "copper", role: "Becomes the cable", photo: "copper", alt: "A coil of polished copper strip", text: "Few things move power better, and it can be melted down and used again." },
  { name: "Iron", tone: "sage", role: "Becomes the battery", photo: "iron", alt: "The rough surface of rusted iron", text: "Our batteries store energy with iron and phosphate. No cobalt and no nickel." },
  { name: "Clay", tone: "blush", role: "Becomes the insulator", photo: "clay", alt: "A potter shaping a wet clay pot by hand", text: "Fired into porcelain, it keeps high-voltage lines safely apart." },
];

export const hours = [
  { time: "06:10", who: "The miller", text: "Starts the grinder before the queue forms." },
  { time: "13:40", who: "The nurse", text: "Opens a vaccine fridge that never warmed up." },
  { time: "19:25", who: "The student", text: "Finishes the last page under a good light." },
  { time: "02:00", who: "Everyone", text: "Sleeps. The battery keeps watch." },
];

export const care = [
  { name: "Take less", text: "Size to the real load. The greenest panel is the one a better design did not need." },
  { name: "Use it longer", text: "Choose parts that can be opened, repaired and moved to a second site." },
  { name: "Give it back", text: "Plan where every panel, cable and cell goes at the end, before it arrives." },
];

export const facts = [
  { value: "563 million", text: "people in Sub-Saharan Africa lived without electricity in 2024.", source: "Tracking SDG7, 2026", url: "https://www.iea.org/news/655-million-people-still-living-without-electricity-underscore-urgent-need-to-deliver-on-universal-energy-access-target" },
  { value: "60%", text: "of the world’s best solar resources are in Africa.", source: "IEA, Africa Energy Outlook 2022", url: "https://www.iea.org/reports/africa-energy-outlook-2022/key-findings" },
  { value: "300 million", text: "people are due to be connected by 2030 under Mission 300.", source: "World Bank and AfDB", url: "https://www.worldbank.org/en/programs/energizing-africa/overview" },
];

export const articles = [
  { slug: "evening-peak", topic: "Storage", photo: "market", alt: "Fruit stall lit in the evening", title: "The evening peak decides the battery", summary: "Why we size storage from 6pm backwards, and what happens when you do not.",
    body: [
      ["", "Solar output peaks around noon. In most towns, demand peaks around eight in the evening, when people are home, shops are lit and the day’s heat is still in the walls. Those eight hours are the whole design problem."],
      ["Start with the worst hour", "It is tempting to size a battery from daily energy: so many kilowatt-hours in, so many out. A battery has two limits, though. Energy says how long it can run. Power says how much it can carry at once. An evening peak tests the second limit first."],
      ["Move what can move", "The cheapest kilowatt-hour to store is the one you never have to. Mills, pumps, ice and cold rooms can run at midday if the price rewards it. Shifting that load can take a real slice off the battery before a single cell is bought."],
      ["Then plan for cloud", "A clear-day design looks excellent on paper. We test each one against a run of dark days, then decide with the customer how much backup is worth paying for. Our site model on the Technology page shows the trade: change the weather and watch what the battery has left."],
    ] },
  { slug: "access-numbers", topic: "Access", photo: "nairobi", alt: "City skyline lit at night", title: "Reading the access numbers", summary: "What 563 million people without electricity does, and does not, tell you.",
    body: [
      ["", "The 2026 edition of the Tracking SDG7 report counts 655 million people worldwide without electricity in 2024. Of those, 563 million live in Sub-Saharan Africa."],
      ["Connected is a low bar", "Access figures count connections. They say little about hours of supply, voltage or whether a clinic can keep a fridge cold overnight. A home with four hours a day can count the same as a home with twenty-four."],
      ["Count hours as well", "For any system we operate, the first number we want to report is hours of supply per day, measured at the customer’s meter. It is harder to improve than a connection count, and it is the one people feel."],
      ["Scale is coming", "Mission 300, led by the World Bank and the African Development Bank, aims to connect 300 million people by 2030. Meeting it will take main grid extension and local systems together, built so that one can join the other."],
    ] },
  { slug: "mini-grid-tariffs", topic: "Mini-grids", photo: "lagos", alt: "Aerial view of a dense city street", title: "What is inside a mini-grid tariff", summary: "A plain guide to what each unit pays for, and the levers that bring it down.",
    body: [
      ["", "Mini-grid power usually costs more per unit than main grid power. People deserve to know why, so here is what a unit pays for."],
      ["The four parts", "Equipment is the largest: panels, batteries, poles and meters, paid back over years. Financing comes next, and in many markets it rivals the equipment. Then come operations, such as technicians, spares and vending, and finally losses and unpaid units."],
      ["Use lowers price", "Most of those costs are fixed. If the same system sells twice as much daytime energy, each unit carries far less of them. That is why we help mills, welders and cold rooms connect early."],
      ["Batteries wear out", "A tariff that ignores battery replacement looks cheap for eight years and then fails. We set money aside from the first unit sold, and say so in the breakdown."],
    ] },
  { slug: "made-of", topic: "Materials", photo: "copper", alt: "A coil of polished copper strip", title: "What a power system is made of", summary: "Four materials do most of the work. Each one asks something of us in return.",
    body: [
      ["", "Stand next to a solar plant and it looks like technology. Take it apart and it looks like geology: quartz, copper, iron, phosphate, aluminium and clay."],
      ["Quartz and copper", "Solar cells are cut from silicon, which is refined from quartz. Copper then collects the current and carries it away. Copper keeps its properties when it is melted and drawn again, so old cable is worth collecting."],
      ["Iron in the battery", "Lithium iron phosphate cells use iron and phosphate where other lithium batteries use nickel and cobalt. They are heavier for the energy they hold, which matters in a car and very little on a concrete slab."],
      ["Nothing here is free", "Mining moves earth and uses water. Clean power does not cancel that. What we can do is design smaller, ask suppliers where materials come from, keep equipment working longer and plan for its return."],
    ] },
];

/**
 * PEEKROOF: single source of truth for all business content.
 * To build a site for a new roofing client, edit only this file
 * (plus the photos listed in IMAGES.md and the colors in tailwind.config.ts).
 * Image paths are relative to /public. Missing photos render a labeled placeholder.
 */

export type IconKey =
  | "building" | "hammer" | "calendar" | "inspect"
  | "droplets" | "sun" | "snow" | "siren";

export interface Service {
  slug: string; icon: IconKey; title: string; blurb: string; image: string;
  overview: string; includes: string[]; callWhen: string[];
}
export interface Branch { state: string; city: string }
export type ArtKind = "snowRoof" | "drainLeaves" | "roofWalk" | "crew" | "tower" | "crane" | "membrane";
export interface Post { art: ArtKind; slug: string; category: string; title: string; excerpt: string; readTime: string; image: string; body: string[] }
export interface Step { title: string; text: string }
export interface Faq { q: string; a: string }
export interface Testimonial { quote: string; name: string; role: string; avatar: string }

export const site = {
  brand: {
    name: "Peekroof",
    descriptor: "Commercial Roofing",
    tagline: "National coverage. Local crews. Roofs that stay ahead of problems.",
    legalName: "Peekroof Commercial Roofing, Inc.",
  },
  contact: {
    phone: "(555) 010-2400",
    emergency: "(555) 010-2477",
    email: "hello@peekroof.example",
    address: "100 Example Way, Sample City, ST 00000",
  },
  nav: [
    { label: "Services", href: "#services" },
    { label: "RoofCare", href: "#roofcare" },
    { label: "Locations", href: "#locations" },
    { label: "Resources", href: "#resources" },
  ],
  languages: ["EN", "ES"],
  images: {
    heroLeft: "images/hero-left.webp",
    heroRight: "images/hero-right.webp",
    companyCrew: "images/company-crew.webp",
    companySite: "images/company-jobsite.webp",
    guideCover: "images/guide-cover.webp",
    locationsBanner: "images/locations-skyline.webp",
    ogImage: "images/og-image.webp",
    ctaBg: "images/cta-bg.webp",
  },
  topbar: { links: [{ label: "Customer portal", href: "#" }, { label: "Careers", href: "#" }] },
  industriesTitle: "Industries We Serve",
  industries: [
    { title: "Warehouses and distribution", icon: "warehouse" },
    { title: "Retail and shopping centers", icon: "store" },
    { title: "Healthcare facilities", icon: "heart" },
    { title: "Schools and universities", icon: "school" },
    { title: "Multifamily housing", icon: "apartment" },
    { title: "Manufacturing plants", icon: "factory" },
    { title: "Hotels and hospitality", icon: "hotel" },
    { title: "Government and municipal", icon: "landmark" },
  ],
  projectsTitle: "Recent Projects",
  projects: [
    { title: "22-building resort re-roof", place: "Orlando, FL", image: "images/projects/resort-reroof.webp",
      result: "Finished 9 days early with zero guest disruption.", facts: [["Area", "310,000 sq ft"], ["System", "60-mil TPO"], ["Duration", "11 weeks"]] },
    { title: "Distribution center restoration", place: "Dallas, TX", image: "images/projects/warehouse-restoration.webp",
      result: "Coating restored a 14-year-old roof and deferred replacement by 15 years.", facts: [["Area", "184,000 sq ft"], ["System", "Silicone coating"], ["Duration", "6 weeks"]] },
    { title: "Hospital wing emergency repair", place: "Pittsburgh, PA", image: "images/projects/hospital-repair.webp",
      result: "Crew on site in 3 hours. Active leak stopped before the next shift.", facts: [["Area", "12,000 sq ft"], ["System", "Modified bitumen"], ["Duration", "3 days"]] },
  ],
  hero: {
    tagline: "Certified crews. Local branches. One accountable partner.",
    headline: "Commercial Roofing Built for Every Season",
    sub: "Scheduled maintenance, same-day repairs and certified crews in every region keep your building dry and your budget predictable.",
    primaryCta: "Schedule a roof assessment",
    secondaryCta: "Explore Maintenance Plans",
    report: {
      property: "Westgate Distribution Center",
      grade: "B+",
      area: "184,000 sq ft",
      updated: "Inspected 12 days ago",
      metrics: [
        { label: "Membrane condition", value: 82 },
        { label: "Drain & flashing", value: 64 },
        { label: "Moisture risk", value: 91 },
      ],
      alert: "2 drains need clearing before first freeze",
    },
    layers: [
      { name: "Structural deck", spec: "Steel, concrete or wood" },
      { name: "Vapor barrier", spec: "Blocks moisture from inside" },
      { name: "Insulation", spec: "Polyiso, 4 in. typical" },
      { name: "Cover board", spec: "Protects insulation" },
      { name: "Membrane", spec: "TPO, EPDM or PVC, heat-welded seams" },
    ],
  },
  trust: [
    { title: "OSHA 30 trained", text: "Every crew lead is certified" },
    { title: "Manufacturer certified", text: "Installers for major membrane brands" },
    { title: "Insured and bonded", text: "Full coverage on every job" },
    { title: "24/7 dispatch", text: "Emergency crews on call" },
  ],
  stats: [
    { value: "40+", label: "Branch Locations" },
    { value: "100+", label: "Certified Roofing Crews" },
    { value: "30,000+", label: "Projects Nationwide" },
    { value: "< 4 hrs", label: "Emergency Response Target" },
  ],
  servicesTitle: "Roofing Services",
  servicesIntro: "From a single leak to a full re-roof across a portfolio, every job is scoped, scheduled and reported the same way.",
  services: [
    { slug: "replacement-and-re-roofing", icon: "building", title: "Replacement and re-roofing", image: "images/services/replacement.webp",
      blurb: "TPO, EPDM, PVC, modified bitumen and built-up systems installed with minimal tenant disruption.",
      overview: "When repairs stop making financial sense, we plan a replacement around your operations: phased work, protected interiors and a warranty that matches the system you choose.",
      includes: ["Core sampling and moisture survey", "System selection and lifecycle cost comparison", "Tear-off or recover, phased by section", "Manufacturer warranty registration", "Final inspection and as-built report"],
      callWhen: ["Leaks keep returning after repairs", "Insulation is wet in multiple areas", "The roof is past its warranty life"] },
    { slug: "commercial-roof-repair", icon: "hammer", title: "Commercial roof repair", image: "images/services/repair.webp",
      blurb: "Leak tracing, flashing, seams and penetrations fixed right the first time.",
      overview: "Our technicians trace the source, not just the stain. Repairs are photographed before and after so you can see exactly what was fixed.",
      includes: ["Leak investigation and moisture scanning", "Seam, flashing and penetration repair", "Membrane patching and edge metal", "Before and after photo documentation"],
      callWhen: ["Water is entering the building", "A storm damaged the membrane", "Flashing has separated or cracked"] },
    { slug: "roofcare-maintenance", icon: "calendar", title: "RoofCare maintenance", image: "images/services/maintenance.webp",
      blurb: "Scheduled visits, drain clearing and photo-documented reports that extend roof life.",
      overview: "RoofCare is a recurring program. Crews visit on a fixed schedule, fix small defects and send a report that finance and insurers can use.",
      includes: ["Seasonal inspection visits", "Drain, scupper and gutter clearing", "Minor repairs included", "Portal with photo reports", "Rolling 10-year budget forecast"],
      callWhen: ["You manage several roofs and want one standard", "A warranty requires documented maintenance", "You want predictable roofing spend"] },
    { slug: "inspections-and-site-visits", icon: "inspect", title: "Inspections and site visits", image: "images/services/inspection.webp",
      blurb: "Condition grades, moisture mapping and budget forecasts for every property.",
      overview: "A certified inspector walks the full roof and delivers a graded condition report with prioritized actions and cost ranges.",
      includes: ["Full-roof visual inspection", "Infrared or capacitance moisture mapping", "A to F condition grade", "Prioritized action list with budgets"],
      callWhen: ["You are buying or selling a property", "Insurance asks for a roof report", "You need a capital plan for the next decade"] },
    { slug: "waterproofing-and-coatings", icon: "droplets", title: "Waterproofing and coatings", image: "images/services/coatings.webp",
      blurb: "Seamless restoration coatings that delay replacement and cut cooling costs.",
      overview: "Fluid-applied coatings restore aging membranes without tear-off, add reflectivity and carry a long-term warranty when the substrate qualifies.",
      includes: ["Substrate testing and preparation", "Seam and penetration detailing", "Silicone, acrylic or polyurethane coating", "Warranty documentation"],
      callWhen: ["The membrane is weathered but dry", "You want to avoid tear-off disruption", "Cooling costs are rising"] },
    { slug: "solar-ready-roofing", icon: "sun", title: "Solar-ready roofing", image: "images/services/solar.webp",
      blurb: "Roof assessments and re-roofs prepared for rooftop solar installation.",
      overview: "A solar array should never outlive the roof below it. We assess capacity and age, then re-roof or restore before panels go up.",
      includes: ["Structural and membrane assessment", "Re-roof or restoration ahead of install", "Coordination with solar contractors", "Penetration and warranty protection"],
      callWhen: ["You plan to install rooftop solar", "The roof has under 10 years of life left", "You need roof warranty coordination"] },
    { slug: "snow-and-ice-management", icon: "snow", title: "Snow and ice management", image: "images/services/snow.webp",
      blurb: "Load monitoring and safe removal to protect structure and drainage.",
      overview: "Crews monitor snow load, remove drifts and keep drains open, using methods that protect the membrane.",
      includes: ["Pre-season roof and drain preparation", "Load monitoring on trigger events", "Safe, membrane-friendly removal", "Post-event inspection"],
      callWhen: ["Heavy snow is forecast", "Ice dams are forming", "Drains freeze and back up"] },
    { slug: "emergency-response", icon: "siren", title: "Emergency response", image: "images/services/emergency.webp",
      blurb: "Round-the-clock dispatch with temporary protection on site fast.",
      overview: "Call the emergency line any hour. A crew secures the building with temporary protection, then we scope permanent repair.",
      includes: ["24/7 dispatch line", "Tarping and temporary water control", "Insurance-ready damage documentation", "Permanent repair scoping"],
      callWhen: ["Water is actively entering", "A storm removed roofing material", "Fire or impact damaged the roof"] },
  ] satisfies Service[],
  processTitle: "The RoofCare cycle",
  processIntro: "A predictable loop that turns roof surprises into scheduled line items.",
  steps: [
    { title: "Assess", text: "A certified inspector walks every square foot and grades the roof from A to F." },
    { title: "Plan", text: "You get a prioritized repair and budget forecast for the next one, three and ten years." },
    { title: "Maintain", text: "Crews clear drains, reseal penetrations and fix small defects before they leak." },
    { title: "Report", text: "Photo-backed reports land in your portal after every visit, ready for finance and insurers." },
  ] satisfies Step[],
  company: {
    title: "Built by roofers, run like a utility.",
    story: [
      "Peekroof started as a single repair crew and grew into a national commercial roofing partner by doing one thing consistently: showing up, fixing the cause and documenting the work.",
      "Today more than 100 certified crews operate from branches across the country. Every property follows the same inspection grade, report format and safety standard, whether it is a single warehouse or a 200-site portfolio.",
    ],
    values: [
      { title: "Safety first", text: "OSHA-trained crews, daily job hazard analyses and fall protection on every roof." },
      { title: "Show the proof", text: "Photo reports after every visit so nobody has to take our word for it." },
      { title: "Own the outcome", text: "We stay until the leak is solved, then check back." },
      { title: "Local and national", text: "Branch teams know your codes and weather. National accounts keep standards consistent." },
    ] satisfies Step[],
  },
  coverage: {
    title: "Nationwide Service",
    text: "Branch teams know local codes, weather and suppliers. National account management keeps portfolios consistent.",
    hq: "TX",
    title2: "Nationwide Service",
    servedStates: "all" as "all" | string[],
    branches: [
      { state: "TX", city: "Dallas" }, { state: "TX", city: "Houston" }, { state: "FL", city: "Orlando" },
      { state: "FL", city: "Tampa" }, { state: "GA", city: "Atlanta" }, { state: "NC", city: "Charlotte" },
      { state: "VA", city: "Richmond" }, { state: "PA", city: "Pittsburgh" }, { state: "NY", city: "Albany" },
      { state: "MA", city: "Boston" }, { state: "OH", city: "Columbus" }, { state: "IL", city: "Chicago" },
      { state: "MI", city: "Detroit" }, { state: "MN", city: "Minneapolis" }, { state: "MO", city: "St. Louis" },
      { state: "CO", city: "Denver" }, { state: "AZ", city: "Phoenix" }, { state: "NV", city: "Las Vegas" },
      { state: "CA", city: "Sacramento" }, { state: "CA", city: "San Diego" }, { state: "WA", city: "Seattle" },
      { state: "OR", city: "Portland" }, { state: "TN", city: "Nashville" }, { state: "AL", city: "Birmingham" },
    ] satisfies Branch[],
  },
  resourcesTitle: "Roofing Resources",
  posts: [
    { art: "roofWalk", slug: "how-to-read-a-roof-condition-grade", category: "Inspections", title: "How to read a roof condition grade", readTime: "6 min", image: "images/posts/condition-grade.webp",
      excerpt: "How a site inspection becomes a Roof Condition Report, and what each grade really means.",
      body: ["A roof condition grade compresses dozens of observations into one letter. An A means the membrane, seams and drainage are performing as designed. A C means defects are present and a maintenance plan should start now.", "Inspectors score membrane condition, flashing, drainage, penetrations and moisture. Each category carries a weight, and the grade reflects the weakest areas as much as the average.", "Use the grade to set timing. A and B roofs need routine care. C roofs need repairs this year. D and F roofs should be budgeted for restoration or replacement."] },
    { art: "crew", slug: "restoration-vs-reroofing-vs-replacement", category: "Restoration", title: "Restoration vs. reroofing vs. replacement", readTime: "8 min", image: "images/posts/restoration.webp",
      excerpt: "When a roof starts to age or leak, which option protects the budget best?",
      body: ["Restoration cleans and coats a membrane that is still dry. It is the lowest-cost option and avoids tear-off.", "Reroofing installs a new system over the old one when the existing insulation is dry and the deck can carry the load. Replacement removes everything and starts over.", "A moisture survey decides the question. If insulation is wet, restoration will not hold, and replacement is the honest answer."] },
    { art: "tower", slug: "built-up-roof-vs-tpo", category: "Materials", title: "Built-up roof vs. TPO", readTime: "7 min", image: "images/posts/bur-vs-tpo.webp",
      excerpt: "Strengths, weaknesses and lifecycle cost of each, side by side.",
      body: ["Built-up roofs layer asphalt and reinforcing fabrics into a durable, redundant membrane with a long track record on large flat roofs.", "TPO is a single-ply, heat-welded membrane that is reflective, lighter and faster to install. Seam quality depends heavily on installer skill.", "Compare lifecycle cost, not first cost. Warranty terms, foot traffic and rooftop equipment often decide the winner."] },
    { art: "crane", slug: "roofing-in-occupied-buildings", category: "Guides", title: "Roofing in occupied buildings", readTime: "5 min", image: "images/posts/occupied-buildings.webp",
      excerpt: "Planning, noise, access and safety when tenants stay in the building.",
      body: ["Occupied-building projects succeed on planning. Agree on work windows, noise limits, staging areas and tenant communications before the first truck arrives.", "Phase the work so only part of the roof is open at a time, and protect interiors below with temporary water control.", "Name one point of contact on each side and hold a short daily check-in until the job closes out."] },
    { art: "drainLeaves", slug: "fall-drain-checklist-for-flat-roofs", category: "Maintenance", title: "The fall drain checklist for flat roofs", readTime: "4 min", image: "images/posts/drain-checklist.webp",
      excerpt: "Clear debris before freeze-thaw turns a clogged drain into a leak.",
      body: ["Leaves and debris collect around drains and scuppers, causing ponding water that ages the membrane and adds structural load.", "Before the first freeze: clear every drain and strainer, flush the lines, check scupper openings and inspect flashings at the drain collar.", "Photograph each drain before and after. Documentation helps with warranty claims and insurer questions."] },
  ] satisfies Post[],
  guide: {
    eyebrow: "Featured Guide",
    title: "Commercial Roof System Comparison Guide",
    text: "Compare materials, warranties and maintenance requirements side by side before you decide.",
    bullets: ["12 roof systems compared", "Typical lifespan and cost ranges", "Warranty terms decoded"],
    cta: "Download for Free",
  },
  testimonials: [
    { quote: "Placeholder testimonial. Replace with a real client quote about response time and reporting.", name: "Alex Morgan", role: "Facilities Director, Regional Retail Group", avatar: "images/people/client-1.webp" },
    { quote: "Placeholder testimonial. Replace with a real client quote about a multi-site rollout.", name: "Jordan Lee", role: "VP Operations, Logistics Partners", avatar: "images/people/client-2.webp" },
    { quote: "Placeholder testimonial. Replace with a real client quote about emergency repair.", name: "Sam Rivera", role: "Property Manager, Midtown Offices", avatar: "images/people/client-3.webp" },
  ] satisfies Testimonial[],
  faqs: [
    { q: "How fast can you respond to an active leak?", a: "Emergency dispatch runs 24/7. Our target is a crew on site within four hours in covered metro areas, with temporary protection first and permanent repair scoped after." },
    { q: "Do you work on occupied buildings?", a: "Yes. We plan access, staging, noise windows and safety zones with your property team so tenants stay open for business." },
    { q: "What does a RoofCare plan include?", a: "Scheduled inspections, drain and debris clearing, minor repairs, photo reports and a rolling budget forecast. Plans are scoped per property." },
    { q: "Can you manage a multi-state portfolio?", a: "A national account manager coordinates branch crews so every site follows the same standards, reporting format and invoicing." },
  ] satisfies Faq[],
  finalCta: {
    image: "images/cta-bg.webp",
    eyebrow: "Ready when you are",
    title: "Get ahead of your next leak before it starts",
    text: "Book a free roof assessment and get a graded condition report, a prioritized repair plan and a budget forecast.",
    primary: "Schedule a roof assessment",
    points: ["OSHA 30 trained crews", "Insured and bonded", "24/7 emergency dispatch", "Free, no-obligation report"],
  },
  contactTitle: "Get in Touch",
  contactText: "A local project manager replies within one business day. Active leak? Call the emergency line.",
  requestTypes: [
    "Roof assessment", "Active leak or emergency", "Maintenance program quote",
    "Replacement or re-roofing estimate", "Something else",
  ],
  footerNote: "Demo website. All names, numbers and testimonials are placeholders.",
};

export type Site = typeof site;

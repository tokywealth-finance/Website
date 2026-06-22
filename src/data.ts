import { ServiceItem, ReviewItem, StatItem, StepItem } from './types';

export const BUSINESS_INFO = {
  name: "TPS Plumbing & Drainage",
  owner: "Dave",
  tagline: "Leeds' Most Trusted Emergency Plumber",
  rating: 4.9,
  reviewsCount: 219,
  address: "7 Tagore House, Brudenell Road, Leeds LS6 1LS",
  coverage: ["Leeds LS6", "LS9", "LS16", "LS1", "LS2", "LS3", "LS4", "LS5", "LS7", "LS8", "LS10", "LS11", "LS12", "LS13", "LS14", "LS15", "LS17", "LS18", "LS19", "LS28", "LS29", "and surrounding areas"],
  officePhone: "0113 433 3119",
  emergencyPhone: "07757 777 051",
  hours: "24 Hours a Day, 365 Days a Year",
  insurance: "Fully insured — £2 Million Public Liability",
  responseTime: "Within 60 minutes for 90% of emergencies",
  pricing: "Fixed prices — no hidden charges",
  websiteUrl: "https://plumbers-leeds.com",
};

export const SERVICES: ServiceItem[] = [
  {
    id: "emergency-plumbing",
    name: "Emergency Plumbing (24/7)",
    description: "Burst pipes, active flooding, leaking tanks. Dave is on call 24 hours a day, 365 days a year.",
    iconName: "Shield",
  },
  {
    id: "blocked-drains",
    name: "Blocked Drains Leeds",
    description: "High-pressure clearing of blocked exterior and interior drainage systems quickly.",
    iconName: "Droplet",
  },
  {
    id: "blocked-toilets",
    name: "Blocked Toilets Leeds",
    description: "Fast, hygienic toilet blockage removal. Fixed prices mean you know what you pay.",
    iconName: "AlertTriangle",
  },
  {
    id: "burst-pipe-repair",
    name: "Burst Pipe Repair",
    description: "Immediate isolation and full professional repair of leaking or burst water mains and pipes.",
    iconName: "Activity",
  },
  {
    id: "tap-repairs",
    name: "Tap Repairs Leeds",
    description: "Dripping tap fixes, parts replacement, and brand-new mixer tap installations.",
    iconName: "Wrench",
  },
  {
    id: "lead-pipe-repairs",
    name: "Lead Pipe Repairs",
    description: "Emergency leak patches and safe, professional modern alternative piping replacements.",
    iconName: "Workflow",
  },
  {
    id: "toilet-repairs",
    name: "Toilet Repairs",
    description: "Siphons, ball valves, push buttons, cistern leaks, and continuous running water repairs.",
    iconName: "Settings",
  },
  {
    id: "dishwasher-installations",
    name: "Dishwasher New Installs",
    description: "Flawless appliance plumbing, waste connection, feed valve installation, and safety checks.",
    iconName: "CheckCircle",
  },
  {
    id: "flood-pumping",
    name: "Flood Pumping Service",
    description: "Power sub-pumps to drain flooded cellars, rooms, gardens, or commercial properties fast.",
    iconName: "TrendingDown",
  },
  {
    id: "blocked-gullies",
    name: "Blocked Gullies Cleared",
    description: "Unclogging external garden, pathway, and driveway leaf/debris drainage pathways.",
    iconName: "Hammer",
  },
  {
    id: "drain-cleaning",
    name: "Drain Jetting & Cleaning",
    description: "Comprehensive scaling, build-up removal, and jet-cleans for free-flowing drainage.",
    iconName: "Sparkles",
  },
  {
    id: "general-maintenance",
    name: "General Maintenance",
    description: "Boiler checks, safety valves, preventative upkeep, and standard kitchen or bath plumbing.",
    iconName: "Wrench",
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: "rev1",
    name: "Jasmine Gill",
    role: "Local Guide",
    rating: 5,
    text: "Dave came very quickly on a Saturday morning and provided a very efficient service. He told us the issue and explained clearly what had happened. Thank you Dave for your prompt and careful work!",
  },
  {
    id: "rev2",
    name: "Liv Gower",
    role: "Local Guide",
    rating: 5,
    text: "Dave came with an hour's notice, diagnosed a toilet leak and had it fixed in 30 minutes. He was very professional, showed me exactly where the problem was. Excellent service and would recommend him highly.",
  },
  {
    id: "rev3",
    name: "Alex Legge",
    role: "Verified Customer",
    rating: 5,
    text: "Had a broken shower cartridge which meant I had to turn the water off at the mains. Dave sorted it fast and professionally.",
  },
  {
    id: "rev4",
    name: "Leeds Resident",
    role: "Verified Customer",
    rating: 5,
    text: "Great service from Dave, who came out very quickly and sorted out the issue.",
  },
  {
    id: "rev5",
    name: "Property Owner",
    role: "Verified Customer",
    rating: 5,
    text: "Same day service, did a fantastic job with very reasonable price!",
  },
  {
    id: "rev6",
    name: "Leeds Customer",
    role: "Verified Customer",
    rating: 5,
    text: "Price was very reasonable for work carried out.",
  },
];

export const STATS: StatItem[] = [
  {
    id: "stat-response",
    value: "60",
    numericValue: 60,
    label: "Average Response Time",
    suffix: " Min",
  },
  {
    id: "stat-rating",
    value: "4.9",
    numericValue: 4.9,
    label: "Google Rating",
    suffix: " ★",
  },
  {
    id: "stat-customers",
    value: "219",
    numericValue: 219,
    label: "Happy Google Reviews",
    suffix: "+",
  },
  {
    id: "stat-insurance",
    value: "£2M",
    numericValue: 2,
    label: "Public Liability Cover",
    suffix: "M",
  },
];

export const STEPS: StepItem[] = [
  {
    number: 1,
    title: "You Call Dave",
    description: "Call our emergency line 07757 777 051. Speak to Dave directly, explain the plumbing or drainage leak, and get a fixed Quote right away.",
  },
  {
    number: 2,
    title: "Dave Dispatches Fast",
    description: "Within 60 minutes for over 90% of Leeds cases, Dave is at your doorstep equipped with critical drainage jetters & repair spares.",
  },
  {
    number: 3,
    title: "Fixed. Checked. Done.",
    description: "Dave diagnoses, reviews with you, repairs cleanly, and charges the exact agreed fixed price. Fully solved with zero surprise additions.",
  },
];

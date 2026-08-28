import { facts } from "./facts";

export const alumniDestinations = {
  source: "Impact Report 2025, p.9",
  unit: "share of alumni destinations",
  rings: [
    {
      label: "Consulting",
      value: 40,
      maxValue: 100,
      caption: "About 2 in 5",
      color: "#2027FF",
      note: "MBB, Oliver Wyman, Kearney, LEK, EY-Parthenon",
    },
    {
      label: "Finance",
      value: 30,
      maxValue: 100,
      caption: "About 30%",
      color: "#8F8FFE",
      note: "Goldman Sachs, J.P. Morgan, Citi, HSBC, Barclays, UBS, Evercore",
    },
    {
      label: "Technology and beyond",
      value: 30,
      maxValue: 100,
      caption: "About 3 in 10",
      color: "#D3D5FF",
      note: "Meta, Amazon, TikTok, Cabinet Office, World Economic Forum",
    },
  ],
} as const;

export const capabilityTree = {
  source: "Impact Report 2025, p.11",
  note: "Segments are equal weight. The report publishes no engagement split across pillars.",
  name: "Castore",
  children: [
    {
      name: "Scaling",
      color: "#2027FF",
      children: [
        { name: "Growth Strategy", value: 1, color: "#2027FF" },
        { name: "Business Transformation", value: 1, color: "#2027FF" },
        { name: "Marketing Strategy", value: 1, color: "#2027FF" },
        { name: "Pricing Strategy", value: 1, color: "#2027FF" },
        { name: "Operational Efficiency", value: 1, color: "#2027FF" },
        { name: "Innovation Strategy", value: 1, color: "#2027FF" },
      ],
    },
    {
      name: "International Expansion",
      color: "#8F8FFE",
      children: [
        { name: "Market Entry & Positioning", value: 1, color: "#8F8FFE" },
        { name: "Segmentation & Adaptation", value: 1, color: "#8F8FFE" },
        { name: "Partnerships & Alliances", value: 1, color: "#8F8FFE" },
        { name: "IP Licensing & Franchising", value: 1, color: "#8F8FFE" },
        { name: "Digital & E-commerce Strategy", value: 1, color: "#8F8FFE" },
        { name: "Localisation Consulting", value: 1, color: "#8F8FFE" },
      ],
    },
    {
      name: "Capital Acquisition",
      color: "#D3D5FF",
      children: [
        { name: "Fundraising Strategy", value: 1, color: "#D3D5FF" },
        { name: "Investor Matching", value: 1, color: "#D3D5FF" },
        { name: "Financial Modelling", value: 1, color: "#D3D5FF" },
        { name: "Valuation", value: 1, color: "#D3D5FF" },
        { name: "Risk Management", value: 1, color: "#D3D5FF" },
        { name: "Pitch Deck Preparation", value: 1, color: "#D3D5FF" },
      ],
    },
  ],
} as const;

export const roleCommitment = {
  source: "Impact Report 2025, p.5",
  annotation: `Team of 10 to 12. Combined hours up to ${facts.teamHoursMax.value} a week.`,
  series: [
    {
      role: "Principal",
      shortLabel: "Principal",
      min: 2,
      max: 4,
      owns: "Direction and quality",
    },
    {
      role: "Project Manager",
      shortLabel: "PM",
      min: 8,
      max: 10,
      owns: "Delivery and client contact",
    },
    {
      role: "Consultants",
      shortLabel: "Consultants",
      min: 6,
      max: 8,
      owns: "Workstreams",
    },
    {
      role: "Analysts",
      shortLabel: "Analysts",
      min: 4,
      max: 6,
      owns: "Research and data",
    },
  ],
} as const;

export const gauges = [
  {
    label: "Five-star client satisfaction",
    shortLabel: "Five-star",
    value: facts.fiveStarSatisfaction.value,
    source: facts.fiveStarSatisfaction.source,
  },
  {
    label: "Consultants reporting skills growth",
    shortLabel: "Skills growth",
    value: facts.skillsGrowth.value,
    source: facts.skillsGrowth.source,
  },
] as const;

export const hourScaleMax = 10;

export const impactFigures = [
  {
    label: "Engagements since founding",
    fact: facts.engagementsTotal,
  },
  {
    label: "Industries since 2018",
    fact: facts.industriesServed,
  },
  {
    label: "Returning clients",
    fact: facts.returningClients,
  },
  {
    label: "Hired full-time by clients",
    fact: facts.hiredByClients,
  },
  {
    label: "Nationalities in cohort",
    fact: facts.nationalities,
  },
  {
    label: "Disciplines in cohort",
    fact: facts.disciplines,
  },
] as const;

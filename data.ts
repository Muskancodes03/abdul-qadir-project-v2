export const profile = {
  name: "Abdul Qadir",
  title: "Senior Architectural CAD Draftsman",
  subtitle: "AutoCAD Specialist",
  phone: "+966 547891307",
  phoneHref: "+966547891307",
  email: "qadir.st2014@gmail.com",
  summary:
    "Over 12 years translating architectural intent into precise, buildable documentation — 10 years across Saudi Arabia, 2 in India. Focused on healthcare, hospitality and institutional projects, from concept models to coordinated shop drawings.",
};

export const stats = [
  { label: "Years Experience", value: 12, suffix: "+" },
  { label: "Companies", value: 3, suffix: "" },
  { label: "Countries", value: 2, suffix: "" },
  { label: "Major Projects", value: 8, suffix: "+" },
];

export const skills = [
  { icon: "Ruler", title: "AutoCAD 2D & Drafting", desc: "Core expertise — drafting & detailing" },
  { icon: "Box", title: "Revit Architecture", desc: "Supporting skill — architectural modeling" },
  { icon: "Layers3", title: "SketchUp Pro", desc: "Supporting skill — 3D concept modeling" },
  { icon: "LayoutTemplate", title: "Drawing Sets", desc: "Plans, sections, elevations & details" },
  { icon: "DoorOpen", title: "Door & Window Detail", desc: "RCP coordination, flooring detail" },
  { icon: "FileCheck2", title: "Shop & As-Built", desc: "Shop drawings and as-built documentation" },
  { icon: "Hospital", title: "Medical Facilities", desc: "Healthcare & furniture layouts" },
  { icon: "Users", title: "Team Coordination", desc: "With structural & MEP teams" },
  { icon: "Calculator", title: "BOQ Preparation", desc: "Quantity take-offs from drawings" },
];

export const experience = [
  {
    company: "AlFanar Projects",
    role: "Senior Architectural CAD Draftsman — AutoCAD & Revit",
    location: "Saudi Arabia",
    period: "Oct 2021 — Present",
    current: true,
    points: [
      "Preparation of architectural drawings and IFC documentation using AutoCAD & Revit.",
      "Developed plans, sections, elevations, details, door & window schedules, RCP coordination and flooring.",
      "Coordination with site engineers and MEP teams; preparation of shop and as-built drawings.",
    ],
  },
  {
    company: "Al Sayed Group & Partners Construction Co.",
    role: "Architectural CAD Draftsman (AutoCAD)",
    location: "Saudi Arabia",
    period: "Sep 2014 — Sep 2020",
    current: false,
    points: [
      "Preparation of architectural drawings — master plans, elevations, sections, stair details and site layouts.",
      "Medical furniture drawings and finishing schedules.",
      "BOQ preparation and quantity calculations; coordination across structural, mechanical and electrical disciplines.",
    ],
  },
  {
    company: "Build Home Construction",
    role: "AutoCAD Operator / Architectural Draftsman",
    location: "India",
    period: "Sep 2012 — Sep 2014",
    current: false,
    points: ["Preparation of architectural and shop drawings using AutoCAD."],
  },
];

export const projects = [
  {
    title: "General Hospital — 200 Beds",
    location: "Rijal Al Maa, Saudi Arabia",
    category: "Healthcare",
    tools: "AutoCAD · Revit",
    desc: "Architectural modeling and coordinated documentation for a 200-bed general hospital facility.",
    image: "/projects/p_rijalalmaa.jpg",
    file: "project-01.jpg",
  },
  {
    title: "General Hospital — 200 Beds",
    location: "Al-Darb, Saudi Arabia",
    category: "Healthcare",
    tools: "AutoCAD · Revit",
    desc: "Full documentation set including RCP coordination and finishing schedules.",
    image: "/projects/p_aldarb.jpg",
    file: "project-02.jpg",
  },
  {
    title: "General Hospital — 200 Beds",
    location: "Unaizah, Al-Qassim, Saudi Arabia",
    category: "Healthcare",
    tools: "AutoCAD · Revit",
    desc: "Architectural modeling with medical furniture layout coordination.",
    image: "/projects/p_unaizah.jpg",
    file: "project-03.jpg",
  },
  {
    title: "Ohud General Hospital",
    location: "Madina, Saudi Arabia",
    category: "Healthcare",
    tools: "AutoCAD · Revit",
    desc: "Detailed architectural documentation for a major hospital project in Madina.",
    image: "/projects/p_ohud.jpg",
    file: "project-04.jpg",
  },
  {
    title: "Tabuk Science College",
    location: "Tabuk, Saudi Arabia",
    category: "Education",
    tools: "AutoCAD · Revit",
    desc: "Institutional campus documentation, coordinated across multiple disciplines.",
    image: "/projects/p_tabuk.jpg",
    file: "project-05.jpg",
  },
];

export const galleryFilters = ["All", "Residential", "Healthcare"];

export const gallery = [
  { cat: "Residential", image: "/gallery/g1.jpg", alt: "Residential villa exterior — evening elevation" },
  { cat: "Residential", image: "/gallery/g2.jpg", alt: "Residential apartment building exterior" },
  { cat: "Residential", image: "/gallery/g3.jpg", alt: "Residential villa exterior — contemporary elevation" },
  { cat: "Residential", image: "/gallery/g4.jpg", alt: "Residential villa compound — aerial view" },
  { cat: "Healthcare", image: "/gallery/g5.jpg", alt: "Healthcare facility — reception and corridor" },
  { cat: "Healthcare", image: "/gallery/g6.jpg", alt: "Healthcare facility — patient room" },
  { cat: "Healthcare", image: "/gallery/g7.jpg", alt: "Healthcare facility — accessible bathroom" },
  { cat: "Healthcare", image: "/gallery/g8.jpg", alt: "Healthcare facility — patient room, wide view" },
];

export const education = [
  { icon: "GraduationCap", title: "Bachelor of Arts (B.A.)", desc: "Shobhit University, Meerut, India" },
  { icon: "Award", title: "Diploma in AutoCAD 2D & 3D", desc: "Technical Qualification" },
  { icon: "BadgeCheck", title: "Revit Architecture", desc: "Supporting software — professional working experience" },
];

export const software = [
  { icon: "PencilRuler", title: "AutoCAD" },
  { icon: "Box", title: "Revit Architecture" },
  { icon: "FileSpreadsheet", title: "MS Office" },
];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#gallery", label: "Gallery" },
  { href: "#software", label: "Software" },
  { href: "#contact", label: "Contact" },
];

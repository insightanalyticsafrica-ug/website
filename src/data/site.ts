// Site-wide content: contact details, menu, services, AI uses, how we work, mission, vision,
// values, team and partners. Most wording on the home page is edited here, not in the components.
// Research projects live separately in caseStudies.ts.

import type { ImageMetadata } from "astro";
import ernest from "../assets/team/ernest-ekiru.png";
import samuel from "../assets/team/samuel-munyole.png";
import edward from "../assets/team/edward-ikoona.png";
import fiona from "../assets/team/fiona-agweng.jpg";
import sorudaLogo from "../assets/partners/soruda.png";
import makerereLogo from "../assets/partners/makerere-sph.png";
import idrcLogo from "../assets/partners/idrc.png";

// Name, description (used by search engines and link previews) and contact details.
export const site = {
  name: "Insight Analytics Africa",
  description:
    "A data analytics and research organisation in Kampala, Uganda. We use AI tools and machine learning to analyse data, build systems and deliver research for health and development, and we check every result before anyone relies on it.",
  email: "insightanalyticsafrica@gmail.com",
  phone: "+256 784 013 274",
  phoneHref: "tel:+256784013274",
  location: "Kampala, Uganda",
};

// Top menu. "Work with us" (to #contact) is added after these in src/components/Header.astro.
export const navLinks = [
  { label: "What we do", href: "/#services" },
  { label: "AI in our work", href: "/#ai" },
  { label: "Research", href: "/#research" },
  { label: "About", href: "/#about" },
  { label: "Team", href: "/#team" },
];

// "How we work": four numbered steps, in order.
export const steps = [
  {
    title: "Frame the problem",
    body: "We start with the decision you need to make, then ask whether AI is the right tool for it.",
  },
  {
    title: "Prepare the data",
    body: "Survey, clinical, programme and satellite data cleaned and joined into one reliable pipeline.",
  },
  {
    title: "Build and validate",
    body: "Machine-learning and statistical models compared side by side, and tested on data they have never seen.",
  },
  {
    title: "Deploy and explain",
    body: "Working tools, dashboards and plain-language briefings for the people who act on the results.",
  },
];

// "What we do": one card per service, in this order. Each card's icon is set by position in
// src/components/home/Services.astro, so reorder the icons there if you reorder these.
export const services = [
  {
    title: "Statistical modelling & research",
    body: "Survival, frailty and regression models, study design and manuscripts ready for peer review.",
  },
  {
    title: "Disease modelling & surveillance",
    body: "Hybrid machine-learning and SEIR models that forecast outbreaks and test interventions before they are rolled out.",
  },
  {
    title: "AI & machine learning solutions",
    body: "Prediction, risk-stratification and forecasting models, from early disease detection to targeting scarce resources, validated before anyone relies on them.",
  },
  {
    title: "AI-powered systems development",
    body: "We use AI throughout development to build data systems, decision-support tools and dashboards faster, without cutting corners on testing.",
  },
  {
    title: "Monitoring & evaluation",
    body: "Theories of change, indicator frameworks and impact evaluations, with AI to speed up analysis and reporting.",
  },
];

// "AI in our work": the three main ways we use AI to speed up research. Icons are set by position
// in src/components/home/AiApproach.astro.
export const aiUses = [
  {
    title: "Data management",
    body: "AI helps us build pipelines that pull survey data straight from KoboToolbox, clean it, and flag problems such as duplicates, impossible GPS points and rushed interviews while fieldwork is still running. Data that used to take weeks to clean is ready for analysis in days.",
  },
  {
    title: "Analysis and modelling",
    body: "AI helps us write and check analysis code, so we can compare several models side by side and test them on data they have never seen, in the time one model used to take. Every result is still checked by one of us before anyone relies on it.",
  },
  {
    title: "M&E tools and reporting",
    body: "AI speeds up designing data collection tools and indicator frameworks, and drafting summary tables, charts and first-draft reports. Our team then reviews and finalises every report.",
  },
];

// About section: mission, vision and values.
export const mission = {
  title: "Turning data into impact",
  body: "To transform Africa's data into actionable insights that drive evidence-based decisions, improve public health, and empower communities.",
};

export const vision = {
  title: "Africa's hub for data-driven innovation",
  body: "To be Africa's leading hub for data-driven innovation, where analytics and research fuel sustainable development, resilient health systems, and inclusive growth across the continent.",
};

// Icons are set by position in src/components/home/About.astro.
export const values = [
  {
    title: "Precision",
    body: "Every data point verified. Every model validated. Accuracy you can stake decisions on.",
  },
  {
    title: "Pan-African progress",
    body: "Deep local expertise, connected by a shared vision for Africa's data-driven future.",
  },
  {
    title: "Clarity from complexity",
    body: "We distil vast datasets and nuanced contexts into clear, actionable intelligence.",
  },
  {
    title: "Integrity",
    body: "Independent, unbiased analysis. Our recommendations serve your outcomes, not an agenda.",
  },
];

// The team, in display order, with each person's position. Write names surname first: the first
// word is used by isTeamMember() below to put team members in bold in research author lists.
export type Member = {
  name: string;
  /** Position in the organisation. */
  role: string;
  /** Optional second line under the position, e.g. a specialism. */
  focus?: string;
  photo: ImageMetadata;
};

export const team: Member[] = [
  {
    name: "Ekiru Ernest Ochepa",
    role: "Founder & Executive Director",
    focus: "Data Science & AI Lead",
    photo: ernest,
  },
  { name: "Munyole Samuel", role: "Data & Field Operations Lead", photo: samuel },
  { name: "Ikoona Edward", role: "Monitoring, Evaluation & Learning Lead", photo: edward },
  { name: "Agweng Fiona", role: "Research & Study Design Lead", photo: fiona },
];

// Partner logos for the scrolling slideshow, in this order. Logos live in src/assets/partners/ and
// the name is the logo's alt text. Only list institutions we have actually worked with: visitors
// and funders do check.
export type Partner = { name: string; logo: ImageMetadata };

export const partners: Partner[] = [
  { name: "SORUDA", logo: sorudaLogo },
  { name: "Makerere University School of Public Health", logo: makerereLogo },
  { name: "Infectious Diseases Research Collaboration (IDRC)", logo: idrcLogo },
];

// True if an author's name contains a team member's surname, e.g. "Fiona Agweng" matches "Agweng Fiona".
const teamSurnames = team.map((m) => m.name.split(" ")[0].toLowerCase());
export const isTeamMember = (author: string) =>
  author
    .toLowerCase()
    .split(/\s+/)
    .some((word) => teamSurnames.includes(word));

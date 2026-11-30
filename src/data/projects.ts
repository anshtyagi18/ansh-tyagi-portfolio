import { type ProjectCardProps } from "@/components/projects/project-card";
import { type ProjectShowcaseListItem } from "@/components/projects/project-showcase-list";

export const PROJECT_SHOWCASE: ProjectShowcaseListItem[] = [
  {
    index: 0,
    title: "InsightIQ Demo - Production-Ready AI Data Analytics Platform",
    href: "/projects",
    tags: [
      "FastAPI",
      "Python",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Pandas",
    ],
    image: {
      LIGHT: "/images/projects/insightiq-demo/dashboard-preview.png",
      DARK: "/images/projects/insightiq-demo/dashboard-preview.png",
    },
  },
];

export const PROJECTS_CARD: ProjectCardProps[] = [
  {
    name: "InsightIQ Demo - Enterprise AI Data Analytics Platform",
    favicon: "/images/projects/logos/stockpredictor.ico",
    imageUrl: [
      "/images/projects/insightiq-demo/dashboard-preview.png",
      "/images/projects/insightiq-demo/image.png",
    ],
    description:
      "An enterprise-grade, clean data analytics and natural language intelligence platform transforming raw business datasets (CSV, Excel, JSON) into high-density interactive dashboards, automated EDA profiles (0-100% health scoring, missingness distribution, outlier detection), and multilingual NLP querying powered by an AST-verified Python sandbox.",
    sourceCodeHref: "https://github.com/anshtyagi18/InsightIQ_demo",
  },
  {
    name: "ARES KIDS: Survival on Sol-7 (NASA Space Apps Challenge)",
    favicon: "/images/projects/logos/stockpredictor.ico",
    imageUrl: [
      "/images/projects/nasa-outpost/frame1.png",
      "/images/projects/nasa-outpost/frame2.png",
      "/images/projects/nasa-outpost/frame3.png",
      "/images/projects/nasa-outpost/frame4.png",
    ],
    description:
      "An interactive space survival and educational game designed for junior astronauts (ages 7-12) inspired by Reigns choice dilemmas. Features 7 unpredictable Sols on Mars or the Moon using real NASA aerospace engineering and space weather science (DONKI Solar Flares, RadLab MSL-RAD radiation telemetry, and OSDR radish biology).",
    sourceCodeHref:
      "https://github.com/anshtyagi18/Nasa_outpost_game_space_challenge",
  },
  {
    name: "Flight Pricing & Performance Analytics Dashboard",
    favicon: "/images/projects/logos/stockpredictor.ico",
    imageUrl: [
      "/images/projects/flightPricing1.png",
      "/images/projects/flightPricing2.png",
      "/images/projects/flightPricing3.png",
      "/images/projects/flightPricing4.png",
    ],
    description:
      "An end-to-end business intelligence and analytics solution designed to evaluate flight ticket pricing dynamics, route yield efficiency, and carrier market share. Raw booking transactions undergo statistical quality control and feature engineering in Python before powering an interactive 4-page Power BI dashboard featuring dynamic pricing elasticity models, city-pair route heatmaps, and competitive airline benchmarking.",
    sourceCodeHref:
      "https://github.com/anshtyagi18/flight-pricing-analytics-dashboard",
  },
  {
    name: "HR Analytics Dashboard",
    favicon: "/images/projects/logos/kanban.ico",
    imageUrl: [
      "/images/projects/hrPowerBi.png",
      "/images/projects/hrExcel.png",
    ],
    description:
      "An end-to-end HR Analytics project examining workforce composition, employee attrition patterns, job satisfaction, and department-level trends across 1,470 employee records. Features PostgreSQL database scripts for complex aggregation queries, Microsoft Excel calculations and pivot tables, and an interactive Power BI dashboard.",
    sourceCodeHref: "https://github.com/anshtyagi18/HR-Analytics",
  },
  {
    name: "COVID-19 India Analytics & Metrics Tracker",
    favicon: "/images/projects/logos/covidtracker.ico",
    imageUrl: [
      "/images/projects/covidDashboardPreview.png",
      "/images/projects/covidTrackerTable.webp",
      "/images/projects/covidTracker.webp",
    ],
    description:
      "Cleaned and modeled India-wide State/UT healthcare metrics across zones (North, South, East, West, Central) using Advanced Excel & SQL. Created dynamic Pivot Tables and KPI index cards tracking Total Cases, Active Infections, Discharge Averages, and Mortality Ratios. Designed an executive dashboard with interactive slicers and zone-wise trend charts to evaluate recovery benchmarks across states.",
    sourceCodeHref:
      "https://github.com/anshtyagi18/interactive-dashboards/tree/main/covid19-india-dashboard",
  },
];

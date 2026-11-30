import {
  SiPython,
  SiPowerbi,
  SiTableau,
  SiMicrosoftexcel,
  SiGooglecloud,
  SiPostgresql,
  SiJupyter,
  SiGit,
  SiVisualstudiocode,
} from "react-icons/si";
import {
  Filter,
  LayoutDashboard,
  Sparkles,
  Brain,
  Lightbulb,
  MessageSquare,
  Languages,
  TrendingUp,
  LineChart,
  Cpu,
  Search,
  FlaskConical,
  Scale,
  Sigma,
  BarChart3,
  ScanSearch,
  TerminalSquare,
  Wand2,
} from "lucide-react";
import { type SkillsShowcaseProps } from "@/components/skills/skills-showcase";

export const SKILLS_DATA: SkillsShowcaseProps["skills"] = [
  {
    sectionName: "Data Visualization & BI",
    skills: [
      {
        name: "Power BI (DAX, Data Modeling)",
        icon: SiPowerbi,
      },
      {
        name: "Tableau",
        icon: SiTableau,
      },
      {
        name: "Dashboard Design",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    sectionName: "Database & Querying",
    skills: [
      {
        name: "SQL (MySQL, PostgreSQL: Joins, CTEs, Window Functions)",
        icon: SiPostgresql,
      },
    ],
  },
  {
    sectionName: "Spreadsheets & Automation",
    skills: [
      {
        name: "Advanced Excel (Power Query, Lookups, Pivot Tables, Process Automation via AI & VBA)",
        icon: SiMicrosoftexcel,
      },
    ],
  },
  {
    sectionName: "Programming",
    skills: [
      {
        name: "Python (Pandas, NumPy, Matplotlib)",
        icon: SiPython,
      },
      {
        name: "Data Cleaning",
        icon: Filter,
      },
    ],
  },
  {
    sectionName: "Developer Tools",
    skills: [
      {
        name: "Jupyter Notebook",
        icon: SiJupyter,
      },
      {
        name: "Git",
        icon: SiGit,
      },
      {
        name: "VS Code",
        icon: SiVisualstudiocode,
      },
      {
        name: "Antigravity",
        icon: Wand2,
      },
    ],
  },
  {
    sectionName: "Analytical & Statistical Methods",
    skills: [
      {
        name: "Exploratory Data Analysis (EDA)",
        icon: ScanSearch,
      },
      {
        name: "A/B Testing",
        icon: FlaskConical,
      },
      {
        name: "Hypothesis Testing",
        icon: Scale,
      },
      {
        name: "Inferential & Descriptive Statistics",
        icon: Sigma,
      },
      {
        name: "Metric Analysis",
        icon: BarChart3,
      },
    ],
  },
  {
    sectionName: "AI & Analytical Tools",
    skills: [
      {
        name: "Google AI Studio",
        icon: SiGooglecloud,
      },
      {
        name: "GenAI",
        icon: Sparkles,
      },
      {
        name: "Prompting for Analytics",
        icon: TerminalSquare,
      },
    ],
  },
  {
    sectionName: "Professional Skills",
    skills: [
      {
        name: "Problem-Solving",
        icon: Brain,
      },
      {
        name: "Analytical Thinking",
        icon: Lightbulb,
      },
      {
        name: "Communication",
        icon: MessageSquare,
      },
    ],
  },
  {
    sectionName: "Languages",
    skills: [
      {
        name: "English (Conversational)",
        icon: Languages,
      },
      {
        name: "Hindi (Native / Bilingual)",
        icon: Languages,
      },
    ],
  },
  {
    sectionName: "Interests",
    skills: [
      {
        name: "Business Intelligence & KPI Dashboards",
        icon: TrendingUp,
      },
      {
        name: "Data Storytelling & Visualization",
        icon: LineChart,
      },
      {
        name: "AI-Driven Automation in Analytics",
        icon: Cpu,
      },
      {
        name: "Exploratory Data Mining",
        icon: Search,
      },
    ],
  },
];

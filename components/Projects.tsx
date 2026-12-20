import { useState, type ReactNode } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { ExternalLink, Github } from "lucide-react";

interface Project {
  title: string;
  summary: string;
  tags: string[];
  github?: string;
  live?: string;
  liveLabel?: string;
  caseStudyHref?: string;
  image?: string;
  caseStudy: {
    problem: string[];
    built: string[];
    result: ReactNode[];
  };
}

const projects: Project[] = [
  {
        title: "Financial & Sales Reporting Suite",
    summary: "Automated, executive-ready Power BI reporting that combined Dynamics 365, Xero, and Excel to surface profitability and sales insights.",
    tags: ["Power BI", "DAX", "Power Query", "Dynamics 365", "Xero"],
    github: "https://github.com/rizwanbinakbar/Executive-Profitability-Sales-Dashboard",
    live: "https://rizwanbinakbar.notion.site/Executive-Profitability-Sales-Dashboard-3b940e4cba6880839fd8ed09e093cd73",
    caseStudyHref: "/case-studies/led-lighting-data-silos",
    caseStudy: {
      problem: [
        "Financial and CRM data lived in separate systems, making net profit unclear.",
        "Out-of-the-box CRM views couldn't efficiently deliver the raw data volume needed for robust reporting.",
        "Executives lacked consistent, timely profitability and sales snapshots to guide decisions.",
      ],
      built: [
        "Integrated Dynamics 365, Xero, and SharePoint Excel using Power Query with custom API pagination where needed.",
        "Modeled the data and crafted DAX measures to calculate true net profit, credit adjustments, and YoY KPIs.",
        "Deployed dashboards to Power BI Service with Row-Level Security, scheduled refreshes, and executive subscriptions.",
      ],
      result: [
        <>Delivered daily executive snapshots that made profitability and sales trends immediately actionable.</>,
        <>Incorporated Xero credit data so net profit figures reflected real business outcomes.</>,
        <>Reduced time-to-insight for executives and improved confidence in financial reporting.</>,
      ],

    },
  },
  {
    title: "SQL Data Warehouse / Medallion Architecture",
    summary: "Medallion-style SQL warehouse that turned messy source extracts into clean, analysis-ready tables.",
    tags: ["SQL", "MySQL", "ETL", "Data Warehouse"],
    github: "https://github.com/rizwanbinakbar/Sql-Data-warehouse-Project",
    live: "https://rizwanbinakbar.notion.site/r?p=2bd40e4cba6881ed90f1e1b2dba3947c&pm=c",
    caseStudy: {
      problem: [
        "Raw data came from multiple sources with inconsistent formats, duplicates, and missing values.",
        "Analytical queries depended on repeated manual cleaning.",
        "There was no central dataset designed for repeatable BI work.",
      ],
      built: [
        "Implemented Bronze, Silver, and Gold layers in MySQL with idempotent transformations.",
        "Wrote SQL to standardize schemas, remove duplicates, and fill or flag missing values for reliability.",
        "Exposed analytical views that made downstream BI development simpler and faster.",
      ],
      result: [
        <>Reduced ad-hoc preprocessing and made data preparation repeatable for analysts.</>,
        <>Delivered a single source of truth for reporting, reducing duplicated effort.</>,
        <>Improved query performance and reliability for production reports.</>,
      ],
    },
  },
  {

          title: "Athlete Performance Tracking Dashboard",
    summary: "Power BI dashboard that replaced manual spreadsheets and gave coaches a single, actionable view of athlete progress.",
    tags: ["Power BI", "SharePoint", "DAX", "ETL"],
    github: "https://github.com/rizwanbinakbar/Athlete-Performance-Tracking-Dashboard",
    live: "https://rizwanbinakbar.notion.site/r?p=31540e4cba6880b6a069ed93d0489cb1&pm=c",
    caseStudy: {
      problem: [
        "A coach was tracking 65+ athletes manually with no single reporting view.",
        "Strength, mobility, and phase progress were hard to compare over time.",
        "Monthly reporting required repeated manual preparation before updates could be shared.",
      ],
      built: [
        "Consolidated SharePoint and performance data into a single Power BI model.",
        "Built ETL pipelines to normalize progress, mobility, and phase metrics for reliable comparison.",
        "Authored DAX measures and interactive filters to make athlete- and group-level analysis fast and repeatable.",
      ],
      result: [
        <>Eliminated repetitive manual report preparation, freeing coaches to focus on athletes.</>,
        <>Made trends and phase comparisons visible at a glance, improving intervention timing.</>,
        <>Standardized monthly reporting so updates are reliable and faster to publish.</>,
      ],
    },
  },
];

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap gap-3">
      {project.caseStudyHref && (
        <Button variant="outline" size="sm" asChild>
          <a href={project.caseStudyHref}>
            <ExternalLink className="mr-2 h-4 w-4" />
            Read case study
          </a>
        </Button>
      )}
      {project.github && (
        <Button variant="outline" size="sm" asChild>
          <a href={project.github} target="_blank" rel="noreferrer">
            <Github className="mr-2 h-4 w-4" />
            Source Code
          </a>
        </Button>
      )}
      {project.live && (
        <Button variant="outline" size="sm" asChild>
          <a
            href={project.live}
            target={project.live.startsWith("http") ? "_blank" : undefined}
            rel={project.live.startsWith("http") ? "noreferrer" : undefined}
          >
            <ExternalLink className="mr-2 h-4 w-4" />
            {project.liveLabel ?? "Case Notes"}
          </a>
        </Button>
      )}
    </div>
  );
}

function SectionList({ title, items }: { title: string; items: ReactNode[] | string[] }) {
  return (
    <section className="border-t border-border pt-5">
      <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">{title}</h4>
      <ul className="mt-4 grid gap-3 text-sm leading-7 text-foreground">
        {items.map((item, index) => (
          <li key={index} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-3">
            <span className="text-xs font-bold text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ToolsList({ tools }: { tools: string[] }) {
  return (
    <section className="border-t border-border pt-5">
      <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">Data Stack</h4>
      <div className="mt-4 flex flex-wrap gap-2">
        {tools.map((tool) => (
          <Badge key={tool} variant="outline">
            {tool}
          </Badge>
        ))}
      </div>
    </section>
  );
}

function ProjectModal({
  project,
  open,
  onClose,
}: {
  project: Project | null;
  open: boolean;
  onClose: () => void;
}) {
  if (!project) return null;

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="max-h-[92vh] overflow-y-auto rounded-none border-border bg-card p-0 sm:max-w-4xl">
        <div className="p-5 sm:p-8">
          <DialogHeader>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">Case Study</p>
            <DialogTitle className="mt-3 text-3xl font-bold leading-none tracking-[-0.04em] sm:text-5xl">
              {project.title}
            </DialogTitle>
            <DialogDescription className="max-w-2xl pt-3 text-base leading-7 text-muted-foreground">
              {project.summary}
            </DialogDescription>
          </DialogHeader>

          <div className="mt-8 grid gap-7">
            <ToolsList tools={project.tags} />
            <SectionList title="Problem" items={project.caseStudy.problem} />
            <SectionList title="Architecture / Build" items={project.caseStudy.built} />
            <SectionList title="Result" items={project.caseStudy.result} />
          </div>

          <div className="mt-8 border-t border-border pt-5">
            <ProjectLinks project={project} />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <div className="section-wrap">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="section-heading">
          <p className="section-label">Selected Work</p>
          <h2>Operational data systems, not portfolio decoration.</h2>
          <p>
            Case studies focused on reporting architecture, data preparation, and decision-ready outputs.
          </p>
        </div>

        <div className="border-t border-border">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className="project-card grid gap-8 border-b border-border py-8 lg:grid-cols-[9rem_minmax(0,1fr)_18rem] lg:py-10"
            >
              <div className="text-sm font-bold text-muted-foreground">{String(index + 1).padStart(2, "0")}</div>

              <div>
                <button
                  type="button"
                  className="focus-ring text-left"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`View details for ${project.title}`}
                >
                  <h3 className="max-w-3xl text-2xl font-bold leading-none tracking-[-0.035em] text-foreground sm:text-4xl">
                    {project.title}
                  </h3>
                </button>
                <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">{project.summary}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.slice(0, 5).map((tag) => (
                    <Badge key={tag} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex flex-col items-start justify-between gap-5 lg:items-end">
                <Button variant="link" className="h-auto p-0 text-accent-orange" onClick={() => setSelectedProject(project)}>
                  View case study
                  <ArrowIcon />
                </Button>
                <ProjectLinks project={project} />
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectModal project={selectedProject} open={selectedProject !== null} onClose={() => setSelectedProject(null)} />
    </div>
  );
}

function ArrowIcon() {
  return (
    <span className="ml-1.5" aria-hidden="true">
      -&gt;
    </span>
  );
}

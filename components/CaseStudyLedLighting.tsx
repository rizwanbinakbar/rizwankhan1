import { useEffect } from "react";
import { ArrowLeft, ArrowRight, Mail } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";

/*
 * Case-study evidence rules (do not remove without updating the copy):
 * - The client is anonymised. Do not name them without written permission.
 * - Do not add an hours-saved figure, a quote, a headcount, or a build
 *   timeline until Rizwan supplies a measured/client-confirmed number,
 *   how it was measured, and permission to publish a quote.
 * - Proof stays narrow: 15 projects delivered overall, 2 of them true
 *   multi-system ("data silos") builds, this being one of those two.
 */

const email = "rizwanfordata@gmail.com";
const pilotSubject = encodeURIComponent("Power BI pilot — one automated report in 7 days");

const snapshot: Array<[string, string]> = [
  ["Client", "UK LED lighting company (name withheld)"],
  ["Industry", "LED lighting"],
  ["My role", "Power BI developer"],
  ["Systems connected", "Dynamics 365, Xero, and Excel"],
  ["Deliverable", "One Power BI reporting model and executive/team dashboards"],
];

const problems = [
  "Financial and CRM data lived in separate systems, so net profit was unclear.",
  "Out-of-the-box CRM views could not efficiently deliver the raw data volume needed for robust reporting.",
  "Executives lacked a consistent, timely snapshot of profitability and sales to guide decisions.",
];

const built = [
  "Integrated Dynamics 365, Xero, and SharePoint Excel using Power Query, with custom API pagination where needed.",
  "Modelled the combined data and wrote DAX measures for true net profit, credit adjustments, and year-on-year KPIs.",
  "Deployed the dashboards to Power BI Service with row-level security, scheduled refreshes, and executive subscriptions.",
];

const results = [
  "Executives and teams work from one dashboard instead of combining separate systems by hand.",
  "Daily executive snapshots make profitability and sales trends immediately visible.",
  "Xero credit data is included in the model, so net profit figures reflect real business outcomes.",
];

const tools = ["Power BI", "Power Query", "DAX", "Dynamics 365", "Xero", "Excel / SharePoint"];

function NumberedList({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="border-t border-border py-10">
      <h2 className="section-label">{title}</h2>
      <ul className="mt-6 grid gap-5">
        {items.map((item, index) => (
          <li key={item} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3">
            <span className="text-sm font-bold text-muted-foreground">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="max-w-3xl text-base leading-8 text-foreground">{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function CaseStudyLedLighting() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = "UK LED Lighting Case Study — Dynamics 365, Xero and Excel in Power BI | Rizwan Khan";
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground antialiased">
      <header className="sticky top-0 z-50 border-b border-border bg-background">
        <nav
          className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
          aria-label="Case study navigation"
        >
          <a href="/" className="focus-ring rounded-sm text-sm font-semibold tracking-tight hover:text-accent-orange">
            Rizwan Khan
          </a>
          <a
            href="/#projects"
            className="focus-ring inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground transition hover:text-accent-orange"
          >
            <ArrowLeft className="h-4 w-4" />
            All projects
          </a>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <section className="border-b border-border py-14 sm:py-20">
          <p className="section-label">Case study — UK LED lighting company</p>
          <h1 className="font-display mt-6 max-w-4xl text-balance text-5xl leading-[0.98] tracking-[-0.045em] sm:text-6xl">
            Dynamics 365, Xero and Excel, brought into one Power BI reporting model.
          </h1>
          <p className="mt-8 max-w-2xl text-pretty text-lg leading-8 text-muted-foreground">
            I connected a UK LED lighting company&apos;s scattered systems so executives and teams could use one
            dashboard for profitability and sales reporting, instead of pulling the picture together from separate
            places.
          </p>
          <p className="mt-6 max-w-2xl text-sm leading-7 text-muted-foreground">
            I&apos;ve delivered 15 projects overall. This is one of two where I brought multiple systems into a
            single reporting model.
          </p>
        </section>

        <section className="grid gap-10 border-b border-border py-10 lg:grid-cols-[16rem_minmax(0,1fr)]">
          <h2 className="section-label">Client snapshot</h2>
          <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {snapshot.map(([label, value]) => (
              <div key={label}>
                <dt className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">{label}</dt>
                <dd className="mt-2 text-base leading-7 text-foreground">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <NumberedList title="The problem before" items={problems} />

        <section className="border-t border-border py-10" aria-label="How the systems connect">
          <h2 className="section-label">What I built</h2>
          <div className="mt-6 grid items-stretch gap-3 text-center sm:grid-cols-[1fr_auto_1fr_auto_1fr]">
            <div className="border border-border bg-card px-4 py-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">Sources</p>
              <p className="mt-3 font-semibold leading-7">Dynamics 365 · Xero · Excel</p>
            </div>
            <div className="flex items-center justify-center text-accent-orange" aria-hidden="true">
              <ArrowRight className="h-5 w-5 rotate-90 sm:rotate-0" />
            </div>
            <div className="border border-border bg-card px-4 py-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">One data model</p>
              <p className="mt-3 font-semibold leading-7">Power Query + DAX measures</p>
            </div>
            <div className="flex items-center justify-center text-accent-orange" aria-hidden="true">
              <ArrowRight className="h-5 w-5 rotate-90 sm:rotate-0" />
            </div>
            <div className="border border-border bg-card px-4 py-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">Dashboards</p>
              <p className="mt-3 font-semibold leading-7">Executives and teams, refreshed on schedule</p>
            </div>
          </div>
          <ul className="mt-8 grid gap-5">
            {built.map((item, index) => (
              <li key={item} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3">
                <span className="text-sm font-bold text-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="max-w-3xl text-base leading-8 text-foreground">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <NumberedList title="What changed" items={results} />

        <section className="border-t border-border py-10">
          <h2 className="section-label">Tools used</h2>
          <div className="mt-5 flex flex-wrap gap-2">
            {tools.map((tool) => (
              <Badge key={tool} variant="outline">
                {tool}
              </Badge>
            ))}
          </div>
          <p className="mt-6 max-w-2xl text-sm leading-7 text-muted-foreground">
            Client name withheld. I can walk through the model structure and measures on a call without sharing
            client data.
          </p>
        </section>

        <section className="mb-16 border border-border bg-card px-5 py-10 sm:px-8">
          <p className="section-label">Start with one report</p>
          <h2 className="font-display mt-4 max-w-3xl text-balance text-3xl leading-tight tracking-[-0.03em] sm:text-4xl">
            Still combining Xero and spreadsheets by hand for monthly reporting?
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground">
            I offer a fixed-price pilot: one automated report or dashboard built from your real data in 7 days,
            with read-only access. If it works, we scope the full build from there.
          </p>
          <Button size="lg" asChild className="mt-8 w-full sm:w-auto">
            <a href={`mailto:${email}?subject=${pilotSubject}`}>
              <Mail className="mr-2 h-4 w-4" />
              Email me about a pilot
            </a>
          </Button>
        </section>
      </main>

      <footer className="border-t border-border px-4 py-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p className="font-semibold text-foreground">Rizwan Khan</p>
          <p>Power BI reporting that connects scattered systems into one model.</p>
        </div>
      </footer>
    </div>
  );
}

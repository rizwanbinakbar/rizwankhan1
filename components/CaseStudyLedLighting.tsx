import { useEffect } from "react";
import { ArrowLeft, ArrowRight, Mail } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";

/*
 * Case-study evidence rules (do not remove without updating the copy):
 * - The client is anonymised. Rizwan does not want them named publicly.
 * - The client has confirmed the system saves their team an estimated
 *   6 to 8 hours a week previously spent producing weekly reports.
 * - Do not add a quote, a headcount, or a build timeline until Rizwan
 *   supplies the detail and permission to publish it.
 * - Proof stays narrow: 15 projects delivered overall, 2 of them true
 *   multi-system ("data silos") builds, this being one of those two.
 */

const email = "rizwanfordata@gmail.com";
const pilotSubject = encodeURIComponent("Reporting pilot: one automated report in 7 days");

const snapshot: Array<[string, string]> = [
  ["Client", "UK LED lighting company (name withheld)"],
  ["Industry", "LED lighting"],
  ["My role", "Independent reporting consultant"],
  ["Systems connected", "Dynamics 365, Xero, SharePoint, and Excel"],
  ["Deliverable", "One automated report covering profit, sales and quotes"],
  ["Result", "6 to 8 hours saved every week, confirmed by the client"],
];

const problems = [
  "Sales sat in Dynamics 365. Money sat in Xero. Everything else sat in SharePoint lists and Excel files.",
  "To answer a simple question, someone had to export from each system and stitch the pieces together by hand.",
  "Net profit was the worst of it. Credits recorded in Xero never made it into the sales numbers, so nobody fully trusted the figure in front of them.",
];

const built = [
  "I connected Dynamics 365, Xero, SharePoint and Excel into one model. Four sources, one set of numbers.",
  "I worked out the measures that matter, including true net profit after credits, so the report matches how the business actually runs.",
  "Then I automated it. The report refreshes on schedule, access is controlled by role, and the executive view lands in directors' inboxes. Nobody rebuilds it by hand any more.",
];

const results = [
  "The client confirms the system saves their team 6 to 8 hours every week that they used to spend producing weekly reports by hand.",
  "Directors open one report in the morning and see profit, sales and quotes together.",
  "Finance gets net profit after credits from the same model as sales, instead of arguing about which export is right.",
  "Sales can see quoted value and margin by owner without waiting for somebody to rebuild a spreadsheet.",
  "Month end no longer starts with somebody rebuilding the same spreadsheet before anyone can see how the business did.",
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
    document.title = "UK LED Lighting Case Study: Automated Profit and Sales Reporting | Rizwan Khan";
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
          <p className="section-label">Case study: UK LED lighting company</p>
          <h1 className="font-display mt-6 max-w-4xl text-balance text-5xl leading-[0.98] tracking-[-0.045em] sm:text-6xl">
            Their data was in four places. Now they open one report.
          </h1>
          <p className="mt-8 max-w-2xl text-pretty text-lg leading-8 text-muted-foreground">
            A UK LED lighting company asked me to fix their reporting. Sales, finance and spreadsheet data did
            not talk to each other, so getting a clear picture of profit and sales meant manual work every single
            time. I connected the lot into one automated reporting system.
          </p>
          <p className="mt-6 max-w-2xl text-sm leading-7 text-muted-foreground">
            I have delivered 15 projects so far. This is one of two where I joined several systems into a single
            reporting model. The client confirms it saves their team 6 to 8 hours every week.
          </p>
          <figure className="mt-12">
            <img
              src="/case-studies/executive-dashboard-sample.svg"
              alt="Executive reporting view with sample data: gross sales, quote value, gross profit and sales by owner"
              className="w-full border border-border"
            />
            <figcaption className="mt-3 flex flex-col gap-2 text-sm leading-6 text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
              <span>
                Executive view, shown with sample data. The client&apos;s figures stay private. The layout and
                measures are the ones they use.
              </span>
              <a href="#pilot" className="focus-ring shrink-0 font-semibold text-foreground hover:text-accent-orange">
                See the £950 pilot
              </a>
            </figcaption>
          </figure>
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

        <NumberedList title="Where they started" items={problems} />

        <section className="border-t border-border py-10" aria-label="How the systems connect">
          <h2 className="section-label">What I built</h2>
          <div className="mt-6 grid items-stretch gap-3 text-center sm:grid-cols-[1fr_auto_1fr_auto_1fr]">
            <div className="border border-border bg-card px-4 py-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">Sources</p>
              <p className="mt-3 font-semibold leading-7">Dynamics 365 · Xero · SharePoint · Excel</p>
            </div>
            <div className="flex items-center justify-center text-accent-orange" aria-hidden="true">
              <ArrowRight className="h-5 w-5 rotate-90 sm:rotate-0" />
            </div>
            <div className="border border-border bg-card px-4 py-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">One data model</p>
              <p className="mt-3 font-semibold leading-7">One trusted reporting model</p>
            </div>
            <div className="flex items-center justify-center text-accent-orange" aria-hidden="true">
              <ArrowRight className="h-5 w-5 rotate-90 sm:rotate-0" />
            </div>
            <div className="border border-border bg-card px-4 py-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">Automated reporting</p>
              <p className="mt-3 font-semibold leading-7">Daily profit &amp; sales view for executives and teams</p>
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

        <section className="border-t border-border py-10">
          <h2 className="section-label">Sales and quotes views</h2>
          <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground">
            The same model also feeds the sales and quotes views. Again, the figures below are sample data. The
            client&apos;s real numbers stay private.
          </p>
          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <figure>
              <img
                src="/case-studies/sales-dashboard-sample.svg"
                alt="Sales reporting view with sample data: invoices, credits, monthly sales and Xero invoice status"
                className="w-full border border-border"
                loading="lazy"
              />
              <figcaption className="mt-3 text-sm leading-6 text-muted-foreground">
                Sales view. Invoices and credits from Xero, next to the sales numbers they affect.
              </figcaption>
            </figure>
            <figure>
              <img
                src="/case-studies/quotes-dashboard-sample.svg"
                alt="Quotes reporting view with sample data: quote count, quote value by owner and quote margin"
                className="w-full border border-border"
                loading="lazy"
              />
              <figcaption className="mt-3 text-sm leading-6 text-muted-foreground">
                Quotes view. What has been quoted, by whom, and at what margin.
              </figcaption>
            </figure>
          </div>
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
            I have left the company name out. On a call I can walk you through how the model works without
            showing you their data.
          </p>
        </section>

        <section className="border-t border-border py-10">
          <h2 className="section-label">Who this is for</h2>
          <div className="mt-6 grid gap-8 lg:grid-cols-2">
            <p className="max-w-xl text-base leading-8 text-foreground">
              Companies that have outgrown spreadsheets but are not big enough to hire a full-time data
              engineer. The data is all there, in the finance system, the CRM and a dozen Excel files. What is
              missing is one clear, current picture of what is happening in the business.
            </p>
            <ul className="grid gap-3 text-base leading-8 text-muted-foreground">
              <li>Month-end reporting means exporting and stitching files together by hand.</li>
              <li>Finance and sales numbers do not match, and nobody is sure which is right.</li>
              <li>One person holds the reporting spreadsheet together, and it falls apart when they are on holiday.</li>
            </ul>
          </div>
          <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground">
            That is the problem I solve. You get clarity, reporting that runs itself, and the time back that
            manual reporting was eating.
          </p>
        </section>

        <section id="pilot" className="mb-16 scroll-mt-24 border border-border bg-card px-5 py-10 sm:px-8">
          <p className="section-label">7-day pilot: £950 fixed</p>
          <h2 className="font-display mt-4 max-w-3xl text-balance text-3xl leading-tight tracking-[-0.03em] sm:text-4xl">
            Sound familiar?
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground">
            Start with one report for £950 fixed. It is built from your real data in 7 days from access,
            read-only, with no changes to your systems. We agree the definitions first, so profit means the same
            thing to finance and sales. An NDA is available if you need one. Payment is 50% upfront and 50% on
            delivery. Additional reports or sources are quoted separately.
          </p>
          <div className="mt-8 grid gap-6 border-t border-border pt-8 sm:grid-cols-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">You provide</p>
              <p className="mt-2 text-base leading-7">Read-only access to the systems behind one report.</p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">We agree</p>
              <p className="mt-2 text-base leading-7">What profit, sales and quotes mean in your business.</p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">You get</p>
              <p className="mt-2 text-base leading-7">One automated report using your own numbers.</p>
            </div>
          </div>
          <p className="mt-8 max-w-2xl text-sm leading-7 text-muted-foreground">
            You work directly with me. I am based in Pakistan and work remotely with UK companies. Tell me the two
            systems your reporting depends on, and I will tell you plainly whether a pilot fits.
          </p>
          <Button size="lg" asChild className="mt-8 w-full sm:w-auto">
            <a href={`mailto:${email}?subject=${pilotSubject}`}>
              <Mail className="mr-2 h-4 w-4" />
              Email me your systems
            </a>
          </Button>
        </section>
      </main>

      <footer className="border-t border-border px-4 py-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p className="font-semibold text-foreground">Rizwan Khan</p>
          <p>I help growing companies see what is happening in their business, without hiring a full-time data engineer.</p>
        </div>
      </footer>
    </div>
  );
}
